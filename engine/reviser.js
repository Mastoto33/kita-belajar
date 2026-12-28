/* Kita Belajar · Réviser : une petite dose par jour et six façons de pratiquer (mots, règles, écoute,
   phrases, lecture, parole). Aucun contenu ici : tout vient des leçons terminées (mots, quiz, dialogues,
   phrases traduites), déjà relues.
   - Dose : 10 cartes par jour, 5 mots nouveaux au plus. Ce qui dépasse attend, sans être montré comme un retard.
   - Un mot raté recule d'un cran et revient le lendemain.
   - Mots : P.srs (inchangé). Autres cartes : P.rv.q[clé] = [cran, date]. Compteurs du jour : P.days[date].rv*.
   app.js transmet l'état et les fonctions utiles par KBREV.make(K), comme pour l'Aventure. */
(function (g) {
"use strict";
const DOSE = 10, NEWMAX = 5, PRAC = 8;
const SK = ["word", "gram", "listen", "build", "read", "speak"];

/* deux copies d'un même profil : on garde, carte par carte, la révision la plus avancée dans le temps */
g.revMerge = function (m, o) {
  const a = (m.rv && m.rv.q) || {}, b = (o.rv && o.rv.q) || {}, q = Object.assign({}, a);
  Object.keys(b).forEach(k => { if (!q[k] || String(b[k][1]) > String(q[k][1])) q[k] = b[k]; });
  if (Object.keys(q).length) m.rv = Object.assign({}, m.rv, { q });
};

const KBREV = g.KBREV = { DOSE, NEWMAX };
KBREV.make = function (K) {
const { esc, $, pTxt, ik, vig, speak, hush, gain, rec, fx, burst, render, save, day, dkey, addDays, INTERVALS, srsWord, srsLive, mistValid, qResolve, wordMatch, voice, hf, dnum, perm, shuffle, topbar, kbxT, nextItem, itemTitle, whyTxt, whyRule } = K;
const X = pTxt;

/* ---------- textes et dessins des six aspects ---------- */
const NAME = {
  word: () => X("Les mots", "Words", "Kata"), gram: () => X("Les règles", "Grammar", "Tata bahasa"), listen: () => X("Écouter", "Listening", "Menyimak"),
  build: () => X("Construire", "Sentences", "Menyusun kalimat"), read: () => X("Lire", "Reading", "Membaca"), speak: () => X("Parler", "Speaking", "Berbicara"), mist: () => X("À reprendre", "Another go", "Coba lagi") };
const SUB = {
  word: () => X("Retrouver le sens, puis l'écrire", "Find the meaning, then write it", "Ingat artinya, lalu tulis"), gram: () => X("Une règle, une question", "One rule, one question", "Satu aturan, satu soal"),
  listen: () => X("Comprendre une phrase à l'oreille", "Understand a sentence by ear", "Pahami kalimat yang didengar"), build: () => X("Remettre une phrase en ordre", "Put a sentence in order", "Susun kata jadi kalimat"),
  read: () => X("Relire un dialogue", "Reread a dialogue", "Baca lagi sebuah dialog"), speak: () => X("Dire une phrase à voix haute", "Say a sentence out loud", "Ucapkan sebuah kalimat") };
const D = { /* trait .l, aplat .f (96 × 60) */
  word: '<rect class="l" x="16" y="13" width="30" height="38" rx="5" transform="rotate(-9 31 32)"/><rect class="f" x="38" y="10" width="32" height="40" rx="5"/><path class="a" d="M47 39l7-19 7 19M49.500 33h9"/>',
  gram: '<path class="f" d="M12 17h26v9a5 5 0 1 1 0 10v11H12z"/><path class="l" d="M46 17h32v30H46V36a5 5 0 1 0 0-10z"/><path class="l" d="M56 27h14M56 36h9"/>',
  listen: '<path class="l" d="M24 40V31a22 22 0 0 1 44 0v9"/><rect class="f" x="18" y="35" width="12" height="18" rx="5"/><rect class="f" x="62" y="35" width="12" height="18" rx="5"/><path class="l" d="M40 39v6M46 34v16M52 39v6"/>',
  build: '<rect class="f" x="10" y="12" width="28" height="15" rx="5"/><rect class="l" x="43" y="12" width="20" height="15" rx="5"/><rect class="l" x="10" y="33" width="18" height="15" rx="5"/><rect class="f" x="33" y="33" width="34" height="15" rx="5"/><path class="l" d="M74 40.500h12M81 35.500l5 5-5 5"/>',
  read: '<path class="f" d="M46 17q-14-8-32-4v35q18-4 32 4z"/><path class="l" d="M46 17q14-8 32-4v35q-18-4-32 4z"/><path class="l" d="M54 25q8-3 16-2M54 33q8-3 16-2"/>',
  speak: '<rect class="f" x="36" y="8" width="18" height="29" rx="9"/><path class="l" d="M28 28a17 17 0 0 0 34 0M45 45v8M36 53h18M71 18q5 8 0 17M79 13q8 13 0 27"/>',
  mist: '<path class="l" d="M28 21a20 20 0 1 1-3 20"/><path class="l" d="M27 10v12h12"/><path class="a" d="M37 32l7 7 13-14"/>' };
const ill = (k, c) => '<svg class="rv-ill ' + (c || "") + '" viewBox="0 0 96 60" aria-hidden="true">' + D[k] + '</svg>';
const lang = () => ' lang="' + esc(K.C.lang) + '"';

/* ---------- réserve de cartes : seulement les leçons terminées ---------- */
function done() { return K.C.lessonIds.filter(id => { const s = K.P.L[id], L = K.LESSONS[id]; return s && (s.done || s.scene) && L && !L.stub; }); }
function gramLessons() { const S = new Set(); ((g.POINTS || {})[K.C.code] || []).forEach(p => { if (p.cat === "gram" || p.cat === "conj") p.by.forEach(x => S.add(x)); }); return S; }
function lines(L) { /* [texte, traduction, réplique de qui] */
  if (L.story) return (L.story.lines || []).map(l => [hf(l[1]), hf(l[2]), l[0]]);
  return (L.dialogues || []).flatMap(d => d.lines.map(l => [l[2], l[3], l[1]]));
}
/* ponctuation collée à son mot (espace insécable) : « ? » n'est jamais un mot à placer */
const glue = s => String(s).trim().replace(/\s+/g, " ").replace(/ ([?!:;»…]+)/g, "\u00a0$1").replace(/« /g, "«\u00a0");
const nw = s => glue(s).split(" ").length;
/* Cours de français expliqué en français : les répliques n'ont pas de traduction. On écoute alors pour retrouver la
   phrase écrite, on reconstruit la phrase entendue, on lit la phrase à voix haute. */
/* phrases courtes et complètes d'une leçon : phrases d'exercice d'abord, sinon répliques */
function phrases(L, key) { return (L.ex1 && L.ex1.length ? L.ex1.map((x, i) => [key + "x" + i, x[0], x[1]]) : lines(L).map((l, i) => [key + "l" + i, l[0], l[1]])).filter(x => nw(x[1]) >= 3 && nw(x[1]) <= 8 && !/[.!?…].+[.!?…]/.test(x[1])); }
function pool(k) {
  const out = [], G = k === "gram" ? gramLessons() : null;
  if (k === "listen" && !voice()) return out;
  done().forEach(id => { const L = K.LESSONS[id];
    if (k === "gram") {
      if (L.kind === "jalan" && (G.has(id) || !/^A/.test(L.level || ""))) (L.quiz || []).forEach((_, i) => out.push("L|" + id + "|quiz|" + i));
      else if (L.kind === "gram" && L.type === "g") ["x0", "x1", "x2", "x3"].forEach(s => (L[s] || []).forEach((_, i) => out.push("L|" + id + "|" + s + "|" + i)));
    } else if (k === "read") (L.comp || []).forEach((_, i) => out.push("C|" + id + "|" + i));
    else if (k === "listen") lines(L).forEach((l, i) => { if (nw(l[0]) >= 2 && nw(l[0]) <= 12) out.push("O|" + id + "|" + i); });
    else phrases(L, "").forEach(x => out.push((k === "build" ? "B|" : "P|") + id + "|" + x[0]));
  });
  return out;
}
function rq() { const P = K.P; if (!P.rv || typeof P.rv !== "object") P.rv = {}; if (!P.rv.q) P.rv.q = {}; return P.rv.q; }
const KIND = { L: "gram", C: "read", O: "listen", B: "build", P: "speak" };
/* cartes d'un aspect, dans l'ordre utile : à revoir aujourd'hui, jamais vues (une par leçon récente d'abord), puis le reste si all */
function cards(k, all) {
  const today = dkey(), q = rq();
  if (k === "word") {
    const ks = Object.keys(K.P.srs).filter(srsLive), c = x => K.P.srs[x], isNew = x => !c(x).n && !c(x).x && !c(x).b;
    const due = ks.filter(x => !isNew(x) && c(x).d <= today).sort((a, b) => c(a).d < c(b).d ? -1 : c(a).d > c(b).d ? 1 : c(a).b - c(b).b);
    return { due, fresh: ks.filter(isNew), rest: all ? shuffle(ks.filter(x => !isNew(x) && c(x).d > today)) : [] };
  }
  if (k === "mist") { const v = mistValid().filter(r => !q["M" + r] || q["M" + r][1] <= today); return { due: v, fresh: [], rest: all ? mistValid().filter(r => !v.includes(r)) : [] }; }
  const p = pool(k), due = p.filter(x => q[x] && q[x][1] <= today).sort((a, b) => q[a][1] < q[b][1] ? -1 : 1);
  const by = {}; p.filter(x => !q[x]).forEach(x => { const id = x.split("|")[1]; (by[id] = by[id] || []).push(x); });
  const L = Object.values(by).map(a => perm(a.length, K.P.id + today + a[0]).map(i => a[i])).reverse(), fresh = [];
  for (let i = 0; L.some(a => i < a.length); i++) L.forEach(a => { if (i < a.length) fresh.push(a[i]); });
  return { due, fresh, rest: all ? shuffle(p.filter(x => q[x] && q[x][1] > today)) : [] };
}
const it = (s, k) => ({ s, k });

/* ---------- la dose du jour ---------- */
function plan(n, more) {
  const d = day(), S = {}, out = {}, get = k => S[k] || (S[k] = cards(k));
  let nnew = more ? NEWMAX : Math.max(0, NEWMAX - (d.rvn || 0)), left = n;
  const take = k => { if (left <= 0) return false; const s = get(k);
    let x = null;
    if (k === "word") { /* deux mots à revoir pour un nouveau, pour que les nouveaux avancent toujours */
      const w = out.word || [], fn = w.filter(y => y.f).length, wantNew = nnew > 0 && s.fresh.length && (!s.due.length || fn * 2 < w.length - fn);
      if (wantNew) { x = it(k, s.fresh.shift()); x.f = 1; nnew--; } else if (s.due.length) x = it(k, s.due.shift());
    } else { const y = s.due.shift() || s.fresh.shift(); if (y) x = it(k, y); }
    if (!x) return false; (out[k] = out[k] || []).push(x); left--; return true; };
  const quota = { word: 5, mist: 1, gram: 1, listen: 1, build: 1 }; quota[+dkey().slice(-2) % 2 ? "read" : "speak"] = 1;
  Object.keys(quota).forEach(k => { for (let i = more ? 0 : d["rv_" + k] || 0; i < quota[k]; i++) if (!take(k)) break; });
  for (let go = true; go && left > 0;) { go = false; ["gram", "build", "word", "listen", "speak", "mist", "read"].forEach(k => { if (take(k)) go = true; }); }
  /* alterner mots et autres aspects */
  const w = out.word || [], o = [], r = []; ["listen", "gram", "build", "mist", "read", "speak"].forEach(k => (out[k] || []).forEach((x, i) => o.push([i, x])));
  o.sort((a, b) => a[0] - b[0]); const oo = o.map(x => x[1]);
  while (w.length || oo.length) { if (w.length) r.push(w.shift()); if (oo.length) r.push(oo.shift()); }
  return r;
}
let memo = ["", null];
function today() {
  if (!K.P || !K.C) return [];
  const d = K.P.days[dkey()] || {}, key = [K.P.id, K.C.code, dkey(), d.rv || 0, d.rvn || 0, K.P.mist.length, Object.keys(K.P.srs).length, done().length, !!voice()].join("|");
  if (memo[0] !== key) memo = [key, plan(Math.max(0, DOSE - (d.rv || 0)))];
  return memo[1];
}
KBREV.left = () => today().length;
const mins = n => Math.max(1, Math.round(n * .4));
KBREV.label = () => { const n = KBREV.left(); return n ? X(n + (n > 1 ? " cartes" : " carte") + " · " + mins(n) + " min", n + (n > 1 ? " cards" : " card") + " · " + mins(n) + " min", n + " kartu · " + mins(n) + " mnt") : X("À jour", "All set", "Beres"); };

/* ---------- la page ---------- */
function learnt(k) { if (k === "word") return Object.keys(K.P.srs).filter(x => K.P.srs[x].b >= 2 && srsWord(x)).length;
  const q = rq(); return Object.keys(q).filter(x => x[0] !== "M" && KIND[x[0]] === k && q[x][0] >= 1).length; }
function pips(n) { const l = [1, 5, 15, 40, 100].filter(x => n >= x).length; return '<span class="rv-pips" aria-hidden="true">' + [0, 1, 2, 3, 4].map(i => '<i class="' + (i < l ? "on" : "") + '"></i>').join("") + '</span>'; }
function week() {
  const td = dkey(), wd = (new Date(td + "T12:00:00").getDay() + 6) % 7, L = X("LMMJVSD", "MTWTFSS", "SSRKJSM");
  return '<div class="rv-week" role="img" aria-label="' + esc(X("Jours de révision cette semaine", "Review days this week", "Hari mengulang minggu ini")) + '">' + [...L].map((c, i) => { const k = addDays(td, i - wd), d = K.P.days[k]; return '<i class="' + (d && d.rv ? "on" : "") + (k === td ? " now" : "") + '">' + (d && d.rv ? ik("check") : c) + '</i>'; }).join("") + '</div>';
}
function home() {
  const T = today(), d = day(), has = k => { const s = cards(k, true); return s.due.length + s.fresh.length + s.rest.length; };
  const avail = {}; SK.concat("mist").forEach(k => { avail[k] = has(k); });
  const any = Object.values(avail).some(Boolean);
  let h = topbar() + '<div class="rv notr"><h1>' + esc(X("Réviser", "Review", "Mengulang")) + '</h1>';
  if (!any) {
    const nx = nextItem();
    return h + '<section class="rv-hero empty">' + vig("rest") + '<h2>' + esc(X("Rien à réviser pour l'instant", "Nothing to review yet", "Belum ada yang perlu diulang")) + '</h2><p>' + esc(X("Termine une leçon : ses mots, ses règles et ses phrases arriveront ici, petit à petit.", "Finish a lesson: its words, rules and sentences will arrive here, little by little.", "Selesaikan satu pelajaran: kata, aturan, dan kalimatnya akan muncul di sini sedikit demi sedikit.")) + '</p>' +
      (nx ? '<button class="btn primary" data-act="open" data-id="' + esc(nx.id) + '">' + esc(X("Ouvrir la leçon", "Open the lesson", "Buka pelajaran")) + '</button>' : "") + '</section></div>';
  }
  const n = T.length, mix = {}; T.forEach(x => { mix[x.s] = (mix[x.s] || 0) + 1; });
  h += '<div class="rv-grid"><section class="rv-hero' + (n ? "" : " ok") + '">';
  if (n) h += '<span class="eyebrow">' + esc(X("Ta dose du jour", "Today's dose", "Porsi hari ini")) + '</span><h2>' + esc(KBREV.label()) + '</h2>' +
    '<div class="rv-mix">' + SK.concat("mist").filter(k => mix[k]).map(k => '<span class="rv-m">' + ill(k) + '<b>' + mix[k] + '</b><small>' + esc(NAME[k]()) + '</small></span>').join("") + '</div>' +
    '<button class="btn primary block" data-rv="go">' + esc(d.rv ? X("Reprendre", "Resume", "Lanjutkan") : X("Commencer", "Start", "Mulai")) + '</button>';
  else h += vig("rest") + '<h2>' + esc(X("C'est fait pour aujourd'hui", "Done for today", "Selesai untuk hari ini")) + '</h2><p>' + esc(X("La suite revient demain, au bon moment.", "The rest comes back tomorrow, at the right time.", "Sisanya kembali besok, pada waktu yang tepat.")) + '</p>' +
    (plan(1, true).length ? '<button class="btn" data-rv="more">' + esc(X("Continuer un peu", "Do a few more", "Lanjut sedikit lagi")) + '</button>' : "");
  h += week() + '</section><section class="rv-side"><h2>' + esc(X("Ou choisis ce que tu veux travailler", "Or pick what to practise", "Atau pilih yang ingin dilatih")) + '</h2><div class="rv-tiles">' +
    SK.map(k => { const c = learnt(k), off = !avail[k], mute = k === "listen" && !voice();
      const unit = k === "word" ? X(c > 1 ? "retenus" : "retenu", "learnt", "diingat") : X(c > 1 ? "réussies" : "réussie", "done", "berhasil");
      return '<button class="rv-tile" data-rv="tile" data-k="' + k + '"' + (off ? " disabled" : "") + '>' + ill(k) + '<b>' + esc(NAME[k]()) + '</b><span class="rv-s">' + esc(mute ? X("Pas de voix sur cet appareil", "No voice on this device", "Tidak ada suara di perangkat ini") : off ? X("Bientôt, après d'autres leçons", "Soon, after more lessons", "Segera, setelah pelajaran lain") : SUB[k]()) + '</span><span class="rv-n">' + pips(c) + (c ? '<em>' + c + " " + esc(unit) + '</em>' : "") + '</span></button>'; }).join("") + '</div>' +
    (avail.mist ? '<button class="rv-row" data-rv="tile" data-k="mist">' + ill("mist") + '<span><b>' + esc(X("Des questions à reprendre", "Questions worth another go", "Soal untuk dicoba lagi")) + '</b><small>' + esc(X("Une bonne réponse, et elles s'en vont", "One right answer and they're gone", "Satu jawaban benar, lalu hilang")) + '</small></span>' + '<i aria-hidden="true">›</i></button>' : "") + '</section></div></div>';
  return h;
}

/* ---------- la séance ---------- */
function start(queue, mode) { if (!queue.length) return; hush(); K.RS = { kind: "rv", mode, q: queue, i: 0, seen: {}, ok: 0, back: 0, cur: null }; prep(); render(); g.scrollTo(0, 0); }
function practise(k) { const s = cards(k, true), f = k === "word" ? s.fresh.slice(0, NEWMAX).map(x => Object.assign(it(k, x), { f: 1 })) : s.fresh.map(x => it(k, x)); start(s.due.map(x => it(k, x)).slice(0, f.length ? PRAC - 2 : PRAC).concat(f, s.rest.map(x => it(k, x))).slice(0, PRAC), k); }
const pickN = (a, n) => shuffle(a.slice()).slice(0, n);
/* q : [énoncé, options, bonne, explication, exercice KBX éventuel] */
function prep() {
  const R = K.RS, x = R.q[R.i]; if (!x) { R.cur = null; return; }
  const p = x.k.split("|"), L = K.LESSONS[p[1]], c = { s: x.s, a: { t: [], ok: false }, ans: null, lesson: p[1] };
  if (x.s === "word") {
    const W = srsWord(x.k), w = W.w, b = K.P.srs[x.k].b; c.w = w; c.lesson = W.id;
    c.type = b <= 1 ? "rec" : b <= 3 ? (Math.random() < .5 ? "rec" : "prod") : ["type", "type", "ear", "prod"][Math.floor(Math.random() * 4)]; if (c.type === "ear" && !voice()) c.type = "prod";
    if (x.f) c.type = "meet";
    const f = c.type === "prod" ? 1 : 2, o = [w[f]]; /* fausses réponses : d'abord des mots déjà rencontrés, jamais un synonyme (même traduction) */
    const cand = shuffle(K.C.allWords.slice()).filter(y => y.k !== x.k && y.w[1] !== w[1] && y.w[2] !== w[2]), met = y => { const st = K.P.L[y.k.split("#")[0]]; return st && (st.done || st.scene); };
    cand.filter(met).concat(cand.filter(y => !met(y))).some(y => { if (y.w[f] && !o.includes(y.w[f])) o.push(y.w[f]); return o.length >= 4; });
    const s = shuffle(o); c.q = ["", s, s.indexOf(w[f]), ""];
  } else if (x.s === "mist" || x.s === "gram") { const r = qResolve(x.k); c.q = r.q; c.lesson = r.lesson; c.audio = r.audio; c.hf = 1; if (p[0] === "L") { c.sec = p[2]; c.i = +p[3]; }
    /* consigne de l'exercice d'origine (« Choisis l'article. »…) */
    const m = /^L\|([^|]+)\|x(\d)\|/.exec(x.k), S = m && K.LESSONS[m[1]] && K.LESSONS[m[1]].steps, e = S && S[+m[2]] && S[+m[2]].ex; if (e) c.ask = [e[0], e[1]].filter(z => typeof z === "string" && z).map((z, i, a) => i < a.length - 1 && !/[.?!:…]\s*$/.test(z) ? z + "." : z).join(" "); }
  else if (x.s === "read") { c.q = L.comp[+p[2]]; c.dlg = lines(L); c.hf = 1; }
  else if (x.s === "listen") { const all = lines(L), l = all[+p[2]], j = l[1] ? 1 : 0, others = [...new Set(all.filter(y => y[j] && y[j] !== l[j]).map(y => y[j]))], o = shuffle([l[j]].concat(pickN(others, 2))); c.line = l; c.q = [j ? X("Que dit cette phrase ?", "What does it say?", "Apa arti kalimat ini?") : X("Quelle phrase entends-tu ?", "Which sentence do you hear?", "Kalimat mana yang kamu dengar?"), o, o.indexOf(l[j]), ""]; }
  else { const y = phrases(L, "").find(z => z[0] === p[2]); c.ph = y; if (x.s === "build") { const ans = glue(y[1]), tk = ans.split(" "); c.mono = !y[2]; c.q = [y[2] || "", [ans], 0, "", { y: "R", tk: perm(tk.length, x.k + R.i).map(i => tk[i]) }]; } }
  if (c.q && !(c.q[4] && c.q[4].y)) c.order = c.q[1].length > 2 && x.s !== "word" && x.s !== "listen" ? perm(c.q[1].length, x.k) : c.q[1].map((_, i) => i);
  R.cur = c;
  if (c.type === "ear" || c.type === "meet") setTimeout(() => { if (K.RS === R && R.cur === c) speak(c.w[1]); }, 250);
  if (c.mono && voice()) setTimeout(() => { if (K.RS === R && R.cur === c) speak(c.ph[1]); }, 250);
  if (c.line) setTimeout(() => { if (K.RS === R && R.cur === c) speak(c.line[0], c.line[2]); }, 250);
}
/* résultat d'une carte. good : réussie du premier coup ; soft : réussie au deuxième essai */
function mark(good, soft) {
  const R = K.RS, x = R.q[R.i], c = R.cur, d = day(), P = K.P, today_ = dkey(), tom = addDays(today_, 1);
  rec(good); fx(good || soft); P.stat.rev = (P.stat.rev || 0) + 1;
  if (x.retry) { if (good || soft) gain(1); }
  else {
    d.rv = (d.rv || 0) + 1; d["rv_" + x.s] = (d["rv_" + x.s] || 0) + 1; if (x.f) d.rvn = (d.rvn || 0) + 1;
    if (good) { R.ok++; gain(3); } else { R.back++; if (soft) gain(1); }
    if (x.s === "word") { const k = P.srs[x.k];
      if (x.f) { k.b = 1; k.d = tom; k.n++; R.q.push({ s: "word", k: x.k, retry: 1 }); }
      else if (k.d <= today_) { if (good) { k.b = Math.min(k.b + 1, 7); k.d = addDays(today_, INTERVALS[k.b]); k.n++; } else { k.b = Math.max(0, k.b - 1); k.d = tom; k.x++; } }
    } else { const q = rq(), key = (x.s === "mist" ? "M" : "") + x.k, o = q[key];
      if (x.s === "mist" && (good || soft)) { P.mist = P.mist.filter(r => r !== x.k); P.stat.fixed = (P.stat.fixed || 0) + 1; delete q[key]; }
      else if (!o || o[1] <= today_) { const b = good ? Math.min((o ? o[0] : 0) + 1, 7) : Math.max(0, (o ? o[0] : 0) - 1); q[key] = [b, good ? addDays(today_, INTERVALS[b]) : tom]; } }
    if (!good && !soft && x.s !== "speak") R.q.push(Object.assign({}, x, { retry: 1, f: 0 }));
  }
  c.good = good || soft; c.soft = soft; save();
}
function answer(k) { const c = K.RS.cur; if (!c || c.ans != null) return; c.ans = k; mark(k === c.q[2], false); if (c.s === "word" && c.type !== "ear") speak(c.w[1]); }
function next() { const R = K.RS; if (!R) return; hush(); R.i++; prep(); if (!R.cur && R.back === 0 && R.ok) burst(); render(); g.scrollTo(0, 0); }
/* exercices partagés (phrase à reconstruire, réponse tapée, association) : deux essais avant la réponse */
KBREV.kbx = function (op, k, typed) {
  const c = K.RS && K.RS.cur; if (!c || c.ans != null) return;
  const r = g.KBX.act(c.q, c.a, op, k, typed); if (!r) return;
  if (r === "ok") { c.ans = c.q[2]; mark(!c.a.t.length, c.a.t.length > 0); if (c.ph) speak(c.ph[1]); }
  else if (c.a.t.length >= 2 && c.q[4].y !== "A") { c.ans = -1; mark(false, false); }
  else fx(false);
};
function typed() { const c = K.RS.cur, i = $("#rvin"); if (!c || c.ans != null || !i || !i.value.trim()) return; c.v = i.value.trim(); const m = wordMatch(c.v, c.w[1]); c.near = m.near; c.ans = m.ok ? c.q[2] : -1; mark(m.ok, false); speak(c.w[1]); }

const listenBtn = (s, big, who) => '<button class="' + (big ? "rv-play" : "rv-spk") + '" data-act="say" data-t="' + esc(s) + '"' + (who ? ' data-w="' + esc(who) + '"' : "") + ' aria-label="' + esc(X("Écouter", "Listen", "Dengarkan")) + '">' + ik("spk") + '</button>';
function opts(c) { const one = c.order.length === 3 || c.q[1].some(o => String(o).length > 18); return '<div class="opts rv-opts' + (one ? " one" : "") + '">' + c.order.map(k => { let z = "opt"; if (c.ans != null) { if (k === c.q[2]) z += " right"; else if (k === c.ans) z += " wrong"; }
  return '<button class="' + z + '" data-rv="ans" data-k="' + k + '"' + (c.ans != null ? " disabled" : "") + '>' + esc(c.hf ? hf(c.q[1][k]) : c.q[1][k]) + '</button>'; }).join("") + '</div>'; }
function body(c) {
  const w = c.w, ko = (a, b, d) => '<p class="rv-ask">' + esc(X(a, b, d)) + '</p>', T = Object.assign(kbxT(), { tryAgain: X("Presque. Essaie encore une fois.", "Almost. Try once more.", "Hampir. Coba sekali lagi.") });
  if (c.s === "word") {
    if (c.type === "meet") return ko("Un nouveau mot", "A new word", "Kata baru") + '<div class="rv-face"><span class="rv-emo" data-emo>' + esc(w[0]) + '</span><span class="rv-w"' + lang() + '>' + esc(w[1]) + '</span><span class="rv-tr">' + esc(w[2]) + '</span>' + (w[3] ? '<small>' + esc(w[3]) + '</small>' : "") + listenBtn(w[1]) + '</div>';
    if (c.type === "rec") return ko("Que veut dire ce mot ?", "What does this word mean?", "Apa arti kata ini?") + '<div class="rv-face">' + (c.ans != null ? '<span class="rv-emo" data-emo>' + esc(w[0]) + '</span>' : "") + '<span class="rv-w"' + lang() + '>' + esc(w[1]) + '</span>' + listenBtn(w[1]) + '</div>' + opts(c);
    if (c.type === "ear") return ko("Écoute. Que veut dire ce mot ?", "Listen. What does this word mean?", "Dengarkan. Apa arti kata ini?") + '<div class="rv-face">' + listenBtn(w[1], 1) + (c.ans != null ? '<span class="rv-w"' + lang() + '>' + esc(w[1]) + '</span>' : "") + '</div>' + opts(c);
    return ko("Comment le dis-tu ?", "How do you say it?", "Bagaimana mengatakannya?") + '<div class="rv-face"><span class="rv-emo" data-emo>' + esc(w[0]) + '</span><span class="rv-w">' + esc(w[2]) + '</span></div>' +
      (c.type === "prod" ? opts(c) : c.ans == null ? '<form class="typeit" onsubmit="return false"><input class="input" id="rvin" autocomplete="off" autocapitalize="off" spellcheck="false"' + lang() + ' aria-label="' + esc(X("Ta réponse", "Your answer", "Jawabanmu")) + '"><button class="btn primary" data-rv="type">' + esc(T.check) + '</button></form>' : '<div class="typed ' + (c.good ? "ok" : "ko") + '">' + esc(c.v || "") + '</div>');
  }
  if (c.s === "speak") { const tr = c.ph[2]; return (tr ? ko("Dis cette phrase à voix haute", "Say this sentence out loud", "Ucapkan kalimat ini") : ko("Lis cette phrase à voix haute", "Read this sentence out loud", "Baca kalimat ini dengan suara keras")) + '<div class="rv-face">' + (tr ? '<span class="rv-w sm">' + esc(tr) + '</span>' : '<span class="rv-w sm"' + lang() + '>' + esc(c.ph[1]) + '</span>' + (c.shown ? listenBtn(c.ph[1]) : "")) + (tr && c.shown ? '<hr><span class="rv-w sm hit"' + lang() + '>' + esc(c.ph[1]) + '</span>' + listenBtn(c.ph[1]) : "") + '</div>'; }
  if (c.s === "listen") return '<p class="rv-ask">' + esc(c.q[0]) + '</p><div class="rv-face">' + listenBtn(c.line[0], 1, c.line[2]) + (c.ans != null ? '<span class="rv-w sm"' + lang() + '>' + esc(c.line[0]) + '</span>' : "") + '</div>' + opts(c);
  let h = "";
  if (c.dlg) h += '<div class="rv-dlg">' + c.dlg.map(l => '<p><span' + lang() + '>' + esc(l[0]) + '</span>' + (c.tr ? '<small>' + esc(l[1]) + '</small>' : "") + '</p>').join("") + '</div>'; if (c.dlg && c.dlg.some(l => l[1])) h += '<button class="linkbtn small" data-rv="tr">' + esc(c.tr ? X("Cacher la traduction", "Hide translation", "Sembunyikan terjemahan") : X("Voir la traduction", "Show translation", "Lihat terjemahan")) + '</button>';
  if (c.s === "build") h += ko("Remets la phrase en ordre", "Put the sentence in order", "Susun kalimatnya");
  if (c.ask) h += '<p class="rv-ask">' + esc(hf(c.ask)) + '</p>';
  if (c.mono && voice()) h += '<div class="rv-face">' + listenBtn(c.ph[1], 1) + '</div>';
  if (c.audio) h += '<div class="rv-face">' + listenBtn(c.audio, 1) + '</div>';
  if (c.q[0] || c.hf) h += '<div class="qt">' + esc(c.hf ? hf(c.q[0] || X("Écoute, puis réponds.", "Listen, then answer.", "Dengarkan, lalu jawab.")) : c.q[0]) + '</div>';
  if (c.q[4] && typeof c.q[4] === "object") return h + (c.ans == null ? g.KBX.html(c.q, c.a, "rv", T, { order: c.q[1].length > 2 ? c.q[1].map((_, i) => i) : null, lang: K.C.lang }) : "");
  return h + opts(c);
}
function feedback(c) {
  if (c.ans == null) return "";
  const w = c.w, right = w ? w[1] + " = " + w[2] : hf(c.q[1][c.q[2]]), L = K.LESSONS[c.lesson],
    why = c.hf ? (c.sec ? whyTxt(c.q, c.sec, c.i, L) : hf(c.q[3] || "")).replace(/^→\s*/, "") : "";
  return '<div class="fb ' + (c.good ? "ok" : "rv-soft") + ' pop"><b>' + esc(c.good ? X("Oui !", "Yes!", "Betul!") : X("Pas encore. Ça reviendra demain.", "Not yet. It will come back tomorrow.", "Belum. Ini akan kembali besok.")) + '</b> ' + ((!c.good || w || c.q[4]) ? esc(right) + (why && why !== right ? ". " : "") : "") + (why && why !== right ? esc(why) : "") + (w && c.near ? " " + esc(X("Attention à l'orthographe.", "Mind the spelling.", "Perhatikan ejaannya.")) : "") + '</div>' +
    (c.sec && L ? whyRule(c.q, c.sec, c.i, L, true) : "") +
    (!c.good && !w && L ? '<button class="linkbtn small" data-act="open" data-id="' + esc(c.lesson) + '">' + esc(X("Revoir la leçon ", "Go back to lesson ", "Buka lagi pelajaran ") + (dnum(L) || "")) + '</button>' : "");
}
function session() {
  const R = K.RS, c = R.cur;
  if (!c) {
    const left = KBREV.left();
    return topbar() + '<div class="rv notr rv-ses"><section class="rv-hero ok end">' + vig("rest") + '<h2>' + esc(X("Belle séance !", "Nice session!", "Latihan yang bagus!")) + '</h2><div class="rv-end"><span><b>' + R.ok + '</b><small>' + esc(X("du premier coup", "first try", "langsung benar")) + '</small></span>' + (R.back ? '<span><b>' + R.back + '</b><small>' + esc(X("à revoir demain", "back tomorrow", "kembali besok")) + '</small></span>' : "") + '</div>' + week() +
      '<button class="btn primary block" data-rv="home">' + esc(X("Terminer", "Finish", "Selesai")) + '</button>' + (left ? '<button class="linkbtn" data-rv="go">' + esc(X("Continuer la dose du jour", "Go on with today's dose", "Lanjutkan porsi hari ini")) + '</button>' : "") + '</section></div>';
  }
  const x = R.q[R.i], n = R.q.length;
  let foot = "";
  if (c.s === "word" && c.type === "meet") foot = '<button class="btn primary block" data-rv="met">' + esc(X("Je l'ai vu", "Got it", "Sudah lihat")) + '</button>';
  else if (c.s === "speak") foot = c.shown ? '<div class="rv-two"><button class="btn" data-rv="said" data-k="0">' + esc(X("Pas encore", "Not yet", "Belum")) + '</button><button class="btn primary" data-rv="said" data-k="1">' + esc(X("Je l'ai dit", "I said it", "Sudah bisa")) + '</button></div>' : '<button class="btn primary block" data-rv="show">' + esc(c.ph[2] ? X("Voir et écouter", "Show and listen", "Lihat dan dengarkan") : X("Écouter le modèle", "Hear the model", "Dengarkan contohnya")) + '</button>';
  else if (c.ans != null) foot = '<button class="btn primary block" data-rv="next">' + esc(X("Continuer", "Continue", "Lanjut")) + '</button>';
  return topbar() + '<div class="rv notr rv-ses"><div class="progressline"><button class="linkbtn" data-rv="home" aria-label="' + esc(X("Arrêter", "Stop", "Berhenti")) + '">' + ik("cross") + '</button><div class="meter green"><i style="width:' + Math.round(100 * R.i / n) + '%"></i></div></div>' +
    '<section class="card rv-card" data-kind="' + c.s + '"><div class="rv-tag">' + ill(c.s) + '<b>' + esc(NAME[c.s]()) + '</b>' + (x.retry ? '<small>' + esc(X("deuxième passage", "second go", "putaran kedua")) + '</small>' : "") + '</div>' + body(c) + (c.s === "speak" || c.type === "meet" ? "" : feedback(c)) + foot + '</section></div>';
}
KBREV.view = function () { $("#app").innerHTML = K.RS ? session() : home(); const i = $("#rvin"); if (i) i.focus(); };

document.addEventListener("click", e => {
  const el = e.target.closest && e.target.closest("[data-rv]"); if (!el || !K.P || el.disabled) return;
  const a = el.dataset.rv, k = el.dataset.k, R = K.RS, c = R && R.cur;
  if (a === "go") return start(today().slice(), "day");
  if (a === "more") return start(plan(DOSE, true), "more");
  if (a === "tile") return practise(k);
  if (a === "home") { hush(); K.RS = null; render(); g.scrollTo(0, 0); return; }
  if (a === "next") return next();
  if (!c) return;
  if (a === "ans") answer(+k); else if (a === "type") typed(); else if (a === "tr") c.tr = !c.tr;
  else if (a === "show") { c.shown = 1; speak(c.ph[1]); }
  else if (a === "met") { mark(true, false); return next(); }
  else if (a === "said") { mark(k === "1", false); return next(); }
  render();
});
document.addEventListener("keydown", e => {
  if (e.key !== "Enter" || !K.RS || !K.RS.cur) return;
  if (e.target.id === "rvin") { e.preventDefault(); e.stopPropagation(); typed(); render(); return; }
  if (/^(BUTTON|INPUT|A)$/.test(e.target.tagName)) return;
  const b = document.querySelector('.rv-card [data-rv="next"],.rv-card [data-rv="met"]'); if (b) { e.preventDefault(); e.stopPropagation(); b.click(); }
}, true);
};
})(typeof window !== "undefined" ? window : globalThis);
