// Chargement des contenus de cours hors navigateur, pour les scripts de contrôle et les tests.
// Même ordre de chargement que scripts/build-lessons.mjs.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ls = d => fs.existsSync(path.join(ROOT, d)) ? fs.readdirSync(path.join(ROOT, d)) : [];

export const SOURCES = {
  id: () => ls('courses/id').filter(f => /^jalan-w\d+\.js$/.test(f)).sort()
    .concat(['jalan-extra.js', 'jalan-bipa.js'].filter(f => fs.existsSync(path.join(ROOT, 'courses/id', f))))
    .map(f => 'courses/id/' + f),
  fr: () => ls('courses/fr').filter(f => /^a1-base\.js$/.test(f))
    .concat(ls('courses/fr').filter(f => /^a[12]-u\d+\.js$/.test(f)).sort(), ls('courses/fr').filter(f => /^bilan-u\d+\.js$/.test(f)).sort(), ls('courses/fr').filter(f => /^route-w\d+\.js$/.test(f)).sort())
    .concat(['route-extra.js'].filter(f => fs.existsSync(path.join(ROOT, 'courses/fr', f))))
    .map(f => 'courses/fr/' + f),
};

export function loadLessons(lang) {
  const ctx = { LESSONS: {}, TESTS: {}, RECAPS: {} }; ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(rd('engine/exercices.js'), ctx, { filename: 'engine/exercices.js' });
  for (const f of SOURCES[lang]()) vm.runInContext(rd(f), ctx, { filename: f });
  return ctx.LESSONS;
}

// Extrait l'objet COURSES d'app.js (accolades équilibrées, chaînes ignorées) et l'évalue à part.
export function loadCourses() {
  const src = rd('app.js'), start = src.indexOf('const COURSES={');
  if (start < 0) throw new Error('COURSES introuvable dans app.js');
  let i = src.indexOf('{', start), depth = 0, q = null;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (q) { if (ch === '\\') i++; else if (ch === q) q = null; continue; }
    if (ch === '"' || ch === "'" || ch === '`') q = ch;
    else if (ch === '{') depth++;
    else if (ch === '}' && --depth === 0) break;
  }
  const ctx = {}; vm.createContext(ctx);
  return vm.runInContext('(' + src.slice(src.indexOf('{', start), i + 1) + ')', ctx);
}

export function loadPlacement() {
  const src = rd('courses/id/placement.js'), cut = src.indexOf('\n/* ----');
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(cut > 0 ? src.slice(0, cut) : src, ctx);
  return ctx.window.PLACEMENT;
}

export function loadEN() {
  const EN = {};
  for (const f of ls('courses/id/en').filter(f => f.endsWith('.json') && f !== 'placement.json').sort())
    Object.assign(EN, JSON.parse(rd('courses/id/en/' + f)));
  return EN;
}
