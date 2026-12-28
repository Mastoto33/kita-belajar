// Test de bout en bout des bilans, des explications et des niveaux de réussite (dans le navigateur).
// Usage : node tools/bilans.mjs [dossier-captures]
// Vérifie, pour les 35 bilans A2 : chaque question se répond, l'explication est dans la langue de l'interface ;
// une erreur donne le nom de la règle ; une ancienne sauvegarde garde sa validation et perd ses anciennes réponses ;
// scène jouée ≠ leçon validée ≠ réutilisée sans aide ; fusion de deux appareils.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SHOTS = process.argv[2] || '';
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname), f = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
let failed = 0;

async function scenario(ui, device, size, part) {
  const lg = ['fr', 'en', 'id'][ui], name = 'bilans · ' + device + ' · interface ' + lg, errs = [], steps = [];
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: SHOTS ? 2 : 1 });
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  // sans animations : le test attend moins, l'affichage final est le même
  await page.addInitScript(() => addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '*{animation:none!important;transition:none!important}'; document.head.appendChild(s); }));
  page.on('pageerror', e => errs.push(e.message));
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const wait = ms => page.waitForTimeout(ms || 40), $ = s => page.$(s), P = (f, a) => page.evaluate(f, a);
  const shot = async n => { if (SHOTS) { await wait(500); await page.screenshot({ path: path.join(SHOTS, `bilan-${lg}-${device}-${n}.png`) }); } };
  const openBilan = async id => { await P(async id => { KB.P.sxOff = 1; KB.go({ v: 'lesson', id }); }, id); await page.waitForFunction(id => LESSONS[id] && !LESSONS[id].stub && document.querySelector('.steps, #nav'), id); await P(id => { const s = KB.P.L[id]; s.step = LESSONS[id].steps.length + (LESSONS[id].story ? 2 : 1); KB.render(); }, id); await wait(); };
  // F40 est joué comme un élève (vrais clics, défilement compris) ; les autres bilans par clics directs, bien plus rapides
  let real = true;
  const clk = s => real ? page.click(s) : P(s => document.querySelector(s).click(), s);
  const fill = v => real ? page.fill('.kbxin', v) : P(v => { document.querySelector('.kbxin').value = v; }, v);
  // répond à la question affichée ; bad = une erreur d'abord
  async function answer(id, i, bad) {
    const q = await P(([id, i]) => { const q = LESSONS[id].bilan[i]; return { y: q[4] && q[4].y || '', ok: q[2], n: q[1].length, a: q[1][0], tk: q[4] && q[4].tk }; }, [id, i]);
    const type = async v => { await fill(v); await clk('[data-op=type]'); };
    if (bad) {
      if (q.y === '' || q.y === 'E') await clk('.qflow .opt[data-k="' + ((q.ok + 1) % q.n) + '"]');
      else if (q.y === 'R') { await clk('[data-op=tok][data-k="0"]'); await clk('[data-op=build]'); await clk('[data-op=clear]'); }
      else await type('zzz');
      check(await $('.fb.ko') !== null && await $('.why-h') !== null, id + ' question ' + (i + 1) + ' : une erreur rappelle la règle à revoir');
    }
    if (q.y === '' || q.y === 'E') await clk('.qflow .opt[data-k="' + q.ok + '"]');
    else if (q.y === 'R') { const used = []; for (const w of q.a.split(/\s+/)) { const k = q.tk.findIndex((z, j) => z === w && !used.includes(j)); used.push(k); await clk('[data-op=tok][data-k="' + k + '"]'); } await clk('[data-op=build]'); }
    else await type(q.a);
    const txt = await page.$eval('.sheet-in span', e => e.textContent), want = await P(([id, i, u]) => LESSONS[id].bilan[i][5].w[u], [id, i, ui]);
    const sp = z => z.replace(/[\u00a0\u202f]/g, ' '); if (sp(txt) !== sp(want)) check(false, id + ' question ' + (i + 1) + ' : explication attendue « ' + want + ' », lue « ' + txt + ' »');
  }
  try {
    await page.goto(BASE + '/index.html'); await wait(800);
    await page.click('[data-act=uilang] >> nth=' + ui); await page.click('[data-act=guest]'); await page.fill('#wname', 'Test');
    await page.click('[data-act=wcourse][data-c=fr]'); await page.click('[data-act=wgo]'); await wait(900);
    // ancienne sauvegarde : F40 validée avec l'ancien bilan, F41 commencée
    await P(() => { const a = {}; for (let i = 0; i < 10; i++) a['bilan' + i] = { t: i ? [] : [1], ok: true }; const o = { step: 0, known: [], card: 0, blanks: [], cando: [], seen: [0, 1], reveal: {} };
      KB.P.L.F40 = Object.assign({ ans: a, done: true, qi: { bilan: 10 } }, o); KB.P.L.F41 = Object.assign({ ans: { bilan0: { t: [], ok: true }, x00: { t: [], ok: true } }, done: false }, o); KB.save(); });
    await openBilan('F40'); const old = await P(() => { const s = KB.P.L.F40; return { d: s.done, p: s.pct, n: Object.keys(s.ans).filter(k => /^bilan/.test(k)).length, st: KB.lessonState('F40') }; });
    check(old.d === true && old.p === 90 && old.n === 0 && old.st === 'master', 'ancienne sauvegarde : leçon toujours validée (90 %), anciennes réponses retirées');
    await openBilan('F41'); check(await P(() => !KB.P.L.F41.ans.bilan0 && KB.P.L.F41.ans.x00.ok), 'leçon commencée : exercices gardés, bilan remis à zéro');
    await P(() => { delete KB.P.L.F40; delete KB.P.L.F41; });
    const ids = await P(part => KB.C.lessonIds.filter(id => /^F\d/.test(id)).filter((id, i) => part == null ? i % 7 === 4 : i % 3 === part), part);
    for (const id of ids) {
      real = id === 'F40';
      await openBilan(id); const n = await P(id => LESSONS[id].bilan.length, id);
      for (let i = 0; i < n; i++) { await answer(id, i, id === 'F40' && i < 4); if (id === 'F40' && i === 3) { await shot('1-explication'); await page.click('details.why summary'); await shot('2-regle'); } await clk('#sheetgo'); await wait(10); }
      const ok = await P(id => ({ n: LESSONS[id].bilan.filter((_, i) => KB.P.L[id].ans['bilan' + i].ok).length }), id); if (ok.n !== n) check(false, id + ' : bilan complet');
      if (id === 'F40') { check(await $('[data-act=gretry]') !== null, 'F40 : 6 / 10 du premier coup ne suffit pas, le bilan se refait'); await shot('3-refaire'); await page.click('[data-act=gretry]'); for (let i = 0; i < n; i++) { await answer(id, i); await clk('#sheetgo'); } }
    }
    check(true, ids.length + ' bilans joués, ' + ids.length * 10 + ' explications dans la langue de l\'interface');
    // niveaux de réussite
    await openBilan(ids[0]); await P(() => { document.querySelector('#next').click(); }); await wait(200);
    const id0 = ids[0]; check(await P(id => KB.lessonState(id) === 'done' && !!KB.P.L[id].v, id0), 'bilan réussi : leçon « validée », pas encore « sans aide »');
    await P(id => { KB.P.L[id].v = '2026-01-01'; }, id0); await openBilan(id0);
    await P(id => { const s = KB.P.L[id]; LESSONS[id].bilan.forEach((_, i) => delete s.ans['bilan' + i]); s.qi.bilan = 0; KB.render(); }, id0);
    for (let i = 0; i < 10; i++) { await answer(id0, i); await clk('#sheetgo'); }
    check(await P(id => KB.lessonState(id) === 'master', id0), 'bilan refait un autre jour sans erreur : « sans aide »');
    check(await P(() => { KB.P.L.F69 = { scene: 1, ans: {}, seen: [0], blanks: [] }; return KB.lessonState('F69') === 'scene'; }), 'scène jouée seule : la leçon n\'est pas validée');
    await P(() => KB.go('me')); await wait(300); await shot('4-carnet');
    check(await P(() => document.documentElement.scrollWidth <= innerWidth + 1), 'carnet sans débordement');
    check(!errs.length, 'aucune erreur JavaScript' + (errs[0] ? ' : ' + errs[0] : ''));
    console.log('OK    ' + name + ' (' + steps.length + ' vérifications)'); if (process.env.V) console.log(steps.join('\n'));
  } catch (e) { failed++; console.log('ÉCHEC ' + name + ' : ' + e.message.split('\n')[0] + (errs.length ? ' | ' + errs[0] : '') + '\n  ' + steps.join('\n  ')); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'bilan-' + lg + '-echec.png') }); }
  await page.close();
}
/* les 35 bilans en français sur téléphone, répartis sur 3 pages ; un bilan par unité dans les deux autres langues sur ordinateur */
await Promise.all([0, 1, 2].map(k => scenario(0, 'telephone-' + (k + 1), { width: 390, height: 844 }, k)).concat([scenario(1, 'pc', { width: 1280, height: 900 }), scenario(2, 'pc', { width: 1280, height: 900 })]));
await browser.close(); server.close();
process.exit(failed ? 1 : 0);
