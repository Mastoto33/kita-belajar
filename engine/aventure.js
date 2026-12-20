/* Kita Belajar — moteur d'aventure (RPG narratif d'apprentissage).
   Ce fichier ne contient AUCUNE scène : les chapitres sont des données (aventures/<langue>/chN.js → KBADV.add).
   Boucle d'une scène : Explorer → Rencontrer → Comprendre → Apprendre → S'entraîner → Agir → Souvenir.
   Les contenus pédagogiques ne sont pas recopiés : une scène lit la leçon existante (LESSONS, KBPED).
   État : P.adv, ajouté au profil de la langue apprise (rien d'autre n'est modifié). Les cours restent libres
   dans le Programme ; seule la suite de l'histoire se débloque scène après scène.
   Les fonctions de l'appli (P, C, UIL, LESSONS, esc, speak…) sont lues au moment de l'appel : ce fichier
   peut donc être chargé avant app.js.

   Format d'une scène (voir docs/aventure.md) :
   { id, vig, place, day, title, teaser, lesson, npcs:[…], beats:[ {k:"intro"|"meet"|"listen"|"check"|"learn"|"drill"|"talk"|"end", …} ] } */
(function (g) {
"use strict";
const CH = {}, NPC = {}, ITEM = {}, MSG = {};
function add(ch) {
  (CH[ch.course] = CH[ch.course] || []).push(ch); ch.n = CH[ch.course].length;
  ch.scenes.forEach((s, i) => { s.ch = ch; s.i = i; s.beats.forEach((b, j) => { b.j = j; }); });
  Object.assign(NPC[ch.course] = NPC[ch.course] || {}, ch.npcs || {});
  Object.assign(ITEM[ch.course] = ITEM[ch.course] || {}, ch.items || {});
  Object.assign(MSG[ch.course] = MSG[ch.course] || {}, ch.msgs || {});
}
g.KBADV = { add, CH, NPC, ITEM, MSG };

/* app.js est une fonction fermée : elle transmet ici, au démarrage, l'état (accesseurs) et les fonctions utiles. */
g.KBADV.make = function (K) {
const { esc, $, pTxt, pLoc, heroName, heroMasc, heroFig, ik, vig, speak, hush, gain, rec, fx, addMist, srsAddLesson, ls, burst, toast, go, render, save, ensureLesson, itemTitle, pathSelect, nextItem, greet, day, srsDue, mistValid, village, DEV, sayaNav, kbxT, VG, IK } = K;


/* ---------- textes ---------- */
const UI = () => (K.UIL === "en" ? 1 : K.UIL === "id" ? 2 : 0);
const X = (fr, en, id) => pTxt(fr, en, id);
function hname() { return K.C && K.C.code === "fr" ? heroName() : "Lucas"; }
function hmasc() { return K.C && K.C.code === "fr" ? heroMasc() : true; }
function sub(s) { const m = hmasc(); return String(s == null ? "" : s).replace(/\{N\}/g, hname()).replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (x, a, b) => (m ? a : b)); }
/* narration et consignes : triplet [fr, en, id] dans la langue de l'interface */
function nar(x) { if (x == null) return ""; if (typeof x === "string") return sub(x); const i = UI(); return sub(x[i] || (i === 2 ? x[1] : "") || x[0] || x[1] || ""); }
/* traduction d'une réplique : langue des explications du cours (indonésien : fr ou en ; français : en ou id) */
function trl(x) {
  if (!x) return ""; if (typeof x === "string") return sub(x);
  const fr = K.C.code === "fr", i = fr ? (K.UIL === "id" ? 2 : 1) : (K.UIL === "en" ? 1 : 0);
  return sub(x[i] || x[fr ? 1 : 0] || x[0] || "");
}
const E = s => esc(sub(s));

/* ---------- personnages ---------- */
function npc(k) { return (NPC[K.C.code] || {})[k] || { n: k }; }
function look(k) {
  if (k === "me") return K.P.hero && K.P.hero.s != null ? K.P.hero : (K.C.code === "fr" ? { s: 1, c: "#C8102E" } : { s: 0, c: "#2B4A9B" });
  return npc(k).look || { s: 0, c: "#6F6A62" };
}
function fig(k, cls) { return heroFig(look(k), cls); }
function who(k) { return k === "me" ? hname() : sub(nar(npc(k).n) || k); }
function voiceOf(k) { return k === "me" ? (K.C.code === "fr" ? (hmasc() ? "antoine" : "ayu") : "lucas") : (npc(k).voice || "other"); }

/* ---------- état ---------- */
function A() {
  if (!K.P.adv || typeof K.P.adv !== "object") K.P.adv = {};
  const a = K.P.adv; a.v = a.v || 1;
  ["done", "pos", "flags", "met", "friends", "items", "stamps", "xp"].forEach(k => { if (!a[k] || typeof a[k] !== "object" || Array.isArray(a[k])) a[k] = {}; });
  if (!Array.isArray(a.msgs)) a.msgs = []; if (!Array.isArray(a.log)) a.log = [];
  return a;
}
const chs = () => (K.C && CH[K.C.code]) || [];
const scenes = () => [].concat(...chs().map(c => c.scenes));
function sceneById(id) { return scenes().find(s => s.id === id) || null; }
function isDone(s) { return !!A().done[s.id]; }
function unlocked(s) { const all = scenes(), i = all.indexOf(s); return i <= 0 || isDone(all[i - 1]); }
function current() { return scenes().find(s => !isDone(s)) || null; }
function flag(f) { if (!f) return true; if (f[0] === "!") return !A().flags[f.slice(1)]; return !!A().flags[f]; }
function ST(s) { const a = A(); let x = a.pos[s.id]; if (!x || typeof x !== "object") x = a.pos[s.id] = { b: 0, n: 0, q: {}, ft: {} }; if (!x.q) x.q = {}; if (!x.ft) x.ft = {}; return x; }
g.advOn = () => !!(K.P && K.C && chs().length);
g.advScene = id => !!(K.P && K.C && sceneById(id));

/* ---------- contenus lus dans les leçons existantes ---------- */
const lessonsOf = s => [...new Set([s.lesson].concat(s.beats.map(b => b.lesson)).filter(Boolean))];
const ped = id => (g.KBPED && g.KBPED.lessons[id]) || null;
function lines(s, b) {
  if (b.lines) return b.lines.map(l => ({ k: l[0], s: l[1], tr: l[2] }));
  const L = K.LESSONS[b.lesson || s.lesson]; if (!L) return [];
  const al = s.ch.alias || {};
  if (L.dialogues) return ((L.dialogues[b.d || 0] || {}).lines || []).map(l => ({ k: al[l[0]] || (l[1] === "lucas" ? "me" : l[0]), s: l[2], tr: l[3] }));
  if (L.story) return (L.story.lines || []).map(l => ({ k: l[0] === "@" ? "me" : (al[l[0]] || l[0]), s: l[1], tr: l[2] }));
  return [];
}
function drillQs(s, b) {
  const id = b.lesson || s.lesson, L = K.LESSONS[id];
  if (L && L.pact && L.pact.length) return L.pact;
  return ped(id) && g.KBPED.questions ? g.KBPED.questions(id, K.UIL) : [];
}
function words(s, b) {
  const L = K.LESSONS[b.lesson || s.lesson], out = [];
  (b.words || []).forEach(w => out.push({ s: w[0], tr: trl(w[1]), p: w[2] || "" }));
  ((L && L.words) || []).slice(0, b.max || 12).forEach(w => out.push({ s: w[1], tr: w[2], p: w[3] || "" }));
  return out;
}

/* ---------- petites illustrations au trait (même style que les vignettes de l'appli) ---------- */
function decor() {
  if (g.__advDecor) return; g.__advDecor = 1;
  try {
    Object.assign(VG, {
      valise: '<circle class="sun" cx="98" cy="16" r="6"/><path d="M0 64h120"/><path d="M38 64V30h40v34"/><path d="M50 30v-8h16v8"/><path d="M38 44h40M48 30v34M68 30v34"/><path d="M84 64V48h14v16M86 48l5-10 5 10"/><path d="M14 64V52q0-6 6-6t6 6v12"/>',
      bandara: '<circle class="sun" cx="22" cy="16" r="6"/><path d="M0 64h120"/><path d="M10 64V44h70v20"/><path d="M10 44l10-8h50l10 8"/><path d="M18 52h10v12M36 52h10v12M54 52h10v12"/><path d="M88 64V30h6v34M84 30h14"/><path d="M60 18l30 4 12-6 4 2-8 8 16 4-2 3-18-1-10 6-3-1 5-7-26-4z"/>',
      mobil: '<circle class="sun" cx="98" cy="14" r="6"/><path d="M0 64h120"/><path d="M0 56h120" stroke-dasharray="6 6"/><path d="M60 64V22h6v42M57 22h12M63 22v-6"/><path d="M63 16q-3-4 0-8q3 4 0 8"/><path d="M14 52v-8l8-10h28l8 10h6v8z"/><circle cx="26" cy="53" r="4"/><circle cx="54" cy="53" r="4"/><path d="M26 34l-2 10h30l-6-10"/><path d="M84 64V40h10v24M96 64V46h12v18"/>',
      roissy: '<circle class="sun" cx="98" cy="16" r="6"/><path d="M0 64h120"/><path d="M8 64q4-34 52-34t52 34"/><path d="M24 64q4-22 36-22t36 22"/><path d="M60 30v34"/><path d="M30 16l28 4 10-5 4 2-7 7 15 3-2 3-16-1-9 5-3-1 4-6-24-4z"/>',
      immeuble: '<circle class="sun" cx="20" cy="14" r="6"/><path d="M0 64h120"/><path d="M34 64V20h52v44"/><path d="M30 20h60l-4-6H34z"/><path d="M42 28h8v8h-8zM56 28h8v8h-8zM70 28h8v8h-8zM42 42h8v8h-8zM70 42h8v8h-8z"/><path d="M56 64V46q4-4 8 0v18"/><path d="M40 37h12M68 37h12"/><path d="M100 64V50h10v14M98 50h14"/>'
    });
    Object.assign(IK, {
      ticket: '<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3z" transform="translate(0 2)"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
      key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>',
      stamp: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="5"/><path d="M9.5 12l1.8 1.8L15 10"/>',
      camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>',
      sign: '<path d="M4 5h16v8H4zM12 13v7M8 20h8"/><path d="M7 9h8M14 7l2 2-2 2"/>',
      compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
      friends: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4.5 4.5 0 0 1 8 0"/>',
      lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
    });
  } catch (e) { }
}

/* ---------- étiquettes des étapes ---------- */
const KL = { intro: ["Explorer", "Explore", "Jelajahi"], meet: ["Rencontrer", "Meet", "Kenalan"], listen: ["Comprendre", "Understand", "Pahami"], check: ["Comprendre", "Understand", "Pahami"],
  learn: ["Apprendre", "Learn", "Belajar"], drill: ["S'entraîner", "Practise", "Berlatih"], talk: ["Agir", "Act", "Beraksi"], end: ["Souvenir", "Memory", "Kenangan"] };
const kl = k => nar(KL[k] || ["", "", ""]);

/* ---------- XP : une seule fois par question, réussite au premier essai notée pour la maîtrise ---------- */
function score(s, x, key, ok, first) {
  if (x.ft[key] == null) x.ft[key] = !!(ok && first);
  rec(ok); fx(ok);
  if (ok) { const a = A(), k = s.id + ":" + key; if (!a.xp[k]) { a.xp[k] = 1; gain(first ? 10 : 5); } }
}

/* ---------- écran d'une scène ---------- */
let FICHE = null, TRS = true;
function sayBtn(text, k, cls) { return '<button class="adv-say' + (cls ? " " + cls : "") + '" data-act="av-say" data-t="' + esc(sub(text)) + '" data-w="' + esc(voiceOf(k)) + '" aria-label="' + esc(X("Écouter", "Listen", "Dengarkan")) + '">' + ik("spk") + '</button>'; }
function bubble(k, s, tr, extra) {
  const me = k === "me";
  return '<div class="adv-b' + (me ? " me" : "") + '"><span class="adv-av" aria-hidden="true">' + fig(k) + '</span><div class="adv-bb"><span class="adv-who">' + esc(who(k)) + '</span><b class="adv-s" lang="' + esc(K.C.lang) + '">' + E(s) + '</b>' +
    (tr && TRS ? '<span class="adv-tr">' + esc(sub(tr)) + '</span>' : "") + (extra || "") + '</div>' + sayBtn(s, k) + '</div>';
}
function phone(m) {
  return '<div class="adv-phone"><div class="adv-ph-h">' + ik("phone") + '<b>' + esc(who(m.from)) + '</b><span class="small muted">' + esc(X("Message", "Message", "Pesan")) + '</span></div>' +
    '<div class="adv-ph-m"><b lang="' + esc(K.C.lang) + '">' + E(m.s) + '</b>' + (TRS ? '<span class="adv-tr">' + esc(trl(m.tr)) + '</span>' : "") + '</div>' + sayBtn(m.s, m.from, "ph") + '</div>';
}
function learnHtml(s, b, id) {
  const p = ped(id), L = K.LESSONS[id] || {}, ws = words(s, Object.assign({}, b || {}, { lesson: id }));
  let h = '<section class="adv-learn">';
  if (p) {
    h += '<span class="eyebrow">' + esc(X("Objectif", "Goal", "Tujuan")) + '</span><p class="adv-goal">' + esc(pLoc(p.goal)) + '</p>' +
      '<h3>' + esc(X("À retenir", "Key points", "Yang perlu diingat")) + '</h3><p class="adv-rule">' + esc(pLoc(p.rule)) + '</p>' +
      '<div class="adv-exs">' + (p.examples || []).map(e => '<div class="adv-ex">' + sayBtn(e[0], "other") + '<span><b lang="' + esc(K.C.lang) + '">' + esc(e[0]) + '</b><span class="small muted">' + esc(pLoc(e[1])) + '</span></span></div>').join("") + '</div>' +
      (p.trap ? '<div class="adv-trap"><b>' + esc(X("Attention", "Watch out", "Perhatian")) + '</b> ' + esc(pLoc(p.trap)) + '</div>' : "");
  }
  if (ws.length) h += '<h3>' + esc(X("Les mots de la scène", "Words in this scene", "Kosakata adegan ini")) + '</h3><div class="adv-words">' + ws.map(w => '<button class="adv-w" data-act="av-say" data-t="' + esc(w.s) + '" data-w="other"><b lang="' + esc(K.C.lang) + '">' + esc(w.s) + '</b><span>' + esc(w.tr) + '</span>' + (w.p ? '<i>' + esc(w.p) + '</i>' : "") + '</button>').join("") + '</div>';
  if (L && L.id && K.C.lessonIds && K.C.lessonIds.includes(id)) h += '<p class="small"><button class="linkbtn" data-act="av-lesson" data-id="' + esc(id) + '">' + esc(X("Leçon complète dans le Programme", "Full lesson in the Programme", "Pelajaran lengkap di Program")) + ' →</button></p>';
  return h + '</section>';
}
function optsHtml(s, b, n, opts, key, target) {
  const x = ST(s), r = x.q[key] || { t: [] };
  return '<div class="opts adv-opts">' + opts.map((o, k) => {
    let c = "opt"; if (r.ok && r.k === k) c += " right"; else if ((r.t || []).includes(k)) c += " wrong";
    const lab = target ? '<b lang="' + esc(K.C.lang) + '">' + E(o.s) + '</b>' + (r.ok || (r.t || []).includes(k) ? '<span class="adv-tr">' + esc(trl(o.tr)) + '</span>' : "") : esc(nar(o.t || o));
    return '<button class="' + c + '" data-act="av-pick" data-j="' + b.j + '" data-n="' + n + '" data-k="' + k + '"' + (r.ok || (r.t || []).includes(k) ? " disabled" : "") + '>' + lab + '</button>';
  }).join("") + '</div>';
}
function lastWhy(opts, r) { const k = (r.t || [])[r.t.length - 1]; const o = opts[k]; return o && o.why ? nar(o.why) : X("Pas tout à fait. Essaie une autre réponse.", "Not quite. Try another answer.", "Belum tepat. Coba jawaban lain."); }
function nodeVisible(nd) { return flag(nd.if); }
function talkHtml(s, b, x) {
  let h = '';
  for (let n = 0; n <= Math.min(x.n, b.nodes.length - 1); n++) {
    const nd = b.nodes[n]; if (!nodeVisible(nd)) continue;
    const key = b.j + "." + n, r = x.q[key];
    if (nd.who) { h += bubble(nd.who, nd.s, trl(nd.tr)); continue; }
    if (nd.me) { h += bubble("me", nd.me, trl(nd.tr)); continue; }
    if (nd.note) { h += '<div class="adv-note">' + esc(nar(nd.note)) + '</div>'; continue; }
    if (nd.opts) {
      const done = r && r.ok;
      if (done) {
        const o = nd.opts[r.k]; h += bubble("me", o.s, trl(o.tr));
        if (o.ok === 2 && o.why) h += '<div class="fb ok adv-fb">' + esc(nar(o.why)) + '</div>';
        else if (nd.why) h += '<div class="fb ok adv-fb">' + esc(nar(nd.why)) + '</div>';
        const re = o.re || nd.re; if (re) h += bubble(re.who || nd.by, re.s, trl(re.tr));
      } else {
        h += '<div class="adv-ask">' + (nd.pic ? '<div class="adv-pic" aria-hidden="true">' + (VG[nd.pic] ? vig(nd.pic, "adv-picv") : '<span>' + esc(nd.pic) + '</span>') + '</div>' : "") +
          '<p class="adv-q">' + esc(nar(nd.ask || ["Que réponds-tu ?", "What do you answer?", "Apa jawabanmu?"])) + '</p>' + optsHtml(s, b, n, nd.opts, key, true) +
          (r && r.t && r.t.length ? '<div class="fb ko adv-fb pop">' + esc(lastWhy(nd.opts, r)) + '</div>' : "") + '</div>';
      }
      continue;
    }
    if (nd.type) {
      const q = typeQ(nd), st = x.q[key] || (x.q[key] = { t: [], ok: false });
      if (st.ok) {
        h += bubble("me", st.v, "") + (st.acc ? '<div class="fb ok adv-fb">' + KBX.accentNote(q, st, kbxT()) + '</div>' : "");
        if (nd.re) h += bubble(nd.re.who || nd.by, nd.re.s, trl(nd.re.tr));
      } else h += '<div class="adv-ask"><p class="adv-q">' + esc(nar(nd.type)) + '</p>' + KBX.html(q, st, "adv|" + b.j + "|" + n, kbxT(), { lang: K.C.lang }) + '</div>';
    }
  }
  return h;
}
function typeQ(nd) { const acc = nd.a.map(sub); return [nar(nd.type), [acc[0]], 0, nar(nd.why) || ("→ " + acc[0]), { y: "T", a: acc }]; }
function nodeDone(s, b, x, n) {
  const nd = b.nodes[n]; if (!nd || !nodeVisible(nd)) return true;
  if (nd.opts || nd.type) { const r = x.q[b.j + "." + n]; return !!(r && r.ok); }
  return true;
}
function beatDone(s, b, x) {
  switch (b.k) {
    case "listen": return x.n >= lines(s, b).length - 1;
    case "check": { const r = x.q[b.j + ".0"]; return !!(r && r.ok); }
    case "drill": { const qs = drillQs(s, b); return !qs.length || (x.n >= qs.length - 1 && !!(x.q["d" + b.j + "." + (qs.length - 1)] || {}).ok); }
    case "talk": return x.n >= b.nodes.length - 1 && nodeDone(s, b, x, b.nodes.length - 1);
    default: return true;
  }
}
function beatHtml(s, b, x) {
  const L0 = K.LESSONS[b.lesson || s.lesson];
  switch (b.k) {
    case "intro":
      return '<section class="adv-stage">' + (s.vig ? vig(s.vig, "adv-vig") : "") + '<span class="eyebrow">' + esc(nar(s.place)) + (s.day ? " · " + esc(nar(s.day)) : "") + '</span>' +
        (b.t || []).map(p => '<p class="adv-nar">' + esc(nar(p)) + '</p>').join("") + (b.phone ? phone(b.phone) : "") + '</section>';
    case "meet": {
      A().met[b.who] = A().met[b.who] || Date.now(); const N = npc(b.who);
      return '<section class="adv-meet"><div class="adv-mfig">' + fig(b.who, "big") + '</div><div><span class="eyebrow">' + esc(nar(N.role)) + '</span><h2>' + esc(who(b.who)) + '</h2><p>' + esc(nar(N.bio)) + '</p>' +
        (N.likes ? '<div class="adv-chips">' + N.likes.map(l => '<span class="tag">' + esc(nar(l)) + '</span>').join("") + '</div>' : "") +
        (b.t ? '<p class="adv-nar">' + esc(nar(b.t)) + '</p>' : "") + '</div></section>';
    }
    case "listen": {
      const ls = lines(s, b), sit = L0 && (L0.dialogues ? (L0.dialogues[b.d || 0] || {}).sit : L0.story && L0.story.sit);
      return '<section class="adv-dlg"><div class="row between"><span class="eyebrow">' + esc(nar(b.t) || (sit ? sub(sit) : "")) + '</span><span class="row">' +
        '<button class="btn sm" data-act="av-playall">' + ik("play") + ' ' + esc(X("Tout écouter", "Play all", "Putar semua")) + '</button>' +
        '<button class="btn sm" data-act="av-tr">' + ik(TRS ? "eyeoff" : "eye") + ' ' + esc(TRS ? X("Masquer la traduction", "Hide translation", "Sembunyikan terjemahan") : X("Traduction", "Translation", "Terjemahan")) + '</button></span></div>' +
        ls.slice(0, x.n + 1).map(l => bubble(l.k, l.s, l.tr)).join("") +
        (x.n < ls.length - 1 ? '<p class="small muted adv-more">' + esc(X("Touche Suivant pour la réplique suivante.", "Tap Next for the next line.", "Tekan Lanjut untuk kalimat berikutnya.")) + ' ' + (x.n + 1) + ' / ' + ls.length + '</p>' : "") + '</section>';
    }
    case "check": {
      const key = b.j + ".0", r = x.q[key];
      return '<section class="adv-ask card plain"><span class="eyebrow">' + esc(X("As-tu compris ?", "Did you understand?", "Sudah paham?")) + '</span><p class="adv-q">' + esc(nar(b.ask)) + '</p>' +
        '<div class="opts adv-opts">' + b.opts.map((o, k) => { let c = "opt"; if (r && r.ok && k === b.ok) c += " right"; else if (r && (r.t || []).includes(k)) c += " wrong";
          return '<button class="' + c + '" data-act="av-pick" data-j="' + b.j + '" data-n="0" data-k="' + k + '"' + (r && (r.ok || (r.t || []).includes(k)) ? " disabled" : "") + '>' + esc(nar(o)) + '</button>'; }).join("") + '</div>' +
        (r && r.ok ? '<div class="fb ok adv-fb pop">' + esc(nar(b.why) || X("Bien vu !", "Well spotted!", "Tepat!")) + '</div>' : r && r.t && r.t.length ? '<div class="fb ko adv-fb pop">' + esc(b.miss ? nar(b.miss) : X("Relis le dialogue : la réponse s'y trouve.", "Read the dialogue again: the answer is there.", "Baca lagi dialognya: jawabannya ada di sana.")) + '</div>' : "") + '</section>';
    }
    case "learn": return (b.t ? '<p class="adv-nar">' + esc(nar(b.t)) + '</p>' : "") + learnHtml(s, b, b.lesson || s.lesson);
    case "drill": {
      const qs = drillQs(s, b), i = Math.min(x.n, qs.length - 1), q = qs[i]; if (!q) return '<p class="muted">—</p>';
      const key = "d" + b.j + "." + i, st = x.q[key] || (x.q[key] = { t: [], ok: false });
      return '<section class="adv-ask card plain"><div class="row between"><span class="eyebrow">' + esc(X("Exercice", "Exercise", "Latihan")) + ' ' + (i + 1) + ' / ' + qs.length + '</span>' +
        '<span class="adv-dots">' + qs.map((_, k) => '<i class="' + (k < i || (k === i && st.ok) ? "d" : k === i ? "c" : "") + '"></i>').join("") + '</span></div>' +
        '<p class="adv-q">' + esc(q[0] || X("Écoute, puis réponds.", "Listen, then answer.", "Dengarkan, lalu jawab.")) + '</p>' + KBX.html(q, st, "drl|" + b.j + "|" + i, kbxT(), { lang: K.C.lang }) +
        (st.ok ? '<div class="fb ok adv-fb pop">' + esc(X("Bravo ! ", "Well done! ", "Bagus! ")) + esc(q[3]) + ' ' + KBX.accentNote(q, st, kbxT()) + '</div>' : "") + '</section>';
    }
    case "talk":
      return '<section class="adv-dlg adv-talk">' + (b.t ? '<p class="adv-nar">' + esc(nar(b.t)) + '</p>' : "") + '<div class="row between"><span class="eyebrow">' + esc(X("À toi de jouer", "Your turn", "Giliranmu")) + '</span>' +
        '<button class="btn sm" data-act="av-tr">' + ik(TRS ? "eyeoff" : "eye") + ' ' + esc(TRS ? X("Masquer la traduction", "Hide translation", "Sembunyikan terjemahan") : X("Traduction", "Translation", "Terjemahan")) + '</button></div>' + talkHtml(s, b, x) + '</section>';
    case "end": return endHtml(s, b);
  }
  return "";
}
function itemCard(k) { const it = (ITEM[K.C.code] || {})[k]; if (!it) return ""; return '<div class="adv-item"><span class="adv-ic">' + ik(it.ic || "star") + '</span><span><b>' + esc(nar(it.n)) + '</b><span class="small muted">' + esc(nar(it.d)) + '</span></span></div>'; }
function friendMini(k) { return '<button class="adv-fr" data-act="tab" data-v="friends"><span class="adv-av">' + fig(k) + '</span><b>' + esc(who(k)) + '</b><span class="small muted">' + esc(nar(npc(k).role)) + '</span></button>'; }
function endHtml(s, b) {
  const all = scenes(), nx = all[all.indexOf(s) + 1];
  let h = '<section class="adv-end"><div class="adv-burst">' + ik("stamp") + '</div><span class="eyebrow">' + esc(X("Scène réussie", "Scene complete", "Adegan selesai")) + '</span><h2>' + esc(nar(s.title)) + '</h2>' +
    (b.t ? '<p class="adv-nar">' + esc(nar(b.t)) + '</p>' : "");
  if (b.stamp) h += '<div class="adv-stamp"><span>' + esc(X("Tampon d'aventure", "Adventure stamp", "Cap petualangan")) + '</span><b>' + esc(nar(b.stamp)) + '</b><i>' + esc(X("Chapitre", "Chapter", "Bab")) + ' ' + s.ch.n + '</i></div>';
  if ((b.friends || []).length) h += '<h3>' + esc(X("Nouveaux amis dans ton Carnet", "New friends in your notebook", "Teman baru di bukumu")) + '</h3><div class="adv-frs">' + b.friends.map(friendMini).join("") + '</div>';
  if ((b.items || []).length) h += '<h3>' + esc(X("Souvenir", "Keepsake", "Kenang-kenangan")) + '</h3>' + b.items.map(itemCard).join("");
  if (b.journal) h += '<div class="adv-jr"><span class="eyebrow">' + esc(X("Journal de voyage", "Travel journal", "Jurnal perjalanan")) + '</span><p>« ' + esc(nar(b.journal)) + ' »</p></div>';
  const ms = (b.msgs || []).filter(m => flag(m.if));
  if (ms.length) h += '<p class="small adv-newmsg">' + ik("mail") + ' ' + esc(X("Nouveau message de ", "New message from ", "Pesan baru dari ") + ms.map(m => who((MSG[K.C.code][m.id] || {}).from)).join(", ")) + '</p>';
  const lessons = lessonsOf(s).filter(id => K.C.lessonIds.includes(id) || (K.LESSONS[id] && K.LESSONS[id].kind === "pre"));
  if (lessons.length) h += '<p class="small muted">' + esc(X("Leçon validée : ", "Lesson completed: ", "Pelajaran selesai: ")) + lessons.map(id => esc(itemTitle(id))).join(", ") + '</p>';
  if (b.prov && g.PROV && PROV[b.prov]) h += '<p><button class="btn sm" data-act="openprov" data-k="' + esc(b.prov) + '">' + ik("map") + ' ' + esc(X("Découvrir ", "Discover ", "Jelajahi ") + PROV[b.prov].n) + '</button> <span class="small muted">' + esc(X("Visite de l'aventure : elle ne compte pas comme un lieu réellement visité.", "Story visit: it does not count as a place you really visited.", "Kunjungan cerita: tidak dihitung sebagai tempat yang benar-benar kamu kunjungi.")) + '</span></p>';
  if (!nx) h += '<div class="adv-next"><b>' + esc(X("Fin du chapitre", "End of the chapter", "Akhir bab")) + '</b><p class="small">' + esc(nar(s.ch.after) || X("La suite de l'histoire arrive bientôt.", "The story continues soon.", "Ceritanya segera berlanjut.")) + '</p></div>';
  return h + '</section>';
}
function top(s, x) {
  const bs = s.beats;
  return '<header class="adv-top"><button class="adv-x" data-act="av-close" aria-label="' + esc(X("Fermer", "Close", "Tutup")) + '">' + ik("cross") + '</button>' +
    '<div class="adv-tt"><b>' + esc(nar(s.title)) + '</b><span class="small muted">' + esc(X("Chapitre ", "Chapter ", "Bab ") + s.ch.n + " · " + nar(s.place)) + '</span></div>' +
    (lessonsOf(s).some(ped) ? '<button class="btn sm adv-fiche" data-act="av-fiche">' + ik("book") + ' ' + esc(X("Fiche", "Notes", "Catatan")) + '</button>' : "") + '</header>' +
    '<div class="adv-prog" aria-label="' + esc(kl(bs[x.b].k)) + '">' + bs.map((b, i) => '<i class="' + (i < x.b ? "d" : i === x.b ? "c" : "") + '"></i>').join("") + '</div>' +
    '<div class="adv-step"><span class="eyebrow">' + esc(kl(bs[x.b].k)) + '</span><span class="small muted">' + (x.b + 1) + ' / ' + bs.length + '</span></div>';
}
function goLabel(s, b, x) {
  if (b.k === "end") { const all = scenes(), nx = all[all.indexOf(s) + 1]; return nx ? X("Scène suivante", "Next scene", "Adegan berikutnya") + " →" : X("Retour à l'aventure", "Back to the adventure", "Kembali ke petualangan"); }
  if (b.k === "listen" && x.n < lines(s, b).length - 1) return X("Suivant", "Next", "Lanjut") + " →";
  if (b.k === "talk" && !beatDone(s, b, x)) return X("Suivant", "Next", "Lanjut") + " →";
  if (b.k === "drill" && !beatDone(s, b, x)) return X("Exercice suivant", "Next exercise", "Latihan berikutnya") + " →";
  return X("Continuer", "Continue", "Lanjut") + " →";
}
function canGo(s, b, x) {
  if (b.k === "check") return beatDone(s, b, x);
  if (b.k === "drill") { const qs = drillQs(s, b), i = Math.min(x.n, qs.length - 1); return !qs.length || !!(x.q["d" + b.j + "." + i] || {}).ok; }
  if (b.k === "talk") return nodeDone(s, b, x, x.n);
  return true;
}
function ficheHtml(s) {
  if (!FICHE) return "";
  const ids = lessonsOf(s).filter(ped), id = ids.includes(FICHE) ? FICHE : ids[0], b = s.beats.find(y => y.k === "learn" && (y.lesson || s.lesson) === id) || {};
  return '<div class="sheetbg" data-act="av-fichex"></div><section class="psheet pdlg adv-fsheet notr" role="dialog" aria-modal="true" aria-label="' + esc(X("Fiche", "Notes", "Catatan")) + '"><span class="handle" aria-hidden="true"></span>' +
    '<div class="row between"><h2>' + esc(itemTitle(id)) + '</h2><button class="linkbtn" data-act="av-fichex" aria-label="' + esc(X("Fermer", "Close", "Tutup")) + '">' + ik("cross") + '</button></div>' +
    (ids.length > 1 ? '<div class="seg">' + ids.map(k => '<button class="btn sm' + (k === id ? " on" : "") + '" data-act="av-fiche" data-id="' + k + '">' + esc(itemTitle(k)) + '</button>').join("") + '</div>' : "") +
    learnHtml(s, b, id) + '<p class="small muted">' + esc(X("Ta progression dans la scène est gardée.", "Your progress in the scene is kept.", "Kemajuanmu di adegan ini tetap tersimpan.")) + ' <button class="linkbtn" data-act="tab" data-v="memo">' + esc(X("Ouvrir le Mémo", "Open the Memo", "Buka Memo")) + '</button></p></section>';
}
g.advPlay = function () {
  decor();
  const s = sceneById(K.ROUTE.id);
  if (!s || !unlocked(s)) { K.ROUTE = { v: "home" }; try { history.replaceState(null, "", "#home"); } catch (e) { } return advHome(); }
  const need = lessonsOf(s).filter(id => K.LESSONS[id] && K.LESSONS[id].stub);
  if (need.length) {
    $("#app").innerHTML = '<div class="card plain"><p class="muted">' + esc(X("Préparation de la scène…", "Preparing the scene…", "Menyiapkan adegan…")) + '</p></div>';
    Promise.all(need.map(ensureLesson)).then(() => { if (K.ROUTE.v === "adv" && K.ROUTE.id === s.id) render(); }).catch(() => toast(X("Scène indisponible hors connexion pour l'instant.", "Scene unavailable offline for now.", "Adegan belum tersedia tanpa koneksi.")));
    return;
  }
  const x = ST(s); if (x.b >= s.beats.length) x.b = s.beats.length - 1;
  const b = s.beats[x.b];
  if (b.k === "end") finish(s);
  const ok = canGo(s, b, x);
  $("#app").innerHTML = '<div class="adv notr" data-k="' + b.k + '">' + top(s, x) + '<div class="adv-body">' + beatHtml(s, b, x) + '</div>' +
    '<div class="adv-foot"><div class="adv-foot-in">' + (x.b > 0 && b.k !== "end" ? '<button class="btn adv-back" data-act="av-prev" aria-label="' + esc(X("Étape précédente", "Previous step", "Langkah sebelumnya")) + '">←</button>' : "") +
    '<button class="btn primary adv-go" id="advgo" data-act="av-next"' + (ok ? "" : " disabled") + '>' + esc(goLabel(s, b, x)) + '</button></div></div></div>' + ficheHtml(s);
  const inp = document.querySelector(".adv .kbxin"); if (inp && DEV() === "pc") try { inp.focus({ preventScroll: true }); } catch (e) { }
};

/* ---------- fin de scène : progressions linguistique, narrative et d'exploration ---------- */
function markLesson(id, s, x) {
  const L = K.LESSONS[id]; if (!L || L.stub) return;
  const st = ls(id), keys = Object.keys(x.ft), n = keys.length, ok = keys.filter(k => x.ft[k]).length;
  if (n) st.pct = Math.max(st.pct || 0, Math.round(100 * ok / n));
  st.done = true; st.adv = s.id; srsAddLesson(id);
}
function finish(s) {
  const a = A(); if (a.done[s.id]) return false;
  const x = ST(s), e = s.beats.find(b => b.k === "end") || {};
  a.done[s.id] = Date.now();
  lessonsOf(s).forEach(id => markLesson(id, s, x));
  (e.friends || []).forEach(k => { if (!a.friends[k]) a.friends[k] = Date.now(); });
  (s.npcs || []).forEach(k => { if (!a.met[k]) a.met[k] = Date.now(); });
  (e.items || []).forEach(k => { if (!a.items[k]) a.items[k] = Date.now(); });
  if (e.stamp) a.stamps[s.ch.id] = Date.now();
  a.log.push({ s: s.id, t: Date.now() });
  (e.msgs || []).forEach(m => { if (flag(m.if) && !a.msgs.some(y => y.id === m.id)) a.msgs.push({ id: m.id, t: Date.now(), r: 0 }); });
  gain(e.xp || 30); setTimeout(() => { try { burst(24); } catch (er) { } }, 200);
  save(); return true;
}

/* ---------- actions ---------- */
function speakSeq(arr) { hush(); let i = 0; const nx = () => { if (i >= arr.length) return; const l = arr[i++]; speak(sub(l.s), voiceOf(l.k), null, nx); }; nx(); }
function curLine(s, b, x) {
  if (b.k === "listen") { const l = lines(s, b)[x.n]; return l || null; }
  if (b.k === "talk") { const nd = b.nodes[x.n]; if (nd && nodeVisible(nd)) { if (nd.who) return { k: nd.who, s: nd.s }; if (nd.me) return { k: "me", s: nd.me }; } }
  return null;
}
function advance(s) {
  const x = ST(s), b = s.beats[x.b];
  if (!canGo(s, b, x)) return;
  if (b.k === "listen" && x.n < lines(s, b).length - 1) { x.n++; const l = curLine(s, b, x); if (l && K.P.advAudio !== false) { hush(); speak(sub(l.s), voiceOf(l.k)); } return; }
  if (b.k === "talk" && x.n < b.nodes.length - 1) {
    do { x.n++; } while (x.n < b.nodes.length - 1 && !nodeVisible(b.nodes[x.n]));
    const l = curLine(s, b, x); if (l && K.P.advAudio !== false) { hush(); speak(sub(l.s), voiceOf(l.k)); }
    return;
  }
  if (b.k === "drill") { const qs = drillQs(s, b); if (x.n < qs.length - 1) { x.n++; return; } }
  if (b.k === "end") { const all = scenes(), nx = all[all.indexOf(s) + 1]; go(nx ? { v: "adv", id: nx.id } : "home"); return "nav"; }
  if (x.b < s.beats.length - 1) {
    x.b++; x.n = 0; const nb = s.beats[x.b];
    if (nb.k === "talk") { while (x.n < nb.nodes.length - 1 && !nodeVisible(nb.nodes[x.n])) x.n++; }
    const l = curLine(s, nb, x); if (l && K.P.advAudio !== false && (nb.k === "listen" || nb.k === "talk")) { hush(); speak(sub(l.s), voiceOf(l.k)); }
  }
}
function pick(s, j, n, k) {
  const x = ST(s), b = s.beats[j], key = j + "." + n, r = x.q[key] || (x.q[key] = { t: [], ok: false });
  if (r.ok || (r.t || []).includes(k)) return;
  if (b.k === "check") {
    if (k === b.ok) { r.ok = true; r.k = k; score(s, x, key, true, !r.t.length); }
    else { if (!r.t.length) { score(s, x, key, false, false); addMist("A|" + s.id + "|" + j + "|0"); } else fx(false); r.t.push(k); }
    return;
  }
  const nd = b.nodes[n], o = nd.opts[k];
  if (o.ok) {
    r.ok = true; r.k = k; score(s, x, key, true, !r.t.length); if (o.set) A().flags[o.set] = 1;
    const re = o.re || nd.re, seq = [{ k: "me", s: o.s }]; if (re) seq.push({ k: re.who || nd.by, s: re.s });
    if (K.P.advAudio !== false) speakSeq(seq);
  } else { if (!r.t.length) { score(s, x, key, false, false); addMist("A|" + s.id + "|" + j + "|" + n); } else fx(false); r.t.push(k); }
}
function kbx(el) {
  const s = sceneById(K.ROUTE.id); if (!s) return;
  const x = ST(s), p = (el.dataset.key || "").split("|"), op = el.dataset.op, k = el.dataset.p != null ? +el.dataset.p : +el.dataset.k;
  const inp = op === "type" ? document.querySelector('.kbxin[data-key="' + el.dataset.key + '"]') : null, typed = inp ? inp.value : "";
  const j = +p[1], i = +p[2], b = s.beats[j];
  let q, key;
  if (p[0] === "drl") { q = drillQs(s, b)[i]; key = "d" + j + "." + i; }
  else { q = typeQ(b.nodes[i]); key = j + "." + i; }
  if (!q) return;
  const st = x.q[key] || (x.q[key] = { t: [], ok: false }), before = (st.t || []).length, res = KBX.act(q, st, op, k, typed);
  if (res === "ok") {
    score(s, x, key, true, !before);
    if (p[0] === "adv") { const nd = b.nodes[i], seq = [{ k: "me", s: st.v }]; if (nd.re) seq.push({ k: nd.re.who || nd.by, s: nd.re.s }); if (K.P.advAudio !== false) speakSeq(seq); }
  } else if (res === "ko") {
    if (!before) { score(s, x, key, false, false); addMist(p[0] === "drl" ? (K.LESSONS[b.lesson || s.lesson] && K.LESSONS[b.lesson || s.lesson].pact ? "L|" + (b.lesson || s.lesson) + "|pact|" + i : "A|" + s.id + "|" + j + "|d" + i) : "A|" + s.id + "|" + j + "|" + i); }
    else fx(false);
  }
}
function handle(e) {
  if (!K.P || !K.C) return;
  const el = e.target.closest("[data-act]"); if (!el) return;
  const a = el.dataset.act;
  if (K.ROUTE.v === "adv" && (a === "kbx" || a === "say")) {
    e.stopPropagation(); e.preventDefault();
    if (a === "say") { hush(); speak(el.dataset.t, el.dataset.w); return; }
    kbx(el); save(); g.advPlay(); return;
  }
  if (!a.startsWith("av-")) return;
  e.stopPropagation(); e.preventDefault();
  const s = K.ROUTE.v === "adv" ? sceneById(K.ROUTE.id) : null;
  switch (a) {
    case "av-open": { const sc = sceneById(el.dataset.id); if (sc && unlocked(sc)) { FICHE = null; go({ v: "adv", id: sc.id }); } else toast(X("Termine d'abord la scène précédente. Les leçons, elles, restent libres dans le Programme.", "Finish the previous scene first. Lessons stay open in the Programme.", "Selesaikan dulu adegan sebelumnya. Pelajaran tetap terbuka di Program.")); return; }
    case "av-replay": { const sc = sceneById(el.dataset.id); if (sc) { const x = ST(sc); x.b = 0; x.n = 0; x.q = {}; go({ v: "adv", id: sc.id }); } return; }
    case "av-say": hush(); speak(el.dataset.t, el.dataset.w); return;
    case "av-close": hush(); FICHE = null; go("home"); return;
    case "av-tr": TRS = !TRS; break;
    case "av-fiche": FICHE = el.dataset.id || (s ? lessonsOf(s).filter(ped)[0] : null); break;
    case "av-fichex": FICHE = null; break;
    case "av-lesson": { const id = el.dataset.id; FICHE = null; if (K.LESSONS[id]) { try { pathSelect(id); } catch (er) { } go({ v: "lesson", id }); } return; }
    case "av-playall": { if (!s) return; const x = ST(s), b = s.beats[x.b], ls0 = lines(s, b); x.n = ls0.length - 1; speakSeq(ls0); break; }
    case "av-pick": if (s) pick(s, +el.dataset.j, +el.dataset.n, +el.dataset.k); break;
    case "av-next": { if (!s) return; hush(); const r = advance(s); save(); if (r === "nav") return; g.advPlay(); try { const ask = document.querySelector(".adv-body .adv-ask:last-child,.adv-body .adv-b:last-of-type"); if (ask && ST(s).b === ST(s).b) ask.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (er) { } return; }
    case "av-prev": { if (!s) return; hush(); const x = ST(s); if (x.b > 0) { x.b--; const pb = s.beats[x.b]; x.n = pb.k === "listen" ? lines(s, pb).length - 1 : pb.k === "talk" ? pb.nodes.length - 1 : pb.k === "drill" ? Math.max(0, drillQs(s, pb).length - 1) : 0; } save(); g.advPlay(); window.scrollTo(0, 0); return; }
    case "av-msg": { const m = A().msgs.find(y => y.id === el.dataset.id); if (m) { m.r = 1; MSGO = m.id; save(); } render(); return; }
    case "av-msgx": MSGO = null; render(); return;
    case "av-reply": { const m = A().msgs.find(y => y.id === el.dataset.id), d = MSG[K.C.code][el.dataset.id]; if (!m || !d) return; const k = +el.dataset.k, o = d.reply[k];
      m.tried = m.tried || []; if (m.rep != null || m.tried.includes(k)) return;
      if (o.ok) { m.rep = k; rec(true); fx(true); if (!m.xp) { m.xp = 1; gain(5); } if (o.set) A().flags[o.set] = 1; } else { m.tried.push(k); rec(false); fx(false); }
      save(); render(); return; }
    case "av-friend": FRO = el.dataset.k; render(); return;
    case "av-friendx": FRO = null; render(); return;
  }
  save(); if (K.ROUTE.v === "adv") g.advPlay(); else render();
}
document.addEventListener("click", handle, true);
document.addEventListener("keydown", e => {
  if (!K.P || !K.C || K.ROUTE.v !== "adv") return;
  if (e.key === "Escape") { if (FICHE) { FICHE = null; g.advPlay(); } else { hush(); go("home"); } return; }
  if (e.key === "Enter" && !(e.target && /input|textarea|select/i.test(e.target.tagName)) && !e.metaKey && !e.ctrlKey) {
    const b = document.getElementById("advgo"); if (b && !b.disabled) { e.preventDefault(); b.click(); }
  }
});

/* ---------- Réviser : les erreurs de l'aventure deviennent des questions ---------- */
g.advResolve = function (p) {
  if (!K.C || !CH[K.C.code]) return null;
  const s = sceneById(p[1]); if (!s) return null; const b = s.beats[+p[2]]; if (!b) return null;
  if (b.k === "check") return { q: [nar(b.ask), b.opts.map(o => nar(o)), b.ok, nar(b.why) || ("→ " + nar(b.opts[b.ok]))], lesson: s.lesson };
  if (b.k === "drill") { const q = drillQs(s, b)[+String(p[3]).replace("d", "")]; return q ? { q, lesson: b.lesson || s.lesson } : null; }
  const nd = b.nodes && b.nodes[+p[3]]; if (!nd) return null;
  const ctx = n => { for (let i = n - 1; i >= 0; i--) { const y = b.nodes[i]; if (y.who) return "« " + sub(y.s) + " » "; } return ""; };
  if (nd.type) { const q = typeQ(nd); q[0] = ctx(+p[3]) + q[0]; return { q, lesson: s.lesson }; }
  if (nd.opts) {
    const right = nd.opts.findIndex(o => o.ok === 1 || o.ok === true), kept = nd.opts.filter((o, i) => i === right || !o.ok);
    const ri = kept.indexOf(nd.opts[right]);
    return { q: [ctx(+p[3]) + nar(nd.ask || ["Que réponds-tu ?", "What do you answer?", "Apa jawabanmu?"]), kept.map(o => sub(o.s)), ri, nar(nd.opts[right].why || nd.why) || ("→ " + sub(nd.opts[right].s))], lesson: s.lesson };
  }
  return null;
};

/* ---------- écran Aventure (accueil) ---------- */
let MSGO = null, FRO = null;
function msgsHtml(limit) {
  const a = A(), list = a.msgs.slice().reverse().slice(0, limit || 9); if (!list.length) return "";
  return '<section class="card plain adv-inbox"><div class="row between"><h3>' + ik("mail") + ' ' + esc(X("Messages", "Messages", "Pesan")) + '</h3>' +
    (a.msgs.some(m => !m.r) ? '<span class="tag">' + a.msgs.filter(m => !m.r).length + ' ' + esc(X("nouveau", "new", "baru")) + '</span>' : "") + '</div>' +
    list.map(m => { const d = MSG[K.C.code][m.id]; if (!d) return ""; return '<button class="adv-mrow' + (m.r ? "" : " new") + '" data-act="av-msg" data-id="' + esc(m.id) + '"><span class="adv-av">' + fig(d.from) + '</span><span class="t"><b>' + esc(who(d.from)) + '</b><span class="small muted" lang="' + esc(K.C.lang) + '">' + E(d.s) + '</span></span>' + (m.r ? "" : '<i class="adv-dot"></i>') + '</button>'; }).join("") + '</section>';
}
function msgSheet() {
  if (!MSGO) return ""; const m = A().msgs.find(y => y.id === MSGO), d = MSG[K.C.code][MSGO]; if (!m || !d) return "";
  let h = '<div class="sheetbg" data-act="av-msgx"></div><section class="psheet pdlg adv-msheet notr" role="dialog" aria-modal="true"><span class="handle" aria-hidden="true"></span><div class="row between"><h2>' + esc(who(d.from)) + '</h2><button class="linkbtn" data-act="av-msgx" aria-label="' + esc(X("Fermer", "Close", "Tutup")) + '">' + ik("cross") + '</button></div>' +
    phone({ from: d.from, s: d.s, tr: d.tr });
  if (d.reply) {
    if (m.rep != null) { const o = d.reply[m.rep]; h += bubble("me", o.s, trl(o.tr)) + (o.re ? bubble(d.from, o.re.s, trl(o.re.tr)) : ""); }
    else h += '<p class="adv-q">' + esc(X("Réponds :", "Reply:", "Balas:")) + '</p><div class="opts adv-opts">' + d.reply.map((o, k) => '<button class="opt' + ((m.tried || []).includes(k) ? " wrong" : "") + '" data-act="av-reply" data-id="' + esc(m.id) + '" data-k="' + k + '"' + ((m.tried || []).includes(k) ? " disabled" : "") + '><b lang="' + esc(K.C.lang) + '">' + E(o.s) + '</b></button>').join("") + '</div>' +
      ((m.tried || []).length ? '<div class="fb ko adv-fb pop">' + esc(nar(d.reply[m.tried[m.tried.length - 1]].why) || X("Essaie une autre réponse.", "Try another answer.", "Coba jawaban lain.")) + '</div>' : "");
  }
  return h + '</section>';
}
g.advHome = function () {
  decor();
  const a = A(), cur = current(), all = scenes(), d = day(), goal = K.P.goal, pct = Math.min(100, Math.round(100 * d.xp / goal)), due = srsDue().length + mistValid().length, dev = DEV();
  const ch = cur ? cur.ch : chs()[chs().length - 1], cs = ch.scenes, dn = cs.filter(isDone).length;
  let m = '<div class="hello"><div><h1>' + esc(greet()[0] + (K.P.name ? ", " + K.P.name : "")) + '</h1><p class="muted">' + esc(X("Chapitre ", "Chapter ", "Bab ") + ch.n + " · " + nar(ch.title)) + '</p></div></div>';
  if (cur) {
    const x = a.pos[cur.id], started = !!(x && (x.b > 0 || x.n > 0)), L = K.LESSONS[cur.lesson];
    m += '<section class="adv-resume notr"><div class="adv-rv">' + vig(cur.vig, "") + '<span class="adv-cast">' + ["me"].concat(cur.npcs || []).slice(0, 3).map(k => fig(k)).join("") + '</span></div>' +
      '<div class="adv-rt"><span class="eyebrow">' + esc((started ? X("Reprendre", "Resume", "Lanjutkan") : X("Prochaine scène", "Next scene", "Adegan berikutnya")) + " · " + (cs.indexOf(cur) + 1) + " / " + cs.length + " · " + nar(cur.place)) + '</span>' +
      '<h2>' + esc(nar(cur.title)) + '</h2><p>' + esc(nar(cur.teaser)) + '</p>' +
      (cur.goal || ped(cur.lesson) ? '<p class="small adv-obj">' + ik("target") + ' ' + esc(cur.goal ? nar(cur.goal) : pLoc(ped(cur.lesson).goal)) + '</p>' : "") +
      '<button class="btn primary adv-play" data-act="av-open" data-id="' + esc(cur.id) + '">' + esc(started ? X("Continuer la scène", "Continue the scene", "Lanjutkan adegan") : X("Jouer la scène", "Play the scene", "Mainkan adegan")) + '</button>' +
      '<span class="small muted adv-min">≈ ' + (cur.min || 15) + ' min' + (L ? " · " + esc(itemTitle(cur.lesson)) : "") + '</span></div></section>';
  } else {
    const nx = nextItem();
    m += '<section class="adv-resume notr done"><div class="adv-rt"><span class="eyebrow">' + esc(X("Chapitre terminé", "Chapter complete", "Bab selesai")) + '</span><h2>' + esc(nar(ch.title)) + '</h2><p>' + esc(nar(ch.after) || X("La suite de l'histoire arrive bientôt.", "The story continues soon.", "Ceritanya segera berlanjut.")) + '</p>' +
      (nx ? '<button class="btn primary adv-play" data-act="open" data-id="' + esc(nx.id) + '">' + esc(X("Continuer avec la leçon : ", "Continue with the lesson: ", "Lanjut ke pelajaran: ") + itemTitle(nx.id)) + '</button>' : "") + '</div></section>';
  }
  m += msgsHtml(3);
  m += '<section class="card plain adv-route notr"><div class="row between"><h3>' + esc(X("Chapitre ", "Chapter ", "Bab ") + ch.n + " · " + nar(ch.title)) + '</h3><span class="tag">' + dn + ' / ' + cs.length + '</span></div><ol>' +
    cs.map((s, i) => { const done = isDone(s), op = unlocked(s), c = done ? "d" : s === cur ? "c" : op ? "" : "lock";
      return '<li class="' + c + '"><button data-act="' + (done ? "av-replay" : "av-open") + '" data-id="' + esc(s.id) + '"' + (op ? "" : ' aria-disabled="true"') + '><span class="adv-rn">' + (done ? ik("check") : op ? (i + 1) : ik("lock")) + '</span><span class="t"><b>' + esc(nar(s.title)) + '</b><span class="small muted">' + esc(nar(s.place) + (done ? " · " + X("rejouer", "replay", "main lagi") : "")) + '</span></span></button></li>'; }).join("") + '</ol>' +
    '<p class="small muted">' + esc(X("L'histoire se débloque scène après scène. Les cours, eux, restent tous ouverts dans le Programme.", "The story unlocks scene by scene. All lessons stay open in the Programme.", "Cerita terbuka adegan demi adegan. Semua pelajaran tetap terbuka di Program.")) + '</p></section>';
  const row = (v, ic, b, sb) => '<button class="hrow" data-act="tab" data-v="' + v + '"><span class="ico">' + ik(ic) + '</span><span class="t"><b>' + esc(b) + '</b><span class="small muted">' + esc(sb) + '</span></span><span class="go">›</span></button>';
  m += '<section class="halso"><span class="eyebrow">' + esc(X("Aussi dans Aventure", "Also in Adventure", "Juga di Petualangan")) + '</span>' +
    row("path", "map", X("Programme", "Programme", "Program"), X("Tous les cours par niveaux, unités et leçons, en accès libre", "All lessons by level, unit and lesson, freely open", "Semua pelajaran per tingkat, unit, dan pelajaran, terbuka bebas")) +
    row("memo", "book", X("Mémo", "Memo", "Memo"), X("Les règles et les mots à garder en tête", "Rules and words to keep in mind", "Aturan dan kata yang perlu diingat")) +
    row("start", "target", X("J'ai déjà des bases", "I already know some", "Saya sudah punya dasar"), K.C.code === "id" && g.placementView ? X("Test de niveau ou choix de ton point de départ", "Placement test or pick your starting point", "Tes penempatan atau pilih titik awalmu") : X("Choisis ton point de départ dans le Programme", "Pick your starting point in the Programme", "Pilih titik awalmu di Program")) + '</section>';
  let side = '<div class="htiles adv-tiles"><button class="htile" data-act="tab" data-v="review"><span class="eyebrow">' + esc(X("Réviser", "Review", "Ulangi")) + '</span><b>' + esc(due ? due + X(" à revoir", " to review", " untuk diulang") : X("Tout est à jour", "All caught up", "Semua beres")) + '</b><span class="small muted">' + esc(due ? X("Mots et erreurs de l'aventure", "Words and mistakes from the story", "Kata dan kesalahan dari cerita") : X("Reviens demain", "Come back tomorrow", "Kembali besok")) + '</span></button>' +
    '<div class="htile"><span class="eyebrow">' + esc(X("Aujourd'hui", "Today", "Hari ini")) + '</span><div class="row"><div class="ring sm" style="--p:' + pct + '" role="img" aria-label="' + pct + '%"><div>' + pct + '%</div></div><span><b>' + d.xp + ' / ' + goal + ' XP</b></span></div></div></div>';
  side += village();
  $("#app").innerHTML = '<div class="hgrid"><div class="hmain">' + m + (dev === "tel" ? side : "") + '</div>' + (dev !== "tel" ? '<aside class="hside">' + side + '</aside>' : "") + '</div>' + msgSheet();
};

/* ---------- Carnet : amis, journal, souvenirs ---------- */
function friendsList() { const a = A(); return Object.keys(a.friends).filter(k => (NPC[K.C.code] || {})[k]).sort((p, q) => a.friends[p] - a.friends[q]); }
function sharedScenes(k) { return scenes().filter(s => isDone(s) && ((s.npcs || []).includes(k))); }
g.advCarnet = function () {
  if (!g.advOn()) return ""; decor();
  const a = A(), fr = friendsList(), its = Object.keys(a.items).filter(k => (ITEM[K.C.code] || {})[k]), lastS = a.log.length ? sceneById(a.log[a.log.length - 1].s) : null;
  return '<section class="card plain adv-cc notr"><div class="row between"><h3>' + ik("friends") + ' ' + esc(X("Mes amis", "My friends", "Teman-temanku")) + '</h3><button class="linkbtn small" data-act="tab" data-v="friends">' + esc(X("Tout voir", "See all", "Lihat semua")) + ' →</button></div>' +
    (fr.length ? '<div class="adv-frs">' + fr.slice(0, 6).map(friendMini).join("") + '</div>' : '<p class="small muted">' + esc(X("Les personnes que tu rencontres dans l'aventure arrivent ici.", "People you meet in the story appear here.", "Orang yang kamu temui dalam cerita muncul di sini.")) + '</p>') + '</section>' +
    '<section class="card plain adv-cc notr"><div class="row between"><h3>' + ik("book") + ' ' + esc(X("Journal de voyage", "Travel journal", "Jurnal perjalanan")) + '</h3><button class="linkbtn small" data-act="tab" data-v="journal">' + esc(X("Ouvrir", "Open", "Buka")) + ' →</button></div>' +
    (lastS ? '<p class="small">« ' + esc(nar((lastS.beats.find(b => b.k === "end") || {}).journal)) + ' »</p>' : '<p class="small muted">' + esc(X("Chaque scène réussie écrit une page.", "Each completed scene writes a page.", "Setiap adegan yang selesai menulis satu halaman.")) + '</p>') +
    (its.length ? '<div class="adv-its">' + its.map(k => '<span class="adv-ic" title="' + esc(nar(ITEM[K.C.code][k].n)) + '">' + ik(ITEM[K.C.code][k].ic || "star") + '</span>').join("") + '</div>' : "") + '</section>';
};
g.advFriends = function () {
  decor();
  const a = A(), fr = friendsList();
  let h = '<div class="adv-page notr"><span class="eyebrow">' + esc(X("Mon carnet", "My notebook", "Bukuku")) + '</span><h1>' + esc(X("Mes amis", "My friends", "Teman-temanku")) + '</h1>' + sayaNav("friends");
  if (!fr.length) h += '<p class="muted">' + esc(X("Pas encore d'amis : joue la première scène de l'aventure.", "No friends yet: play the first scene of the adventure.", "Belum ada teman: mainkan adegan pertama.")) + '</p>';
  fr.forEach(k => {
    const N = npc(k), mem = (N.mem || []).filter(y => flag(y.if)), sc = sharedScenes(k), ms = a.msgs.filter(m => (MSG[K.C.code][m.id] || {}).from === k);
    h += '<article class="card plain adv-fcard"><div class="adv-fhead"><span class="adv-mfig">' + fig(k, "big") + '</span><div><span class="eyebrow">' + esc(nar(N.role)) + '</span><h2>' + esc(who(k)) + '</h2><p>' + esc(nar(N.bio)) + '</p>' +
      (N.likes ? '<div class="adv-chips">' + N.likes.map(l => '<span class="tag">' + esc(nar(l)) + '</span>').join("") + '</div>' : "") + '</div></div>' +
      (N.says ? '<p class="adv-says"><b lang="' + esc(K.C.lang) + '">« ' + E(N.says.s) + ' »</b> <span class="small muted">' + esc(trl(N.says.tr)) + '</span> ' + sayBtn(N.says.s, k) + '</p>' : "") +
      '<h3>' + esc(X("Nos souvenirs", "Our memories", "Kenangan kita")) + '</h3><ul class="adv-mem">' + sc.map(s => '<li>' + ik("pin") + ' <b>' + esc(nar(s.title)) + '</b> <span class="small muted">' + esc(nar(s.place) + (s.day ? " · " + nar(s.day) : "")) + '</span></li>').join("") +
      mem.map(y => '<li>' + ik("star") + ' ' + esc(nar(y.t)) + '</li>').join("") + '</ul>' +
      (ms.length ? '<p class="small">' + ms.map(m => '<button class="linkbtn" data-act="av-msg" data-id="' + esc(m.id) + '">' + ik("mail") + ' ' + esc(X("Relire son message", "Read the message again", "Baca lagi pesannya")) + '</button>').join(" ") + '</p>' : "") + '</article>';
  });
  $("#app").innerHTML = h + '</div>' + msgSheet();
};
g.advJournal = function () {
  decor();
  const a = A(), its = Object.keys(a.items).filter(k => (ITEM[K.C.code] || {})[k]);
  let h = '<div class="adv-page notr"><span class="eyebrow">' + esc(X("Mon carnet", "My notebook", "Bukuku")) + '</span><h1>' + esc(X("Journal de voyage", "Travel journal", "Jurnal perjalanan")) + '</h1>' + sayaNav("journal") +
    '<p class="small muted">' + esc(X("Ce journal raconte l'aventure (visites fictives). Tes vrais voyages se notent dans « Lieux visités ».", "This journal tells the story (story visits). Your real trips go in “Places visited”.", "Jurnal ini menceritakan petualangan (kunjungan cerita). Perjalanan nyatamu dicatat di « Tempat yang dikunjungi ».")) + '</p>';
  const st = chs().filter(c => a.stamps[c.id]);
  if (st.length) h += '<div class="adv-stamps">' + st.map(c => '<div class="adv-stamp"><span>' + esc(X("Tampon d'aventure", "Adventure stamp", "Cap petualangan")) + '</span><b>' + esc(nar((c.scenes[c.scenes.length - 1].beats.find(b => b.k === "end") || {}).stamp || c.title)) + '</b><i>' + esc(X("Chapitre", "Chapter", "Bab")) + ' ' + c.n + '</i></div>').join("") + '</div>';
  const done = scenes().filter(isDone);
  h += done.length ? '<ol class="adv-journal">' + done.map(s => { const e = s.beats.find(b => b.k === "end") || {}; return '<li><span class="adv-jv">' + vig(s.vig, "") + '</span><div><span class="eyebrow">' + esc(nar(s.day) + " · " + nar(s.place)) + ' · <span class="tag">' + esc(X("aventure", "story", "cerita")) + '</span></span><h3>' + esc(nar(s.title)) + '</h3><p>« ' + esc(nar(e.journal)) + ' »</p><button class="linkbtn small" data-act="av-replay" data-id="' + esc(s.id) + '">' + esc(X("Rejouer la scène", "Replay the scene", "Main lagi")) + '</button></div></li>'; }).join("") + '</ol>'
    : '<p class="muted">' + esc(X("Le journal est vide : joue la première scène.", "The journal is empty: play the first scene.", "Jurnal masih kosong: mainkan adegan pertama.")) + '</p>';
  h += '<h2>' + esc(X("Souvenirs", "Keepsakes", "Kenang-kenangan")) + '</h2>' + (its.length ? its.map(itemCard).join("") : '<p class="small muted">' + esc(X("Les objets gagnés dans l'aventure se rangent ici.", "Items earned in the story are kept here.", "Barang dari cerita disimpan di sini.")) + '</p>');
  $("#app").innerHTML = h + '</div>';
};
/* pour les tests automatiques : la bonne réponse attendue à l'écran courant (jamais affichée) */
g.KBADV.peek = function () {
  const s = K.ROUTE && K.ROUTE.v === "adv" ? sceneById(K.ROUTE.id) : null; if (!s) return null;
  const x = ST(s), b = s.beats[x.b];
  if (b.k === "check") return beatDone(s, b, x) ? null : { t: "pick", k: b.ok };
  if (b.k === "drill") { const qs = drillQs(s, b), i = Math.min(x.n, qs.length - 1), q = qs[i], st = x.q["d" + b.j + "." + i]; if (!q || (st && st.ok)) return null;
    const y = (q[4] || {}).y || ""; if (y === "T" || y === "X") return { t: "type", v: q[4].a[0] }; if (y === "R") return { t: "build", w: q[1][0].split(/\s+/) }; return { t: "kbxpick", k: q[2] }; }
  if (b.k === "talk") { const nd = b.nodes[x.n], r = x.q[b.j + "." + x.n]; if (!nd || (r && r.ok)) return null;
    if (nd.opts) return { t: "pick", k: nd.opts.findIndex(o => o.ok === 1 || o.ok === true), wrong: nd.opts.findIndex(o => !o.ok) };
    if (nd.type) return { t: "type", v: typeQ(nd)[4].a[0] }; }
  return null;
};
/* fusion de deux copies du profil (cet appareil et le compte) : on garde l'union de ce qui a été vécu */
g.advMerge = function (m, o) {
  if (!o || !o.adv) return; if (!m.adv) { m.adv = JSON.parse(JSON.stringify(o.adv)); return; }
  const x = m.adv, y = o.adv;
  ["done", "flags", "met", "friends", "items", "stamps", "xp"].forEach(k => { x[k] = Object.assign({}, y[k] || {}, x[k] || {}); });
  x.msgs = x.msgs || []; (y.msgs || []).forEach(z => { if (!x.msgs.some(w => w.id === z.id)) x.msgs.push(z); });
  x.log = x.log || []; (y.log || []).forEach(z => { if (!x.log.some(w => w.s === z.s)) x.log.push(z); });
  x.pos = Object.assign({}, y.pos || {}, x.pos || {});
};

};
})(window);
