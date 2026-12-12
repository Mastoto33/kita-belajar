// Liste les textes français des leçons Jalan Bahasa pas encore traduits en anglais.
// Usage : node scripts/jalan-en-todo.mjs 1 7  (leçons 1 à 7) -> JSON { "texte français": "" }
// Les traductions vont dans courses/id/en/*.json (clé = texte français exact, valeur = anglais).
import fs from 'node:fs';
import vm from 'node:vm';
const D = 'courses/id';
const files = fs.readdirSync(D).filter(f => /^jalan-w\d+\.js$/.test(f)).sort().concat(['jalan-extra.js', 'jalan-bipa.js'].filter(f => fs.existsSync(D + '/' + f)));
const ctx = { LESSONS: {}, TESTS: {}, RECAPS: {} }; ctx.window = ctx; vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(D + '/' + f, 'utf8'), ctx, { filename: f });
const done = {}; for (const f of fs.readdirSync(D + '/en').filter(f => f.endsWith('.json'))) Object.assign(done, JSON.parse(fs.readFileSync(D + '/en/' + f, 'utf8')));
const a = +process.argv[2] || 1, b = +process.argv[3] || a;
const FR = /[éèêàùçôîœâ«]|\b(le|la|les|des|une|un|du|et|ou|pour|avec|dans|sur|ton|ta|tu|il|elle|est|sont|pas|que|qui|de|à|au|je|j|vous|nous|ils|elles|oui|non|se|dit|quoi|veux|comment|mon|ma|mes|on|ce|ça|en|y|faut|peux|aux|plus|moins|très|trop|bien|mal|sans|chez)\b/i;
const out = {};
const add = (s, force) => { if (typeof s !== 'string' || !s.trim() || done[s] != null) return; if (force || FR.test(s)) out[s] = ''; };
for (let n = a; n <= b; n++) {
  const L = ctx.LESSONS['J' + n]; if (!L) continue;
  add(L.goal, 1); (L.cando || []).forEach(x => add(x, 1));
  (L.dialogues || []).forEach(d => { add(d.sit, 1); (d.lines || []).forEach(l => add(l[3], 1)); });
  [...(L.notes || []), ...(L.more || [])].forEach(x => { add(x.t); add(x.h, 1); });
  if (L.pron) add(L.pron.html, 1);
  if (L.culture) { add(L.culture.title); add(L.culture.text, 1); }
  (L.ex1 || []).forEach(x => add(x[1], 1));
  const F = process.argv.includes('--all'); [...(L.quiz || []), ...(L.comp || [])].forEach(q => { add(q[0], F); (q[1] || []).forEach(o => add(o, F)); add(q[3], F); });
  [...(L.notes || []), ...(L.more || [])].forEach(x => add(x.t, F));
  (L.words || []).forEach(w => { add(w[2], 1); add(w[3], 1); });
  for (const [k, v] of Object.entries(L)) if (!['num','unit','level','title','emoji','goal','dialogues','notes','more','pron','culture','ex1','quiz','comp','words','cando','kind','id'].includes(k)) out['?? champ ' + k] = JSON.stringify(v).slice(0, 200);
}
console.log(JSON.stringify(out, null, 1));
