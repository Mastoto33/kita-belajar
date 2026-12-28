// Test de bout en bout de Réviser (engine/reviser.js), en indonésien et en français.
// Usage : node tools/reviser.mjs [dossier-captures]
// Vérifie : page vide au départ, dose de 10 cartes (5 mots nouveaux au plus) quel que soit le retard, mots des
// leçons non terminées mis de côté mais conservés, aspects variés, mot raté qui recule d'un cran et revient demain,
// fin de dose sans chiffre rouge, chaque aspect jouable, fusion de deux appareils.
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

async function scenario(course, device, size, ui = 0) {
  const name = course + ' · ' + device + ' · interface ' + ['fr', 'en'][ui], errs = [], steps = [];
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: SHOTS ? 2 : 1 });
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  page.on('pageerror', e => errs.push('erreur JS : ' + e.message));
  // une voix simulée, pour jouer aussi les cartes d'écoute
  await page.addInitScript(() => { const v = ['id-ID', 'fr-FR'].map(l => ({ lang: l, name: l })); speechSynthesis.getVoices = () => v; speechSynthesis.speak = () => {}; window.SpeechSynthesisUtterance = function () {}; });
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const wait = ms => page.waitForTimeout(ms || 120), $ = s => page.$(s);
  const shot = async n => { if (SHOTS) { await wait(500); await page.screenshot({ path: path.join(SHOTS, `${course}-${device}-${n}.png`) }); } };
  const P = f => page.evaluate(f);
  // joue la carte affichée ; bad = se tromper. Renvoie le type de carte.
  async function play(bad) {
    const kind = await page.getAttribute('.rv-card', 'data-kind');
    if (await $('[data-rv=met]')) { if (!play.met) { play.met = 1; await shot('2-nouveau-mot'); } await page.click('[data-rv=met]'); await wait(); return 'new'; }
    if (kind === 'speak') { await page.click('[data-rv=show]'); await wait(); await page.click('[data-rv=said][data-k="' + (bad ? 0 : 1) + '"]'); await wait(); return kind; }
    const c = await P(() => { const c = KB.RS.cur; return { ok: c.q[2], n: c.q[1].length, y: c.q[4] && c.q[4].y, tk: c.q[4] && c.q[4].tk, a: c.q[1][0], p: c.q[4] && c.q[4].p, r: c.q[4] && c.q[4].r, w: c.w && c.w[1] }; });
    if (c.tk) check(c.tk.every(z => /[\p{L}\d]/u.test(z)), 'phrase à reconstruire : aucun signe de ponctuation isolé');
    for (let k = 0; k < (bad ? 2 : 1); k++) {
      if (await $('#rvin')) { await page.fill('#rvin', bad ? 'zzzzzz' : c.w); await page.click('[data-rv=type]'); await wait(); break; }
      else if (c.y === 'R') { const w = c.a.split(' '), used = []; if (bad) w.reverse(); for (const x of w) { const i = c.tk.findIndex((z, j) => z === x && !used.includes(j)); used.push(i); await page.click('[data-op=tok][data-k="' + i + '"]'); } await page.click('[data-op=build]'); await wait(); if (bad && await $('[data-op=clear]')) await page.click('[data-op=clear]'); }
      else if (c.y === 'T' || c.y === 'X') { await page.fill('.kbxin', bad ? 'zzzzzz' : c.a); await page.click('[data-op=type]'); await wait(); }
      else if (c.y === 'A') { for (let i = 0; i < c.p.length; i++) { await page.click('[data-op=left][data-k="' + i + '"]'); await page.click('[data-op=right][data-k="' + i + '"]'); } await wait(); break; }
      else { const ks = await page.$$eval('.rv-card .opt:not([disabled])', els => els.map(e => +e.dataset.k)); await page.click('.rv-card .opt[data-k="' + (bad ? ks.find(z => z !== c.ok) : c.ok) + '"]'); await wait(); if (await $('[data-rv=next]')) break; }
    }
    check(await $('[data-rv=next]') !== null, 'carte « ' + kind + ' » : réponse corrigée'); return kind;
  }
  const cont = async () => { if (await $('[data-rv=next]')) { await page.click('[data-rv=next]'); await wait(); } };
  try {
    await page.goto(BASE + '/index.html'); await wait(800);
    await page.click('[data-act=uilang] >> nth=' + ui + ''); await page.click('[data-act=guest]'); await page.fill('#wname', 'Test');
    await page.click('[data-act=wcourse][data-c=' + course + ']'); await page.click('[data-act=wgo]'); await wait(900);
    await P(() => KB.go('review')); await wait(400);
    check(await $('.rv-hero.empty') !== null && await $('.dotn') === null, 'sans leçon terminée : page d\'accueil douce, aucun signal');
    // 6 leçons terminées sans jamais réviser, plus 2 leçons seulement ouvertes à l'époque (mots ajoutés d'office)
    const set = await P(() => { const ids = KB.C.lessonIds.slice(0, 8), t = '2026-01-01', KP = KB.P; let n = 0;
      ids.forEach((id, i) => { KP.L[id] = i < 6 ? { done: true } : { seen: [0] }; LESSONS[id].words.forEach((_, k) => { KP.srs[id + '#' + k] = { b: 0, d: t, n: 0, x: 0 }; n++; }); });
      KP.mist = []; KB.save(); return { n, open: ids.slice(6) }; });
    await page.reload(); await wait(900); await P(() => KB.go('review')); await wait(400);
    check(set.n >= 60 && await P(() => KBREV.left()) === 10, set.n + ' mots en attente : la dose reste à 10 cartes');
    check(await page.$eval('.dotn', e => e.textContent) === '', 'menu : un point discret, aucun chiffre');
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'page sans débordement horizontal');
    await shot('1-page');
    await page.click('[data-rv=go]'); await wait(300);
    const q = await P(() => KB.RS.q.map(x => ({ s: x.s, k: x.k, f: x.f })));
    check(q.length === 10 && q.filter(x => x.f).length <= 5 && new Set(q.map(x => x.s)).size >= 4, 'dose : 10 cartes, ' + q.filter(x => x.f).length + ' mots nouveaux, aspects ' + [...new Set(q.map(x => x.s))].join(', '));
    check(!q.some(x => x.s === 'word' && set.open.includes(x.k.split('#')[0])), 'mots des leçons non terminées : pas proposés');
    const got = {};
    for (let i = 0; i < 40 && await $('.rv-card'); i++) { const k = await play(false); if (!got[k]) { got[k] = 1; await shot('2-' + k); } await cont(); }
    check(await $('.rv-hero.end') !== null, 'séance terminée'); await shot('3-fin');
    await page.click('[data-rv=home]'); await wait(300);
    check(await P(() => KBREV.left()) === 0 && await $('.dotn') === null && await $('.rv-hero.ok') !== null, 'dose finie : plus aucun signal, « C\'est fait pour aujourd\'hui »');
    await shot('4-fait');
    check(await P(() => Object.keys(KB.P.srs).length) === set.n, 'aucun mot effacé du profil (' + set.n + ')');
    // un mot raté recule d'un cran et revient demain, sans rester « à faire »
    const r = await P(() => { const k = KB.C.lessonIds[0] + '#0'; Object.keys(KB.P.srs).forEach(x => { KB.P.srs[x].d = '2099-01-01'; KB.P.srs[x].n = 1; }); KB.P.srs[k] = { b: 4, d: '2026-01-01', n: 4, x: 0 }; KB.P.days = {}; KB.render(); return k; });
    await page.click('[data-rv=tile][data-k=word]'); await wait(300);
    check(await P(() => KB.RS.q[0].k) === r, 'le mot à revoir passe en premier');
    await play(true); await shot('5-rate');
    const c = await page.evaluate(k => ({ c: KB.P.srs[k], again: KB.RS.q.filter(x => x.k === k).length }), r);
    const tom = await P(() => { const d = new Date(); d.setDate(d.getDate() + 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
    check(c.c.b === 3 && c.c.d === tom && c.again === 2, 'mot raté : un cran de moins, revient demain, repasse en fin de séance');
    await page.click('[data-rv=home]'); await wait();
    // chaque aspect se lance seul ; une erreur y est acceptée aussi
    for (const k of ['gram', 'listen', 'build', 'read', 'speak']) { await page.click('[data-rv=tile][data-k=' + k + ']'); await wait(200);
      check(await page.getAttribute('.rv-card', 'data-kind') === k, 'aspect « ' + k + ' » : s\'ouvre'); await shot('6-' + k); await play(true); await cont(); check(await $('.rv-card') !== null, 'aspect « ' + k + ' » : continue après une erreur'); await page.click('[data-rv=home]'); await wait(); }
    const m = await P(() => { const a = { rv: { q: { x: [1, '2026-01-02'], y: [2, '2026-01-09'] } } }; revMerge(a, { rv: { q: { x: [3, '2026-02-01'], z: [1, '2026-01-01'] } } }); return a.rv.q; });
    check(m.x[0] === 3 && m.y[0] === 2 && m.z[0] === 1, 'deux appareils : révisions fusionnées sans perte');
    check(!errs.length, 'aucune erreur JavaScript' + (errs[0] ? ' : ' + errs[0] : ''));
    console.log('OK    ' + name + ' (' + steps.length + ' vérifications)'); if (process.env.V) console.log(steps.join('\n'));
  } catch (e) { failed++; console.log('ÉCHEC ' + name + ' : ' + e.message.split('\n')[0] + (errs.length ? ' | ' + errs[0] : '') + '\n  ' + steps.join('\n  ')); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, course + '-' + device + '-echec.png') }); }
  await page.close();
}
/* le français en interface française n'a pas de traduction des répliques : exercices en français seulement */
await Promise.all([scenario('id', 'telephone', { width: 390, height: 844 }), scenario('fr', 'pc', { width: 1280, height: 900 }), scenario('fr', 'telephone', { width: 390, height: 844 }, 1)]);
await browser.close(); server.close();
process.exit(failed ? 1 : 0);
