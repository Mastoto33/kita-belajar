// Prépare les leçons Jalan Bahasa pour un chargement progressif.
// Source (à éditer) : courses/id/jalan-wNN.js, puis jalan-extra.js et jalan-bipa.js qui les complètent.
// Sortie (générée, ne pas éditer) :
//   courses/id/dist/index.js : un résumé de chaque leçon (titre, unité, mots), chargé au démarrage ;
//   courses/id/dist/uNNN.js  : le contenu complet d'une unité, chargé quand l'élève en a besoin.
// Lancé par .github/workflows/lessons.yml à chaque push sur main qui touche un fichier de cours (courses/id/*.js, courses/fr/*.js).
// Contrôle : node scripts/check-content.mjs signale des leçons préparées qui ne correspondent plus aux sources.
import fs from 'node:fs';
import vm from 'node:vm';
const D = 'courses/id', OUT = D + '/dist';
const files = fs.readdirSync(D).filter(f => /^jalan-w\d+\.js$/.test(f)).sort().concat(['jalan-extra.js', 'jalan-bipa.js'].filter(f => fs.existsSync(D + '/' + f)));
const ctx = { LESSONS: {}, TESTS: {}, RECAPS: {} }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('engine/exercices.js', 'utf8'), ctx, { filename: 'engine/exercices.js' }); // lecture des questions (KBX.parse)
for (const f of files) vm.runInContext(fs.readFileSync(D + '/' + f, 'utf8'), ctx, { filename: f });
const L = ctx.LESSONS, KEEP = ['id', 'kind', 'unit', 'num', 'level', 'title', 'short', 'sub', 'emoji', 'goal', 'words', 'cando', 'type', 'en', 'min'];
const idx = {}, byUnit = {};
for (const [id, l] of Object.entries(L)) {
  const s = { stub: 1 }; KEEP.forEach(k => { if (l[k] !== undefined) s[k] = l[k]; }); if (!s.id) s.id = id; idx[id] = s;
  (byUnit[l.unit] = byUnit[l.unit] || {})[id] = l;
}
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const head = '/* Généré par scripts/build-lessons.mjs depuis courses/id/jalan-*.js : ne pas éditer. */\n';
fs.writeFileSync(OUT + '/index.js', head + 'window.LESSONS=window.LESSONS||{};Object.assign(window.LESSONS,' + JSON.stringify(idx) + ');\n');
for (const [u, ls] of Object.entries(byUnit)) fs.writeFileSync(OUT + '/u' + u + '.js', head + 'Object.assign(window.LESSONS,' + JSON.stringify(ls) + ');\n');
// Version anglaise : courses/id/en/*.json (texte français -> anglais), écrite dans dist/en/ avec la même forme.
// Un texte sans traduction reste en français : on peut traduire semaine par semaine.
const EN = {}; if (fs.existsSync(D + '/en')) for (const f of fs.readdirSync(D + '/en').filter(f => f.endsWith('.json')).sort()) Object.assign(EN, JSON.parse(fs.readFileSync(D + '/en/' + f, 'utf8')));
const SKIP = new Set(['id', 'kind', 'emoji', 'level', 'say']); // title traduit : seuls les titres de fiche culture sont en français
const tr = (o, k) => typeof o === 'string' ? (SKIP.has(k) ? o : (EN[o] != null ? EN[o] : o)) : Array.isArray(o) ? o.map(x => tr(x, k)) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([kk, v]) => [kk, tr(v, kk)])) : o;
fs.mkdirSync(OUT + '/en', { recursive: true });
fs.writeFileSync(OUT + '/en/index.js', head + 'window.LESSONS=window.LESSONS||{};Object.assign(window.LESSONS,' + JSON.stringify(tr(idx)) + ');\n');
for (const [u, ls] of Object.entries(byUnit)) fs.writeFileSync(OUT + '/en/u' + u + '.js', head + 'Object.assign(window.LESSONS,' + JSON.stringify(tr(ls)) + ');\n');
// Test de placement anglais : données traduites avec courses/id/en/placement.json, même code d'écran.
const PLF = D + '/placement.js', PLJ = D + '/en/placement.json';
if (fs.existsSync(PLF) && fs.existsSync(PLJ)) {
  const src = fs.readFileSync(PLF, 'utf8'), cut = src.indexOf('\n/* ----'), pc = { window: {} }; vm.createContext(pc);
  vm.runInContext(src.slice(0, cut), pc); const PD = JSON.parse(fs.readFileSync(PLJ, 'utf8'));
  const ptr = o => typeof o === 'string' ? (PD[o] != null ? PD[o] : o) : Array.isArray(o) ? o.map(ptr) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, ptr(v)])) : o;
  fs.writeFileSync(OUT + '/en/placement.js', head + 'window.PLACEMENT=' + JSON.stringify(ptr(pc.window.PLACEMENT)) + ';\n' + src.slice(cut));
}
const used = new Set(); const walk = o => { if (typeof o === 'string') { if (EN[o] != null) used.add(o); } else if (o && typeof o === 'object') Object.values(o).forEach(walk); }; walk(L);
console.log('anglais :', Object.keys(EN).length, 'traductions, dont', used.size, 'utilisées');
console.log('leçons', Object.keys(L).length, 'unités', Object.keys(byUnit).length, 'index', Math.round(fs.statSync(OUT + '/index.js').size / 1024) + ' Ko');
// Parcours de français « En route » (courses/fr/route-wNN.js) : même découpage, contenu déjà en anglais + français.
{
  const D2 = 'courses/fr', OUT2 = D2 + '/dist';
  const f2 = fs.existsSync(D2) ? fs.readdirSync(D2).filter(f => /^a1-base\.js$/.test(f)).concat(fs.readdirSync(D2).filter(f => /^a[12]-u\d+\.js$/.test(f)).sort(), fs.readdirSync(D2).filter(f => /^bilan-u\d+\.js$/.test(f)).sort(), fs.readdirSync(D2).filter(f => /^route-w\d+\.js$/.test(f)).sort()).concat(['route-extra.js'].filter(f => fs.existsSync(D2 + '/' + f))) : [];
  if (f2.length) {
    const c2 = { LESSONS: {}, TESTS: {} }; c2.window = c2; vm.createContext(c2);
    vm.runInContext(fs.readFileSync('engine/exercices.js', 'utf8'), c2, { filename: 'engine/exercices.js' }); // lecture des questions (KBX.parse)
    for (const f of f2) vm.runInContext(fs.readFileSync(D2 + '/' + f, 'utf8'), c2, { filename: f });
    const ix = {}, bu = {};
    for (const [id, l] of Object.entries(c2.LESSONS)) {
      const s = { stub: 1 }; KEEP.forEach(k => { if (l[k] !== undefined) s[k] = l[k]; }); if (!s.id) s.id = id; ix[id] = s;
      (bu[l.unit] = bu[l.unit] || {})[id] = l;
    }
    fs.rmSync(OUT2, { recursive: true, force: true }); fs.mkdirSync(OUT2, { recursive: true });
    const h2 = '/* Généré par scripts/build-lessons.mjs depuis courses/fr/route-*.js : ne pas éditer. */\n';
    fs.writeFileSync(OUT2 + '/index.js', h2 + 'window.LESSONS=window.LESSONS||{};Object.assign(window.LESSONS,' + JSON.stringify(ix) + ');\n');
    for (const [u, ls] of Object.entries(bu)) fs.writeFileSync(OUT2 + '/u' + u + '.js', h2 + 'Object.assign(window.LESSONS,' + JSON.stringify(ls) + ');\n');
    console.log('français : leçons', Object.keys(c2.LESSONS).length, 'unités', Object.keys(bu).length);
  }
}
