// Tests de bout en bout de Kita Belajar (Playwright + Chromium).
// Usage : node tools/smoke.mjs [dossier-captures]
// Lance son propre petit serveur sur le dépôt, puis, pour chaque langue (indonésien, français)
// et chaque format d'écran (téléphone, PC) : choix de la langue d'interface, entrée sans compte,
// choix du cours, première leçon jouée jusqu'au bout (bonnes réponses), puis Réviser, Mémo,
// Carnet et Découvrir. Échoue sur toute erreur JavaScript ou tout écran qui ne s'affiche pas.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import "./check-pedagogie.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SHOTS = process.argv[2] || '';
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const f = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;

const VIEWPORTS = { telephone: { width: 390, height: 844 }, tablette: { width: 820, height: 1180 }, pc: { width: 1280, height: 900 } };
const results = [];
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

async function scenario(course, device) {
  const name = course + ' · ' + device, errs = [], steps = [];
  const page = await browser.newPage({ viewport: VIEWPORTS[device] });
  // Rien d'extérieur pendant les tests : photos, Supabase, polices…
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  page.on('pageerror', e => errs.push('erreur JS : ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console : ' + m.text()); });
  const shot = async n => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${course}-${device}-${n}.png`) }); };
  const db = () => page.evaluate(() => JSON.parse(localStorage.getItem('kita-belajar-v1') || '{}'));
  const text = () => page.innerText('body');
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const go = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(500); };
  try {
    await page.goto(BASE + '/index.html'); await page.waitForTimeout(800);
    await page.click('[data-act=uilang] >> nth=0'); await page.waitForTimeout(300);
    await page.click('[data-act=guest]'); await page.waitForTimeout(300);
    check(/Quelle langue veux-tu apprendre/.test(await text()), 'premier écran : choix de la langue à apprendre');
    await page.fill('#wname', 'Test');
    await page.click(`[data-act=wcourse][data-c=${course}]`); await page.waitForTimeout(300);
    check(/Explications en (anglais|français)/.test(await text()), 'aperçu : langue des explications annoncée');
    await shot('00-choix-langue');
    await page.click('[data-act=wgo]'); await page.waitForTimeout(800);
    // premier échange (tools/carnet.mjs le joue en entier) : ici, on le passe par « Accéder au programme »
    check((await page.evaluate(() => location.hash)) === '#debut', 'nouveau profil : premier échange proposé');
    await page.click('.kb-exits [data-v=path]'); await page.waitForTimeout(300); await page.evaluate(() => { location.hash = '#home'; }); await page.waitForTimeout(400);
    check(await page.$('[data-act=tab][data-v=review]') !== null, 'accueil affiché après le choix du cours');
    // Ce scénario teste la vue classique des leçons ; le lecteur en séances (pilote) a son propre test : tools/seance.mjs.
    await page.evaluate(() => { KB.P.sxOff = 1; KB.save(); });
    // Accueil = Aventure : une seule action principale (jouer la scène), le Programme et le point de départ en accès secondaire
    check(await page.locator('.adv-resume .adv-play').count() === 1 && await page.locator('.halso [data-v=path]').count() === 1, 'accueil Aventure : prochaine scène évidente, Programme accessible');
    await shot('01-accueil');
    // Étape 1 : point de départ (débutant, test de niveau ou choix de l'unité)
    await page.click('.halso [data-v=start]'); await page.waitForTimeout(400);
    const picks = await page.$$eval('[data-act=startpick]', els => els.map(e => e.dataset.s));
    check(picks.includes('zero') && (picks.includes('test') || picks.includes('units')), 'point de départ : « Je débute » et « J\'ai déjà des bases »');
    if (picks.includes('units')) { await page.click('[data-act=startpick][data-s=units]'); await page.waitForTimeout(400); check((await page.evaluate(() => location.hash)) === '#path', '« J\'ai déjà des bases » sans test : ouvre le parcours'); }
    else { await page.click('[data-act=startpick][data-s=later]'); await page.waitForTimeout(400); }

    await go('path');
    // Écran « Mon parcours » d'avant la PR 47 : niveaux empilés, unités dépliables, Pré-A1 en tête.
    await page.waitForSelector('.lvl-head');
    const beforeNav = await page.evaluate(() => JSON.stringify([KB.P.L, KB.P.srs, KB.P.xp]));
    check(await page.locator('.lvl-head').count() >= 3 && await page.locator('.lvl-head h2').nth(2).innerText().then(x=>/A2/.test(x)), 'parcours : Pré-A1 puis les niveaux, sur une seule page');
    check(await page.locator('.unit#unit-' + (course === 'fr' ? 2001 : 1001)).count() === 1, 'parcours : sas Pré-A1 affiché en tête');
    const ul = page.locator('.unit .uhead').nth(2);
    const wasOpen = await ul.getAttribute('aria-expanded');
    await ul.click(); await page.waitForTimeout(200);
    check(await page.locator('.unit .uhead').nth(2).getAttribute('aria-expanded') !== wasOpen, 'une unité se déplie et se replie');
    check(await page.evaluate(() => JSON.stringify([KB.P.L, KB.P.srs, KB.P.xp])) === beforeNav, 'explorer le parcours ne modifie ni les progrès ni les révisions');
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'parcours sans débordement horizontal');
    await shot('01-parcours');
    const first = await page.$('[data-act=open]');
    check(first !== null, 'parcours : au moins une leçon à ouvrir');
    const id = await first.getAttribute('data-id');
    await first.click(); await page.waitForTimeout(500);
    check((await page.evaluate(() => location.hash)).includes(id), 'leçon ' + id + ' ouverte');
    await shot('02-lecon');
    check(await page.locator('.kbp-steps .sg[aria-current=step]').count() === 1 && await page.locator('.kbp-steps .sg').first().innerText().then(x=>x.trim().length>2), 'leçon : étapes nommées et étape active');
    if (device === 'pc' && (id === 'FA1' || id === 'J1')) {
      check(await page.locator('.kbped-goal').count() === 1, 'objectif concret affiché');
      await page.locator('.segs [data-act=go]').nth(id === 'J1' ? 1 : 0).click();
      check(await page.locator('.kbped-rule .kbped-example').count() === 2, 'règle synthétique et deux exemples sonores');
      const ps = await page.evaluate(id=>id==='FA1'?window.LESSONS[id].steps.length:2,id);
      await page.locator('.segs [data-act=go]').nth(ps).click();
      await page.locator('#qf-pact .kbxin').fill('xyz123');
      await page.locator('#qf-pact [data-op=type]').click();
      check(await page.locator('#qf-pact .fb.ko').count() === 1, 'pratique : réponse erronée signalée');
      const qs = await page.evaluate(id=>window.LESSONS[id].pact,id);
      await page.locator('#qf-pact .kbxin').fill(qs[0][4].a[0]);
      await page.locator('#qf-pact [data-op=type]').click();
      await page.locator('#sheetgo').click();
      for (const token of qs[1][1][0].split(/\s+/)) {
        await page.locator('#qf-pact .chips [data-op=tok]:not([disabled])').filter({hasText: new RegExp('^'+token.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')}).first().click();
      }
      await page.locator('#qf-pact [data-op=build]').click();
      await page.locator('#sheetgo').click();
      check(await page.locator('#qf-pact [data-act=say]').count() === 1, 'pratique : écoute réelle proposée');
      await page.locator('#qf-pact [data-op=pick][data-k="'+qs[2][2]+'"]').click();
      await page.locator('#sheetgo').click();
      check(await page.locator('#qf-pact.done').count() === 1, 'pratique : trois exercices réalisés');
      const state = await page.evaluate(id=>KB.P.L[id],id);
      check(!state.done && state.ans.pact0.ok && state.ans.pact1.ok && state.ans.pact2.ok && !Object.keys(state.ans).some(k=>!k.startsWith('pact')), 'pratique : historique séparé, pas de validation anticipée');
      await page.locator('.segs [data-act=go]').first().click();
    }
    // Les missions pilotes sont libres, pas un nouveau mécanisme de validation.
    if (id === 'FA1' || id === 'J1') {
      const ms = await page.evaluate(id=>id==='FA1'?window.LESSONS[id].steps.length+1:3,id);
      await page.locator('.segs [data-act=go]').nth(ms).click();
      check(await page.locator('.kbp-mission summary').count() === 1, 'mission de production : exemple masqué');
      await page.locator('.kbp-mission summary').click();
      check(await page.locator('.kbp-mission details[open]').count() === 1, 'mission : modèle consultable après essai');
      await page.locator('.segs [data-act=go]').first().click();
    }
    // Un élève peut parcourir librement les étapes, mais ne doit pas obtenir la
    // validation (ni le bonus de 30 XP) en sautant les questions obligatoires.
    if (course === 'id') {
      const xp = await page.evaluate(() => KB.P.xp);
      await page.locator('.segs [data-act=go]').last().click();
      check(await page.$('[data-act=finishto]') === null, 'bilan incomplet : aucune validation directe vers la leçon suivante');
      check(await page.locator('#next').innerText() === 'Reprendre les exercices', 'bilan incomplet : action claire pour reprendre');
      await page.click('#next');
      check(await page.evaluate(() => !KB.P.L[KB.ROUTE.id].done && KB.P.L[KB.ROUTE.id].step === 0), 'bilan incomplet : revient à la compréhension sans valider');
      check(await page.evaluate(() => KB.P.xp) === xp, 'bilan incomplet : aucun XP de fin accordé');
    }
    // Les 3 exercices actifs (saisie, ordre, écoute) sont joués pour de vrai sur PC et dans le Pré-A1 ;
    // ici on les marque réussis pour se concentrer sur le parcours complet de la leçon.
    await page.evaluate(() => { const id = KB.ROUTE.id, L = window.LESSONS[id], st = KB.P.L[id]; (L.pact || []).forEach((_, k) => { if (!(st.ans['pact' + k] && st.ans['pact' + k].ok)) st.ans['pact' + k] = { ok: true, t: [] }; }); });
    // Joue la leçon : bonne réponse quand une question attend, sinon « Suivant ».
    let guard = 0;
    for (; guard < 600; guard++) {
      if (!(await page.evaluate(() => location.hash)).includes(id)) break;
      const hit = await page.evaluate(() => {
        const L = window.LESSONS[decodeURIComponent(location.hash.split('/')[1])];
        const bs = [...document.querySelectorAll('[data-act=ans]:not([disabled])')].filter(b => b.offsetParent);
        for (const b of bs) { const q = L && L[b.dataset.sec] && L[b.dataset.sec][+b.dataset.i]; if (q && q[2] === +b.dataset.k) { b.click(); return 1; } }
        return 0;
      });
      if (hit) { await page.waitForTimeout(40); continue; }
      let clicked = false;
      for (const sel of ['#next', '[data-act=qnext]', '[data-act=know]', '#sheetgo']) {
        const e = await page.$(sel + ':not([disabled])');
        if (e && await e.isVisible()) { await e.click(); await page.waitForTimeout(60); clicked = true; break; }
      }
      if (!clicked) break;
    }
    const st = await db(), prof = Object.values(st.profiles || {}).find(p => p.L && p.L[id]) || {};
    check(!!(prof.L && prof.L[id] && prof.L[id].done), 'leçon ' + id + ' terminée et enregistrée');
    check(Object.keys(prof.srs || {}).length > 0, 'mots de la leçon ajoutés aux révisions');
    await shot('03-fin-lecon');

    // Le français A2 est au format par point de langue (kind « gram ») : ouvrir le bilan sans répondre ne valide rien.
    if (course === 'fr' && device === 'pc') {
      const second = await page.evaluate(() => KB.C.lessonIds.find(id => /^F\d/.test(id) && window.LESSONS[id].level === 'A2'));
      check(!!second && await page.evaluate(id => window.LESSONS[id].kind === 'gram', second), 'français A2 : leçon au format par point de langue');
      await go('l/' + second);
      await page.waitForFunction(id => window.LESSONS[id] && !window.LESSONS[id].stub && !!document.querySelector('.segs [data-act=go]'), second);
      const xp = await page.evaluate(() => KB.P.xp);
      await page.locator('.segs [data-act=go]').last().click();
      check(await page.$('[data-act=finishto]') === null, 'français A2 : bilan incomplet sans validation directe');
      check(await page.evaluate(id => !(KB.P.L[id] && KB.P.L[id].done), second), 'français A2 : leçon non validée');
      check(await page.evaluate(() => KB.P.xp) === xp, 'français A2 : aucun XP de fin accordé');
    }

    for (const [route, label, must] of [['review', 'Réviser', /Ta dose du jour|Ou choisis ce que tu veux travailler/], ['memo', 'Mémo', /Mémo/], ['me', 'Carnet', /Mon carnet|MON CARNET/i], ['map', 'Découvrir', /Découvrir|DÉCOUVRIR/i]]) {
      await go(route);
      check(must.test(await text()), label + ' affiché');
      await shot('04-' + route);
    }
    check(errs.length === 0, 'aucune erreur JavaScript' + (errs.length ? ' (' + errs[0] + ')' : ''));
    results.push({ name, ok: true, steps });
  } catch (e) {
    if (!steps.length || !steps[steps.length - 1].startsWith('✗')) steps.push('✗ ' + e.message);
    if (errs.length) steps.push('  erreurs : ' + errs.slice(0, 3).join(' | '));
    await shot('echec');
    results.push({ name, ok: false, steps });
  } finally { await page.close(); }
}

// Profil ancien (leçons disparues, mots et erreurs orphelins) et adresses inconnues : rien ne doit casser.
async function legacy() {
  const name = 'profil ancien et adresses orphelines', errs = [], steps = [];
  const page = await browser.newPage({ viewport: VIEWPORTS.telephone });
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  page.on('pageerror', e => errs.push('erreur JS : ' + e.message));
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const go = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(500); };
  const shown = () => page.evaluate(() => { const a = document.querySelector('#app'); return !!a && a.innerText.trim().length > 20; });
  try {
    await page.goto(BASE + '/index.html'); await page.waitForTimeout(800);
    await page.click('[data-act=uilang] >> nth=0'); await page.click('[data-act=guest]');
    await page.fill('#wname', 'Ancien'); await page.click('[data-act=wcourse][data-c=fr]'); await page.click('[data-act=wgo]'); await page.waitForTimeout(800);
    // Migration : une leçon remplacée passe sa progression à la nouvelle, une seule fois.
    const mig = await page.evaluate(() => {
      const p = { L: { F5: { done: true, best: 9, passed: true } }, last: 'F5' };
      const a = KB.migrateProfile(p, 'fr', { F5: 'FA2' }), b = KB.migrateProfile(p, 'fr', { F5: 'FA2' });
      return { a, b, done: !!p.L.FA2.done, best: p.L.FA2.best, last: p.last, kept: !!p.L.F5 };
    });
    check(mig.a && !mig.b && mig.done && mig.best === 9 && mig.last === 'FA2' && mig.kept, 'migration ancienne → nouvelle leçon (progression reportée, ancienne gardée, une seule fois)');
    // Profil avec traces de leçons qui n'existent plus
    await page.evaluate(() => { const P = KB.P; P.L.F5 = { done: true, best: 9, passed: true }; P.srs['F5#1'] = { b: 2, d: '2020-01-01', n: 3, x: 0 }; P.mist.push('E|F5|bilan|0'); P.last = 'F5'; P.xp = 120; KB.save(); });
    await page.reload(); await page.waitForTimeout(900);
    check(await shown(), 'accueil affiché avec un profil contenant des leçons disparues');
    for (const [h, label] of [['review', 'Réviser'], ['me', 'Carnet'], ['l/F5', 'adresse d\'une leçon disparue'], ['placement', 'test de niveau absent (français)'], ['nimportequoi', 'adresse inconnue']]) {
      await go(h); check(await shown(), label + ' : un écran s\'affiche');
    }
    check((await page.evaluate(() => location.hash)) !== '#placement', 'test de niveau absent : renvoi vers le parcours');
    check(errs.length === 0, 'aucune erreur JavaScript' + (errs.length ? ' (' + errs[0] + ')' : ''));
    results.push({ name, ok: true, steps });
  } catch (e) {
    if (!steps.length || !steps[steps.length - 1].startsWith('✗')) steps.push('✗ ' + e.message);
    if (errs.length) steps.push('  erreurs : ' + errs.slice(0, 3).join(' | '));
    results.push({ name, ok: false, steps });
  } finally { await page.close(); }
}

// Six types d'exercices, bilan d'unité et personnage de l'élève (lot 3), sur une copie de FA1 modifiée dans la page.
// Questions de démonstration reprises de FA1 (contenu vérifié) : elles ne sont pas livrées aux élèves.
const DEMO = [
  "9 h, à la boulangerie : « ___, madame. »|Bonjour|Bonsoir~Bonsoir is for the evening, after about 6 pm.|Salut~Salut is for friends, not in a shop.§In the morning, in a shop: Bonjour, madame.",
  "T:Je ___ Hugo.|m'appelle|t'appelles~T'appelles goes with tu.§Je m'appelle + name.",
  "X:Write it for a woman: Enchanté.|Enchantée.§A woman writes enchantée.",
  "R:Put the words in order: What's your name? (casual)|Tu t'appelles comment ?",
  "A:Match.|bonjour=hello|merci=thank you|au revoir=goodbye",
  "E:What do you hear?>>Bonsoir, monsieur.|Bonsoir, monsieur.|Bonjour, monsieur.|Bonsoir, madame."];
async function exercices() {
  const name = 'exercices variés, bilan et personnage (français, téléphone)', errs = [], steps = [];
  const page = await browser.newPage({ viewport: VIEWPORTS.telephone });
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  page.on('pageerror', e => errs.push('erreur JS : ' + e.message));
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const go = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(500); };
  const text = () => page.innerText('#app');
  const shot = async n => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `exercices-${n}.png`) }); };
  const clickText = async (sel, t) => { const ok = await page.evaluate(([sel, t]) => { const b = [...document.querySelectorAll(sel)].find(x => x.innerText.trim() === t && !x.disabled); if (b) b.click(); return !!b; }, [sel, t]); await page.waitForTimeout(80); return ok; };
  const next = async () => { await page.click('#sheetgo'); await page.waitForTimeout(150); };
  try {
    await page.goto(BASE + '/index.html'); await page.waitForTimeout(800);
    await page.click('[data-act=uilang] >> nth=0'); await page.click('[data-act=guest]');
    await page.fill('#wname', 'Test'); await page.click('[data-act=wcourse][data-c=fr]'); await page.click('[data-act=wgo]'); await page.waitForTimeout(800);
    await page.evaluate(() => { KB.P.sxOff = 1; KB.save(); }); // vue classique : le lecteur en séances est testé par seance.mjs
    await go('l/FA1');
    check(await page.evaluate(() => !!(window.LESSONS.FA1 && window.LESSONS.FA1.steps)), 'leçon FA1 chargée');
    await page.evaluate(D => { window.LESSONS.FA1.x0 = D.map(KBX.parse); }, DEMO);
    await page.click('#next'); await page.waitForTimeout(300);
    // 1. QCM avec explication propre à la mauvaise réponse
    await clickText('[data-act=kbx][data-op=pick]', 'Bonsoir');
    check(/Bonsoir is for the evening/.test(await text()), 'QCM : la mauvaise réponse affiche sa propre explication');
    await clickText('[data-act=kbx][data-op=pick]', 'Bonjour'); await next();
    // 2. Texte à trous tapé (apostrophe typographique et majuscule tolérées)
    await page.fill('.kbxin', 'T’appelles'); await page.click('[data-op=type]'); await page.waitForTimeout(100);
    check(/T'appelles goes with tu/.test(await text()), 'saisie : erreur prévue expliquée');
    await page.fill('.kbxin', 'M’appelle'); await page.click('[data-op=type]'); await page.waitForTimeout(150);
    check(await page.$('#sheetgo') !== null, 'saisie : « M’appelle » accepté (majuscule, apostrophe)');
    await shot('01-saisie'); await next();
    // 3. Transformation, accent oublié : accepté et signalé
    await page.fill('.kbxin', 'enchantee'); await page.click('[data-op=type]'); await page.waitForTimeout(150);
    check(/Attention à l'accent/.test(await page.innerText('body')), 'transformation : accent oublié accepté mais signalé');
    await shot('02-accent'); await next();
    // 4. Phrase à reconstruire
    for (const w of ['Tu', "t'appelles", 'comment', '?']) await clickText('[data-op=tok]', w);
    await page.click('[data-op=build]'); await page.waitForTimeout(150);
    check(await page.$('#sheetgo') !== null, 'phrase à reconstruire : ordre juste accepté');
    await next();
    // 5. Association (une erreur, puis les bonnes paires)
    await clickText('[data-op=left]', 'bonjour'); await clickText('[data-op=right]', 'thank you');
    check(/Pas tout à fait/.test(await text()), 'association : mauvaise paire signalée');
    await shot('03-association');
    for (const [l, r] of [['bonjour', 'hello'], ['merci', 'thank you'], ['au revoir', 'goodbye']]) { await clickText('[data-op=left]', l); await clickText('[data-op=right]', r); }
    check(await page.$('#sheetgo') !== null, 'association : toutes les paires trouvées');
    await next();
    // 6. Écoute
    check(await page.$('[data-act=say][data-t="Bonsoir, monsieur."]') !== null, 'écoute : bouton Écouter présent');
    await clickText('[data-op=pick]', 'Bonsoir, monsieur.'); await next();
    const st = await page.evaluate(() => { const L = KB.P.L.FA1; return { a: L.ans, mist: KB.P.mist.slice() }; });
    check(st.a.x00.t.length === 1 && st.a.x01.t.length === 1 && st.a.x02.t.length === 0 && st.a.x04.t.length === 1, 'erreurs comptées au premier essai seulement');
    check(['L|FA1|x0|0', 'L|FA1|x0|1', 'L|FA1|x0|4'].every(r => st.mist.includes(r)), 'erreurs envoyées dans Réviser > Mes erreurs');
    // Mes erreurs : rejouer une question tapée et une association
    await page.evaluate(() => { KB.P.mist = ['L|FA1|x0|1', 'L|FA1|x0|4']; });
    await go('review'); await page.click('[data-rv=tile][data-k=mist]'); await page.waitForTimeout(300);
    for (let k = 0; k < 2; k++) {
      if (await page.$('.kbxin')) { await page.fill('.kbxin', "m'appelle"); await page.click('[data-op=type]'); }
      else for (const [l, r] of [['bonjour', 'hello'], ['merci', 'thank you'], ['au revoir', 'goodbye']]) { await clickText('[data-op=left]', l); await clickText('[data-op=right]', r); }
      await page.waitForTimeout(150);
      check(/Oui\s!|Yes!|Betul!/.test(await text()), 'Mes erreurs : question ' + (k + 1) + ' rejouée avec le bon type d\'exercice');
      await page.click('[data-rv=next]'); await page.waitForTimeout(150);
    }
    check((await page.evaluate(() => KB.P.mist.length)) === 0, 'Mes erreurs : questions corrigées retirées');
    // Personnage : sans compagnon, Ayu (héroïne de l'aventure française) au féminin ; avec une compagne, son prénom au féminin
    await go('l/FA1'); await page.evaluate(() => { KB.P.L.FA1.step = 4; }); await go('path'); await go('l/FA1');
    let t = await text();
    check(/Je m'appelle Ayu/.test(t) && /la nouvelle colocataire/.test(t), 'histoire sans compagnon : « Ayu », accord au féminin');
    await page.evaluate(() => { KB.P.hero = { n: 'Maya', g: 'f', s: 0, c: '#c0392b' }; }); await go('path'); await go('l/FA1');
    t = await text();
    check(/Je m'appelle Maya/.test(t) && /la nouvelle colocataire/.test(t) && !/Ayu|Lucas/.test(t), 'histoire avec compagne : « Maya », accord au féminin');
    // Bilan d'unité : 4 questions, 3 justes = 75 % (réussi à 70 %), détail par point et compétence
    await page.evaluate(() => KBX.bilan({ id: 'BDEMO', unit: 201, scope: 'unit', title: 'Bilan démo', qs: [
      ['fr.saluer', 'langue', '20 h, au restaurant : « ___, monsieur. »|Bonsoir|Bonjour|Salut'],
      ['fr.saluer', 'oral', 'E:What do you hear?>>Bonjour, madame.|Bonjour, madame.|Bonsoir, madame.'],
      ['fr.tu-vous', 'langue', 'Avec un policier :|vous|tu'],
      ['fr.tu-vous', 'ecrire', 'T:Vous ___ comment ?|vous appelez|t\'appelles']] }));
    await go('l/BDEMO');
    t = await text();
    check(/Bilan démo/.test(t) && /4 questions/.test(t) && /70 %/.test(t) && /Comprendre à l'oral/.test(t), 'bilan : présentation (4 questions, seuil 70 %, compétences)');
    await page.click('#next'); await page.waitForTimeout(200);
    await clickText('.opt', 'Bonsoir'); await next();
    await clickText('.opt', 'Bonsoir, madame.'); await clickText('.opt', 'Bonjour, madame.'); await next();
    await clickText('.opt', 'vous'); await next();
    await page.fill('.kbxin', 'vous appelez'); await page.click('[data-op=type]'); await page.waitForTimeout(100); await next();
    t = await text();
    check(/3 \/ 4/.test(t) && /Par compétence/.test(t) && /Saluer et prendre congé/.test(t) && /Tu ou vous/.test(t), 'bilan : score 3/4 et détail par compétence et par point de langue');
    await shot('04-bilan');
    await page.click('#next'); await page.waitForTimeout(300);
    check(await page.evaluate(() => !!(KB.P.L.BDEMO && KB.P.L.BDEMO.done)), 'bilan réussi enregistré');
    check(errs.length === 0, 'aucune erreur JavaScript' + (errs.length ? ' (' + errs[0] + ')' : ''));
    results.push({ name, ok: true, steps });
  } catch (e) {
    if (!steps.length || !steps[steps.length - 1].startsWith('✗')) steps.push('✗ ' + e.message);
    if (errs.length) steps.push('  erreurs : ' + errs.slice(0, 3).join(' | '));
    await shot('echec');
    results.push({ name, ok: false, steps });
  } finally { await page.close(); }
}

// Progression (sprint bêta, lot A) : vue / terminée / maîtrisée, mots en révision à l'achèvement,
// XP une seule fois par question, sauvegarde séparée par langue apprise.
async function progression() {
  const name = 'progression : états, XP, révisions, une sauvegarde par langue', errs = [], steps = [];
  const page = await browser.newPage({ viewport: VIEWPORTS.telephone });
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  page.on('pageerror', e => errs.push('erreur JS : ' + e.message));
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const go = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(500); };
  const P = f => page.evaluate(f);
  // changer de langue apprise peut recharger la page (un seul pays en mémoire)
  const switchTo = async c => { await page.evaluate(c => { setTimeout(() => KB.switchCourse(c), 0); }, c); await page.waitForTimeout(2500); await page.waitForFunction(c => window.KB && KB.P && KB.P.course === c && KB.C && KB.C.code === c, c); };
  try {
    await page.goto(BASE + '/index.html'); await page.waitForTimeout(800);
    await page.click('[data-act=uilang] >> nth=0'); await page.click('[data-act=guest]');
    await page.fill('#wname', 'Prog'); await page.click('[data-act=wcourse][data-c=fr]'); await page.click('[data-act=wgo]'); await page.waitForTimeout(800);
    await page.evaluate(() => { KB.P.sxOff = 1; KB.save(); }); // vue classique : le lecteur en séances est testé par seance.mjs
    await go('l/FA1'); await page.waitForFunction(() => window.LESSONS.FA1 && !window.LESSONS.FA1.stub);
    check(await P(() => KB.lessonState('FA1')) === 'new', 'leçon jamais ouverte : état « nouvelle »');
    check(await P(() => !Object.keys(KB.P.srs).some(k => k.startsWith('FA1#'))), 'ouvrir une leçon n\'ajoute aucun mot à Réviser');
    await page.click('#next'); await page.waitForTimeout(300);
    const xp0 = await P(() => KB.P.xp);
    await P(() => { const q = window.LESSONS.FA1.x0[0]; document.querySelector('[data-act=ans][data-sec=x0][data-i="0"][data-k="' + q[2] + '"]').click(); });
    await page.waitForTimeout(150);
    const xp1 = await P(() => KB.P.xp);
    check(xp1 === xp0 + 10, 'bonne réponse du premier coup : +10 XP');
    check(await P(() => KB.lessonState('FA1')) === 'seen', 'leçon parcourue : état « en cours »');
    await P(() => { const st = KB.P.L.FA1; delete st.ans.x00; st.qi.x0 = 0; st.sheet = null; KB.render(); });
    await page.waitForTimeout(150);
    await P(() => { const q = window.LESSONS.FA1.x0[0]; document.querySelector('[data-act=ans][data-sec=x0][data-i="0"][data-k="' + q[2] + '"]').click(); });
    await page.waitForTimeout(150);
    check(await P(() => KB.P.xp) === xp1, 'même question rejouée : aucun XP en plus');
    // Bilan vu mais pas fait : pas d'achèvement
    await P(() => { KB.P.L.FA1.sheet = null; KB.P.L.FA1.step = 5; KB.render(); }); await page.waitForTimeout(200);
    await P(() => document.getElementById('next').click()); await page.waitForTimeout(200);
    check(await P(() => !KB.P.L.FA1.done && KB.lessonState('FA1') === 'seen'), 'écran de bilan atteint sans y répondre : leçon non terminée');
    // Bilan réussi à 7/9 environ (≥ 80 % requis par la leçon) : terminée, maîtrisée selon le score
    await P(() => { const L = window.LESSONS.FA1, st = KB.P.L.FA1, n = L.bilan.length; (L.pact || []).forEach((_, i) => { st.ans['pact' + i] = { t: [], ok: true }; }); L.bilan.forEach((q, i) => { st.ans['bilan' + i] = { t: i < 1 ? [9] : [], ok: true }; }); st.qi = st.qi || {}; st.qi.bilan = n; st.step = 5; st.sheet = null; KB.render(); });
    await page.waitForTimeout(150); await P(() => document.getElementById('next').click()); await page.waitForTimeout(400);
    const r = await P(() => { const st = KB.P.L.FA1, n = window.LESSONS.FA1.bilan.length; return { done: !!st.done, pct: st.pct, exp: Math.round(100 * (n - 1) / n), state: KB.lessonState('FA1'), srs: Object.keys(KB.P.srs).filter(k => k.startsWith('FA1#')).length, words: window.LESSONS.FA1.words.length }; });
    check(r.done && r.pct === r.exp, 'bilan réussi : leçon terminée, score du premier coup enregistré (' + r.pct + ' %)');
    check(r.state === 'done', 'bilan réussi le jour même : leçon validée, pas encore « sans aide » (il faut la réussir un autre jour)');
    check(r.srs === r.words, 'mots ajoutés à Réviser à l\'achèvement (' + r.srs + ')');
    await go('bilan');
    check(/validée/.test(await page.innerText('#app')) && /sans aide/.test(await page.innerText('#app')), 'Mes progrès : leçons validées et réutilisées sans aide affichées');
    // Une sauvegarde par langue : l'indonésien démarre vierge, le français garde sa progression
    await switchTo('id');
    const idp = await P(() => ({ course: KB.P.course, fa1: !!KB.P.L.FA1, xp: KB.P.xp, n: Object.keys(KB.DB.profiles).length }));
    check(idp.course === 'id' && !idp.fa1 && idp.xp === 0 && idp.n === 2, 'changement de langue : profil indonésien séparé, sans la progression du français');
    await P(() => { KB.P.L.J1 = { done: true, pct: 90 }; KB.save(); });
    // Révision de fin d'unité (J7) = bilan : sous 70 % du premier coup, l'unité n'est pas validée (pas de tampon)
    await go('l/J7'); await page.waitForFunction(() => window.LESSONS.J7 && !window.LESSONS.J7.stub);
    const fill = ok1 => page.evaluate(ok1 => { const L = window.LESSONS.J7, st = KB.P.L.J7; ['comp', 'quiz', 'pact'].forEach(s => (L[s] || []).forEach((_, i) => { st.ans[s + i] = { ok: true, t: s === 'quiz' && i >= ok1 ? [9] : [] }; })); st.step = 4; st.sheet = null; KB.render(); }, ok1);
    const nq = await P(() => window.LESSONS.J7.quiz.length);
    await fill(Math.ceil(0.7 * nq) - 1); await page.waitForTimeout(200);
    const xpr = await P(() => KB.P.xp);
    await P(() => document.getElementById('next').click()); await page.waitForTimeout(300);
    check(await page.evaluate(xpr => !KB.P.L.J7.done && KB.P.xp === xpr && Object.keys(KB.P.L.J7.ans).filter(k => k.startsWith('quiz')).length === 0, xpr), 'révision d\'unité sous 70 % : non validée, exercices à refaire, pas d\'XP');
    await fill(nq); await page.waitForTimeout(200);
    await P(() => document.getElementById('next').click()); await page.waitForTimeout(300);
    check(await P(() => !!KB.P.L.J7.done), 'révision d\'unité à 70 % ou plus : validée');
    await switchTo('fr');
    const frp = await P(() => ({ course: KB.P.course, fa1: !!(KB.P.L.FA1 && KB.P.L.FA1.done), j1: !!KB.P.L.J1, xp: KB.P.xp }));
    check(frp.course === 'fr' && frp.fa1 && !frp.j1 && frp.xp > 0, 'retour au français : progression et XP retrouvés, rien de l\'indonésien');
    await page.reload(); await page.waitForTimeout(900);
    check(await P(() => KB.P.course === 'fr' && !!KB.P.L.FA1.done && Object.values(KB.DB.profiles).some(p => p.course === 'id' && p.L.J1 && p.L.J1.done)), 'après rechargement : les deux sauvegardes sont intactes');
    check(errs.length === 0, 'aucune erreur JavaScript' + (errs.length ? ' (' + errs[0] + ')' : ''));
    results.push({ name, ok: true, steps });
  } catch (e) {
    if (!steps.length || !steps[steps.length - 1].startsWith('✗')) steps.push('✗ ' + e.message);
    if (errs.length) steps.push('  erreurs : ' + errs.slice(0, 3).join(' | '));
    results.push({ name, ok: false, steps });
  } finally { await page.close(); }
}

async function frenchIndonesian() {
  const name='français · interface indonésienne · unité 1',steps=[],errs=[];
  const page=await browser.newPage({viewport:VIEWPORTS.telephone});
  page.on('pageerror',e=>errs.push(e.message));
  await page.route(u=>!u.href.startsWith(BASE),r=>r.abort());
  const check=(ok,what)=>{steps.push((ok?'✓ ':'✗ ')+what);if(!ok)throw new Error(what);};
  try{
    await page.goto(BASE+'/index.html');
    await page.click('[data-act=uilang][data-l=id]');
    await page.click('[data-act=guest]');
    await page.fill('#wname','Test');
    await page.click('[data-act=wcourse][data-c=fr]');
    await page.click('[data-act=wgo]');
    await page.click('.kb-exits [data-v=path]');await page.evaluate(() => { location.hash = '#home'; }); // premier échange passé
    await page.waitForSelector('.adv-resume');
    await page.evaluate(() => { KB.P.sxOff = 1; KB.save(); }); // vue classique : le lecteur en séances est testé par seance.mjs
    for(const id of ['FA1','FA2','FA3','FA4','FA5','FA6']){
      await page.evaluate(id=>{location.hash='l/'+id;},id);
      await page.waitForFunction(id=>window.KB?.ROUTE.id===id&&!window.LESSONS[id]?.stub&&document.querySelector('.kbped-goal'),id);
      check(await page.locator('.kbped-goal').innerText().then(x=>x.includes('Tujuan belajar')),id+' : objectifs en indonésien');
      check(await page.evaluate(id=>!!window.LESSONS[id].kbId,id),id+' : contenu historique traduit et protégé');
      await page.locator('.segs [data-act=go]').nth(1).click();
      check(await page.locator('.grule').count()>0,id+' : règle de grammaire accessible');
      const ms=await page.evaluate(id=>window.LESSONS[id].steps.length+1,id);
      await page.locator('.segs [data-act=go]').nth(ms).click();
      check(await page.locator('.kbp-mission summary').count()===1,id+' : mission avec modèle masqué');
    }
    check(!errs.length,'aucune erreur JS : '+errs.join('; '));
    results.push({name,ok:true,steps});
  }catch(e){steps.push('✗ '+e.message);results.push({name,ok:false,steps});}
  finally{await page.close();}
}

async function prePassport(course) {
  const name=course+' · Pré-A1, passeport et carte',steps=[],errs=[];
  const page=await browser.newPage({viewport:VIEWPORTS.telephone});
  page.on('pageerror',e=>errs.push(e.message));
  await page.route(u=>!u.href.startsWith(BASE),r=>r.abort());
  const check=(ok,what)=>{steps.push((ok?'✓ ':'✗ ')+what);if(!ok)throw new Error(what);};
  const go=async h=>{await page.evaluate(h=>location.hash=h,h);await page.waitForTimeout(300);};
  const id=course==='fr'?'PF1':'PI1',first=course==='fr'?'FA1':'J1';
  try {
    await page.goto(BASE+'/index.html');
    await page.click('[data-act=uilang][data-l=fr]');
    await page.click('[data-act=guest]');
    await page.fill('#wname','Test voyage');
    await page.click('[data-act=wcourse][data-c='+course+']');
    await page.click('[data-act=wgo]');
    await page.click('.kb-exits [data-v=path]');await page.evaluate(() => { location.hash = '#home'; }); // premier échange passé
    await page.waitForSelector('.adv-resume');
    await go('path');
    check(await page.locator('.lesson[data-id='+first+']').count()===1,'ancien parcours A1 reste le point de départ');
    const preN=course==='fr'?2001:1001;
    await page.click('[data-act=unit][data-n="'+preN+'"]');
    check(await page.locator('#unit-'+preN+' .lesson').count()===5,'Pré-A1 : cinq leçons disponibles');
    await page.click('#unit-'+preN+' .lesson[data-id='+id+']');
    await page.waitForSelector('.kbped-goal');
    check(await page.locator('.segs .sg').count()===4,'Pré-A1 : quatre étapes');
    await page.locator('.segs .sg').last().click();
    const xp=await page.evaluate(()=>KB.P.xp);
    await page.click('#next');
    check(await page.locator('#qf-pact').count()===1&&await page.evaluate(id=>!KB.P.L[id].done&&KB.P.L[id].step===2,id),'impossible de valider sans les exercices');
    check(await page.evaluate(()=>KB.P.xp)===xp,'pas de bonus sans validation');
    await page.locator('.segs .sg').nth(1).click();
    check(await page.locator('.kbped-rule [data-act=say]').count()>=5,'audio de cours et alphabet accessible');
    await page.locator('.segs .sg').nth(2).click();
    const qs=await page.evaluate(id=>window.LESSONS[id].pact,id);
    await page.locator('#qf-pact .kbxin').fill(qs[0][4].a[0]);
    await page.locator('#qf-pact [data-op=type]').click();
    await page.click('#sheetgo');
    for(const token of qs[1][1][0].split(/\s+/)){
      const candidates=page.locator('#qf-pact .chips [data-op=tok]:not([disabled])');
      const escaped=token.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      await candidates.filter({hasText:new RegExp('^'+escaped+'$')}).first().click();
    }
    await page.locator('#qf-pact [data-op=build]').click();
    await page.click('#sheetgo');
    await page.locator('#qf-pact [data-op=pick][data-k="'+qs[2][2]+'"]').click();
    await page.click('#sheetgo');
    await page.click('#next');
    check(await page.locator('.kbp-mission summary').count()===1,'mission libre avec solution masquée');
    await page.click('#next');
    await page.waitForTimeout(400);
    check(await page.evaluate(id=>KB.P.L[id].done,id),'validation enregistrée');
    await go('path');await page.waitForSelector('#unit-'+preN+'.open');
    check(await page.locator('#unit-'+preN+' .lesson[data-id='+id+']').getAttribute('class').then(x=>x.includes('done')),'progression Pré-A1 affichée');
    check(await page.locator('#unit-'+preN+' .lesson.cur').first().getAttribute('data-id').then(x=>x===id.slice(0,-1)+'2'),'prochaine leçon Pré-A1 recommandée');
    await go('bilan');
    check(await page.locator('.kb-trip-pre').innerText().then(x=>x.includes('1/5')),'Mes progrès : préparation séparée du passeport');
    check(await page.locator('.kb-trip [role=progressbar]').getAttribute('aria-valuenow')==='0','Pré-A1 ne crée pas de ville fictive');
    await page.click('[data-act=trippre]');
    await page.waitForTimeout(200);
    check(await page.locator('#unit-'+preN+'.open').count()===1,'lien Mes progrès → Pré-A1');
    // Simule une unité déjà accomplie par un ancien profil : pas de nouvelle donnée de progression.
    await page.evaluate(first=>{const u=window.LESSONS[first].unit;for(const L of Object.values(window.LESSONS))if(L.unit===u)KB.P.L[L.id]={done:true};},first);
    await go('bilan');
    check(await page.locator('.kb-trip [role=progressbar]').getAttribute('aria-valuenow')==='1','ancien profil : tampon dérivé des validations');
    check(await page.locator('.kb-stamp').count()===1,'tampon lié à une région');
    await page.locator('.kb-stamp').click();
    await page.waitForSelector('.kb-prov-steps');
    check(await page.locator('.kb-prov-steps').innerText().then(x=>x.includes('Tampon obtenu')),'tampon → région → unité');
    await go('map');
    check(await page.locator('.jmap .pv.earned').count()>=1,'carte : région validée mise en évidence');
    check(await page.locator('.jmap .pv.been').count()===0,'aucune visite réelle déclarée automatiquement');
    check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'carte sans débordement');
    if(SHOTS)await page.screenshot({path:path.join(SHOTS,course+'-passeport-carte.png')});
    check(!errs.length,'aucune erreur JS : '+errs.join('; '));
    results.push({name,ok:true,steps});
  }catch(e){steps.push('✗ '+e.message);if(errs.length)steps.push(errs.join('; '));results.push({name,ok:false,steps});}
  finally{await page.close();}
}

// Carte de Découvrir : une couleur par zone, fenêtre de région, fiches région et capitale, toutes les régions couvertes.
async function carte(course, device) {
  const name = course + ' · carte interactive · ' + device, steps = [], errs = [], tel = device === 'telephone';
  const page = await browser.newPage({ viewport: VIEWPORTS[device], hasTouch: tel });
  page.on('pageerror', e => errs.push(e.message));
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const shot = async n => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${course}-${device}-carte-${n}.png`) }); };
  const [K, Z, CAP] = course === 'id' ? ['ID-BA', 'nusa', 'Denpasar'] : ['FR-BRE', 'ouest', 'Rennes'];
  const fill = k => page.evaluate(k => getComputedStyle(document.querySelector('#imap .pv[data-k="' + k + '"]')).fill, k);
  /* point réellement à l'intérieur de la région, à l'écran */
  const at = k => page.evaluate(k => { const e = document.querySelector('#imap .pv[data-k="' + k + '"]'), r = e.getBoundingClientRect();
    const c = []; for (let i = 1; i < 24; i++) for (let j = 1; j < 24; j++) c.push([Math.hypot(i - 12, j - 12), r.left + r.width * i / 24, r.top + r.height * j / 24]);
    for (const [, x, y] of c.sort((a, b) => a[0] - b[0])) if (document.elementFromPoint(x, y) === e) return [x, y]; return null; }, k);
  const tap = async k => { const p = await at(k); check(!!p, k + ' : visible et touchable'); if (tel) await page.touchscreen.tap(...p); else await page.mouse.click(...p); await page.waitForTimeout(1100); };
  try {
    await page.goto(BASE + '/index.html');
    await page.click('[data-act=uilang] >> nth=0'); await page.click('[data-act=guest]'); await page.fill('#wname', 'Test');
    await page.click(`[data-act=wcourse][data-c=${course}]`); await page.click('[data-act=wgo]'); await page.waitForTimeout(700);
    await page.evaluate(() => { location.hash = 'map'; }); await page.waitForSelector('#imap .pv'); await page.waitForTimeout(700);
    const cover = await page.evaluate(() => ({ manque: GEO.p.filter(p => !SCENES.art[SCENES.of[p.k]]).map(p => p.k), sansCapitale: GEO.p.filter(p => !CITIES.some(c => c.k === p.k && c.n === PROV[p.k].cap)).map(p => p.k), traces: document.querySelectorAll('#imap .pv').length, total: GEO.p.length }));
    check(cover.traces === cover.total, 'toutes les régions sont sur la carte (' + cover.total + ')');
    check(!cover.manque.length, 'chaque région a sa scène ' + cover.manque);
    if (course === 'id') check(!cover.sansCapitale.length, 'chaque province a la fiche de sa capitale ' + cover.sansCapitale);
    check(await page.locator('.mp, .mclu, .mleg, [data-act=pins]').count() === 0, 'ni points ni légende sur la carte');
    check(await page.evaluate(() => new Set(Object.values(SCENES.of)).size === GEO.p.length), 'un dessin propre à chaque région');
    check(await page.evaluate(() => { const c = [...document.querySelectorAll('#imap .ig')].map(g => getComputedStyle(g.querySelector('.pv')).fill); return new Set(c).size === ISLANDS.length; }), 'une couleur par zone, sans survol');
    await shot('1-repos');
    const rest = await fill(K);
    if (!tel) { const p = await at(K); await page.mouse.move(...p); await page.waitForTimeout(450); check(await fill(K) !== rest, 'la région survolée ressort'); check(await page.locator('#mtip').isVisible(), 'nom de la région au survol'); await shot('2-survol');
      await page.mouse.move(5, 5); await page.waitForTimeout(450); check(await fill(K) === rest, 'la région reprend sa couleur'); }
    await tap(K);
    if (tel) { check(await page.locator('.ig.on').getAttribute('data-z') === Z, 'premier toucher : la zone s\'ouvre'); check(await fill(K) === rest, 'la zone ouverte garde sa couleur'); await shot('2-zone'); await tap(K); }
    const pop = page.locator('.mpop:visible'); check(await pop.count() === 1 && await pop.locator('.scn').count() === 1, 'fenêtre de région avec sa scène');
    await shot('3-fenetre');
    await pop.locator('[data-act=been]').click(); await page.waitForTimeout(300);
    check(await page.locator('#imap .pv.been').count() === 1, 'région marquée visitée depuis la fenêtre');
    await page.locator('.mpop:visible [data-act=mpclose]').click(); await page.waitForTimeout(700); check(await page.locator('.mpop:visible').count() === 0, 'la fenêtre se ferme');
    await tap(K); await page.locator('.mpop:visible [data-act=city]').click(); await page.waitForTimeout(600);
    check((await page.locator('h1').innerText()) === CAP && await page.locator('.mpop').count() === 0, 'fenêtre → fiche de la capitale'); await shot('4-capitale');
    await page.locator('.rhero [data-act=openprov]').click(); await page.waitForTimeout(600);
    check(await page.locator('.rhero .scn').count() === 1 && await page.locator('.rhero [data-act=city]').count() === 1, 'fiche région illustrée avec sa capitale'); await shot('5-region');
    if (course === 'id') check(await page.locator('.pinl').count() === await page.evaluate(k => MYMAP.pins.filter(x => x.k === k && !x.cat).length, K) && await page.evaluate(() => MYMAP.pins.every(x => PROV[x.k])), 'les lieux des anciens points sont dans la fiche région');
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'sans débordement');
    await page.locator('.rhero [data-act=onmap]').click(); await page.waitForTimeout(900);
    check(await page.locator('.mpop:visible').count() === 1, 'fiche région → carte');
    /* chaque région ouvre sa propre fiche, depuis sa fenêtre */
    const faux = await page.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = [];
      for (const { k } of GEO.p) { location.hash = 'map'; await w(60); const c = () => document.querySelector('#imap .pv[data-k="' + k + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })), b = () => document.querySelector('.mpop:not([hidden]) [data-act=openprov][data-k="' + k + '"]');
        c(); if (!b()) c(); if (b()) b().click(); await w(40); const h = document.querySelector('.rhero h1'); if (!h || h.textContent !== PROV[k].n) out.push(k); } return out; });
    check(!faux.length, 'chaque région mène à sa propre fiche ' + faux);
    const suite = await page.evaluate(() => { const L = ISLANDS.flatMap(i => i[2]); return PROV[L[(L.indexOf(location.hash.slice(3)) + 1) % L.length]].n; });
    await page.locator('.rnb.nx').click(); await page.waitForTimeout(300); check((await page.locator('h1').innerText()) === suite, 'région suivante');
    await page.evaluate(() => { location.hash = 'search'; }); await page.waitForTimeout(400);
    check(await page.locator('.mpop').count() === 0, 'la fenêtre disparaît en quittant la carte');
    check(!errs.length, 'aucune erreur JS : ' + errs.join('; '));
    results.push({ name, ok: true, steps });
  } catch (e) { steps.push('✗ ' + e.message); if (errs.length) steps.push(errs.join('; ')); await shot('echec'); results.push({ name, ok: false, steps }); }
  finally { await page.close(); }
}

// Mémo : tous les thèmes et toutes les fiches, un seul volet ouvert, recherche, fiche gardée, lien direct ; aucune progression touchée.
async function memo(course, device, ui = 0) {
  const name = 'Mémo ' + course + ' · ' + device + ['', ' · anglais', ' · indonésien'][ui], errs = [], steps = [];
  const page = await browser.newPage({ viewport: VIEWPORTS[device] });
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  page.on('pageerror', e => errs.push('erreur JS : ' + e.message));
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const shot = async n => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `memo-${course}-${device}-${ui}-${n}.png`) }); };
  const ready = () => page.waitForFunction(() => document.querySelector('.mm') && !document.querySelector('.mm [role=status]'));
  const open = async id => { await page.evaluate(id => KB.go(id ? { v: 'memo', id } : 'memo'), id); await ready(); };
  try {
    await page.goto(BASE + '/index.html');
    await page.click('[data-act=uilang] >> nth=' + ui);
    await page.click('[data-act=guest]');
    await page.fill('#wname', 'Test'); await page.click(`[data-act=wcourse][data-c=${course}]`);
    await page.click('[data-act=wgo]');
    // état réel plutôt qu'un délai fixe : le cours est chargé et l'accueil affiché (machine de CI plus lente)
    await page.waitForFunction(c => window.KB && KB.P && KB.C && KB.C.code === c && window.MEMO && window.POINTS && POINTS[c] && document.querySelector('[data-act=tab][data-v=memo]'), course);
    const prog = () => page.evaluate(() => JSON.stringify([KB.P.L, KB.P.srs, KB.P.xp]));
    const before = await prog();
    await open(); await shot('00-accueil');
    if (device !== 'pc') check(await page.locator('.mm-tile').count() === 6 && await page.evaluate(() => document.querySelector('.mm-tiles').getBoundingClientRect().bottom <= innerHeight + 60), 'accueil : six thèmes sur un écran');
    const themes = await page.evaluate(c => MEMO[c].themes.map(t => [t[0], t[3].length]), course);
    for (const [id, n] of themes) {
      await open(id);
      const special = ['affixes', 'conjugaison', 'mots'].includes(id);
      if (device === 'pc' && !special) {
        check(await page.locator('.mm-two .mm-it').count() === n, id + ' : ' + n + ' fiches');
        for (let i = 0; i < n; i++) { await page.locator('.mm-two .mm-it').nth(i).click(); if ((await page.locator('.mm-sheet').innerText()).length < 60) check(false, id + ' : fiche ' + (i + 1) + ' vide'); }
      } else if (id !== 'affixes') {
        check(await page.locator('.mm-acc').count() === n, id + ' : ' + n + ' fiches');
        const bad = await page.evaluate(() => [...document.querySelectorAll('.mm-acc')].filter(d => d.querySelector('.mm-body').textContent.length < 60).map(d => d.dataset.p));
        check(!bad.length, id + ' : aucune fiche vide' + bad);
      }
      check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), id + ' : sans débordement');
      await shot(id);
      if (course === 'id' && !special && device !== 'pc') {
        // fiches visuelles : une par point A1, lisibles une fois ouvertes, explications des leçons repliées dessous
        const f = await page.evaluate(() => { const F = FICHES.id, out = [];
          document.querySelectorAll('.mm-acc').forEach(d => { const s = d.dataset.p; if (!F[s]) return; const was = d.open; d.open = true; const b = d.querySelector('.mm-fi');
            if (!b) out.push(s + ' absente'); else { if (b.children.length !== b.querySelectorAll(':scope > .mm-cap').length + F[s].b.reduce((n, x) => n + (x[0] === 'e' ? x[1].length : 1), 1)) out.push(s + ' incomplète');
              if (/undefined|null/.test(b.innerText)) out.push(s + ' : texte manquant'); if ([...b.querySelectorAll('*')].some(e => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline')) out.push(s + ' : débordement'); }
            if (d.querySelector('.mm-fi ~ .mm-fold[open]')) out.push(s + ' : explications ouvertes'); d.open = was; });
          return out; });
        check(!f.length, id + ' : fiches visuelles ' + f);
      }
      if (id === 'affixes') {
        const seen = new Set();
        for (let i = 0; i < await page.locator('.mm-grid button').count(); i++) { await page.locator('.mm-grid button').nth(i).click(); await ready(); check(await page.locator('.mm-eq').count() >= 2, 'affixe ' + (i + 1) + ' : exemples construits'); (await page.$$eval('.mm-acc', x => x.map(d => d.dataset.p))).forEach(p => seen.add(p)); }
        check((await page.evaluate(() => MEMO.id.themes.find(t => t[0] === 'affixes')[3])).every(p => seen.has(p)), 'affixes : toutes les fiches accessibles');
      }
      if (id === 'conjugaison') { await page.locator('.mm-grid button').nth(4).click(); check(await page.locator('.mm-conj > div').count() === 6, 'conjugaison : six personnes'); }
      if (id === 'mots') {
        check(await page.locator('.mm-words').first().locator('.mm-w').count() <= 12, 'mots : douze cartes au plus d\'emblée');
        const u = await page.$$eval('.mm-sel option', o => o.map(x => x.value)); await page.selectOption('.mm-sel select', u[1]);
        check(await page.inputValue('.mm-sel select') === u[1] && await page.locator('.mm-w').count() > 0, 'mots : changement de thème');
      }
    }
    await open('phrases');
    if (device !== 'pc') {
      await page.locator('.mm-acc > summary').nth(1).click(); await page.waitForTimeout(80); await shot('fiche');
      await page.locator('.mm-acc > summary').nth(3).click(); await page.waitForTimeout(80);
      check(await page.locator('.mm-acc[open]').count() === 1, 'un seul volet ouvert à la fois');
    } else await page.locator('.mm-two .mm-it').nth(1).click();
    const keep = page.locator(device === 'pc' ? '.mm-sheet [data-act=mm-keep]' : '.mm-acc[open] [data-act=mm-keep]');
    await keep.click(); await open('gardees');
    check(await page.locator('.mm [data-act=mm-keep].on').count() === 1, 'fiche gardée retrouvée');
    await page.reload(); await ready(); check(await page.evaluate(() => location.hash) === '#memo/gardees' && await page.locator('.mm [data-act=mm-keep].on').count() === 1, 'lien direct et fiche gardée après rechargement');
    await open('lecons'); check(await page.locator('.mm-acc').count() >= 4 && await page.locator('.mm-acc .mm-fold').count() > 8, 'classement par leçon conservé');
    if (course === 'id') { await page.click('.mm-chips [data-k=B2]'); await ready(); check(await page.locator('.mm-acc').count() >= 2, 'B2 accessible par leçon'); }
    await open(); await page.fill('#mmq', course === 'id' ? 'makan' : 'bonjour'); await page.waitForTimeout(80);
    check(await page.locator('#mmc .mm-w').count() > 0 && await page.evaluate(() => document.activeElement.id) === 'mmq', 'recherche d\'un mot'); await shot('recherche');
    await page.fill('#mmq', course === 'id' ? 'bukan' : 'imparfait'); await page.locator('#mmc [data-act=mm-goto]').first().click(); await ready(); await page.waitForTimeout(250);
    check(await page.locator(device === 'pc' && course === 'id' ? '.mm-sheet' : '.mm-acc[open]').count() === 1, 'recherche d\'une règle : la fiche s\'ouvre');
    check(await prog() === before, 'consulter le Mémo ne change ni les progrès ni les révisions');
    check(errs.length === 0, 'aucune erreur JavaScript' + (errs[0] || ''));
    results.push({ name, ok: true, steps });
  } catch (e) {
    if (!steps.length || !steps[steps.length - 1].startsWith('✗')) steps.push('✗ ' + e.message);
    if (errs.length) steps.push('  erreurs : ' + errs.slice(0, 3).join(' | '));
    await shot('echec'); results.push({ name, ok: false, steps });
  } finally { await page.close(); }
}

// ONLY=parcours, ONLY=ancien, ONLY=memo, ONLY=carte, ONLY=exercices, ONLY=progression, ONLY=fr-id ou ONLY=pre : ne lance que ce scénario (mise au point)
const ONLY = process.env.ONLY || '';
const DV = Object.keys(VIEWPORTS), jobs = [], job = (k, ...f) => { if (!ONLY || ONLY === k) jobs.push(...f); };
job('parcours', ...DV.flatMap(d => ['id', 'fr'].map(c => () => scenario(c, d))));
job('ancien', legacy); job('exercices', exercices); job('progression', progression); job('fr-id', frenchIndonesian);
job('pre', () => prePassport('id'), () => prePassport('fr'));
job('memo', ...DV.flatMap(d => [() => memo('id', d), () => memo('fr', d)]), () => memo('id', 'telephone', 1), () => memo('fr', 'telephone', 2));
job('carte', ...['id', 'fr'].flatMap(c => ['telephone', 'pc'].map(d => () => carte(c, d))));
// une page isolée par scénario : trois à la fois
await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close(); server.close();

for (const r of results) { console.log((r.ok ? 'OK    ' : 'ÉCHEC ') + r.name); r.steps.forEach(s => console.log('   ' + s)); }
const ko = results.filter(r => !r.ok).length;
console.log(ko ? `\n${ko} scénario(s) en échec sur ${results.length}.` : `\n${results.length} scénarios réussis.`);
process.exit(ko ? 1 : 0);
