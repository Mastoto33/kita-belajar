// Contrôle automatique des contenus de cours (français et indonésien).
// Usage : node scripts/check-content.mjs [--strict]
//   Erreur  = contenu cassé (bonne réponse hors des options, champ obligatoire vide, unité inconnue…) : code de sortie 1.
//   Alerte  = à regarder (doublon d'option, traduction anglaise manquante…) : bloquante seulement avec --strict.
// Vérifie aussi que les leçons préparées (courses/*/dist) correspondent aux sources.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, loadLessons, loadCourses, loadPlacement, loadEN } from './lib/content.mjs';

const errors = [], warnings = [];
const err = (where, msg) => errors.push(where + ' : ' + msg);
const warn = (where, msg) => warnings.push(where + ' : ' + msg);
const str = s => typeof s === 'string' && s.trim().length > 0;

// Une question = [énoncé, [options], index de la bonne réponse, explication]
function checkQ(where, q) {
  if (!Array.isArray(q) || q.length < 3) return err(where, 'question mal formée');
  const [stem, opts, ok, why] = q;
  if (!str(stem)) err(where, 'énoncé vide');
  if (!Array.isArray(opts) || opts.length < 2) return err(where, 'moins de 2 options');
  opts.forEach((o, i) => { if (!str(o)) err(where, 'option ' + (i + 1) + ' vide'); });
  if (!Number.isInteger(ok) || ok < 0 || ok >= opts.length) err(where, 'bonne réponse hors des options (' + ok + ')');
  const seen = new Set(opts.map(o => String(o).trim().toLowerCase()));
  if (seen.size !== opts.length) warn(where, 'options en double');
  if (why !== undefined && typeof why !== 'string') err(where, 'explication non textuelle');
  if (/\{[^}]*\}/.test(stem + opts.join(' '))) err(where, 'gabarit {…} dans une question (Réviser affiche le texte brut)');
}

function checkWords(where, words, minLen) {
  if (!Array.isArray(words) || !words.length) return err(where, 'aucun mot');
  words.forEach((w, i) => {
    if (!Array.isArray(w) || w.length < minLen) return err(where, 'mot ' + (i + 1) + ' mal formé');
    if (!str(w[1]) || !str(w[2])) err(where, 'mot ' + (i + 1) + ' : mot ou traduction vide');
  });
}

function checkJalan(id, L) {
  if (!Array.isArray(L.dialogues) || !L.dialogues.length) err(id, 'aucun dialogue');
  (L.dialogues || []).forEach((d, i) => (d.lines || []).forEach((l, j) => {
    if (!Array.isArray(l) || l.length < 4 || !str(l[2]) || !str(l[3])) err(id, 'dialogue ' + (i + 1) + ' ligne ' + (j + 1) + ' : texte ou traduction vide');
  }));
  (L.notes || []).forEach((n, i) => { if (!str(n.t) || !str(n.h)) err(id, 'note ' + (i + 1) + ' vide'); });
  (L.ex1 || []).forEach((x, i) => { if (!Array.isArray(x) || !str(x[0]) || !str(x[1])) err(id, 'ex1 ' + (i + 1) + ' vide'); });
  if (!Array.isArray(L.quiz) || !L.quiz.length) err(id, 'aucun quiz');
  (L.quiz || []).forEach((q, i) => checkQ(id + ' quiz ' + (i + 1), q));
  (L.comp || []).forEach((q, i) => checkQ(id + ' comp ' + (i + 1), q));
  if (L.review && !(L.words || []).length) return; // une révision peut n'apporter aucun mot nouveau
  checkWords(id, L.words, 3);
}

function checkGram(id, L) {
  if (!['g', 'v', 'm'].includes(L.type)) err(id, 'type inconnu « ' + L.type + ' »');
  if (!str(L.en)) err(id, 'titre anglais vide');
  if (!Array.isArray(L.steps) || !L.steps.length) err(id, 'aucune étape');
  (L.steps || []).forEach((s, i) => {
    const w = id + ' étape ' + (i + 1);
    if (!str(s.t)) err(w, 'titre vide');
    if (!str(s.rule) && !s.table) err(w, 'ni règle ni tableau');
    if (s.table) {
      const [head, ...rows] = s.table;
      if (!Array.isArray(head) || !rows.length) err(w, 'tableau vide');
      else rows.forEach((r, j) => { if (!Array.isArray(r) || r.length !== head.length) err(w, 'tableau, ligne ' + (j + 1) + ' : ' + (r && r.length) + ' cases au lieu de ' + head.length); });
    }
    if (s.ex) {
      if (!Array.isArray(L['x' + i]) || !L['x' + i].length) err(w, 'exercice sans questions');
      (L['x' + i] || []).forEach((q, j) => checkQ(w + ' exercice q' + (j + 1), q));
    }
  });
  if (!L.story || !Array.isArray(L.story.lines) || !L.story.lines.length) err(id, 'histoire vide');
  else L.story.lines.forEach((l, j) => { if (!Array.isArray(l) || !str(l[1]) || !str(l[2])) err(id, 'histoire ligne ' + (j + 1) + ' : texte ou traduction vide'); });
  if (!Array.isArray(L.bilan) || !L.bilan.length) err(id, 'aucun bilan');
  (L.bilan || []).forEach((q, i) => checkQ(id + ' bilan ' + (i + 1), q));
  (L.comp || []).forEach((q, i) => checkQ(id + ' comp ' + (i + 1), q));
  checkWords(id, L.words, 3);
}

const COURSES = loadCourses();
const total = {};
for (const lang of ['id', 'fr']) {
  const C = COURSES[lang], LS = loadLessons(lang);
  const units = new Map((C.units || []).map(u => [u.n, u]));
  const inLevels = new Set(C.levels.flatMap(lv => lv.units));
  const used = new Set();
  total[lang] = Object.keys(LS).length;
  const nums = new Map();
  for (const [id, L] of Object.entries(LS)) {
    const w = lang + ' ' + id;
    if (L.id !== id) err(w, 'id interne « ' + L.id + ' » différent de la clé');
    if (!units.has(L.unit)) err(w, 'unité ' + L.unit + ' absente de COURSES.' + lang + '.units');
    else if (!inLevels.has(L.unit)) warn(w, 'unité ' + L.unit + ' rattachée à aucun niveau');
    used.add(L.unit);
    if (!str(L.title)) err(w, 'titre vide');
    if (!str(L.goal)) err(w, 'objectif vide');
    if (!Array.isArray(L.cando) || !L.cando.length) err(w, '« je sais faire » vide');
    const k = L.kind + ':' + L.num; if (nums.has(k)) err(w, 'numéro ' + L.num + ' déjà pris par ' + nums.get(k)); else nums.set(k, id);
    if (L.kind === 'jalan') checkJalan(w, L);
    else if (L.kind === 'gram') checkGram(w, L);
    else err(w, 'format inconnu « ' + L.kind + ' »');
  }
  for (const u of inLevels) if (!used.has(u)) err(lang + ' unité ' + u, 'listée dans un niveau mais sans aucune leçon');
}

// Test de placement (indonésien)
{
  const P = loadPlacement();
  if (!P || !Array.isArray(P.halves) || !P.halves.length) err('placement id', 'données absentes');
  else P.halves.forEach((h, i) => {
    if (!Array.isArray(h.qs) || !h.qs.length) err('placement id ' + h.label, 'aucune question');
    (h.qs || []).forEach((q, j) => checkQ('placement id ' + (h.label || i) + ' q' + (j + 1), q));
    if (!loadLessons.cache) loadLessons.cache = loadLessons('id');
    if (h.start && !loadLessons.cache['J' + h.start]) err('placement id ' + h.label, 'renvoie vers J' + h.start + ' qui n\'existe pas');
  });
}

// Traduction anglaise de l'indonésien : textes français des leçons sans anglais
{
  const EN = loadEN(), LS = loadLessons('id'), miss = {};
  const need = (id, s) => { if (str(s) && EN[s] == null) (miss[id] = miss[id] || []).push(s); };
  for (const [id, L] of Object.entries(LS)) {
    need(id, L.goal); (L.cando || []).forEach(x => need(id, x));
    (L.dialogues || []).forEach(d => { need(id, d.sit); (d.lines || []).forEach(l => need(id, l[3])); });
    [...(L.notes || []), ...(L.more || [])].forEach(x => need(id, x.h));
    if (L.culture) need(id, L.culture.text);
    (L.words || []).forEach(w => need(id, w[2]));
  }
  for (const [id, xs] of Object.entries(miss)) warn('id ' + id + ' anglais', xs.length + ' texte(s) sans traduction, ex. « ' + xs[0].slice(0, 60) + ' »');
}

// Leçons préparées à jour : on reconstruit dans un dossier temporaire et on compare
{
  const T = fs.mkdtempSync(path.join(os.tmpdir(), 'kb-check-'));
  try {
    fs.cpSync(path.join(ROOT, 'courses'), path.join(T, 'courses'), { recursive: true });
    fs.cpSync(path.join(ROOT, 'scripts'), path.join(T, 'scripts'), { recursive: true });
    execFileSync(process.execPath, ['scripts/build-lessons.mjs'], { cwd: T, stdio: 'pipe' });
    const list = d => fs.existsSync(d) ? fs.readdirSync(d, { recursive: true }).filter(f => fs.statSync(path.join(d, f)).isFile()).sort() : [];
    for (const lang of ['id', 'fr']) {
      const a = path.join(ROOT, 'courses', lang, 'dist'), b = path.join(T, 'courses', lang, 'dist');
      const fa = list(a), fb = list(b);
      for (const f of new Set([...fa, ...fb])) {
        const pa = path.join(a, f), pb = path.join(b, f);
        if (!fs.existsSync(pa)) err('dist ' + lang, f + ' manquant : lancer node scripts/build-lessons.mjs');
        else if (!fs.existsSync(pb)) err('dist ' + lang, f + ' en trop (plus produit par les sources)');
        else if (fs.readFileSync(pa, 'utf8') !== fs.readFileSync(pb, 'utf8')) err('dist ' + lang, f + ' pas à jour : lancer node scripts/build-lessons.mjs');
      }
    }
  } finally { fs.rmSync(T, { recursive: true, force: true }); }
}

// Service worker : chaque fichier de CORE doit exister
{
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const core = (sw.match(/const CORE = \[([\s\S]*?)\];/) || [])[1] || '';
  for (const f of core.match(/'[^']+'/g) || []) {
    const p = f.slice(1, -1); if (p === './') continue;
    if (!fs.existsSync(path.join(ROOT, p))) err('sw.js CORE', p + ' n\'existe pas');
  }
  // Les fichiers chargés au démarrage par chaque cours doivent être en cache
  for (const lang of ['id', 'fr']) for (const f of COURSES[lang].files || []) if (!core.includes("'" + f + "'")) err('sw.js CORE', f + ' (chargé au démarrage du cours ' + lang + ') absent du cache');
}

const strict = process.argv.includes('--strict');
console.log('Leçons contrôlées : indonésien ' + total.id + ', français ' + total.fr);
if (warnings.length) {
  console.log('\nAlertes (' + warnings.length + ') :');
  const show = process.argv.includes('--all') ? warnings : warnings.slice(0, 25);
  show.forEach(w => console.log('  · ' + w));
  if (show.length < warnings.length) console.log('  … ' + (warnings.length - show.length) + ' de plus (--all pour tout voir)');
}
if (errors.length) { console.log('\nErreurs (' + errors.length + ') :'); errors.forEach(e => console.log('  ✗ ' + e)); }
else console.log('\nAucune erreur.');
process.exit(errors.length || (strict && warnings.length) ? 1 : 0);
