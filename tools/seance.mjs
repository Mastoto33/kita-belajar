// Test de bout en bout du lecteur de leçon en séances (pilote : indonésien semaine 1, français unité 202).
// Usage : node tools/seance.mjs [dossier-captures]
// Pour chaque cours : ouvre une leçon pilote, vérifie l'accueil (thème, 3 séances), les notes liées
// au dialogue, une question passée qui revient en fin de séance, joue toute la leçon jusqu'à la
// validation, puis contrôle que la validation, l'XP et les révisions suivent les règles habituelles
// et que la vue classique reste accessible.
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
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const results = [];

async function scenario(course, id) {
  const name = course + ' · ' + id, errs = [], steps = [];
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  page.on('pageerror', e => errs.push('erreur JS : ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console : ' + m.text()); });
  let n = 0; const shot = async t => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `sx-${course}-${String(++n).padStart(2, '0')}-${t}.png`) }); };
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const st = () => page.evaluate(id => KB.P.L[id] || {}, id);
  const wait = (ms = 250) => page.waitForTimeout(ms);
  try {
    await page.goto(BASE + '/index.html'); await wait(800);
    await page.click('[data-act=uilang] >> nth=0'); await wait(300);
    await page.click('[data-act=guest]'); await wait(300);
    await page.fill('#wname', 'Test');
    await page.click(`[data-act=wcourse][data-c=${course}]`); await wait(300);
    await page.click('[data-act=wgo]'); await wait(800);
    const before = await page.evaluate(() => ({ xp: KB.P.xp, srs: Object.keys(KB.P.srs).length }));
    await page.evaluate(id => { location.hash = '#l/' + id; }, id); await wait(1200);
    check(await page.locator('.sx').count() === 1, 'leçon pilote ouverte dans le lecteur en séances');
    check(await page.locator('#nav').isHidden(), 'ancienne barre Précédent / Suivant masquée');
    check((await page.locator('.sx-theme').innerText()).trim().length > 8, 'thème de la leçon en titre');
    check(await page.locator('.sx-pl').count() === 3, 'plan en 3 séances');
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'accueil sans débordement horizontal');
    await shot('intro');
    // Vue classique, puis retour
    await page.click('.sx-classic'); await wait(400);
    check(await page.locator('.kbp-steps').count() === 1 && await page.locator('.sx').count() === 0, 'vue classique accessible');
    await page.click('[data-act=sxon]'); await wait(400);
    check(await page.locator('.sx').count() === 1, 'retour au lecteur en séances');
    await page.click('.sx-main'); await wait(400);

    let skipped = false, sawNote = false, sawRe = false, sessions = 0, guard = 0;
    for (; guard < 260; guard++) {
      if (await page.locator('#sheetgo').count()) { await page.click('#sheetgo'); await wait(); continue; }
      if (!sawNote && await page.locator('.sx-sup').count()) {
        await page.locator('.sx-sup').first().click(); await wait();
        check(await page.locator('.sx-note').count() === 1, 'note liée au dialogue ouverte');
        await shot('note'); sawNote = true;
      }
      const q = page.locator('.sx-q');
      if (await q.count()) {
        const info = await page.evaluate(id => {
          const b = document.querySelector('.sx-q [data-act=ans],.sx-q [data-act=kbx]'); if (!b) return null;
          let sec, i; if (b.dataset.act === 'ans') { sec = b.dataset.sec; i = +b.dataset.i; } else { [sec, i] = b.dataset.key.split('|'); i = +i; }
          const qq = window.LESSONS[id][sec][i], a = KB.P.L[id].ans[sec + i];
          return { sec, i, ok: !!(a && a.ok), legacy: b.dataset.act === 'ans', y: qq[4] && typeof qq[4] === 'object' ? (qq[4].y || '') : null, right: qq[2], ans: String(qq[1][qq[2]]), pairs: qq[4] && qq[4].p ? qq[4].p.length : 0 };
        }, id);
        if (info && !info.ok) {
          if (!skipped) { // passer la première question : elle doit revenir en fin de séance
            await page.locator('.sx-foot [data-act=sxnext]').click(); await wait(); skipped = true; continue; }
          if (info.legacy) await page.click(`.sx-q [data-act=ans][data-k="${info.right}"]`);
          else if (info.y === '' || info.y === 'E') await page.click(`.sx-q [data-op=pick][data-k="${info.right}"]`);
          else if (info.y === 'T' || info.y === 'X') { await page.fill('.sx-q .kbxin', info.ans); await page.click('.sx-q [data-op=type]'); }
          else if (info.y === 'R') {
            for (const tk of info.ans.split(/\s+/)) await page.locator('.sx-q .chips [data-op=tok]:not([disabled])').filter({ hasText: new RegExp('^' + tk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first().click();
            await page.click('.sx-q [data-op=build]');
          } else if (info.y === 'A') { for (let k = 0; k < info.pairs; k++) { await page.click(`.sx-q [data-op=left][data-k="${k}"]`); await page.click(`.sx-q [data-op=right][data-k="${k}"]`); } }
          await wait();
          if (!(await page.locator('#sheetgo').count())) throw new Error('réponse juste non reconnue : ' + info.sec + info.i);
          continue;
        }
      }
      const main = page.locator('.sx-main');
      if (!(await main.count())) throw new Error('écran sans action principale');
      const act = await main.getAttribute('data-act');
      if (act === 'sxre') { sawRe = true; await shot('reprise'); }
      if (act === 'sxnext' && await page.locator('.sx-sun').count()) { sessions++; await shot('fin-seance-' + sessions); }
      if (act === 'open' || act === 'tab') break;
      if (await page.locator('.sx-words').count()) { await page.locator('.sx-wc').first().click(); await wait(); check(await page.locator('.sx-wc.on').count() === 1, 'carte de mot retournée'); }
      check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'écran ' + guard + ' sans débordement horizontal');
      await main.click(); await wait();
    }
    check(guard < 260, 'leçon parcourue jusqu\'au bout');
    if (course === 'id') check(sawNote, 'notes numérotées présentes dans le dialogue');
    check(sawRe, 'question passée proposée en reprise de fin de séance');
    check(sessions === 2, 'deux fins de séance avant le bilan');
    await shot('fin-lecon');
    const s = await st();
    check(s.done === true, 'leçon validée');
    const after = await page.evaluate(() => ({ xp: KB.P.xp, srs: Object.keys(KB.P.srs).length }));
    check(after.xp > before.xp, 'XP gagnés (' + before.xp + ' → ' + after.xp + ')');
    check(after.srs > before.srs, 'mots ajoutés aux révisions à la validation');
    check(Object.keys(s.ans).every(k => /^(pact|comp|quiz|bilan|x\d+)\d+$/.test(k)), 'réponses enregistrées au format habituel');
    check(errs.length === 0, 'aucune erreur JS : ' + errs.join(' | '));
    results.push({ name, ok: true, steps });
  } catch (e) {
    await shot('echec').catch(() => {});
    results.push({ name, ok: false, steps, err: e.message + (errs.length ? ' | ' + errs.join(' | ') : '') });
  }
  await page.close();
}

await scenario('id', 'J2');
await scenario('fr', 'FA7');
await browser.close(); server.close();
let ok = true;
for (const r of results) { console.log((r.ok ? '✅ ' : '❌ ') + r.name); r.steps.forEach(s => console.log('   ' + s)); if (!r.ok) { ok = false; console.log('   → ' + r.err); } }
console.log(ok ? '\n' + results.length + ' scénarios réussis.' : '\nÉchec.');
process.exit(ok ? 0 : 1);
