// Tests de bout en bout de l'aventure (chapitre pilote) : Playwright + Chromium.
// Usage : node tools/aventure.mjs [dossier-captures]
// Pour chaque langue (indonésien, français) et chaque format (téléphone, PC) : nouveau profil, écran Aventure,
// chapitre 1 joué en entier (une erreur volontaire par scène), reprise après rechargement, fiche consultable,
// Carnet (amis, journal, souvenirs), messages, Réviser alimenté, Programme toujours libre.
// Puis un ancien profil : progression conservée, aventure qui démarre au début.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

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
const VIEWPORTS = { telephone: { width: 390, height: 844 }, pc: { width: 1280, height: 900 } };
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const results = [];

async function open(device, errs) {
  const page = await browser.newPage({ viewport: VIEWPORTS[device], reducedMotion: "reduce" });
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  await page.addInitScript(() => { try { window.speechSynthesis.speak = () => {}; } catch (e) {} });
  page.on('pageerror', e => errs.push('erreur JS : ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console : ' + m.text()); });
  return page;
}
// Joue l'écran courant : bonne réponse si une question attend (après une erreur volontaire si demandé), sinon « Continuer ».
async function playStep(page, wrongFirst) {
  const pk = await page.evaluate(() => KBADV.peek());
  if (pk) {
    if (pk.t === 'hi') await page.click(`.adv [data-act=av-hi][data-k="${wrongFirst ? pk.wrong : pk.k}"]`);
    else if (pk.t === 'pick') {
      if (wrongFirst && pk.wrong >= 0) { await page.click(`.adv-opts .opt[data-k="${pk.wrong}"]`); await page.waitForTimeout(40); return 'wrong'; }
      await page.click(`.adv-opts .opt[data-k="${pk.k}"]`);
    } else if (pk.t === 'kbxpick') await page.click(`.adv [data-op=pick][data-k="${pk.k}"]`);
    else if (pk.t === 'free') {
      if (wrongFirst && pk.wrong) { await page.fill('.adv .advfree', pk.wrong); await page.click('.adv [data-act=av-fsend]'); await page.waitForTimeout(40); return 'wrong'; }
      await page.fill('.adv .advfree', pk.v); await page.click('.adv [data-act=av-fsend]');
    } else if (pk.t === 'type') { await page.fill('.adv .kbxin', pk.v); await page.click('.adv [data-op=type]'); }
    else if (pk.t === 'sqpick') {
      if (wrongFirst) { await page.click(`.adv [data-act=av-sqpick][data-k="${pk.wrong}"]`); await page.waitForTimeout(40); return 'wrong'; }
      await page.click(`.adv [data-act=av-sqpick][data-k="${pk.k}"]`);
    } else if (pk.t === 'sqtype') { await page.fill('.adv .advin', pk.v); await page.click('#advgo'); }
    else if (pk.t === 'sqbuild') { for (const k of pk.k) { await page.click(`.adv .chips [data-act=av-sqtok][data-op=tok][data-k="${k}"]`); await page.waitForTimeout(20); } }
    else if (pk.t === 'mission') {
      if (await page.$('.adv .advmin')) { await page.fill('.adv .advmin', pk.v); await page.click('.adv [data-act=av-msend]'); }
      else await page.click(`.adv [data-act=av-meval][data-e="1"]`);
    }
    else if (pk.t === 'build') {
      for (const w of pk.w) await page.locator('.adv .chips [data-op=tok]:not([disabled])').filter({ hasText: new RegExp('^' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click();
      await page.click('.adv [data-op=build]');
    }
    await page.waitForTimeout(40); return 'answer';
  }
  const go = await page.$('#advgo:not([disabled])');
  if (!go) return 'stuck';
  await go.click(); await page.waitForTimeout(60); return 'next';
}

// Recette du cahier des charges sur les séquences : T06 normalisation, accents, indice puis solution, règle sans perte.
async function seqChecks(page, check, course, shot, seen) {
  const info = await page.evaluate(() => { const s = KBADV.CH[KB.C.code].flatMap(c => c.scenes).find(x => x.id === KB.ROUTE.id), x = KB.P.adv.pos[s.id], b = s.beats[x.b]; return { id: b.id, n: x.n, j: b.j }; });
  const step = ['sit', 'memo', 'B', 'C', 'D', 'bilan'][info.n], key = info.id + step;
  if (seen[key]) return; seen[key] = 1;
  if (!seen.seqshot) { seen.seqshot = 1; await shot('03-seq'); }
  if (info.id === 'FR02' && step === 'B') {
    await page.fill('.adv .advin', 'est'); await page.click('#advgo'); await page.waitForTimeout(60);
    check(await page.locator('.adv .fb.ko').count() === 1 && await page.inputValue('.adv .advin') === 'est', 'T08 : « est » refusé, indice affiché, réponse gardée');
    await page.click('.adv [data-act=av-sqmemo]'); await page.waitForTimeout(60);
    check(await page.locator('.adv-fsheet .adv-rule').count() === 1, 'règle ouverte pendant l\'exercice');
    await shot('04-regle');
    await page.click('.adv-fsheet [data-act=av-sqmemox]'); await page.waitForTimeout(60);
    check(await page.inputValue('.adv .advin') === 'est', 'règle refermée sans perdre la réponse');
    await page.fill('.adv .advin', '  SONT '); await page.click('#advgo'); await page.waitForTimeout(60);
    check(await page.locator('.adv .fb.ok').count() === 1 && await page.locator('.adv .adv-aid').count() === 0, 'T06 : majuscules et espaces normalisés, réussi après indice (sans voir la solution)');
  }
  if (info.id === 'FR02' && step === 'D') {
    await page.fill('.adv .advin', 'Ou est la sortie'); await page.click('#advgo'); await page.waitForTimeout(60);
    check(await page.locator('.adv .fb.ko').count() === 1 && (await page.evaluate(() => { const x = KB.P.adv.pos[KB.ROUTE.id]; return Object.values(x.q).some(q => q.acc) && !Object.values(x.q).some(q => q.k === 'D' && q.t > 0); })), 'accent oublié sur « où » : signalé sans pénalité');
    await page.fill('.adv .advin', 'Où est la sortie'); await page.click('#advgo'); await page.waitForTimeout(60);
    check(await page.locator('.adv .fb.ok').count() === 1, 'ponctuation finale facultative');
  }
  if (info.id === 'ID02' && step === 'D') {
    await page.fill('.adv .advin', 'Pintu keluar ada di mana?'); await page.click('#advgo'); await page.waitForTimeout(60);
    const ok = await page.locator('.adv .fb.ok').count(), cmp = await page.locator('.adv .adv-cmp').count();
    check(ok + cmp === 1 && await page.locator('.adv .fb.ko').count() === 0, 'réponse libre inconnue : comparaison au modèle, sans verdict');
    if (cmp) { await shot('04-comparer'); await page.click('.adv [data-act=av-sqaid]'); await page.waitForTimeout(60); }
  }
}

async function scenario(course, device) {
  const name = 'aventure ' + course + ' · ' + device, errs = [], steps = [];
  const page = await open(device, errs);
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const shot = async n => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${course}-${device}-${n}.png`) }); };
  const hash = () => page.evaluate(() => location.hash);
  try {
    await page.goto(BASE + '/index.html'); await page.waitForTimeout(800);
    await page.click('[data-act=uilang] >> nth=0'); await page.waitForTimeout(300);
    await page.click('[data-act=guest]'); await page.waitForTimeout(300);
    await page.fill('#wname', 'Test');
    await page.click(`[data-act=wcourse][data-c=${course}]`); await page.waitForTimeout(300);
    await page.click('[data-act=wgo]'); await page.waitForTimeout(900);
    // premier échange (détaillé dans tools/carnet.mjs) : ici, la bonne réponse puis l'accueil
    check(await hash() === '#debut', 'nouveau profil : premier échange proposé');
    await page.click('#advgo'); await page.click(`[data-act=pro-pick][data-k="${await page.evaluate(() => KBADV.CD[KB.C.code].prologue.ok)}"]`); await page.waitForTimeout(100);
    await page.evaluate(() => { location.hash = '#home'; }); await page.waitForTimeout(500);
    check(await page.locator('.adv-resume').count() === 1, 'accueil = écran Aventure avec une seule action principale');
    check(await page.locator('[data-act=tab][data-v=home] .tlab').first().innerText() === 'Mon voyage', 'onglet « Mon voyage » (Aventure et Programme réunis)');
    check(await page.locator('#app .btn.primary').count() === 1, 'Mon voyage : une seule action principale');
    check(await page.locator('.halso [data-v=start]').count() === 1 && await page.locator('.adv-recall').count() === 1, 'Mon voyage : rappel du premier échange, point de départ modifiable');
    check(await page.locator('.vtile .vmapsvg').count() === 1 && await page.locator('.village, .vh').count() === 0, 'petite carte du trajet, aucun village');
    await page.evaluate(() => { location.hash = '#trip'; }); await page.waitForTimeout(500);
    check(await page.locator('.trip .vmapsvg .vpin').count() >= 6, 'page Mon trajet : carte et étapes');
    await page.click('.trip .vpin >> nth=2 >> circle >> nth=-1'); await page.waitForTimeout(300);
    check(/3/.test(await page.locator('.trip .vpan .eyebrow').first().innerText()), 'Mon trajet : une étape touchée s\'affiche');
    await page.click('.trip .vpin >> nth=0 >> circle >> nth=-1'); await page.waitForTimeout(300);
    check(await page.locator('.trip .vpan .vscene').count() >= 3, 'Mon trajet : les scènes de l\'histoire sont rattachées à la première ville');
    check(await page.locator('.trip .vdep').count() === 1, 'Mon trajet : départ (avant le voyage) accessible');
    await page.click('.trip .vdep'); await page.waitForTimeout(300);
    check(await page.locator('.trip .vpan.vpre .vscene').count() >= 1, 'avant le départ : prologue et Pré-A1');
    await page.evaluate(() => { location.hash = '#home'; }); await page.waitForTimeout(500);
    check(await page.locator('.adv-route li').count() >= 4, 'chapitre affiché comme un parcours de scènes');
    check(await page.locator('.adv-route li.lock').count() >= 3, 'scènes suivantes verrouillées (histoire), cours libres');
    await shot('01-aventure');
    const total = await page.evaluate(() => KBADV.CH[KB.C.code].reduce((n, c) => n + c.scenes.length, 0));
    await page.click('.adv-play'); await page.waitForTimeout(500);
    check(/^#a\//.test(await hash()), 'scène ouverte');
    await shot('02-scene');
    let guard = 0, wrongDone = {}, reloaded = false, ficheSeen = false, shotsTaken = {}, seenLater = 0, reacts = 0, trans = 0;
    for (; guard < 4000; guard++) {
      const h = await hash();
      if (!/^#a\//.test(h)) {
        // scène rattachée à une leçon pas encore faite : conseillée plus tard, mais jamais bloquée
        const done = await page.evaluate(() => Object.keys(KB.P.adv.done).length);
        if (done >= total) break;
        if (!seenLater) { seenLater = 1; check(await page.locator('.adv-later').count() === 1, 'scène suivante annoncée après sa leçon, jouable quand même'); await shot('05-plus-tard'); }
        await page.click('.adv-later [data-act=av-open]'); await page.waitForTimeout(300); continue;
      }
      if (await page.locator('.adv-trs').count()) { trans++; if (trans === 1) { await shot('03-transition'); await page.click('.adv-trs [data-act=av-stopx], .adv-trs #advgo >> nth=0'); } else await page.click('.adv-trs #advgo'); await page.waitForTimeout(80); continue; }
      const sid = h.slice(3), b = await page.evaluate(() => { const s = KBADV.CH[KB.C.code].flatMap(c => c.scenes).find(x => x.id === KB.ROUTE.id); return s.beats[KB.P.adv.pos[s.id].b].k; });
      if (b === 'seq') await seqChecks(page, check, course, shot, shotsTaken);
      if (b === 'mission' && !shotsTaken.mission) { shotsTaken.mission = 1; await shot('03-mission'); }
      if (!shotsTaken[b] && ['meet', 'listen', 'learn', 'drill', 'talk', 'end'].includes(b)) { shotsTaken[b] = 1; await shot('03-' + b); }
      // une scène sur deux : rechargement en pleine scène, la reprise doit revenir au même endroit
      if (!reloaded && b === 'drill') {
        const before = await page.evaluate(() => JSON.stringify(KB.P.adv.pos[KB.ROUTE.id].b));
        await page.reload(); await page.waitForTimeout(900);
        check(await page.evaluate(() => JSON.stringify(KB.P.adv.pos[KB.ROUTE.id].b)) === before && /^#a\//.test(await hash()), 'reprise exacte après rechargement');
        reloaded = true; continue;
      }
      if (!ficheSeen && b === 'talk' && await page.$('.adv-fiche')) {
        const pos = await page.evaluate(() => JSON.stringify(KB.P.adv.pos[KB.ROUTE.id]));
        await page.click('.adv-fiche'); await page.waitForTimeout(200);
        check(await page.locator('.adv-fsheet .adv-rule').count() === 1, 'fiche théorique ouverte pendant la mission');
        await shot('04-fiche');
        await page.click('.adv-fsheet [data-act=av-fichex]'); await page.waitForTimeout(150);
        check(await page.evaluate(() => JSON.stringify(KB.P.adv.pos[KB.ROUTE.id])) === pos, 'fiche consultée sans perdre la progression');
        ficheSeen = true;
      }
      const wantWrong = (b === 'talk' || b === 'seq') && !wrongDone[sid] && (await page.evaluate(() => (KBADV.peek() || {}).t)) !== 'sqtype';
      const r = await playStep(page, wantWrong);
      if (r === 'wrong') { wrongDone[sid] = 1; if (await page.locator('.adv-b.huh').count()) { reacts++; if (reacts === 1) await shot('04-reaction'); } check(await page.locator('.adv .fb.ko').count() >= 1, 'erreur expliquée (' + sid + ')'); }
      if (r === 'stuck') { await shot('bloque'); throw new Error('écran bloqué : ' + sid + ' / ' + b); }
    }
    check(trans >= 1, 'transitions entre les villes (' + trans + ')');
    const st = await page.evaluate(() => ({ adv: KB.P.adv, L: KB.P.L, mist: KB.P.mist, srs: Object.keys(KB.P.srs).length, ids: KBADV.CH[KB.C.code].flatMap(c => c.scenes).map(s => s.lesson) }));
    check(Object.keys(st.adv.done).length === total, 'tous les chapitres terminés : ' + total + ' scènes (séquences, mission comprises)');
    check(Object.keys(st.adv.sqx).length === 4 && Object.keys(st.adv.mis).length === 1, 'les 4 séquences et la mission café enregistrées');
    check(Object.keys(st.adv.dict).length >= 8, 'dictionnaire alimenté (' + Object.keys(st.adv.dict).length + ' mots)');
    check(st.mist.some(x => x.startsWith('S|')), 'erreur de séquence envoyée dans Réviser');
    st.ids = st.ids.filter(Boolean); check(st.ids.every(id => st.L[id] && (/^P[IF]/.test(id) ? st.L[id].done : st.L[id].scene && !st.L[id].done)), 'scènes jouées : la leçon reste à valider par son bilan (' + st.ids.join(', ') + ')');
    check(st.srs > 0, 'mots des scènes ajoutés à Réviser');
    check(st.mist.some(x => x.startsWith('A|')), 'erreurs de l\'aventure envoyées dans Réviser');
    check(Object.keys(st.adv.friends).length >= 2 && Object.keys(st.adv.items).length >= 3 && Object.keys(st.adv.stamps).length >= 1, 'amis, souvenirs et tampon d\'aventure enregistrés');
    check(st.adv.msgs.length >= 1, 'un personnage envoie un message');
    check((await hash()) === '#home' && await page.locator('.adv-resume.done').count() === 1, 'retour à l\'écran Aventure, chapitre terminé, action suivante proposée');
    await shot('05-fin-chapitre');
    // message : lecture et réponse
    await page.click('.adv-mrow'); await page.waitForTimeout(200);
    check(await page.locator('.adv-msheet').count() === 1, 'message ouvert');
    const rep = await page.evaluate(() => { const m = KB.P.adv.msgs[KB.P.adv.msgs.length - 1]; return KBADV.MSG[KB.C.code][m.id].reply.findIndex(o => o.ok); });
    const id0 = await page.evaluate(() => KB.P.adv.msgs[KB.P.adv.msgs.length - 1].id);
    await page.locator('.adv-msheet [data-act=av-reply]').nth(rep).click(); await page.waitForTimeout(150);
    check(await page.evaluate(id => KB.P.adv.msgs.find(m => m.id === id).rep != null, id0), 'réponse au message enregistrée');
    await shot('06-message');
    await page.click('.adv-msheet [data-act=av-msgx]');
    // Carnet
    await page.evaluate(() => { location.hash = 'me'; }); await page.waitForTimeout(500);
    check(await page.locator('.cn-tabs .cn-t').count() === 5 && await page.locator('.cn-page').count() === 1, 'Carnet : cinq onglets, le journal d\'abord');
    await page.evaluate(() => { location.hash = '#trip'; }); await page.waitForTimeout(500);
    check(await page.locator('.trip .vpin.cur').count() === 1 && await page.locator('.trip .vpin.lock').count() >= 4, 'Mon trajet : étape en cours, villes à débloquer');
    await page.goBack(); await page.waitForTimeout(400);
    await shot('07-carnet');
    await page.evaluate(() => { location.hash = 'friends'; }); await page.waitForTimeout(500);
    await page.click(`.cn-people [data-to="amis/${course === 'id' ? 'dewi' : 'lea'}"]`); await page.waitForTimeout(300);
    check(await page.locator('.cn-people .cn-ev').count() >= 2 && await page.locator('.adv-fcard .adv-mem li').count() >= 1, 'ancienne adresse #friends → Rencontres : portraits, présentation, souvenirs communs');
    await shot('08-amis');
    await page.evaluate(() => { location.hash = 'journal'; }); await page.waitForTimeout(500);
    check(await page.locator('.cn-side .cn-ev').count() === total + 1, 'ancienne adresse #journal : une page par scène, plus le premier échange');
    check(/Tes vrais voyages se notent/.test(await page.innerText('body')), 'visites fictives distinguées des lieux réellement visités');
    await shot('09-journal');
    await page.evaluate(() => { location.hash = 'dico'; }); await page.waitForTimeout(400);
    check(await page.locator('.cn-tabs .cn-t.on').innerText() === 'Phrases' && await page.locator('.adv-dh').count() >= 2 && await page.locator('.adv-words .adv-w').count() >= 8, 'Dictionnaire : mots rangés par lieu');
    await shot('10-dico');
    await page.evaluate(() => { location.hash = 'bilan'; }); await page.waitForTimeout(400);
    check(await page.locator('.adv-stamp').count() >= 1 && await page.locator('.cefr .cf').count() >= 3 && await page.locator('[data-v=been]').count() >= 1, 'Mes progrès : niveaux, tampons, lieux visités');
    await shot('10-progres');
    // Réviser et Programme
    await page.evaluate(() => { location.hash = 'review'; }); await page.waitForTimeout(500);
    check(await page.$('.rv-tiles') !== null, 'Réviser affiché après une scène');
    await page.evaluate(() => { location.hash = 'path'; }); await page.waitForTimeout(600);
    check(await page.locator('.lvl-head').count() >= 3, 'Programme classique toujours accessible');
    // rejouer une scène terminée : possible, sans toucher aux validations
    const before = await page.evaluate(() => JSON.stringify(KB.P.L));
    await page.evaluate(() => { location.hash = 'home'; }); await page.waitForTimeout(400);
    await page.locator('.adv-route li.d button').first().click(); await page.waitForTimeout(400);
    check(/^#a\//.test(await hash()), 'scène terminée rejouable');
    check(await page.evaluate(() => JSON.stringify(KB.P.L)) === before, 'rejouer ne modifie pas les leçons validées');
    // chapitres à dialogues : réactions des personnages, puis la même situation refaite sans aide
    check(reacts >= 1, 'les personnages réagissent aux erreurs (' + reacts + ')');
    const solo = course === 'id' ? 'id3-kotatua' : 'fr3-rdv';
    await page.evaluate(id => { location.hash = '#me/page/' + id; }, solo); await page.waitForTimeout(400);
    const mem = page.locator('.cn-page');
    check(await mem.locator('.cn-chip').count() >= 1 && await mem.locator('.adv-kp').count() >= 2 && await mem.locator('[data-act=av-lesson]').count() >= 1, 'page du Carnet : personnages, phrases en contexte, leçon et règle');
    if (SHOTS) await mem.screenshot({ path: path.join(SHOTS, `${course}-${device}-10-souvenir.png`) });
    await mem.locator('[data-act=av-solo]').click(); await page.waitForTimeout(300);
    check(await page.locator('.adv-solo').count() === 1 && await page.locator('.adv-b .tr').count() === 0, 'sans aide : ni traduction ni modèle');
    await shot('11-sans-aide');
    for (let g = 0; g < 60 && /^#a\//.test(await hash()) && !(await page.evaluate(id => (KB.P.adv.solo || {})[id], solo)); g++) if (await playStep(page, false) === 'stuck') throw new Error('écran bloqué en « sans aide »');
    check(await page.evaluate(id => !!(KB.P.adv.solo || {})[id], solo), 'situation différente réussie sans aide, enregistrée');
    await shot('12-sans-aide-fin');
    await page.evaluate(id => { location.hash = '#me/page/' + id; }, solo); await page.waitForTimeout(400);
    check(await page.locator('.cn-page .adv-ms').count() === 1, 'journal : marque « réussi sans aide »');
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'pas de débordement horizontal');
    check(errs.length === 0, 'aucune erreur JavaScript' + (errs.length ? ' (' + errs[0] + ')' : ''));
    results.push({ name, ok: true, steps });
  } catch (e) {
    if (!steps.length || !steps[steps.length - 1].startsWith('✗')) steps.push('✗ ' + e.message);
    if (errs.length) steps.push('  erreurs : ' + errs.slice(0, 3).join(' | '));
    await shot('echec');
    results.push({ name, ok: false, steps });
  } finally { await page.close(); }
}

// Ancien profil (créé avant l'aventure) : rien n'est perdu, l'aventure commence au début.
async function legacy(course) {
  const name = 'aventure · ancien profil ' + course, errs = [], steps = [];
  const page = await open('telephone', errs);
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  try {
    const id = course === 'id' ? 'J1' : 'FA1';
    const prof = { id: 'old1', name: 'Ancien', course, created: 1, updated: 1, goal: 40, slow: false, xp: 420, ui: 'fr',
      L: { [id]: { done: true, best: 9, passed: true, pct: 90 } }, T: {}, srs: { [id + '#0']: { b: 3, d: '2026-01-01', n: 4, x: 0 } }, days: { '2026-12-01': { xp: 60, sec: 600, q: 10, ok: 9, goal: true } },
      badges: { first: 1 }, mist: ['L|' + id + '|quiz|0'], last: id, stat: { rev: 3, perfect: 1 }, hero: { n: 'Alex', s: 1, c: '#C8102E', g: 'm' }, onbDone: 1 };
    await page.addInitScript(p => { if (!localStorage.getItem('kita-belajar-v1')) localStorage.setItem('kita-belajar-v1', JSON.stringify({ v: 1, profiles: { old1: p }, cur: 'old1', theme: 'auto', updated: 1, ui: 'fr' })); }, prof);
    await page.goto(BASE + '/index.html'); await page.waitForTimeout(1200);
    check(await page.locator('.adv-resume').count() === 1, 'ancien profil : écran Aventure');
    const p = await page.evaluate(() => KB.P);
    check(p.L[id] && p.L[id].done && p.xp === 420 && p.badges.first && p.srs[id + '#0'] && p.stat.perfect === 1, 'ancien profil : leçons, XP, badges, révisions conservés');
    check(await page.evaluate(() => KB.P.adv && Object.keys(KB.P.adv.done).length === 0), 'ancien profil : l\'aventure démarre au début');
    // elle suit déjà des leçons : l'action principale est sa leçon suivante, l'histoire reste proposée à côté
    check(await page.locator('.adv-resume .adv-play[data-act=open]').count() === 1 && await page.locator('.adv-later').count() === 1, 'ancien profil : pas de premier échange imposé, sa leçon suivante d\'abord');
    await page.click('.adv-later [data-act=av-open]'); await page.waitForTimeout(500);
    let g = 0; for (; g < 400; g++) { if (!/^#a\//.test(await page.evaluate(() => location.hash))) break; if (await playStep(page, false) === 'stuck') throw new Error('écran bloqué'); if (await page.evaluate(() => Object.keys(KB.P.adv.done).length) >= 1) break; }
    check(await page.evaluate(() => Object.keys(KB.P.adv.done).length) === 1, 'ancien profil : première scène jouée');
    check(await page.evaluate(id => KB.P.L[id].done && KB.P.L[id].best === 9, id), 'ancien profil : validation historique intacte');
    if (course === 'fr') check(await page.evaluate(() => /Alex/.test(document.body.innerText) || KB.P.hero.n === 'Alex'), 'ancien profil : le prénom choisi est gardé');
    check(errs.length === 0, 'aucune erreur JavaScript' + (errs.length ? ' (' + errs[0] + ')' : ''));
    results.push({ name, ok: true, steps });
  } catch (e) {
    if (!steps.length || !steps[steps.length - 1].startsWith('✗')) steps.push('✗ ' + e.message);
    if (errs.length) steps.push('  erreurs : ' + errs.slice(0, 3).join(' | '));
    results.push({ name, ok: false, steps });
  } finally { await page.close(); }
}

// une page isolée par scénario : ils tournent ensemble. ONLY=id, fr ou ancien : ne lance que ceux-là (mise au point)
const ONLY = process.env.ONLY || '', DEV = process.env.DEVICE || ''; // DEVICE=telephone ou pc
await Promise.all(['id', 'fr'].filter(c => !ONLY || ONLY === c).flatMap(c => ['telephone', 'pc'].filter(d => !DEV || d === DEV).map(d => scenario(c, d))));
if (!ONLY || ONLY === 'ancien') await Promise.all(['id', 'fr'].map(c => legacy(c)));
await browser.close(); server.close();
let bad = 0;
for (const r of results) { console.log((r.ok ? 'OK    ' : 'ÉCHEC ') + r.name); r.steps.forEach(s => console.log('   ' + s)); if (!r.ok) bad++; }
console.log(bad ? `\n${bad} scénario(s) en échec.` : `\n${results.length} scénarios réussis.`);
process.exit(bad ? 1 : 0);
