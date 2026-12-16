// Tests de bout en bout de Kita Belajar (Playwright + Chromium).
// Usage : node tools/smoke.mjs [dossier-captures]
// Lance son propre petit serveur sur le dépôt, puis, pour chaque langue (indonésien, français)
// et chaque format d'écran (téléphone, PC) : choix de la langue d'interface, entrée sans compte,
// choix du cours, première leçon jouée jusqu'au bout (bonnes réponses), puis Réviser, Mémo,
// Carnet et Découvrir. Échoue sur toute erreur JavaScript ou tout écran qui ne s'affiche pas.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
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
    check(await page.$('[data-act=tab][data-v=review]') !== null, 'accueil affiché après le choix du cours');
    const starter = await page.$$eval('.starter .st-i', els => els.map(e => e.innerText));
    check(starter.length === 3 && !starter.some(x => /carte|province|région/i.test(x)), 'démarrage guidé : 3 étapes, sans détour par la carte');
    await shot('01-accueil');
    // Étape 1 : point de départ (débutant, test de niveau ou choix de l'unité)
    await page.click('.starter [data-v=start]'); await page.waitForTimeout(400);
    const picks = await page.$$eval('[data-act=startpick]', els => els.map(e => e.dataset.s));
    check(picks.includes('zero') && (picks.includes('test') || picks.includes('units')), 'point de départ : « Je débute » et « J\'ai déjà des bases »');
    if (picks.includes('units')) { await page.click('[data-act=startpick][data-s=units]'); await page.waitForTimeout(400); check((await page.evaluate(() => location.hash)) === '#path', '« J\'ai déjà des bases » sans test : ouvre le parcours'); }
    else { await page.click('[data-act=startpick][data-s=later]'); await page.waitForTimeout(400); }

    await go('path');
    const first = await page.$('[data-act=open]');
    check(first !== null, 'parcours : au moins une leçon à ouvrir');
    const id = await first.getAttribute('data-id');
    await first.click(); await page.waitForTimeout(500);
    check((await page.evaluate(() => location.hash)).includes(id), 'leçon ' + id + ' ouverte');
    await shot('02-lecon');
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

    // Le français A2 utilise aussi le format Jalan mais avec un ordre d'étapes différent.
    if (course === 'fr' && device === 'pc') {
      const second = await page.evaluate(() => KB.C.lessonIds.find(id => window.LESSONS[id].kind === 'jalan'));
      check(!!second, 'français A2 : une leçon Jalan existe');
      await go('l/' + second);
      await page.waitForFunction(id => window.LESSONS[id] && !window.LESSONS[id].stub && !!document.querySelector('.segs [data-act=go]'), second);
      const xp = await page.evaluate(() => KB.P.xp);
      await page.locator('.segs [data-act=go]').last().click();
      check(await page.$('[data-act=finishto]') === null, 'français A2 : bilan incomplet sans validation directe');
      await page.click('#next');
      check(await page.evaluate(() => {
        const id = KB.ROUTE.id, L = window.LESSONS[id], st = KB.P.L[id];
        return !st.done && st.step === ((L.comp || []).length ? 2 : 3);
      }), 'français A2 : reprise au bon écran sans valider');
      check(await page.evaluate(() => KB.P.xp) === xp, 'français A2 : aucun XP de fin accordé');
    }

    for (const [route, label, must] of [['review', 'Réviser', /Révision du vocabulaire/], ['memo', 'Mémo', /Mémo/], ['me', 'Carnet', /Mon carnet|MON CARNET/i], ['map', 'Découvrir', /Découvrir|DÉCOUVRIR/i]]) {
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


async function frIdPilot() {
  const name = 'français · interface indonésienne · unité pilote', steps = [], errs = [];
  const page = await browser.newPage({ viewport: VIEWPORTS.telephone });
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  page.on('pageerror', e => errs.push(e.message));
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const go = async h => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(500); };
  const source = { window: { LESSONS: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'courses/fr/dist/u201.js'), 'utf8'), source);
  const original = JSON.parse(JSON.stringify(source.window.LESSONS));
  try {
    await page.goto(BASE + '/index.html');
    await page.click('[data-act=uilang][data-l=id]');
    await page.click('[data-act=guest]');
    await page.fill('#wname', 'Ayu');
    await page.click('[data-act=wcourse][data-c=fr]');
    check((await page.innerText('body')).includes('Unit 1: penjelasan dalam bahasa Indonesia'), 'choix du cours : portée de la traduction annoncée');
    await page.click('[data-act=wgo]');
    await page.waitForFunction(() => window.KB?.C?.code === 'fr' && window.KB.C.LL === 'id');
    await go('l/FA1');
    await page.waitForFunction(() => window.LESSONS?.FA1?.kbId && !window.LESSONS.FA1.stub && document.querySelector('.gobj'));
    check(await page.locator('.gobj').innerText().then(s => s.includes('Tujuan belajar') && s.includes('Saya bisa')), 'objectifs de la leçon en indonésien');
    check(await page.evaluate(original => Object.keys(original).every(id => {
      const o = original[id], l = window.LESSONS[id];
      return l.kbId && !l.stub && l.id === o.id && l.num === o.num && l.unit === o.unit &&
        JSON.stringify(l.words.map(w => [w[0],w[1],w[3]])) === JSON.stringify(o.words.map(w => [w[0],w[1],w[3]])) &&
        JSON.stringify(l.story.lines.map(x => x.slice(0,2))) === JSON.stringify(o.story.lines.map(x => x.slice(0,2))) &&
        Object.keys(o).filter(k => /^x\d$|^bilan$|^comp$/.test(k)).every(k => l[k].length === o[k].length && l[k].every((q,i) => q[2] === o[k][i][2] && q[1].length === o[k][i][1].length));
    }), original), 'six leçons traduites : identifiants, mots cibles, dialogues français, indices des bonnes réponses et nombre de questions inchangés');
    await page.locator('.segs [data-i="1"]').click();
    check(await page.locator('.grule').innerText().then(s => s.includes('Gunakan') && s.includes('bonjour')), 'théorie et mots cibles visibles');
    const correct = await page.evaluate(() => window.LESSONS.FA1.x0[0][2]);
    await page.click('[data-act=ans][data-sec=x0][data-i="0"][data-k="'+correct+'"]');
    check(await page.locator('.sheet').innerText().then(s => s.includes('Pada pagi hari')), 'feedback et explication de la réponse en indonésien');
    await page.click('#sheetgo');
    const before = await page.evaluate(() => ({ id: KB.P.id, xp: KB.P.xp, srs: Object.keys(KB.P.srs).length, answer: KB.P.L.FA1.ans.x00.ok }));
    check(before.answer && before.srs > 0, 'progression et révisions enregistrées');
    await go('path');
    await page.click('[data-act=lsw]');
    await page.click('[data-act=uilang][data-l=en]');
    await page.waitForFunction(() => window.KB?.C?.code === 'fr' && KB.C.LL === 'fr' && document.documentElement.lang === 'en');
    await go('l/FA1');
    await page.waitForFunction(() => window.LESSONS?.FA1 && !window.LESSONS.FA1.stub && document.querySelector('.grule'));
    check(await page.evaluate(({original,before}) => {
      const l = window.LESSONS.FA1;
      return !l.kbId && l.goal === original.FA1.goal && l.x0[0][0] === original.FA1.x0[0][0] &&
        KB.P.id === before.id && KB.P.xp === before.xp && Object.keys(KB.P.srs).length === before.srs && KB.P.L.FA1.ans.x00.ok;
    }, {original,before}), 'retour en anglais : sources et progression intactes');
    check(errs.length === 0, 'aucune erreur JavaScript' + (errs.length ? ' (' + errs[0] + ')' : ''));
    results.push({ name, ok: true, steps });
  } catch (e) {
    steps.push('✗ ' + e.message);
    if (errs.length) steps.push('  erreurs : ' + errs.join(' | '));
    results.push({ name, ok: false, steps });
    if (SHOTS) await page.screenshot({path: path.join(SHOTS, 'fr-id-pilot-echec.png')});
  } finally { await page.close(); }
}

for (const course of ['id', 'fr']) for (const device of Object.keys(VIEWPORTS)) await scenario(course, device);
await legacy();
await frIdPilot();
await browser.close(); server.close();

for (const r of results) { console.log((r.ok ? 'OK    ' : 'ÉCHEC ') + r.name); r.steps.forEach(s => console.log('   ' + s)); }
const ko = results.filter(r => !r.ok).length;
console.log(ko ? `\n${ko} scénario(s) en échec sur ${results.length}.` : `\n${results.length} scénarios réussis.`);
process.exit(ko ? 1 : 0);
