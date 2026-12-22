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
  ch.scenes.forEach((s, i) => { s.ch = ch; s.i = i; s.beats.forEach((b, j) => { b.o = j; }); s.beats = order(s.beats); s.beats.forEach((b, j) => { b.j = j; }); });
  Object.assign(NPC[ch.course] = NPC[ch.course] || {}, ch.npcs || {});
  Object.assign(ITEM[ch.course] = ITEM[ch.course] || {}, ch.items || {});
  Object.assign(MSG[ch.course] = MSG[ch.course] || {}, ch.msgs || {});
}
/* Ordre fixe d'une scène pour débutant : on apprend AVANT qu'on nous demande de comprendre.
   situation (intro, rencontre, observation marquée pre) → j'apprends (fiche, séquence) → je m'entraîne
   (exercices, puis le dialogue, devenu compréhensible, et sa question) → j'agis (dialogue à jouer, mission) → fin.
   b.o garde la place d'origine : les erreurs déjà envoyées dans Réviser restent lisibles. */
const RANK = { intro: 0, meet: 1, learn: 3, seq: 3, drill: 4, listen: 5, check: 6, talk: 7, mission: 8, end: 9 };
function order(bs) { return bs.map((b, i) => [b, i]).sort((u, v) => ((u[0].k === "check" && u[0].pre ? 0 : RANK[u[0].k] ?? 7) - (v[0].k === "check" && v[0].pre ? 0 : RANK[v[0].k] ?? 7)) || u[1] - v[1]).map(z => z[0]); }
const LV = 2;
const SEQ = {}, MIS = {};
function seq(o) { (SEQ[o.course] = SEQ[o.course] || {})[o.id] = o; }
function mission(o) { (MIS[o.course] = MIS[o.course] || {})[o.id] = o; }
const RT = {};
function route(o) { RT[o.course] = o; }
g.KBADV = { add, seq, mission, route, CH, NPC, ITEM, MSG, SEQ, MIS, RT };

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
  ["done", "pos", "flags", "met", "friends", "items", "stamps", "xp", "dict", "sqx", "mis"].forEach(k => { if (!a[k] || typeof a[k] !== "object" || Array.isArray(a[k])) a[k] = {}; });
  if (!Array.isArray(a.msgs)) a.msgs = []; if (!Array.isArray(a.log)) a.log = [];
  return a;
}
const chs = () => (K.C && CH[K.C.code]) || [];
const scenes = () => [].concat(...chs().map(c => c.scenes));
function sceneById(id) { return scenes().find(s => s.id === id) || null; }
function isDone(s) { return !!A().done[s.id]; }
/* une scène s'ouvre quand la précédente (hors missions facultatives) est terminée */
function unlocked(s) { const all = scenes(); let i = all.indexOf(s) - 1; while (i >= 0 && all[i].optional) i--; return i < 0 || isDone(all[i]); }
function current() { return scenes().find(s => !isDone(s) && !s.optional && unlocked(s)) || scenes().find(s => !isDone(s) && unlocked(s)) || null; }
function flag(f) { if (!f) return true; if (f[0] === "!") return !A().flags[f.slice(1)]; return !!A().flags[f]; }
function ST(s) { const a = A(); let x = a.pos[s.id]; if (!x || typeof x !== "object") { x = a.pos[s.id] = { b: 0, n: 0, q: {}, ft: {}, lv: LV }; startRoute(s,x); } if (!x.q) x.q = {}; if (!x.ft) x.ft = {};
  if (x.lv !== LV) { if (!a.done[s.id]) { x.b = 0; x.n = 0; x.q = {}; x.ft = {}; } x.lv = LV; } /* scène réordonnée : une scène en cours reprend au début */
  return x; }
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
  /* prononciation des scènes : notée à la française pour l'indonésien, à l'anglaise pour le français */
  const pOk = K.C.code === "id" ? K.UIL === "fr" : K.UIL === "en";
  (b.words || []).forEach(w => out.push({ s: w[0], tr: trl(w[1]), p: pOk ? w[2] || "" : "" }));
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

/* ---------- illustrations en aplats (direction visuelle V2) : décor du lieu, animé doucement ---------- */
function flat(v, cls) {
  const H = '<path class="f-h1" d="M0 138 L55 112 L105 128 L165 92 L225 124 L290 100 L360 128 V200 H0 Z"/>', G = '<rect class="f-g" y="160" width="360" height="40"/>';
  const cloud = '<g class="f-cloud"><rect x="36" y="36" width="64" height="15" rx="7.5"/><rect x="52" y="27" width="32" height="15" rx="7.5"/></g>';
  const walker = '<g class="f-walk"><circle cx="0" cy="-30" r="8" class="f-ink"/><rect x="-8" y="-21" width="16" height="22" rx="7" class="f-acc2"/><rect x="10" y="-16" width="11" height="13" rx="3" class="f-acc"/></g>';
  const parts = {
    bandara: '<rect class="f-b1" x="40" y="118" width="230" height="44" rx="6"/><path class="f-b2" d="M30 120 Q155 92 280 120 Z"/><rect class="f-b2" x="292" y="78" width="12" height="84"/><rect class="f-b1" x="282" y="66" width="32" height="16" rx="4"/><rect class="f-win" x="56" y="130" width="40" height="18" rx="3"/><rect class="f-win" x="108" y="130" width="40" height="18" rx="3"/><rect class="f-win" x="160" y="130" width="40" height="18" rx="3"/><g class="f-plane"><path class="f-acc" d="M150 52 l52 -5 l9 -11 l5 0 l-3 12 l26 -2 l7 -7 l4 0 l-2 9 l-2 9 l-4 0 l-7 -7 l-26 -2 l3 12 l-5 0 l-9 -11 l-52 -5 z"/></g>',
    roissy: '<path class="f-b1" d="M20 162 Q120 70 220 162 Z"/><path class="f-b2" d="M60 162 Q120 104 180 162 Z"/><rect class="f-b1" x="236" y="112" width="96" height="50" rx="8"/><rect class="f-win" x="248" y="124" width="72" height="12" rx="3"/><g class="f-plane"><path class="f-acc" d="M170 46 l52 -5 l9 -11 l5 0 l-3 12 l26 -2 l7 -7 l4 0 l-2 9 l-2 9 l-4 0 l-7 -7 l-26 -2 l3 12 l-5 0 l-9 -11 l-52 -5 z"/></g>',
    kos: '<rect class="f-b1" x="40" y="112" width="70" height="50"/><path class="f-acc" d="M32 114 L75 84 L118 114 Z"/><rect class="f-b2" x="130" y="102" width="88" height="60"/><path class="f-b1" d="M122 104 L174 72 L226 104 Z"/><rect class="f-win" x="146" y="118" width="18" height="18" rx="2"/><rect class="f-win" x="184" y="118" width="18" height="18" rx="2"/><rect class="f-win" x="62" y="126" width="22" height="16" rx="2"/><g class="f-palm"><rect class="f-trunk" x="272" y="96" width="7" height="66" rx="3"/><path class="f-leaf" d="M276 98 q-30 -10 -42 6 q22 -6 42 -6 q30 -16 46 0 q-26 -4 -46 0 q-6 -26 14 -34 q-6 18 -14 34 z"/></g>',
    mobil: '<rect class="f-b2" x="60" y="108" width="24" height="54"/><rect class="f-b1" x="90" y="92" width="20" height="70"/><path class="f-acc" d="M206 162 V86 h-4 l8 -30 l8 30 h-4 V162 Z"/><circle class="f-sun2" cx="210" cy="54" r="5"/><rect class="f-b1" x="250" y="104" width="28" height="58"/><rect class="f-road" y="168" width="360" height="22"/><g class="f-car"><rect class="f-acc2" x="40" y="150" width="64" height="20" rx="8"/><path class="f-acc2" d="M54 150 l10 -14 h26 l10 14 z"/><circle class="f-ink" cx="56" cy="172" r="6"/><circle class="f-ink" cx="90" cy="172" r="6"/></g>',
    valise: '<rect class="f-b1" x="96" y="50" width="168" height="112" rx="10"/><rect class="f-sky2" x="110" y="62" width="140" height="70" rx="6"/><circle class="f-sun2" cx="210" cy="92" r="16"/><path class="f-h2" d="M110 132 L150 108 L184 122 L222 102 L250 116 V132 Z"/><rect class="f-acc" x="150" y="128" width="56" height="40" rx="6"/><rect class="f-acc2" x="168" y="120" width="20" height="10" rx="3"/>',
    immeuble: '<rect class="f-b1" x="70" y="62" width="150" height="100"/><path class="f-b2" d="M62 66 L145 40 L228 66 Z"/><g class="f-wins"><rect x="84" y="76" width="18" height="22" rx="2"/><rect x="116" y="76" width="18" height="22" rx="2"/><rect x="148" y="76" width="18" height="22" rx="2"/><rect x="180" y="76" width="18" height="22" rx="2"/><rect x="84" y="110" width="18" height="22" rx="2"/><rect x="148" y="110" width="18" height="22" rx="2"/><rect x="180" y="110" width="18" height="22" rx="2"/></g><rect class="f-acc" x="116" y="112" width="20" height="50" rx="10"/><rect class="f-ink" x="78" y="100" width="134" height="3"/><rect class="f-ink" x="262" y="92" width="4" height="70"/><circle class="f-sun2" cx="264" cy="90" r="7"/>'
  };
  return '<svg class="flat' + (cls ? " " + cls : "") + '" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect class="f-sky" width="360" height="200"/><circle class="f-sun" cx="300" cy="62" r="30"/>' + cloud + H + (parts[v] || parts.kos) + G +
    '<path class="f-path" d="M12 186 C 110 168, 230 204, 350 178"/><g transform="translate(150 186)">' + walker + '</g></svg>';
}

/* ---------- étiquettes des étapes ---------- */
const KL = { intro: ["Explorer", "Explore", "Jelajahi"], meet: ["Rencontrer", "Meet", "Kenalan"], listen: ["Comprendre", "Understand", "Pahami"], check: ["Comprendre", "Understand", "Pahami"],
  learn: ["Apprendre", "Learn", "Belajar"], drill: ["S'entraîner", "Practise", "Berlatih"], talk: ["Agir", "Act", "Beraksi"], seq: ["Atelier de langue", "Language workshop", "Bengkel bahasa"], mission: ["Mission", "Mission", "Misi"], end: ["Souvenir", "Memory", "Kenangan"] };
const kl = k => nar(KL[k] || ["", "", ""]);

/* ---------- XP : une seule fois par question, réussite au premier essai notée pour la maîtrise ---------- */
function score(s, x, key, ok, first) {
  if (x.ft[key] == null) x.ft[key] = !!(ok && first);
  rec(ok); fx(ok);
  if (ok) { const a = A(), k = s.id + ":" + key; if (!a.xp[k]) { a.xp[k] = 1; gain(first ? 10 : 5); } }
}

/* ---------- séquences pédagogiques (cahier V2) : situation, compréhension, pratique, transfert, bilan ----------
   Une séquence se joue dans une étape {k:"seq", id}. Activités : A choix, B saisie courte, C reconstruction,
   D production guidée (variantes acceptées, sinon comparaison guidée, jamais de verdict), E réservée à la révision.
   1re erreur : l'indice de la séquence ; 2e erreur : la solution et son pourquoi, marquée « avec aide ».
   Toute erreur ou aide crée une seule révision par séquence (réf. S|id), jouée avec E. */
const SQ = id => ((SEQ[K.C.code] || {})[id]) || null;
const MS = id => ((MIS[K.C.code] || {})[id]) || null;
const SQSTEPS = ["sit", "memo", "B", "C", "D", "bilan"];
const SQL = { sit: ["Situation", "Situation", "Situasi"], memo: ["Comprendre", "Understand", "Pahami"], B: ["Pratique", "Practice", "Latihan"], C: ["Pratique", "Practice", "Latihan"], D: ["Transfert", "Transfer", "Transfer"], bilan: ["Bilan", "Summary", "Ringkasan"] };
const LB = {
  check: ["Vérifier", "Check", "Periksa"], retry: ["Réessayer", "Try again", "Coba lagi"], sol: ["Voir une réponse possible", "See a possible answer", "Lihat contoh jawaban"],
  rule: ["Voir la règle", "See the rule", "Lihat aturan"], cont: ["Continuer", "Continue", "Lanjutkan"], can: ["Ce que je sais faire", "What I can do", "Sekarang saya bisa"],
  again: ["Revoir cette difficulté", "Practise this again", "Latih lagi bagian ini"], aided: ["Avec aide", "With help", "Dengan bantuan"], free: ["Sans aide", "Without help", "Tanpa bantuan"],
  maybe: ["Ta phrase peut être correcte. Compare-la au modèle.", "Your sentence may be correct. Compare it with the model.", "Kalimatmu mungkin benar. Bandingkan dengan contoh."],
  redo: ["Reformuler", "Rephrase", "Ubah kalimat"], goAid: ["Continuer avec aide", "Continue with help", "Lanjut dengan bantuan"],
  hint: ["Pas tout à fait. Un indice : ", "Not quite. A hint: ", "Belum tepat. Petunjuk: "], acc: ["Vérifie les accents : ", "Check the accents: ", "Periksa aksennya: "],
  model: ["Modèle : ", "Model: ", "Contoh: "], clear: ["Effacer", "Clear", "Hapus"], trOn: ["Voir la traduction", "Show translation", "Lihat terjemahan"], trOff: ["Masquer la traduction", "Hide translation", "Sembunyikan terjemahan"],
  exs: ["Voir les exemples", "Show examples", "Lihat contoh"], did: ["J'ai exprimé cette idée", "I got the idea across", "Saya berhasil menyampaikan maksudnya"], work: ["Je veux la retravailler", "I want to practise it", "Saya ingin berlatih lagi"]
};
const lb = k => nar(LB[k]);
/* texte d'aide : rédigé dans la langue d'aide du parcours (français pour l'indonésien, indonésien pour le français) */
const help = x => sub(Array.isArray(x) ? nar(x) : x || "");
function sqState(x, j, act) { const k = "s" + j + "." + act; return x.q[k] || (x.q[k] = { t: 0, ok: false }); }
function sqAccepted(o) { return (o.a || []).map(sub); }
/* comparaison : casse, espaces, apostrophes, ponctuation (base de KBX) ; accent seul manquant = pas de pénalité */
function sqMatch(v, list) {
  const r = KBX.match(v, list); if (!r.ok) return "no";
  return r.acc ? "acc" : "ok";
}
function sqModel(v, list) { const b = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9' -]/g, "").trim(); return list.find(a => b(a) === b(v)) || list[0]; }
function sqMist(sq, x) { addMist("S|" + sq.id); A().sqx[sq.id] = A().sqx[sq.id] || {}; A().sqx[sq.id].aided = 1; }
function sqResolved(st) { return st.ok || st.shown; }
function shuffled(n, seed) { const r = [...Array(n).keys()]; let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0; for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; }
function fbOk(t) { return '<div class="fb ok adv-fb pop" role="status">' + ik("check") + ' ' + esc(t) + '</div>'; }
function fbKo(h) { return '<div class="fb ko adv-fb pop" role="status">' + h + '</div>'; }
function sqFeedback(sq, o, st, actKey) {
  if (st.ok) return fbOk(help(o.why)) + (st.aided ? '<span class="tag adv-aid">' + esc(lb("aided")) + '</span>' : "");
  if (st.shown) return fbKo('<b>' + esc(lb("model")) + '</b><b lang="' + esc(K.C.lang) + '">' + E(sqAccepted(o)[0] || (o.opts ? help(o.opts[o.a]) : "")) + '</b><br>' + esc(help(o.why))) + '<span class="tag adv-aid">' + esc(lb("aided")) + '</span>';
  if (st.acc) return fbKo(esc(lb("acc")) + '<b lang="' + esc(K.C.lang) + '">' + E(st.acc) + '</b>');
  if (st.t >= 1) return fbKo(esc(lb("hint")) + esc(help(sq.hint)));
  return "";
}
function sqSolBtn(j, act, st) { return st.t >= 1 && !sqResolved(st) ? '<button class="linkbtn small" data-act="av-sqsol" data-j="' + j + '" data-a="' + act + '">' + esc(lb("sol")) + '</button>' : ""; }
function sqInput(j, act, st, o) {
  if (sqResolved(st)) return '<div class="typed ' + (st.ok ? "ok" : "") + '" lang="' + esc(K.C.lang) + '">' + esc((o.pre ? o.pre + " " : "") + (st.v || "…") + (o.post ? " " + o.post : "")) + '</div>';
  return '<form class="typeit adv-type" onsubmit="return false">' + (o.pre ? '<span class="adv-pre" lang="' + esc(K.C.lang) + '">' + esc(o.pre) + '</span>' : "") +
    '<input class="input advin" data-j="' + j + '" data-a="' + act + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="' + esc(K.C.lang) + '" value="' + esc(st.v || "") + '" aria-label="' + esc(help(o.q)) + '">' +
    (o.post ? '<span class="adv-pre" lang="' + esc(K.C.lang) + '">' + esc(o.post) + '</span>' : "") + '</form>';
}
function sqBlocks(j, st, o) {
  const sel = st.sel || [], order = shuffled(o.blocks.length, o.blocks.join("|"));
  if (sqResolved(st)) return '<div class="build ok" lang="' + esc(K.C.lang) + '">' + esc(st.ok ? st.v : sqAccepted(o)[0]) + '</div>';
  return '<div class="build" aria-label="' + esc(help(o.q)) + '">' + sel.map((k, p) => '<button class="tok" data-act="av-sqtok" data-j="' + j + '" data-op="un" data-p="' + p + '" lang="' + esc(K.C.lang) + '">' + esc(o.blocks[k]) + '</button>').join("") + '</div>' +
    '<div class="chips">' + order.map(k => '<button class="tok" data-act="av-sqtok" data-j="' + j + '" data-op="tok" data-k="' + k + '" lang="' + esc(K.C.lang) + '"' + (sel.includes(k) ? " disabled" : "") + '>' + esc(o.blocks[k]) + '</button>').join("") + '</div>' +
    '<p><button class="btn sm" data-act="av-sqtok" data-j="' + j + '" data-op="clear"' + (sel.length ? "" : " disabled") + '>' + esc(lb("clear")) + '</button></p>';
}
function seqHtml(s, b, x) {
  const sq = SQ(b.id); if (!sq) return '<p class="muted">—</p>';
  const step = SQSTEPS[Math.min(x.n, SQSTEPS.length - 1)], j = b.j;
  let h = '<section class="adv-seq" data-step="' + step + '"><span class="eyebrow">' + esc(nar(SQL[step])) + '</span>';
  if (step === "sit") {
    const st = sqState(x, j, "A"), trs = x.trs !== 0;
    h += '<h2 class="adv-skill">' + esc(help(sq.skill)) + '</h2><p class="adv-goal">' + ik("target") + ' ' + esc(help(sq.goal)) + '</p>' +
      '<div class="row between"><span></span><button class="btn sm" data-act="av-sqtr">' + ik(trs ? "eyeoff" : "eye") + ' ' + esc(trs ? lb("trOff") : lb("trOn")) + '</button></div>' +
      sq.scene.map(l => { const tr = trs ? help(l[2]) : ""; return bubble(l[0], l[1], tr); }).join("");
    const o = sq.A, order = shuffled(o.opts.length, sq.id + "A");
    h += '<div class="adv-ask"><p class="adv-q">' + esc(help(o.q)) + '</p><div class="opts adv-opts">' + order.map(k => {
      let c = "opt"; if ((st.ok || st.shown) && k === o.a) c += " right"; else if ((st.tried || []).includes(k)) c += " wrong";
      return '<button class="' + c + '" data-act="av-sqpick" data-j="' + j + '" data-k="' + k + '"' + (sqResolved(st) || (st.tried || []).includes(k) ? " disabled" : "") + '>' + esc(help(o.opts[k])) + '</button>'; }).join("") + '</div>' +
      sqFeedback(sq, o, st, "A") + '</div>';
  } else if (step === "memo") {
    seenWords(sq, s);
    h += '<h2 class="adv-skill">' + esc(help(sq.skill)) + '</h2><div class="adv-learn"><h3>' + esc(lb("rule")) + '</h3><p class="adv-rule">' + esc(help(sq.memo)) + '</p>' +
      (x.exs ? '<div class="adv-exs">' + (sq.ex || []).map(e => '<div class="adv-ex">' + sayBtn(e[0], "other") + '<span><b lang="' + esc(K.C.lang) + '">' + E(e[0]) + '</b><span class="small muted">' + esc(help(e[1])) + '</span></span></div>').join("") + '</div>'
        : '<p><button class="btn sm" data-act="av-sqexs">' + esc(lb("exs")) + '</button></p>') +
      '<h3>' + esc(X("Mots ajoutés à ton dictionnaire", "Words added to your dictionary", "Kata baru di kamusmu")) + '</h3><div class="adv-words">' + (sq.words || []).map(w => '<button class="adv-w" data-act="av-say" data-t="' + esc(w[0]) + '" data-w="other"><b lang="' + esc(K.C.lang) + '">' + esc(w[0]) + '</b><span>' + esc(help(w[1])) + '</span></button>').join("") + '</div></div>';
  } else if (step === "B" || step === "C" || step === "D") {
    const o = sq[step], st = sqState(x, j, step);
    h += '<div class="adv-ask"><p class="adv-q">' + esc(help(o.q)) + '</p>' + (step === "C" ? sqBlocks(j, st, o) : sqInput(j, step, st, o));
    if (step === "D" && st.cmp && !sqResolved(st)) h += '<div class="adv-cmp" role="status"><p><b>' + esc(lb("maybe")) + '</b></p><p class="small">' + esc(lb("model")) + '<b lang="' + esc(K.C.lang) + '">' + E(sqAccepted(o)[0]) + '</b></p><p class="small muted">' + esc(help(o.why)) + '</p>' +
      '<div class="row"><button class="btn sm" data-act="av-sqredo" data-j="' + j + '">' + esc(lb("redo")) + '</button><button class="btn sm primary" data-act="av-sqaid" data-j="' + j + '">' + esc(lb("goAid")) + '</button></div></div>';
    else h += sqFeedback(sq, o, st, step);
    h += '<p class="small">' + sqSolBtn(j, step, st) + ' <button class="linkbtn small" data-act="av-sqmemo" data-j="' + j + '">' + ik("book") + ' ' + esc(lb("rule")) + '</button></p></div>';
  } else {
    const aid = ["A", "B", "C", "D"].filter(k => (x.q["s" + j + "." + k] || {}).aided);
    h += '<h2 class="adv-skill">' + esc(lb("can")) + '</h2><div class="adv-can"><p>' + ik(aid.length ? "review" : "check") + ' <b>' + esc(help(sq.goal)) + '</b></p><p class="small">' +
      '<span class="tag">' + esc(aid.length ? lb("aided") : lb("free")) + '</span></p>' + ((sq.ex || [])[0] ? '<p class="small muted"><b lang="' + esc(K.C.lang) + '">' + E(sq.ex[0][0]) + '</b> · ' + esc(help(sq.ex[0][1])) + '</p>' : "") + '</div>' +
      (aid.length ? '<p><button class="btn sm" data-act="av-sqreview">' + ik("review") + ' ' + esc(lb("again")) + '</button> <span class="small muted">' + esc(X("Une variante t'attend dans Réviser.", "A new variant is waiting in Review.", "Variasi baru menunggu di Ulangi.")) + '</span></p>' : "");
  }
  if (SQMEMO === b.j) h += '<div class="sheetbg" data-act="av-sqmemox"></div><section class="psheet pdlg adv-fsheet" role="dialog" aria-modal="true" aria-label="' + esc(lb("rule")) + '"><span class="handle" aria-hidden="true"></span><div class="row between"><h2>' + esc(help(sq.skill)) + '</h2><button class="linkbtn" data-act="av-sqmemox" aria-label="' + esc(X("Fermer", "Close", "Tutup")) + '">' + ik("cross") + '</button></div><p class="adv-rule">' + esc(help(sq.memo)) + '</p>' +
    (sq.ex || []).map(e => '<p><b lang="' + esc(K.C.lang) + '">' + E(e[0]) + '</b> <span class="small muted">' + esc(help(e[1])) + '</span></p>').join("") + '<p class="small muted">' + esc(X("Ta réponse est gardée.", "Your answer is kept.", "Jawabanmu tetap tersimpan.")) + '</p></section>';
  return h + '</section>';
}
let SQMEMO = null;
function seqDone(s, b, x) { return x.n >= SQSTEPS.length - 1; }
function seqCanGo(s, b, x) {
  const step = SQSTEPS[Math.min(x.n, SQSTEPS.length - 1)];
  if (step === "sit") return sqResolved(sqState(x, b.j, "A"));
  if (step === "B" || step === "C" || step === "D") return sqResolved(sqState(x, b.j, step));
  return true;
}
function seenWords(sq, s) { const a = A(); (sq.words || []).forEach(w => { if (!a.dict[w[0]]) a.dict[w[0]] = { tr: w[1], sq: sq.id, sc: s ? s.id : "", t: Date.now() }; }); }
function sqFirstErr(sq, x, st) { if (st.t === 1) { score(curScene(), x, "s" + sq.id + st.k, false, false); sqMist(sq, x); } else fx(false); }
function curScene() { return K.ROUTE.v === "adv" ? sceneById(K.ROUTE.id) : null; }
function sqOk(s, x, sq, st, key) { st.ok = true; score(s, x, "s" + sq.id + key, true, !st.t && !st.aided); if (st.aided) sqMist(sq, x); }
function sqPick(s, j, k) {
  const x = ST(s), b = s.beats[j], sq = SQ(b.id), o = sq.A, st = sqState(x, j, "A"); st.k = "A";
  if (sqResolved(st)) return; st.tried = st.tried || []; if (st.tried.includes(k)) return;
  if (k === o.a) return sqOk(s, x, sq, st, "A");
  st.tried.push(k); st.t++; sqFirstErr(sq, x, st); if (st.t >= 2) { st.shown = 1; st.aided = 1; }
}
function sqType(s, j, act, v) {
  const x = ST(s), b = s.beats[j], sq = SQ(b.id), o = sq[act], st = sqState(x, j, act); st.k = act;
  if (sqResolved(st)) return; st.v = v; st.acc = ""; st.cmp = "";
  const t = (v || "").trim(); if (!t) return;
  const full = t, list = sqAccepted(o), r = sqMatch(full, list);
  if (r === "ok") return sqOk(s, x, sq, st, act);
  if (r === "acc") { st.acc = sqModel(full, list); return; }
  if (act === "D") { if (KBX.match(t, [help(o.q)]).ok) return; st.cmp = t; return; }
  st.t++; sqFirstErr(sq, x, st); if (st.t >= 2) { st.shown = 1; st.aided = 1; }
}
function sqBuild(s, j, op, k) {
  const x = ST(s), b = s.beats[j], sq = SQ(b.id), o = sq.C, st = sqState(x, j, "C"); st.k = "C";
  if (sqResolved(st)) return; st.sel = st.sel || [];
  if (op === "tok") { if (!st.sel.includes(k)) st.sel.push(k); }
  else if (op === "un") st.sel.splice(k, 1);
  else if (op === "clear") st.sel = [];
  if (op === "tok" && st.sel.length === o.blocks.length) {
    const v = st.sel.map(i => o.blocks[i]).join(" "); st.v = v;
    if (sqMatch(v, sqAccepted(o)) !== "no") return sqOk(s, x, sq, st, "C");
    st.t++; sqFirstErr(sq, x, st); if (st.t >= 2) { st.shown = 1; st.aided = 1; } else st.sel = [];
  }
}
function sqShow(s, j, act) { const x = ST(s), sq = SQ(s.beats[j].id), st = sqState(x, j, act); if (sqResolved(st)) return; st.shown = 1; st.aided = 1; sqMist(sq, x); }

/* ---------- mission finale : une réplique à la fois, modèle après la tentative, autoévaluation ---------- */
let MDRAFT = {};
function misLines(s, b, x) { const m = MS(b.id); if (!m) return []; return x.vr && m.variant ? m.variant.lines : m.lines; }
function misHtml(s, b, x) {
  const m = MS(b.id); if (!m) return '<p class="muted">—</p>';
  const L = misLines(s, b, x), V = x.vr && m.variant ? m.variant : m, i = Math.min(x.n, L.length);
  let h = '<section class="adv-dlg adv-mis"><h2 class="adv-skill">' + esc(help(V.title || m.title)) + '</h2><p class="adv-nar">' + esc(help(V.intro || m.intro)) + '</p>';
  for (let n = 0; n < Math.min(i + 1, L.length); n++) {
    const l = L[n], r = (x.ms || {})[n];
    h += bubble(l.who, l.s, "");
    if (r) { const dv = (MDRAFT[s.id + "." + n] || {}).v; h += (dv ? bubble("me", dv, "") : "") + '<div class="adv-cmp small">' + esc(lb("model")) + '<b lang="' + esc(K.C.lang) + '">' + E(l.model) + '</b>' + (r.e === 2 ? ' · <span class="tag">' + esc(lb("work")) + '</span>' : "") + '</div>'; continue; }
    const tried = MDRAFT[s.id + "." + n] != null && MDRAFT[s.id + "." + n].sent;
    h += '<div class="adv-ask"><p class="adv-q">' + esc(help(l.ask)) + '</p>';
    if (!tried) h += '<form class="typeit adv-type" onsubmit="return false"><input class="input advmin" data-j="' + b.j + '" data-n="' + n + '" lang="' + esc(K.C.lang) + '" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="' + esc(help(l.ask)) + '" value="' + esc((MDRAFT[s.id + "." + n] || {}).v || "") + '"><button class="btn primary" data-act="av-msend" data-j="' + b.j + '" data-n="' + n + '">' + esc(lb("check")) + '</button></form>';
    else h += '<div class="adv-cmp"><p class="small">' + esc(lb("model")) + '<b lang="' + esc(K.C.lang) + '">' + E(l.model) + '</b></p><p class="small muted">' + esc(help(l.tip)) + '</p>' +
      '<div class="opts"><button class="opt" data-act="av-meval" data-j="' + b.j + '" data-n="' + n + '" data-e="1">' + esc(lb("did")) + '</button><button class="opt" data-act="av-meval" data-j="' + b.j + '" data-n="' + n + '" data-e="2">' + esc(lb("work")) + '</button></div></div>';
    h += '</div>';
  }
  if (i >= L.length) {
    const ok = L.filter((l, n) => ((x.ms || {})[n] || {}).e === 1), weak = L.filter((l, n) => ((x.ms || {})[n] || {}).e === 2);
    h += '<div class="adv-can"><h3>' + esc(lb("can")) + '</h3>' + ok.map(l => '<p class="small">' + ik("check") + ' ' + esc(help(l.ask)) + '</p>').join("") +
      (weak.length ? '<h3>' + esc(X("Fiches à revoir", "Notes to review", "Catatan untuk diulang")) + '</h3>' + weak.map(l => '<p class="small">' + ik("review") + ' ' + esc(help((SQ(l.seq) || {}).skill || l.seq)) + '</p>').join("") : "") + '</div>';
  }
  return h + '</section>';
}
function misDone(s, b, x) { return x.n >= misLines(s, b, x).length; }
function misSend(s, j, n, v) { const k = s.id + "." + n; if (!(v || "").trim()) return; MDRAFT[k] = { v: v.trim(), sent: 1 }; }
function misEval(s, j, n, e) {
  const x = ST(s), b = s.beats[j], L = misLines(s, b, x), l = L[n]; if (!l) return;
  x.ms = x.ms || {}; if (x.ms[n]) return;
  x.ms[n] = { e }; /* le texte saisi n'est jamais enregistré (prénoms, phrases libres) */
  if (e === 2 && SQ(l.seq)) addMist("S|" + l.seq);
  rec(true); if (!A().xp[s.id + ":m" + (x.vr ? "v" : "") + n]) { A().xp[s.id + ":m" + (x.vr ? "v" : "") + n] = 1; gain(5); }
  x.n = n + 1;
}

/* ---------- écran d'une scène ---------- */
let FICHE = null, TRS = false;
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
    case "seq": return seqDone(s, b, x);
    case "mission": return misDone(s, b, x);
    default: return true;
  }
}
function beatHtml(s, b, x) {
  const L0 = K.LESSONS[b.lesson || s.lesson];
  switch (b.k) {
    case "intro":
      return '<section class="adv-stage">' + (s.vig ? flat(s.vig, "adv-vig") : "") + '<span class="eyebrow">' + esc(nar(s.place)) + (s.day ? " · " + esc(nar(s.day)) : "") + '</span>' +
        (b.t || []).map(p => '<p class="adv-nar">' + esc(nar(p)) + '</p>').join("") + (b.phone ? phone(b.phone) : "") + (s.key ? keyChip(s.key) : "") + '</section>';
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
    case "learn": { const a = A(); words(s, Object.assign({}, b, { lesson: b.lesson || s.lesson })).forEach(w => { if (w.s && !a.dict[w.s]) a.dict[w.s] = { tr: w.tr, sc: s.id, t: Date.now() }; }); }
      return (b.t ? '<p class="adv-nar">' + esc(nar(b.t)) + '</p>' : "") + learnHtml(s, b, b.lesson || s.lesson);
    case "drill": {
      const qs = drillQs(s, b), i = Math.min(x.n, qs.length - 1), q = qs[i]; if (!q) return '<p class="muted">—</p>';
      const key = "d" + b.j + "." + i, st = x.q[key] || (x.q[key] = { t: [], ok: false });
      return '<section class="adv-ask card plain"><div class="row between"><span class="eyebrow">' + esc(X("Exercice", "Exercise", "Latihan")) + ' ' + (i + 1) + ' / ' + qs.length + '</span>' +
        '<span class="adv-dots">' + qs.map((_, k) => '<i class="' + (k < i || (k === i && st.ok) ? "d" : k === i ? "c" : "") + '"></i>').join("") + '</span></div>' +
        '<p class="adv-q">' + esc(q[0] || X("Écoute, puis réponds.", "Listen, then answer.", "Dengarkan, lalu jawab.")) + '</p>' + KBX.html(q, st, "drl|" + b.j + "|" + i, kbxT(), { lang: K.C.lang }) +
        (q[4]?.y==="E" && !st.ok ? '<details class="kb-transcript"><summary>'+esc(X("Sans son ? Lire la phrase","No sound? Read the line","Tanpa suara? Baca kalimat"))+'</summary>'+esc(q[4].s)+'</details>' : "")+
        (st.ok ? '<div class="fb ok adv-fb pop">' + esc(X("Bravo ! ", "Well done! ", "Bagus! ")) + esc(q[3]) + ' ' + KBX.accentNote(q, st, kbxT()) + '</div>' : "") + '</section>';
    }
    case "talk":
      return '<section class="adv-dlg adv-talk">' + (b.t ? '<p class="adv-nar">' + esc(nar(b.t)) + '</p>' : "") + '<div class="row between"><span class="eyebrow">' + esc(X("À toi de jouer", "Your turn", "Giliranmu")) + '</span>' +
        '<button class="btn sm" data-act="av-tr">' + ik(TRS ? "eyeoff" : "eye") + ' ' + esc(TRS ? X("Masquer la traduction", "Hide translation", "Sembunyikan terjemahan") : X("Traduction", "Translation", "Terjemahan")) + '</button></div>' + talkHtml(s, b, x) + '</section>';
    case "seq": return seqHtml(s, b, x);
    case "mission": return misHtml(s, b, x);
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
/* le plan de la scène, toujours le même : situation, j'apprends, je m'entraîne, j'agis */
/* Le parcours peut varier sans déplacer les indices des réponses et sauvegardes.
   L'itinéraire est choisi à l'entrée, jamais au milieu d'une scène entamée. */
function routeOf(s,x) {
  if (x.route && Array.isArray(s.routes?.[x.route])) {
    const indices = s.routes[x.route].map(k => s.beats.findIndex(b => b.k === k));
    if (indices.every(j => j >= 0) && indices.includes(x.b)) return indices;
  }
  return s.beats.map(b => b.j);
}
function startRoute(s,x) {
  if (!s.entry || !s.routes || !s.routes[s.entry]) return;
  x.route = s.entry;
  x.b = s.beats.findIndex(b => b.k === s.routes[s.entry][0]);
  if (x.b < 0) { x.b=0; delete x.route; return; }
  x.n=0;
  toPrompt(s.beats[x.b],x);
}
function toPrompt(b,x) {
  if (b.k !== "talk") return;
  // Regrouper les lignes de contexte avec la question, sans valider la réponse.
  while (x.n < b.nodes.length-1) {
    const v=b.nodes[x.n];
    if (nodeVisible(v) && (v.opts || v.type)) break;
    x.n++;
  }
}
function stepName(s,x) {
  const b=s.beats[x.b];
  if (b.k==="talk") return X("Conversation","Conversation","Percakapan");
  if (b.k==="check") return X("Compréhension","Understanding","Pemahaman");
  if (b.k==="drill") return X("Entraînement","Practice","Latihan");
  return kl(b.k);
}
function restoreWords(s,b) {
  if (!b) return;
  const a=A();
  words(s,b).forEach(w => { if (w.s && !a.dict[w.s]) a.dict[w.s]={tr:w.tr,sc:s.id,t:Date.now()}; });
}
function departure(s,x) {
  if (!x.route) return "";
  const learn=s.beats.find(b=>b.k==="learn"), meet=s.beats.find(b=>b.k==="meet");
  if (!learn || !meet) return "";
  const a=A(), name=who(meet.who);
  if (!a.met[meet.who]) { a.met[meet.who]=Date.now(); restoreWords(s,learn); save(); }
  return '<div class="kb-help"><details><summary>'+ik("book")+esc(X("Mots utiles","Useful words","Kata penting"))+
    '</summary><div class="adv-words">'+words(s,learn).map(w=>'<button class="adv-w" data-act="av-say" data-t="'+esc(w.s)+'" data-w="other"><b>'+esc(w.s)+'</b><span>'+esc(w.tr)+'</span></button>').join("")+
    '</div></details><details><summary>'+ik("user")+esc(name)+'</summary>'+beatHtml(s,meet,x)+'</details></div>';
}
function contextHtml(s,b,x) {
  const scene=s.beats.find(y=>y.k==="intro");
  if (!x.route || !scene) return "";
  if (b.k==="check" && scene.phone) return phone(scene.phone);
  if (b.k==="drill") {
    const a=ped(s.lesson);
    return '<aside class="kb-tip"><b>'+esc(X("Demain, à l’aéroport","Tomorrow, at the airport","Besok di bandara"))+'</b><p>'+
      esc(X("Tu vas rencontrer le personnel du terminal. Prépare une salutation polie.","You’ll meet the airport staff. Practise a polite greeting.","Kamu akan bertemu petugas bandara. Latih sapaan yang sopan."))+'</p>'+
      (a?'<details><summary>'+esc(lb("rule"))+'</summary><p>'+esc(pLoc(a.rule))+'</p></details>':"")+'</aside>';
  }
  return "";
}
function sceneSide(s,b,x) {
  const intro=s.beats.find(y=>y.k==="intro"), whoKey=s.npcs && s.npcs[0];
  return '<aside class="kb-side"><div class="kb-illustration">'+g.KBview(s,K.C.code==="id")+'</div>'+
    '<div class="kb-caption"><span class="eyebrow">'+ik("pin")+esc(nar(s.place))+'</span><h2>'+esc(nar(s.title))+'</h2>'+
    (b.k==='intro'?'':'<p>'+esc(nar(intro && intro.t && intro.t[0] || s.teaser))+'</p>')+
    (x.route && whoKey ? departure(s,x) : (s.key?keyChip(s.key):""))+
    '</div></aside>';
}

function top(s, x) {
  const route=routeOf(s,x), i=route.indexOf(x.b);
  return '<header class="adv-top"><button class="adv-x" data-act="av-close" aria-label="' + esc(X("Fermer", "Close", "Tutup")) + '">' + ik("cross") + '</button>' +
    '<div class="adv-tt"><b>' + esc(nar(s.title)) + '</b><span class="small muted">' + esc(X("Chapitre ", "Chapter ", "Bab ") + s.ch.n + " · " + nar(s.place)) + '</span></div>' +
    (lessonsOf(s).some(ped) ? '<button class="btn sm adv-fiche" data-act="av-fiche">' + ik("book") + ' ' + esc(lb("rule")) + '</button>' : "") + '</header>' +
    '<div class="adv-prog" role="progressbar" aria-valuemin="1" aria-valuemax="' + route.length + '" aria-valuenow="' + (i+1) + '" aria-label="' + esc(stepName(s,x)) + '"><i style="width:' + Math.round(100*(i+1)/route.length) + '%"></i></div>' +
    '<div class="kb-step"><span>'+esc(stepName(s,x))+'</span><span>'+(i+1)+' / '+route.length+'</span></div>';
}
function goLabel(s, b, x) {
  if (x.route && beatDone(s,b,x)) {
    if (b.k==="talk") return X("Vérifier le rendez-vous","Check the meeting details","Periksa rencana pertemuan")+" →";
    if (b.k==="check") return X("Préparer mon arrivée","Prepare for arrival","Bersiap untuk tiba")+" →";
    if (b.k==="drill") return X("Prendre mon vol","Board my flight","Naik pesawat")+" →";
  }
  if (b.k === "end") { const all = scenes(), nx = all[all.indexOf(s) + 1]; return nx ? X("Scène suivante", "Next scene", "Adegan berikutnya") + " →" : X("Retour à l'aventure", "Back to the adventure", "Kembali ke petualangan"); }
  if (b.k === "listen" && x.n < lines(s, b).length - 1) return X("Suivant", "Next", "Lanjut") + " →";
  if (b.k === "talk" && !beatDone(s, b, x)) return X("Suivant", "Next", "Lanjut") + " →";
  if (b.k === "drill" && !beatDone(s, b, x)) return X("Exercice suivant", "Next exercise", "Latihan berikutnya") + " →";
  if (b.k === "seq") { const step = SQSTEPS[Math.min(x.n, 5)]; if ((step === "B" || step === "D") && !sqResolved(sqState(x, b.j, step))) { const st = sqState(x, b.j, step); return st.t || st.acc ? lb("retry") : lb("check"); } return lb("cont"); }
  if (b.k === "mission") return lb("cont");
  return X("Continuer", "Continue", "Lanjut") + " →";
}
function canGo(s, b, x) {
  if (b.k === "check") return beatDone(s, b, x);
  if (b.k === "drill") { const qs = drillQs(s, b), i = Math.min(x.n, qs.length - 1); return !qs.length || !!(x.q["d" + b.j + "." + i] || {}).ok; }
  if (b.k === "talk") return nodeDone(s, b, x, x.n);
  if (b.k === "seq") { const step = SQSTEPS[Math.min(x.n, 5)]; if ((step === "B" || step === "D") && !sqResolved(sqState(x, b.j, step))) return !sqState(x, b.j, step).cmp; return seqCanGo(s, b, x); }
  if (b.k === "mission") return misDone(s, b, x);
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
  const ok = canGo(s, b, x), route=routeOf(s,x);
  $("#app").innerHTML = '<div class="adv notr" data-k="' + b.k + '">' + top(s, x) + '<div class="kb-stage">'+sceneSide(s,b,x)+'<div class="adv-body">' + contextHtml(s,b,x)+beatHtml(s, b, x) + '</div>' + '</div>' +
    '<div class="adv-foot"><div class="adv-foot-in">' + ((route.indexOf(x.b)>0 || (b.k === "seq" && x.n > 0)) && b.k !== "end" ? '<button class="btn adv-back" data-act="av-prev" aria-label="' + esc(X("Étape précédente", "Previous step", "Langkah sebelumnya")) + '">←</button>' : "") +
    '<button class="btn primary adv-go" id="advgo" data-act="av-next"' + (ok ? "" : " disabled") + '>' + esc(goLabel(s, b, x)) + '</button></div></div></div>' + ficheHtml(s);
  const inp = document.querySelector(".adv .kbxin");
  if (FICHE) { document.querySelector(".adv-fsheet button")?.focus({preventScroll:true}); return; }
  if (inp && DEV() === "pc") try { inp.focus({ preventScroll: true }); } catch (e) { }
};

/* ---------- fin de scène : progressions linguistique, narrative et d'exploration ---------- */
function markLesson(id, s, x) {
  const L = K.LESSONS[id]; if (!L || L.stub) return;
  const st = ls(id), keys = Object.keys(x.ft), n = keys.length, ok = keys.filter(k => x.ft[k]).length;
  if (n) st.pct = Math.max(st.pct || 0, Math.round(100 * ok / n));
  st.done = true; st.adv = s.id; srsAddLesson(id);
}
function finish(s) {
  const a = A(), x = ST(s), e = s.beats.find(b => b.k === "end") || {};
  if (a.done[s.id]) { if (x.vr) s.beats.forEach(b => { if (b.k === "mission" && MS(b.id)) { const r = a.mis[b.id] = a.mis[b.id] || {}; if (!r.vdone) { r.vdone = Date.now(); save(); } } }); return false; }
  a.done[s.id] = Date.now();
  lessonsOf(s).forEach(id => markLesson(id, s, x));
  (e.friends || []).forEach(k => { if (!a.friends[k]) a.friends[k] = Date.now(); });
  (s.npcs || []).forEach(k => { if (!a.met[k]) a.met[k] = Date.now(); });
  (e.items || []).forEach(k => { if (!a.items[k]) a.items[k] = Date.now(); });
  if (e.stamp) a.stamps[s.ch.id] = Date.now();
  s.beats.forEach(b => { if (b.k === "seq" && SQ(b.id)) { const r = a.sqx[b.id] = a.sqx[b.id] || {}; r.done = r.done || Date.now(); if (!["A", "B", "C", "D"].some(k => (x.q["s" + b.j + "." + k] || {}).aided)) r.free = r.free || Date.now(); }
    if (b.k === "mission" && MS(b.id)) { const r = a.mis[b.id] = a.mis[b.id] || {}; if (x.vr) r.vdone = r.vdone || Date.now(); else { r.done = r.done || Date.now(); r.rev = (K.P.stat && K.P.stat.rev) || 0; } } });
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
  const x = ST(s), b = s.beats[x.b], route=routeOf(s,x), at=route.indexOf(x.b);
  if (!canGo(s, b, x)) return;
  if (b.k === "listen" && x.n < lines(s, b).length - 1) { x.n++; const l = curLine(s, b, x); if (l && K.P.advAudio !== false) { hush(); speak(sub(l.s), voiceOf(l.k)); } return; }
  if (b.k === "talk" && x.n < b.nodes.length - 1) {
    do { x.n++; } while (x.n < b.nodes.length - 1 && !nodeVisible(b.nodes[x.n]));
    const l = curLine(s, b, x); if (l && K.P.advAudio !== false) { hush(); speak(sub(l.s), voiceOf(l.k)); }
    toPrompt(b,x); return;
  }
  if (b.k === "drill") { const qs = drillQs(s, b); if (x.n < qs.length - 1) { x.n++; return; } }
  if (b.k === "seq" && x.n < SQSTEPS.length - 1) { x.n++; x.exs = 0; return; }
  if (b.k === "end") { const all = scenes(), nx = all[all.indexOf(s) + 1]; go(nx ? { v: "adv", id: nx.id } : "home"); return "nav"; }
  if (at < route.length - 1) {
    x.b = route[at+1]; x.n = 0; const nb = s.beats[x.b];
    if (nb.k === "talk") { while (x.n < nb.nodes.length - 1 && !nodeVisible(nb.nodes[x.n])) x.n++; }
    const l = curLine(s, nb, x); toPrompt(nb,x); if (l && K.P.advAudio !== false && (nb.k === "listen" || nb.k === "talk")) { hush(); speak(sub(l.s), voiceOf(l.k)); }
  }
}
function pick(s, j, n, k) {
  const x = ST(s), b = s.beats[j], key = j + "." + n, r = x.q[key] || (x.q[key] = { t: [], ok: false });
  if (r.ok || (r.t || []).includes(k)) return;
  if (b.k === "check") {
    if (k === b.ok) { r.ok = true; r.k = k; score(s, x, key, true, !r.t.length); }
    else { if (!r.t.length) { score(s, x, key, false, false); addMist("A|" + s.id + "|" + s.beats[j].o + "|0"); } else fx(false); r.t.push(k); }
    return;
  }
  const nd = b.nodes[n], o = nd.opts[k];
  if (o.ok) {
    r.ok = true; r.k = k; score(s, x, key, true, !r.t.length); if (o.set) A().flags[o.set] = 1;
    const re = o.re || nd.re, seq = [{ k: "me", s: o.s }]; if (re) seq.push({ k: re.who || nd.by, s: re.s });
    if (K.P.advAudio !== false) speakSeq(seq);
  } else { if (!r.t.length) { score(s, x, key, false, false); addMist("A|" + s.id + "|" + s.beats[j].o + "|" + n); } else fx(false); r.t.push(k); }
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
    if (!before) { score(s, x, key, false, false); addMist(p[0] === "drl" ? (K.LESSONS[b.lesson || s.lesson] && K.LESSONS[b.lesson || s.lesson].pact ? "L|" + (b.lesson || s.lesson) + "|pact|" + i : "A|" + s.id + "|" + s.beats[j].o + "|d" + i) : "A|" + s.id + "|" + s.beats[j].o + "|" + i); }
    else fx(false);
  }
}
function handle(e) {
  if (!K.P || !K.C) return;
  const object = e.target.closest(".kb-pan [data-object]");
  const el = object ? object.closest(".kb-pan").querySelector(".kb-spot."+object.dataset.object) : e.target.closest("[data-act]");
  if (!el) return;
  const a = el.dataset.act;
  if (K.ROUTE.v === "adv" && (a === "kbx" || a === "say")) {
    e.stopPropagation(); e.preventDefault();
    if (a === "say") { hush(); speak(el.dataset.t, el.dataset.w); return; }
    kbx(el); save(); g.advPlay();
    if (["pick","type","build"].includes(el.dataset.op)) revealFeedback();
    return;
  }
  if (!a.startsWith("av-")) return;
  e.stopPropagation(); e.preventDefault();
  const s = K.ROUTE.v === "adv" ? sceneById(K.ROUTE.id) : null;
  switch (a) {
    case "av-object": if (K.ROUTE.v==="home" && current()) openObject(current(),el.dataset.slot,el); return;
    case "av-open": { const sc = sceneById(el.dataset.id); if (sc && unlocked(sc)) { FICHE = null; go({ v: "adv", id: sc.id }); } else toast(X("Termine d'abord la scène précédente. Les leçons, elles, restent libres dans le Programme.", "Finish the previous scene first. Lessons stay open in the Programme.", "Selesaikan dulu adegan sebelumnya. Pelajaran tetap terbuka di Program.")); return; }
    case "av-variant": { const sc = sceneById(el.dataset.id); if (sc) { const x = ST(sc), mb = sc.beats.findIndex(b => b.k === "mission"); x.vr = 1; x.b = mb < 0 ? 0 : mb; x.n = 0; x.q = {}; x.ms = {}; go({ v: "adv", id: sc.id }); } return; }
    case "av-replay": { const sc = sceneById(el.dataset.id); if (sc) { const x = ST(sc); x.b = 0; x.n = 0; x.q = {}; x.vr = 0; x.ms = {}; startRoute(sc,x); go({ v: "adv", id: sc.id }); } return; }
    case "av-say": hush(); speak(el.dataset.t, el.dataset.w); return;
    case "av-close": hush(); FICHE = null; go("home"); return;
    case "av-tr": TRS = !TRS; break;
    case "av-fiche": FICHE = el.dataset.id || (s ? lessonsOf(s).filter(ped)[0] : null); break;
    case "av-fichex": FICHE = null; g.advPlay(); document.querySelector(".adv-fiche")?.focus({preventScroll:true}); return;
    case "av-lesson": { const id = el.dataset.id; FICHE = null; if (K.LESSONS[id]) { try { pathSelect(id); } catch (er) { } go({ v: "lesson", id }); } return; }
    case "av-playall": { if (!s) return; const x = ST(s), b = s.beats[x.b], ls0 = lines(s, b); x.n = ls0.length - 1; speakSeq(ls0); break; }
    case "av-pick": if (s) pick(s, +el.dataset.j, +el.dataset.n, +el.dataset.k); break;
    case "av-next": { if (!s) return; hush();
      { const x = ST(s), b = s.beats[x.b]; if (b.k === "seq") { const step = SQSTEPS[Math.min(x.n, 5)]; if ((step === "B" || step === "D") && !sqResolved(sqState(x, b.j, step))) { const inp = document.querySelector(".advin"); sqType(s, b.j, step, inp ? inp.value : ""); save(); g.advPlay(); const f = document.querySelector(".advin"); if (f && !sqResolved(sqState(x, b.j, step))) try { f.focus({ preventScroll: true }); } catch (er) { } return; } } } const r = advance(s); save(); if (r === "nav") return; g.advPlay(); try { const ask = document.querySelector(".adv-body .adv-ask:last-child,.adv-body .adv-b:last-of-type"); if (ask && !FICHE) ask.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (er) { } return; }
    case "av-prev": { if (!s) return; hush(); const x = ST(s); if (s.beats[x.b].k === "seq" && x.n > 0) { x.n--; save(); g.advPlay(); return; } const route=routeOf(s,x), at=route.indexOf(x.b); if (at>0) { x.b=route[at-1]; const pb = s.beats[x.b]; x.n = pb.k === "listen" ? lines(s, pb).length - 1 : pb.k === "talk" ? pb.nodes.length - 1 : pb.k === "seq" ? SQSTEPS.length - 1 : pb.k === "mission" ? x.n : pb.k === "drill" ? Math.max(0, drillQs(s, pb).length - 1) : 0; } save(); g.advPlay(); window.scrollTo(0, 0); return; }
    case "av-msg": { const m = A().msgs.find(y => y.id === el.dataset.id); if (m) { m.r = 1; MSGO = m.id; save(); } render(); return; }
    case "av-msgx": MSGO = null; render(); return;
    case "av-reply": { const m = A().msgs.find(y => y.id === el.dataset.id), d = MSG[K.C.code][el.dataset.id]; if (!m || !d) return; const k = +el.dataset.k, o = d.reply[k];
      m.tried = m.tried || []; if (m.rep != null || m.tried.includes(k)) return;
      if (o.ok) { m.rep = k; rec(true); fx(true); if (!m.xp) { m.xp = 1; gain(5); } if (o.set) A().flags[o.set] = 1; } else { m.tried.push(k); rec(false); fx(false); }
      save(); render(); return; }
    case "av-sqpick": if (s) sqPick(s, +el.dataset.j, +el.dataset.k); break;
    case "av-sqtok": if (s) sqBuild(s, +el.dataset.j, el.dataset.op, el.dataset.p != null ? +el.dataset.p : +el.dataset.k); break;
    case "av-sqsol": if (s) sqShow(s, +el.dataset.j, el.dataset.a); break;
    case "av-sqtr": if (s) { const x = ST(s); x.trs = x.trs === 0 ? 1 : 0; } break;
    case "av-sqexs": if (s) ST(s).exs = 1; break;
    case "av-sqmemo": { const inp = document.querySelector(".advin"); if (s && inp) { const x = ST(s), b = s.beats[x.b]; sqState(x, b.j, SQSTEPS[x.n]).v = inp.value; } SQMEMO = +el.dataset.j; break; }
    case "av-sqmemox": SQMEMO = null; break;
    case "av-sqredo": if (s) { const x = ST(s), b = s.beats[x.b]; sqState(x, b.j, "D").cmp = ""; } break;
    case "av-sqaid": if (s) sqShow(s, +el.dataset.j, "D"); break;
    case "av-sqreview": hush(); go("review"); return;
    case "av-msend": { if (!s) return; const inp = document.querySelector('.advmin[data-n="' + el.dataset.n + '"]'); misSend(s, +el.dataset.j, +el.dataset.n, inp ? inp.value : ""); break; }
    case "av-meval": if (s) misEval(s, +el.dataset.j, +el.dataset.n, +el.dataset.e); break;
    case "av-friend": FRO = el.dataset.k; render(); return;
    case "av-friendx": FRO = null; render(); return;
  }
  save(); if (K.ROUTE.v === "adv") g.advPlay(); else render();
  if (a==="av-pick") revealFeedback();
}
function revealFeedback() {
  const panel=document.querySelector(".adv-body");
  if (!panel) return;
  const fb=Array.from(panel.querySelectorAll(".fb,.adv-b")).pop();
  if (fb) {
    fb.setAttribute("role","status");
    fb.scrollIntoView({block:"nearest"});
  }
}
document.addEventListener("click", handle, true);
/* brouillon gardé à chaque frappe : la réponse survit à un rechargement ou à l'ouverture de la règle */
document.addEventListener("input", e => {
  const t = e.target;
  if (K.ROUTE.v==="adv" && t?.classList.contains("kbxin")) {
    const s=sceneById(K.ROUTE.id), x=ST(s);
    const [kind,j,n]=t.dataset.key.split("|"), st=x.q[(kind==="drl"?"d":"")+j+"."+n];
    if (st && !st.ok) { st.v=t.value; clearTimeout(g.__advSv); g.__advSv=setTimeout(save,300); }
    return;
  }
  if (!t || !t.classList || !t.classList.contains("advin") || K.ROUTE.v !== "adv") return;
  const s = sceneById(K.ROUTE.id); if (!s) return; const x = ST(s); sqState(x, +t.dataset.j, t.dataset.a).v = t.value;
  clearTimeout(g.__advSv); g.__advSv = setTimeout(save, 400);
}, true);
document.addEventListener("keydown", e => {
  if (!K.P || !K.C || K.ROUTE.v !== "adv") return;
  if (e.key === "Enter" && e.target && e.target.classList && (e.target.classList.contains("advin") || e.target.classList.contains("advmin"))) {
    e.preventDefault(); const b = e.target.classList.contains("advmin") ? e.target.parentNode.querySelector("[data-act=av-msend]") : document.getElementById("advgo"); if (b && !b.disabled) b.click(); return;
  }
  if (e.key === "Escape" && SQMEMO != null) { SQMEMO = null; g.advPlay(); return; }
  if (e.key === "Escape") { if (FICHE) { FICHE = null; g.advPlay(); } else { hush(); go("home"); } return; }
  if (!FICHE && SQMEMO==null && e.key === "Enter" && !(e.target && /^(input|textarea|select|button|summary|a)$/i.test(e.target.tagName)) && !e.metaKey && !e.ctrlKey) {
    const b = document.getElementById("advgo"); if (b && !b.disabled) { e.preventDefault(); b.click(); }
  }
});

/* ---------- Réviser : les erreurs de l'aventure deviennent des questions ---------- */
g.advResolve = function (p) {
  if (!K.C || !CH[K.C.code]) return null;
  if (p[0] === "S") { const sq = SQ(p[1]); if (!sq || !sq.E) return null; const acc = sqAccepted(sq.E); return { q: [help(sq.E.q), [acc[0]], 0, help(sq.E.why) || ("→ " + acc[0]), { y: "T", a: acc }], lesson: sq.lesson }; }
  const s = sceneById(p[1]); if (!s) return null; const b = s.beats.find(y => y.o === +p[2]); if (!b) return null;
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
function keyChip(k) {
  return '<button class="adv-key" data-act="av-say" data-t="' + esc(k.s) + '" data-w="me"><span class="eyebrow">' + ik("key") + ' ' + esc(X("Phrase-clé", "Key phrase", "Kalimat kunci")) + '</span><b lang="' + esc(K.C.lang) + '">' + esc(sub(k.s)) + '</b>' + (trl(k.tr) ? '<span class="small muted">' + esc(trl(k.tr)) + '</span>' : "") + '</button>';
}
function statTiles(due) {
  const n = Object.keys(A().dict).length;
  return '<div class="adv-stats"><button class="adv-stat" data-act="tab" data-v="dico"><b>' + n + '</b><span>' + esc(X("dans mon dictionnaire", "in my dictionary", "di kamusku")) + '</span></button>' +
    '<button class="adv-stat" data-act="tab" data-v="review"><b>' + due + '</b><span>' + esc(X("à retravailler", "to review", "perlu diulang")) + '</span></button></div>';
}
/* une variante de mission s'ouvre après une révision faite depuis la mission */
function variantScene() {
  const a = A(), rev = (K.P.stat && K.P.stat.rev) || 0;
  return scenes().find(s => isDone(s) && s.beats.some(b => { if (b.k !== "mission") return false; const m = MS(b.id), r = a.mis[b.id]; return m && m.variant && r && r.done && !r.vdone && rev > (r.rev || 0); }));
}
function variantCard() {
  const s = variantScene(); if (!s) return "";
  const b = s.beats.find(y => y.k === "mission"), m = MS(b.id);
  return '<section class="card plain adv-varc notr"><span class="eyebrow">' + ik("star") + ' ' + esc(X("Nouvelle variante", "New variant", "Variasi baru")) + '</span><h3>' + esc(help(m.variant.title || m.title)) + '</h3><p class="small muted">' + esc(X("Tu as révisé : rejoue la mission dans une autre situation.", "You've reviewed: replay the mission in another situation.", "Kamu sudah mengulang: mainkan misi ini dalam situasi lain.")) + '</p><button class="btn" data-act="av-variant" data-id="' + esc(s.id) + '">' + esc(X("Jouer la variante", "Play the variant", "Mainkan variasi")) + '</button></section>';
}
function travelQuiz(s,slot) {
  const id=K.C.code==="id", depart=s.vig==="valise", air=["bandara","roissy"].includes(s.vig);
  const title=slot==="bag"?(depart||air?X("Valise","Suitcase","Koper"):X("Café","Coffee","Kopi")):
    depart?X("Billet","Ticket","Tiket"):X("Passeport","Passport","Paspor");
  const pack = slot==="bag";
  const item=pack?(depart||air?"bag":"cafe"):(depart?"flight":"pass");
  const q={
    bag: id?["Masukkan buku ke dalam koper.","livre","book","buku",["baju","buku","sepatu"],"buku",X("Retrouve le livre à glisser dans la valise.","Find the book to pack.","Pilih buku untuk dibawa.")]:
      ["Mets le livre dans la valise.","livre","book","buku",["les chaussures","le livre","le pull"],"le livre",X("Quel objet est demandé ?","Pack the book.","Masukkan buku ke koper.")],
    flight:id?["Penerbangan ke Jakarta.","à destination de","to","ke",["Lyon","Jakarta","Bandung"],"Jakarta",X("Quelle est ta destination ?","Where are you headed?","Ke mana tujuanmu?")]:
      ["Vol à destination de Paris.","à destination de","to","menuju",["Lyon","Jakarta","Paris"],"Paris",X("Où vas-tu ?","Where are you going?","Ke mana tujuanmu?")],
    pass:id?["Paspor Anda, silakan.","passeport","passport","paspor",["tiket","tas","paspor"],"paspor",X("Que dois-tu présenter ?","What do you show?","Apa yang diminta?")]:
      ["Votre passeport, s’il vous plaît.","passeport","passport","paspor",["le billet","le passeport","le sac"],"le passeport",X("Que dois-tu présenter ?","What do you show?","Apa yang diminta?")],
    cafe:id?["Kopi tanpa gula.","sans","without","tanpa",["dengan gula","tanpa gula"],"tanpa gula",X("Choisis un café sans sucre.","Order coffee without sugar.","Pilih kopi tanpa gula.")]:
      ["Un café sans sucre.","sans","without","tanpa",["sans sucre","avec du sucre"],"sans sucre",X("Choisis un café sans sucre.","Order coffee without sugar.","Pilih kopi tanpa gula.")]
  }[item];
  const word = {bag:id?"buku":"livre",flight:id?"ke":"à destination de",pass:id?"paspor":"passeport",cafe:id?"tanpa":"sans"}[item];
  const result = {bag:X("Le livre est dans ta valise.","Book packed.","Buku sudah di dalam koper."),flight:X("Destination confirmée.","Destination confirmed.","Tujuan terkonfirmasi."),pass:X("Passeport présenté.","Passport shown.","Paspor sudah ditunjukkan."),cafe:X("Le café est prêt.","Coffee is ready.","Kopimu sudah siap.")}[item];
  return {title,item,q,word,meaning:X(q[1],q[2],q[3]),result,flag:"object_"+s.ch.id+"_"+item};
}
function openObject(s,slot,trigger) {
  const a=A(),o=travelQuiz(s,slot),d=document.createElement("dialog");
  d.className="kb-object notr"; d.setAttribute("aria-labelledby","kb-object-title");
  const ticket=o.item==="flight";
  d.innerHTML='<header><span class="eyebrow">'+esc(X("Défi facultatif","Side quest","Tantangan pilihan"))+'</span><button class="adv-x" aria-label="'+esc(X("Fermer","Close","Tutup"))+'">'+ik("cross")+'</button></header>'+
    '<h2 id="kb-object-title">'+esc(o.title)+'</h2>'+
    (ticket?'<div class="kb-ticket">'+(K.C.code==="id"?"LYS → CGK":"YIA → CDG")+'</div>':"")+
    '<div class="kb-sentence"><b lang="'+esc(K.C.lang)+'">'+esc(o.q[0])+'</b>'+sayBtn(o.q[0],"other")+'</div><p>'+esc(o.q[6])+'</p>'+
    '<div class="kb-answers">'+o.q[4].map(t=>'<button class="opt">'+esc(t)+'</button>').join("")+'</div><p role="status"></p><button class="btn primary block kb-return">'+esc(X("Retour à la scène","Back to the scene","Kembali ke adegan"))+'</button>';
  document.body.appendChild(d);
  const status=d.querySelector('[role=status]'), back=d.querySelector('.kb-return');
  function done() {
    d.querySelector('.kb-answers').hidden=true;
    status.className="fb ok";
    status.textContent=o.result+" "+o.word+" · "+o.meaning;
    back.hidden=false;
  }
  back.hidden=true;
  if (a.flags[o.flag]) done();
  const close=()=>d.close();
  d.querySelector(".adv-x").onclick=back.onclick=close;
  d.addEventListener("close",()=>{hush();d.remove();trigger.focus();});
  d.querySelectorAll(".opt").forEach((btn,i)=>btn.onclick=()=>{
    if (o.q[4][i]!==o.q[5]) {
      btn.disabled=true;
      status.textContent=X("Indice","Hint","Petunjuk")+" · "+o.word+" = "+o.meaning;
      return;
    }
    a.flags[o.flag]=1;
    if (!a.dict[o.word]) a.dict[o.word]={tr:o.meaning,sc:s.id,t:Date.now()};
    save(); done(); back.focus();
    trigger.classList.add("found"); trigger.querySelector("i").textContent="✓";
    const count=document.querySelector('[data-v=dico].adv-stat b'); if (count) count.textContent=Object.keys(a.dict).length;
  });
  d.showModal();
}
function vista(s,started) {
  const a=A(),depart=s.vig==="valise",name=who((s.npcs||[])[0]||"me");
  function marker(slot) {
    const o=travelQuiz(s,slot),done=a.flags[o.flag];
    return '<button class="kb-spot '+slot+(done?' found':'')+'" data-act="av-object" data-slot="'+slot+'"><i aria-hidden="true">'+(done?'✓':'+')+'</i><span>'+esc(o.title)+'</span></button>';
  }
  const action=started?X("Reprendre","Resume","Lanjutkan"):depart?X("Répondre à ","Reply to ","Balas ")+name:X("Jouer la scène","Play scene","Mainkan adegan");
  const open=' data-act="av-open" data-id="'+esc(s.id)+'"';
  const position=started && s.beats[a.pos[s.id].b]?stepName(s,a.pos[s.id]):"";
  return '<section class="adv-resume kb-resume notr"><div class="kb-pan">'+g.KBview(s,K.C.code==="id")+
    '<div class="kb-location">'+ik("pin")+esc(nar(s.place))+'</div>'+
    marker("bag")+'<button class="kb-spot phone"'+open+'><i>'+ik(depart?"phone":"play")+'</i><span>'+esc(started?action:depart?name:X("Mission","Mission","Misi"))+'</span></button>'+marker("ticket")+'</div>'+
    '<div class="kb-action"><div><span class="eyebrow">'+esc(X("Mission ","Mission ","Misi ")+(s.i+1)+" / "+s.ch.scenes.length+"  ·  "+(position||"≈ "+(s.min||10)+" min"))+'</span>'+
    '<h1>'+esc(nar(s.title))+'</h1><p>'+esc(nar(s.teaser))+'</p></div><button class="btn primary adv-play"'+open+'>'+esc(action)+' <span aria-hidden="true">→</span></button></div></section>';
}

// Accès direct depuis les rubriques annexes, seulement pour une mission en cours.
g.advResumeLink = function () {
  if (!g.advOn()) return "";
  const s=current(), x=s && A().pos[s.id];
  if (!x || !(x.b>0 || x.n>0 || Object.keys(x.q||{}).length)) return "";
  return '<button class="kb-continue notr" data-act="av-open" data-id="'+esc(s.id)+'">'+ik("play")+
    '<span>'+esc(X("Reprendre","Resume","Lanjutkan"))+' · '+esc(nar(s.title))+'</span></button>';
};
g.advHome = function () {
  decor();
  const a=A(), cur=current(), due=srsDue().filter(k=>K.P.srs[k].b || K.P.srs[k].n).length+mistValid().length;
  const ch=cur?cur.ch:chs()[chs().length-1], cs=ch.scenes, dn=cs.filter(isDone).length;
  let m='<div class="kb-heading notr"><span>'+esc(X("Chapitre ","Chapter ","Bab ")+String(ch.n).padStart(2,"0"))+'</span><b>'+esc(nar(ch.title))+'</b>'+
    '<button data-act="tab" data-v="path">'+ik("map")+esc(X("Programme","Programme","Program"))+'</button>'+
    '<button data-act="tab" data-v="journal">'+ik("book")+esc(X("Journal","Journal","Jurnal"))+'</button></div>';
  if (cur) {
    const x=a.pos[cur.id];
    m+=vista(cur,!!(x && (x.b>0 || x.n>0 || Object.keys(x.q||{}).length)));
  } else {
    const nx = nextItem();
    m += '<section class="adv-resume notr done"><div class="adv-rt"><span class="eyebrow">' + esc(X("Chapitre terminé", "Chapter complete", "Bab selesai")) + '</span><h2>' + esc(nar(ch.title)) + '</h2><p>' + esc(nar(ch.after) || X("La suite de l'histoire arrive bientôt.", "The story continues soon.", "Ceritanya segera berlanjut.")) + '</p>' +
      (nx ? '<p class="small">' + esc(X("Le prochain chapitre est en cours d'écriture. En attendant, ton voyage continue dans le Programme : la leçon suivante reprend là où l'histoire s'arrête, avec les mêmes personnages.", "The next chapter is being written. Meanwhile, your journey continues in the Programme: the next lesson picks up where the story stops, with the same characters.", "Bab berikutnya sedang ditulis. Sementara itu, perjalananmu berlanjut di Program: pelajaran berikutnya melanjutkan cerita dengan tokoh-tokoh yang sama.")) + '</p><button class="btn primary adv-play" data-act="open" data-id="' + esc(nx.id) + '">' + esc(X("Continuer avec la leçon : ", "Continue with the lesson: ", "Lanjut ke pelajaran: ") + itemTitle(nx.id)) + '</button>' : "") + '</div></section>';
  }
  const pre = K.C.code==="id"?"PI":"PF";
  m+=variantCard()+msgsHtml(3);
  m += '<section class="card plain adv-route kb-route notr"><div class="row between"><h3>' + esc(X("Étapes du voyage","Your journey","Tahap perjalanan")) + '</h3><span class="tag">' + dn + ' / ' + cs.length + '</span></div><ol>' +
    cs.map((s, i) => { const done = isDone(s), op = unlocked(s), c = done ? "d" : s === cur ? "c" : op ? "" : "lock";
      return '<li class="' + c + '"><button data-act="' + (done ? "av-replay" : "av-open") + '" data-id="' + esc(s.id) + '"' + (op ? "" : ' aria-disabled="true"') + '><span class="adv-rn">' + (done ? ik("check") : op ? (i + 1) : ik("lock")) + '</span><span class="t"><b>' + esc(nar(s.title)) + '</b><span class="small muted">' + esc(nar(s.place) + (done ? " · " + X("rejouer", "replay", "main lagi") : "")) + '</span></span></button></li>'; }).join("") + '</ol>' +
    '<p class="small muted">' + esc(X("L'histoire se débloque scène après scène. Les cours, eux, restent tous ouverts dans le Programme.", "The story unlocks scene by scene. All lessons stay open in the Programme.", "Cerita terbuka adegan demi adegan. Semua pelajaran tetap terbuka di Program.")) + '</p></section>';
  const row = (v, ic, b, sb) => '<button class="hrow" data-act="tab" data-v="' + v + '"><span class="ico">' + ik(ic) + '</span><span class="t"><b>' + esc(b) + '</b><span class="small muted">' + esc(sb) + '</span></span><span class="go">›</span></button>';
  m += '<section class="halso"><span class="eyebrow">' + esc(X("Aussi dans Aventure", "Also in Adventure", "Juga di Petualangan")) + '</span>' +
    row("path", "map", X("Programme", "Programme", "Program"), X("Tous les cours par niveaux, unités et leçons, en accès libre", "All lessons by level, unit and lesson, freely open", "Semua pelajaran per tingkat, unit, dan pelajaran, terbuka bebas")) +
    row("memo", "book", X("Mémo", "Memo", "Memo"), X("Les règles et les mots à garder en tête", "Rules and words to keep in mind", "Aturan dan kata yang perlu diingat")) +
    row("start", "target", X("J'ai déjà des bases", "I already know some", "Saya sudah punya dasar"), K.C.code === "id" && g.placementView ? X("Test de niveau ou choix de ton point de départ", "Placement test or pick your starting point", "Tes penempatan atau pilih titik awalmu") : X("Choisis ton point de départ dans le Programme", "Pick your starting point in the Programme", "Pilih titik awalmu di Program")) + '</section>';
  const links=row("classes","user",X("Cours avec un prof","Study with a teacher","Belajar dengan guru"),"");
  const sounds=K.LESSONS[pre+"1"]?'<button class="hrow" data-act="open" data-id="'+pre+'1"><span class="ico">'+ik("spk")+'</span><b>'+esc(X("Découvrir les sons","Explore sounds","Pelajari bunyi"))+'</b></button>':"";
  $("#app").innerHTML='<div class="kb-home">'+m+'<div class="kb-extra">'+sounds+links+'</div>'+statTiles(due)+'</div>'+msgSheet();
};

/* ---------- Carte du voyage/* ---------- Carte du voyage : les villes de l'histoire, débloquées au fil des chapitres ---------- */
function stopState(st, i) {
  const cs = (st.ch || []).map(id => chs().find(c => c.id === id)).filter(Boolean);
  if (!cs.length) return "soon";
  if (cs.every(c => c.scenes.filter(x => !x.optional).every(isDone))) return "done";
  const first = cs[0].scenes[0];
  return i === 0 || unlocked(first) ? "cur" : "lock";
}
function mapSvg() {
  const r = RT[K.C.code], G = g.GEO; if (!r || !G || !G.p || !K.pinXY) return "";
  const pts = r.stops.map(st => K.pinXY({ lon: st.lon, lat: st.lat })), sts = r.stops.map(stopState);
  let x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
  const pad = Math.max(40, (x1 - x0) * .18); x0 -= pad; x1 += pad; y0 -= pad; y1 += pad;
  let w = x1 - x0, h = y1 - y0; if (w / h < 1.6) { const nw = h * 1.6; x0 -= (nw - w) / 2; w = nw; } else { const nh = w / 1.6; y0 -= (nh - h) / 2; h = nh; }
  const fs = w / 34, lit = new Set(r.stops.filter((st, i) => sts[i] === "done" || sts[i] === "cur").map(st => st.prov));
  let seg = ""; for (let i = 0; i < pts.length - 1; i++) seg += '<path class="adv-rt' + (sts[i + 1] === "done" || sts[i + 1] === "cur" ? " on" : "") + '" d="M' + pts[i].join(" ") + " Q" + ((pts[i][0] + pts[i + 1][0]) / 2) + " " + (Math.min(pts[i][1], pts[i + 1][1]) - w / 18) + " " + pts[i + 1].join(" ") + '" style="stroke-width:' + (w / 260).toFixed(2) + ';stroke-dasharray:' + (w / 90).toFixed(1) + " " + (w / 120).toFixed(1) + '"/>';
  const pins = r.stops.map((st, i) => { const p = pts[i], c = sts[i], rr = w / 70;
    return '<g class="adv-pin ' + c + '" transform="translate(' + p[0].toFixed(1) + " " + p[1].toFixed(1) + ')">' + (c === "cur" ? '<circle class="pulse" r="' + (rr * 1.9).toFixed(1) + '"/>' : "") + '<circle r="' + rr.toFixed(1) + '"/>' +
      '<text y="' + (-rr * 1.7).toFixed(1) + '" style="font-size:' + fs.toFixed(1) + 'px">' + esc(c === "soon" || c === "lock" ? st.n : st.n) + '</text></g>'; }).join("");
  return '<svg class="adv-map" viewBox="' + [x0, y0, w, h].map(v => v.toFixed(1)).join(" ") + '" role="img" aria-label="' + esc(X("Carte du voyage", "Journey map", "Peta perjalanan")) + '"><g class="adv-land">' + G.p.map(pp => '<path d="' + pp.d + '"' + (lit.has(pp.k) ? ' class="on"' : "") + '/>').join("") + '</g>' + seg + pins + '</svg>';
}
function mapLegend() {
  const r = RT[K.C.code]; if (!r) return "";
  const lab = { done: X("Visitée", "Visited", "Dikunjungi"), cur: X("En cours", "In progress", "Sedang berjalan"), lock: X("À débloquer", "To unlock", "Belum terbuka"), soon: X("Bientôt", "Coming soon", "Segera") };
  return '<ol class="adv-stops">' + r.stops.map((st, i) => { const c = stopState(st, i); return '<li class="' + c + '"><span class="adv-sdot" aria-hidden="true">' + (c === "done" ? ik("check") : c === "cur" ? (i + 1) : ik("lock")) + '</span><span class="t"><b>' + esc(st.n) + '</b><span class="small muted">' + esc(nar(st.t)) + '</span></span><span class="tag">' + esc(lab[c]) + '</span></li>'; }).join("") + '</ol>' +
    '<p class="small muted">' + esc(X("Ces étapes sont celles de l'histoire : elles ne comptent pas comme des lieux réellement visités.", "These are story stops: they don't count as places you really visited.", "Ini perhentian cerita: tidak dihitung sebagai tempat yang benar-benar dikunjungi.")) + '</p>';
}
g.advMapCard = function () {
  if (!g.advOn() || !RT[K.C.code]) return ""; decor();
  return '<section class="card plain adv-cc adv-mapc notr"><div class="row between"><h3>' + ik("map") + ' ' + esc(X("Mon voyage", "My journey", "Perjalananku")) + '</h3><button class="linkbtn small" data-act="tab" data-v="journal">' + esc(X("Journal", "Journal", "Jurnal")) + ' →</button></div>' + '<p class="small muted">' + esc(X("La carte de ton histoire, ville après ville. La carte du pays est dans Découvrir.", "The map of your story, city by city. The country map is in Discover.", "Peta ceritamu, kota demi kota. Peta negara ada di Jelajah.")) + '</p>' + mapSvg() + mapLegend() + '</section>';
};
/* ---------- Dictionnaire à collectionner : chaque mot garde le lieu où il a été appris ---------- */
function dictRows() { const a = A(); return Object.keys(a.dict).map(w => Object.assign({ w }, a.dict[w])).sort((p, q) => q.t - p.t); }
function dictPlace(e) { const sc = sceneById(e.sc); return sc ? nar(sc.place) : ""; }
g.advDico = function () {
  decor();
  const rows = dictRows();
  let h = '<div class="adv-page"><div class="notr"><span class="eyebrow">' + esc(X("Mon carnet", "My notebook", "Bukuku")) + '</span><h1>' + esc(X("Mon dictionnaire", "My dictionary", "Kamusku")) + '</h1></div>' + sayaNav("dico") + '<div class="notr">' +
    '<p class="small muted">' + esc(rows.length + " " + X("mots collectés dans l'aventure, rangés par lieu.", "words collected in the story, sorted by place.", "kata dari petualangan, dikelompokkan per tempat.")) + '</p>';
  if (!rows.length) h += '<p class="muted">' + esc(X("Joue une scène : les mots appris arrivent ici.", "Play a scene: the words you learn will appear here.", "Mainkan adegan: kata-kata yang dipelajari akan muncul di sini.")) + '</p>';
  const by = {}; rows.forEach(e => { const p = dictPlace(e) || "—"; (by[p] = by[p] || []).push(e); });
  Object.keys(by).forEach(p => { h += '<h2 class="adv-dh">' + ik("pin") + ' ' + esc(p) + '</h2><div class="adv-words">' + by[p].map(e => '<button class="adv-w" data-act="av-say" data-t="' + esc(e.w) + '" data-w="other"><b lang="' + esc(K.C.lang) + '">' + esc(e.w) + '</b><span>' + esc(help(e.tr)) + '</span></button>').join("") + '</div>'; });
  $("#app").innerHTML = h + '</div></div>';
};

/* ---------- Carnet : amis, journal, souvenirs ---------- */
function friendsList() { const a = A(); return Object.keys(a.friends).filter(k => (NPC[K.C.code] || {})[k]).sort((p, q) => a.friends[p] - a.friends[q]); }
function sharedScenes(k) { return scenes().filter(s => isDone(s) && ((s.npcs || []).includes(k))); }
g.advCarnet = function () {
  if (!g.advOn()) return ""; decor();
  const a = A(), fr = friendsList(), its = Object.keys(a.items).filter(k => (ITEM[K.C.code] || {})[k]), lastS = a.log.length ? sceneById(a.log[a.log.length - 1].s) : null;
  const dr = dictRows();
  return g.advMapCard() + '<section class="card plain adv-cc notr"><div class="row between"><h3>' + ik("book") + ' ' + esc(X("Mon dictionnaire", "My dictionary", "Kamusku")) + '</h3><button class="linkbtn small" data-act="tab" data-v="dico">' + esc(X("Ouvrir", "Open", "Buka")) + ' →</button></div>' +
    (dr.length ? '<p class="small"><b>' + dr.length + '</b> ' + esc(X("mots collectés", "words collected", "kata terkumpul")) + '</p><div class="adv-chips">' + dr.slice(0, 6).map(e => '<span class="tag" lang="' + esc(K.C.lang) + '">' + esc(e.w) + '</span>').join("") + '</div>' : '<p class="small muted">' + esc(X("Les mots appris dans l'aventure se collectionnent ici.", "Words learned in the story are collected here.", "Kata dari petualangan dikumpulkan di sini.")) + '</p>') + '</section>' +
    '<section class="card plain adv-cc notr"><div class="row between"><h3>' + ik("friends") + ' ' + esc(X("Mes amis", "My friends", "Teman-temanku")) + '</h3><button class="linkbtn small" data-act="tab" data-v="friends">' + esc(X("Tout voir", "See all", "Lihat semua")) + ' →</button></div>' +
    (fr.length ? '<div class="adv-frs">' + fr.slice(0, 6).map(friendMini).join("") + '</div>' : '<p class="small muted">' + esc(X("Les personnes que tu rencontres dans l'aventure arrivent ici.", "People you meet in the story appear here.", "Orang yang kamu temui dalam cerita muncul di sini.")) + '</p>') + '</section>' +
    '<section class="card plain adv-cc notr"><div class="row between"><h3>' + ik("book") + ' ' + esc(X("Journal de voyage", "Travel journal", "Jurnal perjalanan")) + '</h3><button class="linkbtn small" data-act="tab" data-v="journal">' + esc(X("Ouvrir", "Open", "Buka")) + ' →</button></div>' +
    (lastS ? '<p class="small">« ' + esc(nar((lastS.beats.find(b => b.k === "end") || {}).journal)) + ' »</p>' : '<p class="small muted">' + esc(X("Chaque scène réussie écrit une page.", "Each completed scene writes a page.", "Setiap adegan yang selesai menulis satu halaman.")) + '</p>') +
    (its.length ? '<div class="adv-its">' + its.map(k => '<span class="adv-ic" title="' + esc(nar(ITEM[K.C.code][k].n)) + '">' + ik(ITEM[K.C.code][k].ic || "star") + '</span>').join("") + '</div>' : "") + '</section>';
};
g.advFriends = function () {
  decor();
  const a = A(), fr = friendsList();
  let h = '<div class="adv-page"><div class="notr"><span class="eyebrow">' + esc(X("Mon carnet", "My notebook", "Bukuku")) + '</span><h1>' + esc(X("Mes amis", "My friends", "Teman-temanku")) + '</h1></div>' + sayaNav("friends") + '<div class="notr">';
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
  $("#app").innerHTML = h + '</div></div>' + msgSheet();
};
g.advJournal = function () {
  decor();
  const a = A(), its = Object.keys(a.items).filter(k => (ITEM[K.C.code] || {})[k]);
  let h = '<div class="adv-page"><div class="notr"><span class="eyebrow">' + esc(X("Mon carnet", "My notebook", "Bukuku")) + '</span><h1>' + esc(X("Journal de voyage", "Travel journal", "Jurnal perjalanan")) + '</h1></div>' + sayaNav("journal") + '<div class="notr">' +
    '<p class="small muted">' + esc(X("Ce journal raconte l'aventure (visites fictives). Tes vrais voyages se notent dans « Lieux visités ».", "This journal tells the story (story visits). Your real trips go in “Places visited”.", "Jurnal ini menceritakan petualangan (kunjungan cerita). Perjalanan nyatamu dicatat di « Tempat yang dikunjungi ».")) + '</p>';
  const st = chs().filter(c => a.stamps[c.id]);
  if (st.length) h += '<div class="adv-stamps">' + st.map(c => '<div class="adv-stamp"><span>' + esc(X("Tampon d'aventure", "Adventure stamp", "Cap petualangan")) + '</span><b>' + esc(nar((c.scenes[c.scenes.length - 1].beats.find(b => b.k === "end") || {}).stamp || c.title)) + '</b><i>' + esc(X("Chapitre", "Chapter", "Bab")) + ' ' + c.n + '</i></div>').join("") + '</div>';
  const done = scenes().filter(isDone);
  h += done.length ? '<ol class="adv-journal">' + done.map(s => { const e = s.beats.find(b => b.k === "end") || {}; return '<li><span class="adv-jv">' + vig(s.vig, "") + '</span><div><span class="eyebrow">' + esc(nar(s.day) + " · " + nar(s.place)) + ' · <span class="tag">' + esc(X("aventure", "story", "cerita")) + '</span></span><h3>' + esc(nar(s.title)) + '</h3><p>« ' + esc(nar(e.journal)) + ' »</p><button class="linkbtn small" data-act="av-replay" data-id="' + esc(s.id) + '">' + esc(X("Rejouer la scène", "Replay the scene", "Main lagi")) + '</button></div></li>'; }).join("") + '</ol>'
    : '<p class="muted">' + esc(X("Le journal est vide : joue la première scène.", "The journal is empty: play the first scene.", "Jurnal masih kosong: mainkan adegan pertama.")) + '</p>';
  h += '<h2>' + esc(X("Souvenirs", "Keepsakes", "Kenang-kenangan")) + '</h2>' + (its.length ? its.map(itemCard).join("") : '<p class="small muted">' + esc(X("Les objets gagnés dans l'aventure se rangent ici.", "Items earned in the story are kept here.", "Barang dari cerita disimpan di sini.")) + '</p>');
  $("#app").innerHTML = h + '</div></div>';
};
/* pour les tests automatiques : la bonne réponse attendue à l'écran courant (jamais affichée) */
g.KBADV.peek = function () {
  const s = K.ROUTE && K.ROUTE.v === "adv" ? sceneById(K.ROUTE.id) : null; if (!s) return null;
  const x = ST(s), b = s.beats[x.b];
  if (b.k === "check") return beatDone(s, b, x) ? null : { t: "pick", k: b.ok };
  if (b.k === "drill") { const qs = drillQs(s, b), i = Math.min(x.n, qs.length - 1), q = qs[i], st = x.q["d" + b.j + "." + i]; if (!q || (st && st.ok)) return null;
    const y = (q[4] || {}).y || ""; if (y === "T" || y === "X") return { t: "type", v: q[4].a[0] }; if (y === "R") return { t: "build", w: q[1][0].split(/\s+/) }; return { t: "kbxpick", k: q[2] }; }
  if (b.k === "seq") { const sq = SQ(b.id), step = SQSTEPS[Math.min(x.n, 5)];
    if (step === "sit") return sqResolved(sqState(x, b.j, "A")) ? null : { t: "sqpick", k: sq.A.a, wrong: sq.A.a === 0 ? 1 : 0 };
    if (step === "B" || step === "D") return sqResolved(sqState(x, b.j, step)) ? null : { t: "sqtype", v: sqAccepted(sq[step])[0] };
    if (step === "C") { if (sqResolved(sqState(x, b.j, "C"))) return null; const want = sqAccepted(sq.C)[0]; const used = [], ks = []; sq.C.blocks.map((bl, k) => [bl, k]).sort((u, v) => want.indexOf(u[0]) - want.indexOf(v[0])).forEach(z => ks.push(z[1])); return { t: "sqbuild", k: ks }; }
    return null; }
  if (b.k === "mission") { const L = misLines(s, b, x); if (x.n >= L.length) return null; return { t: "mission", n: x.n, v: L[x.n].model }; }
  if (b.k === "talk") { const nd = b.nodes[x.n], r = x.q[b.j + "." + x.n]; if (!nd || (r && r.ok)) return null;
    if (nd.opts) return { t: "pick", k: nd.opts.findIndex(o => o.ok === 1 || o.ok === true), wrong: nd.opts.findIndex(o => !o.ok) };
    if (nd.type) return { t: "type", v: typeQ(nd)[4].a[0] }; }
  return null;
};
/* fusion de deux copies du profil (cet appareil et le compte) : on garde l'union de ce qui a été vécu */
g.advMerge = function (m, o) {
  if (!o || !o.adv) return; if (!m.adv) { m.adv = JSON.parse(JSON.stringify(o.adv)); return; }
  const x = m.adv, y = o.adv;
  ["done", "flags", "met", "friends", "items", "stamps", "xp", "dict", "sqx", "mis"].forEach(k => { x[k] = Object.assign({}, y[k] || {}, x[k] || {}); });
  x.msgs = x.msgs || []; (y.msgs || []).forEach(z => { if (!x.msgs.some(w => w.id === z.id)) x.msgs.push(z); });
  x.log = x.log || []; (y.log || []).forEach(z => { if (!x.log.some(w => w.s === z.s)) x.log.push(z); });
  x.pos = Object.assign({}, y.pos || {}, x.pos || {});
};

};
})(window);
