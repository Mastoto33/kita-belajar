// Prépare les leçons Jalan Bahasa pour un chargement progressif.
// Source (à éditer) : courses/id/jalan-wNN.js, puis jalan-extra.js et jalan-bipa.js qui les complètent.
// Sortie (générée, ne pas éditer) :
//   courses/id/dist/index.js : un résumé de chaque leçon (titre, unité, mots), chargé au démarrage ;
//   courses/id/dist/uNNN.js  : le contenu complet d'une unité, chargé quand l'élève en a besoin.
// Lancé par .github/workflows/lessons.yml à chaque push qui touche courses/id/jalan-*.js.
import fs from 'node:fs';
import vm from 'node:vm';
const D = 'courses/id', OUT = D + '/dist';
const files = fs.readdirSync(D).filter(f => /^jalan-w\d+\.js$/.test(f)).sort().concat(['jalan-extra.js', 'jalan-bipa.js'].filter(f => fs.existsSync(D + '/' + f)));
const ctx = { LESSONS: {}, TESTS: {}, RECAPS: {} }; ctx.window = ctx; vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(D + '/' + f, 'utf8'), ctx, { filename: f });
const L = ctx.LESSONS, KEEP = ['id', 'kind', 'unit', 'num', 'level', 'title', 'short', 'sub', 'emoji', 'goal', 'words', 'cando'];
const idx = {}, byUnit = {};
for (const [id, l] of Object.entries(L)) {
  const s = { stub: 1 }; KEEP.forEach(k => { if (l[k] !== undefined) s[k] = l[k]; }); if (!s.id) s.id = id; idx[id] = s;
  (byUnit[l.unit] = byUnit[l.unit] || {})[id] = l;
}
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const head = '/* Généré par scripts/build-lessons.mjs depuis courses/id/jalan-*.js : ne pas éditer. */\n';
fs.writeFileSync(OUT + '/index.js', head + 'window.LESSONS=window.LESSONS||{};Object.assign(window.LESSONS,' + JSON.stringify(idx) + ');\n');
for (const [u, ls] of Object.entries(byUnit)) fs.writeFileSync(OUT + '/u' + u + '.js', head + 'Object.assign(window.LESSONS,' + JSON.stringify(ls) + ');\n');
console.log('leçons', Object.keys(L).length, 'unités', Object.keys(byUnit).length, 'index', Math.round(fs.statSync(OUT + '/index.js').size / 1024) + ' Ko');
