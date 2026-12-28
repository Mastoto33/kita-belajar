// Contrôle automatique des contenus de cours (français et indonésien).
// Usage : node scripts/check-content.mjs [--strict]
//   Erreur  = contenu cassé (bonne réponse hors des options, champ obligatoire vide, unité inconnue…) : code de sortie 1.
//   Alerte  = à regarder (doublon d'option, traduction anglaise manquante…) : bloquante seulement avec --strict.
// Vérifie aussi que les leçons préparées (courses/*/dist) correspondent aux sources.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { ROOT, loadLessons, loadCourses, loadPlacement, loadEN } from './lib/content.mjs';

const errors = [], warnings = [];
const err = (where, msg) => errors.push(where + ' : ' + msg);
const warn = (where, msg) => warnings.push(where + ' : ' + msg);
const str = s => typeof s === 'string' && s.trim().length > 0;
await import('../engine/explications.js'); const KBWHY = globalThis.KBWHY; // règle associée à chaque question
const Qual = {}; const quality = (crit, id) => (Qual[crit] = Qual[crit] || []).push(id.replace(/^\w+ /, ''));

// Une question = [énoncé, [options], index de la bonne réponse, explication]
function checkQ(where, q) {
  if (!Array.isArray(q) || q.length < 3) return err(where, 'question mal formée');
  const [stem, opts, ok, why] = q;
  if (!str(stem)) err(where, 'énoncé vide');
  const m = q[4] && typeof q[4] === 'object' ? q[4] : null, y = m ? m.y : '';
  if (m && !['', 'T', 'R', 'A', 'E', 'X'].includes(y)) return err(where, 'type d\'exercice inconnu « ' + y + ' »');
  if (!Array.isArray(opts) || opts.length < (['T', 'X', 'R', 'A'].includes(y) ? 1 : 2)) return err(where, 'moins de 2 options');
  if ((y === 'T' || y === 'X') && (!Array.isArray(m.a) || !m.a.length || !m.a.every(str))) err(where, 'réponse attendue vide');
  if (y === 'R' && (!Array.isArray(m.tk) || m.tk.length < 3)) err(where, 'phrase à reconstruire de moins de 3 mots');
  if (y === 'A' && (!Array.isArray(m.p) || m.p.length < 3 || !m.p.every(p => str(p[0]) && str(p[1])))) err(where, 'association : il faut au moins 3 paires « gauche=droite »');
  if (y === 'E' && !str(m.s)) err(where, 'écoute : texte à prononcer vide');
  if (m && m.w) for (const k of Object.keys(m.w)) { if (!opts.includes(k)) err(where, 'explication « ~ » pour une réponse absente : ' + k); if (!str(m.w[k])) err(where, 'explication « ~ » vide'); }
  if (y === 'A' || y === 'R') { if (/\{[^}]*\}/.test(stem + opts.join(' '))) err(where, 'gabarit {…} dans une question (Réviser affiche le texte brut)'); return; }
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
  // Critères de qualité (docs/format-lecon.md §5) : notés à part, résumés en fin de rapport
  const all = Object.keys(L).filter(k => /^x\d+$/.test(k)).flatMap(k => L[k]).concat(L.comp || [], L.bilan || []);
  const types = new Set(all.map(q => (q[4] && q[4].y) || ''));
  if (types.size < 2) quality('3 · un seul type d\'exercice', id);
  const noWhy = all.filter(q => !(q[4] && q[4].w) && (!str(q[3]) || /^→ /.test(q[3]))).length;
  if (noWhy) quality('4 · des erreurs sans explication', id + ' (' + noWhy + ')');
  checkWords(id, L.words, 3);
}

// Un bilan ne doit pas se réussir en touchant toujours la même place : on rejoue l'ordre d'affichage de l'appli
// (KBX.order).
await import('../engine/exercices.js'); const KBX = globalThis.KBX;
function checkGuess(w, L) {
  const sec = L.kind === 'gram' ? 'bilan' : 'quiz', qs = L[sec] || [];
  const need = Math.ceil(qs.length * (L.review ? .7 : .8)), pos = {};
  qs.forEach((q, i) => {
    const y = (q[4] && q[4].y) || ''; if (y !== '' && y !== 'E') return;
    const o = KBX.order(L.id, qs, i), p = o ? o.indexOf(q[2]) : q[2];
    pos[p] = (pos[p] || 0) + 1;
  });
  for (const [p, n] of Object.entries(pos)) if (n >= need) err(w, 'bilan réussi en choisissant toujours la réponse n° ' + (+p + 1) + ' (' + n + ' / ' + qs.length + ')');
}
// Bilans écrits à part (courses/fr/bilan-uNNN.js) : production obligatoire, explications en trois langues, règle existante
function checkBal(w, L, LS) {
  const prod = L.bilan.filter(q => ['T', 'X', 'R'].includes(q[4].y)).length;
  if (prod < 3) err(w, 'bilan : ' + prod + ' production(s), il en faut au moins 3');
  if (!L.bilan.some(q => q[4].y === 'E')) err(w, 'bilan : aucune question d\'écoute');
  L.bilan.forEach((q, i) => {
    const p = q[5]; if (!p || !Array.isArray(p.w) || p.w.length !== 3 || !p.w.every(str)) return err(w + ' bilan ' + (i + 1), 'explication à écrire en français, anglais et indonésien');
    const M = LS[p.l || L.id]; if (!M || !M.steps[p.s]) err(w + ' bilan ' + (i + 1), 'renvoi vers une étape qui n\'existe pas : ' + (p.l || L.id) + '.' + p.s);
    if (q[1].length === 2) err(w + ' bilan ' + (i + 1), 'deux options seulement');
  });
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
    checkGuess(w, L);
    if (L.bal) checkBal(w, L, LS); else if (L.kind === 'gram' && L.level === 'A2') err(w, 'bilan A2 absent de courses/fr/bilan-uNNN.js');
    if (L.kind === 'gram' && !L.bal) (L.bilan || []).forEach((q, i) => { const r = KBWHY.ref(L, 'bilan', i, q); if (!r || !LS[r.l] || !LS[r.l].steps[r.s]) err(w + ' bilan ' + (i + 1), 'aucune règle associée (table A1 d\'engine/explications.js)'); });
  }
  for (const u of inLevels) if (!used.has(u)) err(lang + ' unité ' + u, 'listée dans un niveau mais sans aucune leçon');
  // Référentiel des points de langue (docs/format-lecon.md §6)
  {
    const ctx = { window: {} }; vm.createContext(ctx);
    const f = 'courses/' + lang + '/points.js';
    if (!fs.existsSync(path.join(ROOT, f))) err('points ' + lang, f + ' manquant');
    else {
      vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
      const PTS = (ctx.window.POINTS || {})[lang] || [], ids = new Set(), taught = new Set();
      for (const p of PTS) {
        const w = 'points ' + p.id;
        if (!new RegExp('^' + lang + '\\.[a-z0-9-]+$').test(p.id)) err(w, 'identifiant mal formé (attendu ' + lang + '.nom-en-minuscules)');
        if (ids.has(p.id)) err(w, 'identifiant en double'); ids.add(p.id);
        if (!['A1', 'A2', 'B1', 'B2'].includes(p.lv)) err(w, 'niveau inconnu « ' + p.lv + ' »');
        if (!['gram', 'conj', 'lex', 'com'].includes(p.cat)) err(w, 'catégorie inconnue « ' + p.cat + ' »');
        if (!Array.isArray(p.t) || p.t.length !== 3 || !p.t.every(str)) err(w, 'il faut un titre en français, anglais et indonésien');
        if (!Array.isArray(p.by) || !p.by.length) err(w, 'enseigné dans aucune leçon');
        for (const l of p.by || []) { if (!LS[l]) err(w, 'leçon ' + l + ' introuvable'); else taught.add(l); }
      }
      const orphan = Object.entries(LS).filter(([id, L]) => ['A1', 'A2'].includes(L.level) && !taught.has(id)).map(([id]) => id);
      if (orphan.length) warn('points ' + lang, orphan.length + ' leçon(s) A1-A2 sans point de langue : ' + orphan.join(', '));
      total['pts' + lang] = PTS.length;
      // Page Mémo (courses/<langue>/memo.js) : chaque point rangé dans un seul thème, chaque renvoi vers une note ou une étape qui existe
      {
        const mf = 'courses/' + lang + '/memo.js', w = 'mémo ' + lang;
        vm.runInContext(fs.readFileSync(path.join(ROOT, mf), 'utf8'), ctx, { filename: mf });
        const M = ctx.window.MEMO[lang], all = M.themes.flatMap(t => t[3]), short = PTS.map(p => p.id.slice(lang.length + 1));
        for (const s of short) if (all.filter(x => x === s).length !== 1) err(w, 'point « ' + s + ' » rangé ' + all.filter(x => x === s).length + ' fois (attendu 1)');
        for (const s of [...all, ...Object.keys(M.refs), ...Object.keys(M.duo || {})]) if (!short.includes(s)) err(w, 'point inconnu « ' + s + ' »');
        for (const s of short) { if (!M.refs[s]) err(w, 'aucun renvoi pour « ' + s + ' »'); if (!str(M.hint[s])) err(w, 'aucun exemple pour « ' + s + ' »'); }
        for (const [s, r] of Object.entries(M.refs)) for (const part of r.split(';')) {
          const [id, ix] = part.split(':'), L = LS[id];
          if (!L) { err(w, s + ' : leçon ' + id + ' introuvable'); continue; }
          for (const i of ix.split(',')) {
            const ok = i === 'w' ? (L.words || []).length : L.kind === 'gram' ? (L.steps || [])[+i] : i[0] === 'm' ? (L.more || []).filter(x => x.t)[+i.slice(1)] : (L.notes || [])[+i];
            if (!ok) err(w, s + ' : ' + id + ':' + i + ' n\'existe pas');
          }
        }
        const ff = 'courses/' + lang + '/fiches.js';
        if (fs.existsSync(path.join(ROOT, ff))) {
          vm.runInContext(fs.readFileSync(path.join(ROOT, ff), 'utf8'), ctx, { filename: ff });
          const F = ctx.window.FICHES[lang], two = (x, i) => str(x[i]) && str(x[i + 1]), bad = (s, m) => err('fiche ' + s, m);
          for (const p of PTS) if (p.lv === 'A1' && !F[p.id.slice(3)]) bad(p.id, 'manquante (tous les points A1 en ont une)');
          for (const [s, f] of Object.entries(F)) {
            if (!short.includes(s)) bad(s, 'point inconnu');
            if (!two(f.k, 0)) bad(s, 'essentiel à écrire en français et en anglais');
            f.b.forEach((b, i) => {
              const w2 = 'bloc ' + (i + 1) + ' (' + b[0] + ')';
              const ok = { g: () => b[1].every(x => str(x[0]) && two(x, 1)), l: () => b[1].every(x => str(x[0]) && two(x, 1)), e: () => b[1].every(x => str(x[0]) && two(x, 1)),
                f: () => str(b[2]) && two(b, 3) && b[1].every(x => str(x[0]) && x.length < 3), d: () => b[1].length === 2 && b[1].every(x => x.length === 6 && str(x[0]) && two(x, 1) && !!x[4] === !!x[5]),
                p: () => b[1].every(x => str(x[0]) && str(x[1]) && two(x, 2)), t: () => two(b, 1) }[b[0]];
              if (!ok) bad(s, w2 + ' : type inconnu'); else if (!ok()) bad(s, w2 + ' : texte manquant');
            });
          }
        }
        for (const a of M.affix || []) for (const e of a[2]) {
          const built = e[0].split(' ').filter(b => b[0] !== '-').map(b => b.replace('+', '')).join(a[0] === 'mot × 2' ? '-' : '').replace(/-an$/, 'an');
          if (built !== e[1]) err(w, 'affixe ' + a[0] + ' : ' + built + ' ≠ ' + e[1]);
        }
        for (const a of M.affix || []) for (const s of a[3]) if (!short.includes(s)) err(w, 'affixe ' + a[0] + ' : point inconnu ' + s);
      }
    }
  }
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
    fs.cpSync(path.join(ROOT, 'engine'), path.join(T, 'engine'), { recursive: true });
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
console.log('Points de langue : indonésien ' + (total.ptsid || 0) + ', français ' + (total.ptsfr || 0));
if (Object.keys(Qual).length) {
  console.log('\nQualité des leçons (docs/format-lecon.md §5, à reprendre aux lots 4 et 5) :');
  for (const [c, ids] of Object.entries(Qual)) console.log('  · critère ' + c + ' : ' + ids.length + ' leçon(s)' + (process.argv.includes('--all') ? ' : ' + ids.join(', ') : ''));
}
if (warnings.length) {
  console.log('\nAlertes (' + warnings.length + ') :');
  const show = process.argv.includes('--all') ? warnings : warnings.slice(0, 25);
  show.forEach(w => console.log('  · ' + w));
  if (show.length < warnings.length) console.log('  … ' + (warnings.length - show.length) + ' de plus (--all pour tout voir)');
}
if (errors.length) { console.log('\nErreurs (' + errors.length + ') :'); errors.forEach(e => console.log('  ✗ ' + e)); }
else console.log('\nAucune erreur.');
process.exit(errors.length || (strict && (warnings.length || Object.keys(Qual).length)) ? 1 : 0);
