/* Kita Belajar — Mon carnet : Journal, Rencontres, Phrases, Objets, Personnage (route #me, #me/page/<scène>, #me/amis/<personnage>…).
   Le Carnet ne crée rien : il lit ce qui a été vécu (P.adv, engine/aventure.js) et les pages écrites dans aventures/<langue>/carnet.js.
   Ce qu'il enregistre, par profil et par langue apprise :
   P.adv.album[scène] = { note, nt: date de la note, free, hint, fixed: nombre de réussites, last, lt: date du dernier essai }
   P.adv.fav[clé] = { on, t } (clé « p:scène » ou « w:mot »). Une variante réussie ne modifie jamais la page d'origine. */
(function (g) {
"use strict";
const T = () => g.KBADV.kit;
let EX = null, Q = "", HIDE = false, SHOWN = {}, NOTE = {}, OK = "", ASK = "";
const arrow = " →";

/* ---------- données ---------- */
function album(id) { const a = T().A(); return a.album[id] || {}; }
function alb(id) { const a = T().A(); return a.album[id] || (a.album[id] = {}); }
const isFav = k => !!(T().A().fav[k] || {}).on;
/* pages écrites, dans l'ordre de l'histoire : le prologue s'il a été joué, puis les scènes terminées */
function pages() {
  const k = T(), out = [], p = k.cd().prologue;
  if (p && k.proDone()) out.push(page(p.id));
  k.scenes().forEach(s => { if (k.isDone(s)) out.push(page(s.id)); });
  return out;
}
function page(id) {
  const k = T(), pg = k.pageOf(id) || {}, pro = k.cd().prologue;
  if (pro && pro.id === id) return { id, pro: 1, title: pro.title, place: pro.place, day: pro.day, journal: pro.journal, npc: pro.npc, people: [pro.npc], theme: "depart", s: pro.opts[pro.ok], tr: pro.tr, point: pro.point, rule: pro.why, lesson: pro.lesson, v: pro.v, items: [], ch: null };
  const s = k.sceneById(id); if (!s) return null;
  const e = s.beats.find(b => b.k === "end") || {}, alt = (pg.alt || []).find(y => k.flag(y.if)) || pg;
  return { id, sc: s, title: s.title, place: s.place, day: s.day, journal: e.journal || s.teaser, npc: pg.npc || (s.npcs || [])[0], people: s.npcs || [], theme: pg.theme || "home", s: alt.s || (s.key || {}).s, tr: alt.tr || (s.key || {}).tr, point: pg.point || s.teaser, rule: pg.rule, lesson: k.usefulLesson(s), v: pg.v, items: e.items || [], ch: s.ch };
}
/* fusion de deux appareils : la note la plus récente l'emporte (une note effacée le reste), les réussites se gardent */
g.carnetMerge = function (x, y) {
  g.proMerge(x, y); x.album = x.album || {}; x.fav = x.fav || {};
  Object.keys(y.album || {}).forEach(id => { const b = y.album[id], a = x.album[id]; if (!a) { x.album[id] = b; return; }
    if ((b.nt || 0) > (a.nt || 0)) { a.nt = b.nt; if (b.note) a.note = b.note; else delete a.note; }
    ["free", "hint", "fixed"].forEach(f => { if (b[f]) a[f] = Math.max(a[f] || 0, b[f]); }); if ((b.lt || 0) > (a.lt || 0)) { a.lt = b.lt; a.last = b.last; } });
  Object.keys(y.fav || {}).forEach(k => { if (!x.fav[k] || (y.fav[k].t || 0) > (x.fav[k].t || 0)) x.fav[k] = y.fav[k]; });
};

/* ---------- briques ---------- */
const go = (to, label, cls, ic) => '<button class="' + (cls || "linkbtn small") + '" data-act="cn-go" data-to="' + T().K.esc(to) + '">' + (ic ? T().K.ik(ic) + " " : "") + T().K.esc(label) + "</button>";
const RES = { free: ["Réussi seul", "Done on your own", "Berhasil sendiri"], hint: ["Réussi avec un indice", "Done with a hint", "Berhasil dengan petunjuk"], fixed: ["Réussi après correction", "Done after a correction", "Berhasil setelah koreksi"] };
function resTag(r) { const { K, nar } = T(); return r ? '<span class="tag cn-res ' + r + '">' + K.ik(r === "free" ? "star" : r === "hint" ? "bulb" : "review") + " " + K.esc(nar(RES[r])) + "</span>" : ""; }
function favBtn(key, label) { const { K, X } = T(), on = isFav(key); return '<button class="cn-ic cn-fav' + (on ? " on" : "") + '" data-act="cn-fav" data-k="' + K.esc(key) + '" aria-pressed="' + on + '" aria-label="' + K.esc((on ? X("Retirer des favoris : ", "Remove from favourites: ", "Hapus dari favorit: ") : X("Garder en favori : ", "Add to favourites: ", "Simpan ke favorit: ")) + label) + '">' + K.ik("star") + "</button>"; }
function phraseBox(p) {
  const k = T(), { K, E, trl, nar } = k, tr = trl(p.tr);
  return '<div class="cn-phrase"><div><span class="eyebrow">' + K.esc(nar(p.point)) + '</span><strong lang="' + K.esc(K.C.lang) + '">' + E(p.s) + "</strong>" + (tr ? "<span>" + K.esc(tr) + "</span>" : "") + '</div><div class="cn-au">' + k.sayBtn(p.s, "me", "cn-ic") + favBtn("p:" + p.id, k.sub(p.s)) + "</div></div>";
}
function art(p, cls) { const k = T(); return g.KBTRAIT({ fr: k.K.C.code === "fr", theme: p.theme, hero: k.fig("me"), ami: p.npc ? k.fig(p.npc) : "", sign: k.sign(p.npc), cls }); }

/* ---------- « Essayer sans aide » : la même structure dans une autre situation ---------- */
function split(v) { const m = /^(.*?)\[(.+?)\](.*)$/.exec(T().sub(v.s)); return { pre: m[1], a: m[2], post: m[3], full: m[1] + m[2] + m[3] }; }
function exHtml(p) {
  const k = T(), { K, X, nar, trl, bubble } = k, v = p.v, x = EX && EX.id === p.id ? EX : null, { esc, ik } = K; if (!v) return "";
  const last = album(p.id).last;
  if (!x) return '<div class="cn-try"><button class="btn primary" data-act="cn-try" data-id="' + esc(p.id) + '">' + ik("speak") + " " + esc(X("Essayer sans aide", "Try without help", "Coba tanpa bantuan")) + "</button>" + resTag(last) + "</div>";
  const who = v.npc || p.npc, f = split(v), them = (s, tr) => bubble(who, s, trl(tr)).replace(/(<span class="adv-who">)[^<]*/, (m, a) => (v.who ? a + esc(nar(v.who)) : m)).replace(/<span class="adv-av"[\s\S]*?<\/svg><\/span>/, m => (v.who ? '<span class="adv-av cn-anon" aria-hidden="true">' + ik("user") + "</span>" : m));
  let h = '<section class="cn-ex" id="cnex" aria-label="' + esc(X("Une autre situation", "Another situation", "Situasi lain")) + '"><div class="row between"><span class="eyebrow">' + esc(X("Une autre situation", "Another situation", "Situasi lain")) + '</span><button class="linkbtn small" data-act="cn-tryx">' + esc(X("Fermer", "Close", "Tutup")) + '</button></div><p class="cn-ask">' + esc(nar(v.ask)) + "</p>";
  if (!x.ok) {
    h += '<form class="cn-form" onsubmit="return false"><span class="cn-line" lang="' + esc(K.C.lang) + '">' + (f.pre ? "<span>" + esc(f.pre) + "</span>" : "") + '<input class="input cnin" id="cnin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="80" size="' + Math.max(8, f.a.length + 3) + '" lang="' + esc(K.C.lang) + '" value="' + esc(x.v || "") + '" aria-label="' + esc(X("Le mot qui manque", "The missing word", "Kata yang hilang")) + '">' + (f.post ? "<span>" + esc(f.post) + "</span>" : "") + '</span><button class="btn primary" data-act="cn-check">' + esc(X("Répondre", "Answer", "Jawab")) + "</button></form>";
    if (x.err) h += '<div class="fb ko adv-fb pop" role="status">' + esc(X("Pas encore. ", "Not yet. ", "Belum. ") + nar(v.hint)) + "</div>";
    else if (x.hint) h += '<div class="adv-note" role="status">' + ik("bulb") + " " + esc(nar(v.hint)) + "</div>";
    else h += '<button class="linkbtn small" data-act="cn-hint">' + ik("bulb") + " " + esc(X("Un indice", "A hint", "Petunjuk")) + "</button>";
    if (x.err > 1) h += x.sol ? '<p class="small">' + esc(X("Réponse : ", "Answer: ", "Jawaban: ")) + '<b lang="' + esc(K.C.lang) + '">' + esc(f.full) + "</b> " + esc(X("Écris le mot manquant pour continuer.", "Type the missing word to continue.", "Tulis kata yang hilang untuk melanjutkan.")) + "</p>" : '<button class="linkbtn small" data-act="cn-sol">' + esc(X("Voir la réponse", "See the answer", "Lihat jawaban")) + "</button>";
  } else {
    h += bubble("me", x.said || f.full, "") + (x.acc ? '<p class="small">' + esc(X("Attention aux accents : ", "Watch the accents: ", "Perhatikan aksennya: ")) + '<b lang="' + esc(K.C.lang) + '">' + esc(f.full) + "</b></p>" : "") + them(v.re.s, v.re.tr);
    if (v.more) h += x.m == null ? '<div class="opts adv-opts">' + v.more.map((o, i) => '<button class="opt" data-act="cn-more" data-i="' + i + '"><b lang="' + esc(K.C.lang) + '">' + k.E(o.s) + "</b>" + (trl(o.tr) ? '<span class="adv-tr">' + esc(trl(o.tr)) + "</span>" : "") + "</button>").join("") + "</div>" : bubble("me", v.more[x.m].s, trl(v.more[x.m].tr)) + them(v.more[x.m].re.s, v.more[x.m].re.tr);
    h += '<div class="cn-done" role="status">' + resTag(x.res) + '<span class="small muted">' + esc(X("Ton souvenir, lui, n'a pas changé.", "Your original memory hasn't changed.", "Kenangan aslimu tidak berubah.")) + '</span><button class="btn sm" data-act="cn-try" data-id="' + esc(p.id) + '">' + esc(X("Recommencer", "Try again", "Ulangi")) + "</button></div>";
  }
  return h + "</section>";
}
function check(v) {
  const k = T(), x = EX, p = page(x.id), f = split(p.v), t = String(v || "").trim(); if (!t || x.ok) return; x.v = t;
  let r = g.KBX.match(t, [f.a]), said = f.full; if (!r.ok) { r = g.KBX.match(t, [f.full].concat((p.v.also || []).map(k.sub))); if (r.ok && !g.KBX.match(t, [f.full]).ok) said = t; }
  if (!r.ok) { x.err = (x.err || 0) + 1; k.K.fx(false); return; }
  x.ok = true; x.acc = r.acc; x.said = said; x.res = x.err ? "fixed" : x.hint ? "hint" : "free"; k.K.fx(true);
  const a = alb(x.id); a[x.res] = (a[x.res] || 0) + 1; a.last = x.res; a.lt = Date.now();
  if (k.K.P.advAudio !== false) k.speakSeq([{ k: "me", s: said }].concat(p.v.who ? [] : [{ k: p.v.npc || p.npc, s: p.v.re.s }]));
}

/* ---------- Journal ---------- */
function noteHtml(p) {
  const { K, X } = T(), { esc, ik } = K, a = album(p.id), d = NOTE[p.id] != null ? NOTE[p.id] : a.note || "";
  return '<details class="cn-d cn-note"' + (a.note || NOTE[p.id] != null ? " open" : "") + "><summary>" + ik("pencil") + " " + esc(a.note ? X("Ma note", "My note", "Catatanku") : X("Écrire une note", "Write a note", "Tulis catatan")) + '</summary><textarea class="input" id="cnnote" data-id="' + esc(p.id) + '" maxlength="600" rows="3" aria-label="' + esc(X("Ma note", "My note", "Catatanku")) + '">' + esc(d) + '</textarea><div class="row"><button class="btn sm" data-act="cn-note" data-id="' + esc(p.id) + '">' + esc(X("Enregistrer", "Save", "Simpan")) + "</button>" +
    (a.note ? '<button class="linkbtn small" data-act="cn-notex" data-id="' + esc(p.id) + '">' + esc(ASK === p.id ? X("Confirmer l'effacement", "Confirm deletion", "Konfirmasi penghapusan") : X("Effacer", "Delete", "Hapus")) + "</button>" : "") + (OK === p.id ? '<span class="small muted" role="status">' + esc(X("Note enregistrée", "Note saved", "Catatan tersimpan")) + "</span>" : "") + "</div></details>";
}
function journal(id) {
  const k = T(), { K, X, nar, who, fig } = k, { esc, ik } = K, all = pages();
  if (!all.length) return empty(X("Ta première page", "Your first page", "Halaman pertamamu"), X("Joue un premier échange : tu retrouveras ici ce que tu as dit, à qui, et la règle qui l'explique.", "Play a first exchange: here you'll find what you said, to whom, and the rule behind it.", "Mainkan percakapan pertama: di sini kamu akan menemukan yang kamu katakan, kepada siapa, dan aturannya.")) + k.lessonMems();
  let i = all.findIndex(p => p.id === id); if (i < 0) { const l = k.lastLived(); i = l ? all.findIndex(p => p.id === l.id) : -1; } if (i < 0) i = all.length - 1;
  const p = all[i], s = p.sc, a = k.A(), hard = s ? (K.P.mist || []).filter(m => m.indexOf("A|" + s.id + "|") === 0).length : 0, talk = s && s.beats.some(b => b.k === "talk"), more = s ? k.memPhrases(s) : "", items = p.items.filter(z => a.items[z] && (k.ITEM[K.C.code] || {})[z]);
  const dir = (j, lab, ic) => '<button class="cn-dir" data-act="cn-go" data-to="' + (all[j] ? "page/" + esc(all[j].id) : "") + '"' + (all[j] ? "" : " disabled") + ' aria-label="' + esc(lab) + '">' + ic + "</button>";
  let h = '<div class="cn-grid"><article class="cn-paper cn-page" data-page="' + esc(p.id) + '"><div class="cn-pic">' + art(p) + '<span class="cn-place">' + ik("pin") + " " + esc(nar(p.place)) + '</span></div><div class="cn-pad"><div class="row between cn-pg"><span class="eyebrow">' + esc(nar(p.day)) + '</span><span class="cn-pager"' + (all.length < 2 ? " hidden" : "") + '>' + dir(i - 1, X("Page précédente", "Previous page", "Halaman sebelumnya"), "←") + '<span class="small muted">' + esc(X("Page ", "Page ", "Halaman ") + (i + 1) + X(" sur ", " of ", " dari ") + all.length) + "</span>" + dir(i + 1, X("Page suivante", "Next page", "Halaman berikutnya"), "→") + "</span></div>" +
    "<h2>" + esc(nar(p.title)) + "</h2>" + (s && a.solo[s.id] ? '<span class="tag adv-ms">' + ik("star") + " " + esc(X("Scène réussie sans aide", "Scene done without help", "Adegan berhasil tanpa bantuan")) + "</span>" : "") + '<p class="cn-entry">' + esc(nar(p.journal)) + "</p>" + phraseBox(p) + exHtml(p) +
    '<details class="cn-d"><summary>' + ik("bulb") + " " + esc(X("Comment ça marche ?", "How does it work?", "Bagaimana aturannya?")) + "</summary><p>" + esc(nar(p.rule)) + "</p></details>" +
    '<div class="cn-acts">' + (p.lesson ? '<button class="btn sm" data-act="av-lesson" data-id="' + esc(p.lesson) + '">' + ik("book") + " " + esc(X("Voir la leçon", "See the lesson", "Lihat pelajaran")) + "</button>" : "") +
      (s ? '<button class="btn sm" data-act="av-replay" data-id="' + esc(s.id) + '">' + esc(X("Rejouer la scène", "Replay the scene", "Mainkan lagi")) + "</button>" + (talk ? '<button class="btn sm" data-act="av-solo" data-id="' + esc(s.id) + '">' + esc(X("Refaire la scène sans aide", "Redo the scene without help", "Ulangi adegan tanpa bantuan")) + "</button>" : "") : '<button class="btn sm" data-act="pro-replay">' + esc(X("Rejouer l'échange", "Replay the exchange", "Mainkan lagi")) + "</button>") + "</div>" +
    (hard ? '<p class="small adv-mh">' + ik("review") + " " + esc(hard > 1 ? X(hard + " points de cette scène restent à revoir.", hard + " points from this scene are waiting for review.", hard + " bagian dari adegan ini perlu diulang.") : X("Un point de cette scène reste à revoir.", "One point from this scene is waiting for review.", "Satu bagian dari adegan ini perlu diulang.")) + ' <button class="linkbtn small" data-act="tab" data-v="review">' + esc(X("Le revoir", "Review it", "Ulangi")) + "</button></p>" : "") +
    (more ? '<details class="cn-d"><summary>' + ik("speak") + " " + esc(X("Les autres phrases de la scène", "Other phrases from the scene", "Kalimat lain dari adegan ini")) + "</summary>" + more + "</details>" : "") +
    '<div class="cn-with">' + p.people.map(z => '<button class="cn-chip" data-act="cn-go" data-to="amis/' + esc(z) + '"><span class="adv-av" aria-hidden="true">' + fig(z) + "</span>" + esc(who(z)) + "</button>").join("") + items.map(z => '<button class="cn-chip" data-act="cn-go" data-to="objets/' + esc(z) + '"><span class="adv-ic">' + ik(k.ITEM[K.C.code][z].ic || "star") + "</span>" + esc(nar(k.ITEM[K.C.code][z].n)) + "</button>").join("") + "</div>" + noteHtml(p) + "</div></article>";
  h += '<aside class="cn-side"><h2>' + esc(X("Au fil du voyage", "Along the way", "Sepanjang perjalanan")) + "</h2>" + nextCard();
  let ch = 0; all.slice().reverse().forEach(q => { const c = q.ch ? q.ch.n : -1; if (c !== ch) { ch = c; h += '<p class="cn-ch">' + esc(q.ch ? X("Chapitre ", "Chapter ", "Bab ") + q.ch.n + " · " + nar(q.ch.title) : X("Avant le départ", "Before you leave", "Sebelum berangkat")) + "</p>"; }
    h += '<button class="cn-ev' + (q === p ? " on" : "") + '" data-act="cn-go" data-to="page/' + esc(q.id) + '"' + (q === p ? ' aria-current="page"' : "") + '><span class="cn-mk" aria-hidden="true">' + ik(q.items[0] && (k.ITEM[K.C.code][q.items[0]] || {}).ic || (q.pro ? "mail" : "pin")) + "</span><span><b>" + esc(nar(q.title)) + '</b><span class="small muted">' + esc(nar(q.day)) + "</span></span></button>"; });
  h += "</aside></div>";
  const lm = k.lessonMems(); return h + (lm ? '<details class="cn-d cn-lm"><summary>' + ik("book") + " " + esc(X("Ce que l'histoire raconte dans tes leçons", "The story told in your lessons", "Cerita di dalam pelajaranmu")) + "</summary>" + lm + "</details>" : "") +
    '<p class="small muted">' + esc(X("Ce carnet raconte l'aventure. Tes vrais voyages se notent dans « Lieux visités », depuis Mes progrès.", "This notebook tells the story. Your real trips go in “Places visited”, from My progress.", "Buku ini menceritakan petualangan. Perjalanan nyatamu dicatat di « Tempat yang dikunjungi », dari Kemajuanku.")) + "</p>";
}
/* prochaine scène, ou la leçon qui la précède */
function nextCard() {
  const k = T(), { K, X, nar } = k, cur = k.current(); if (!cur) return "";
  const w = !k.ready(cur);
  return '<div class="cn-next"><span class="eyebrow">' + K.esc(X("La prochaine scène", "The next scene", "Adegan berikutnya")) + "</span><b>" + K.esc(nar(cur.title)) + '</b><span class="small muted">' + K.ik("pin") + " " + K.esc(nar(cur.place)) + "</span>" + (w ? '<span class="small">' + K.esc(X("Après la leçon « ", "After the lesson “", "Setelah pelajaran « ") + K.lessonTitle(cur.from) + X(" »", "”", " »")) + "</span>" : "") +
    '<button class="btn sm" data-act="' + (w ? 'open" data-id="' + K.esc(cur.from) : 'av-open" data-id="' + K.esc(cur.id)) + '">' + K.esc(w ? X("Ouvrir la leçon", "Open the lesson", "Buka pelajaran") : X("Continuer l'aventure", "Continue the story", "Lanjutkan cerita")) + "</button></div>";
}
function empty(t, d) {
  const k = T(), { K, X } = k, cur = k.current(), p = k.cd().prologue, first = p && !k.proDone();
  return '<section class="cn-paper cn-empty">' + g.KBTRAIT({ fr: K.C.code === "fr", theme: "avatar", hero: k.fig("me") }) + '<div class="cn-pad"><h2>' + K.esc(t) + "</h2><p>" + K.esc(d) + '</p><div class="row">' + (first ? '<button class="btn primary" data-act="pro-first">' + K.esc(X("Jouer le premier échange", "Play the first exchange", "Mainkan percakapan pertama")) + "</button>" : cur ? '<button class="btn primary" data-act="av-open" data-id="' + K.esc(cur.id) + '">' + K.esc(k.nar(cur.title)) + "</button>" : "") + "</div></div></section>";
}

/* ---------- Rencontres ---------- */
function friends(sel) {
  const k = T(), { K, X, nar, trl, who, fig, E } = k, { esc, ik } = K, a = k.A(), p0 = k.cd().prologue, seen = new Set(pages().flatMap(p => p.people));
  const list = [...new Set(k.friendsList().concat([...seen]))].filter(z => (k.NPC[K.C.code] || {})[z]);
  if (!list.length) return empty(X("Personne pour l'instant", "Nobody yet", "Belum ada siapa-siapa"), X("Les personnes à qui tu parles dans l'aventure se retrouvent ici, avec leurs messages.", "The people you talk to in the story appear here, with their messages.", "Orang yang kamu ajak bicara dalam cerita muncul di sini, beserta pesan mereka."));
  const z = list.includes(sel) ? sel : list[0], N = k.npc(z), sc = pages().filter(p => p.people.includes(z)), mem = (N.mem || []).filter(y => k.flag(y.if)), ms = a.msgs.filter(m => (k.MSG[K.C.code][m.id] || {}).from === z);
  if (p0 && p0.npc === z && k.proDone()) mem.unshift({ t: K.C.code === "id" ? ["Elle sait que tu as su la saluer le matin, dès son premier message.", "She knows you greeted her correctly in the morning, from her very first message.", "Dia tahu kamu bisa menyapanya pada pagi hari sejak pesan pertama."] : ["Elle sait que tu as su lui dire bonjour dès son premier message.", "She knows you said bonjour to her from her very first message.", "Dia tahu kamu bisa mengucapkan bonjour sejak pesan pertamanya."] });
  return '<div class="cn-grid cn-am"><nav class="cn-people" aria-label="' + esc(X("Personnages", "Characters", "Tokoh")) + '">' + list.map(y => '<button class="cn-ev' + (y === z ? " on" : "") + '" data-act="cn-go" data-to="amis/' + esc(y) + '"' + (y === z ? ' aria-current="page"' : "") + '><span class="adv-av" aria-hidden="true">' + fig(y) + "</span><span><b>" + esc(who(y)) + '</b><span class="small muted">' + esc(nar(k.npc(y).role)) + "</span></span>" + (a.msgs.some(m => !m.r && (k.MSG[K.C.code][m.id] || {}).from === y) ? '<i class="adv-dot" role="img" aria-label="' + esc(X("Nouveau message", "New message", "Pesan baru")) + '"></i>' : "") + "</button>").join("") + "</nav>" +
    '<article class="cn-paper cn-pad adv-fcard" data-npc="' + esc(z) + '"><div class="adv-fhead"><span class="adv-mfig">' + fig(z, "big") + '</span><div><span class="eyebrow">' + esc(nar(N.role)) + "</span><h2>" + esc(who(z)) + "</h2><p>" + esc(nar(N.bio)) + "</p>" + (N.likes ? '<div class="adv-chips">' + N.likes.map(l => '<span class="tag">' + esc(nar(l)) + "</span>").join("") + "</div>" : "") + "</div></div>" +
    (N.says ? '<p class="adv-says"><b lang="' + esc(K.C.lang) + '">« ' + E(N.says.s) + ' »</b> <span class="small muted">' + esc(trl(N.says.tr)) + "</span> " + k.sayBtn(N.says.s, z) + "</p>" : "") +
    (mem.length ? "<h3>" + esc(X("Ce que cette personne sait de toi", "What this person knows about you", "Yang diketahui orang ini tentangmu")) + '</h3><ul class="adv-mem">' + mem.map(y => "<li>" + ik("star") + " " + esc(nar(y.t)) + "</li>").join("") + "</ul>" : "") +
    (ms.length ? "<h3>" + esc(X("Messages", "Messages", "Pesan")) + "</h3>" + ms.map(m => '<button class="adv-mrow' + (m.r ? "" : " new") + '" data-act="av-msg" data-id="' + esc(m.id) + '"><span class="adv-ic">' + ik("mail") + '</span><span class="t"><span lang="' + esc(K.C.lang) + '">' + E(k.MSG[K.C.code][m.id].s) + '</span><span class="small muted">' + esc(m.rep != null ? X("Tu as répondu", "You replied", "Sudah dibalas") : k.MSG[K.C.code][m.id].reply ? X("Répondre", "Reply", "Balas") : X("Lire", "Read", "Baca")) + "</span></span>" + (m.r ? "" : '<i class="adv-dot"></i>') + "</button>").join("") : "") +
    "<h3>" + esc(X("Vos moments ensemble", "Your moments together", "Momen kalian bersama")) + '</h3><div class="cn-list">' + (sc.length ? sc.map(p => '<button class="hrow" data-act="cn-go" data-to="page/' + esc(p.id) + '"><span class="ico">' + ik("pin") + '</span><span class="t"><b>' + esc(nar(p.title)) + '</b><span class="small muted">' + esc(nar(p.place)) + '</span></span><span class="go">›</span></button>').join("") : '<p class="small muted">—</p>') + "</div></article></div>";
}

/* ---------- Phrases ---------- */
const norm = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’ʼ]/g, "'");
function phrList(tab) {
  const k = T(), { K, X, nar, trl, sub, help } = k, { esc, ik } = K, q = norm(Q).trim(), hit = (...t) => !q || t.some(x => norm(x).includes(q));
  const eye = key => '<button class="btn sm cn-rev" data-act="cn-show" data-k="' + esc(key) + '">' + ik("eye") + " " + esc(X("Voir la réponse", "Show the answer", "Lihat jawaban")) + "</button>";
  let h = "";
  if (tab !== "mots") {
    const ps = pages().filter(p => p.s && (tab !== "favoris" || isFav("p:" + p.id)) && hit(sub(p.s), trl(p.tr), nar(p.point), nar(p.title), album(p.id).note));
    h += ps.map(p => { const hid = HIDE && !SHOWN["p:" + p.id], n = album(p.id).note;
      return '<article class="cn-paper cn-pc" data-p="' + esc(p.id) + '"><span class="eyebrow">' + esc(nar(p.point)) + "</span>" + (hid ? '<p class="cn-cue">' + esc(trl(p.tr) || nar((k.pageOf(p.id) || {}).past)) + "</p>" + eye("p:" + p.id) : '<strong lang="' + esc(K.C.lang) + '">' + k.E(p.s) + "</strong>" + (trl(p.tr) ? "<span>" + esc(trl(p.tr)) + "</span>" : "")) +
        (n && q && norm(n).includes(q) ? '<p class="small cn-nt">' + ik("pencil") + " " + esc(n) + "</p>" : "") + '<div class="cn-pf">' + (hid ? "" : k.sayBtn(p.s, "me", "cn-ic")) + favBtn("p:" + p.id, sub(p.s)) + go("page/" + p.id, nar(p.title), "linkbtn small") + '<button class="btn sm" data-act="cn-try" data-id="' + esc(p.id) + '" data-nav="1">' + esc(X("Réessayer ailleurs", "Try elsewhere", "Coba di situasi lain")) + "</button></div>" + resTag(album(p.id).last) + "</article>"; }).join("");
  }
  if (tab !== "toutes" || q) {
    const ws = k.dictRows().filter(w => (tab !== "favoris" || isFav("w:" + w.w)) && hit(w.w, help(w.tr))), by = {}; ws.forEach(e => { const p = k.dictPlace(e) || X("Autres mots", "Other words", "Kata lain"); (by[p] = by[p] || []).push(e); });
    Object.keys(by).forEach(p => { h += '<h2 class="adv-dh">' + ik("pin") + " " + esc(p) + '</h2><div class="cn-words adv-words">' + by[p].map(e => { const key = "w:" + e.w, hid = HIDE && !SHOWN[key];
      return '<div class="cn-w">' + (hid ? '<button class="adv-w" data-act="cn-show" data-k="' + esc(key) + '"><b>?</b><span>' + esc(help(e.tr)) + "</span></button>" : '<button class="adv-w" data-act="av-say" data-t="' + esc(e.w) + '" data-w="other"><b lang="' + esc(K.C.lang) + '">' + esc(e.w) + "</b><span>" + esc(help(e.tr)) + "</span></button>") + favBtn(key, e.w) + "</div>"; }).join("") + "</div>"; });
  }
  return h || '<p class="muted cn-none">' + esc(q ? X("Rien ne correspond à cette recherche.", "Nothing matches this search.", "Tidak ada yang cocok dengan pencarian ini.") : tab === "favoris" ? X("Touche l'étoile d'une phrase ou d'un mot pour le garder ici.", "Tap the star on a phrase or word to keep it here.", "Sentuh bintang pada kalimat atau kata untuk menyimpannya di sini.") : X("Joue une scène : tes phrases et tes mots arriveront ici.", "Play a scene: your phrases and words will appear here.", "Mainkan adegan: kalimat dan katamu akan muncul di sini.")) + "</p>";
}
function phrases(tab) {
  const { K, X } = T(), { esc, ik } = K; tab = ["toutes", "favoris", "mots"].includes(tab) ? tab : "toutes";
  const b = (v, l) => '<button class="' + (v === tab ? "on" : "") + '" data-act="cn-go" data-to="phrases/' + v + '" aria-pressed="' + (v === tab) + '">' + esc(l) + "</button>";
  return '<div class="cn-bar"><label class="cn-srch">' + ik("search") + '<input class="input" type="search" id="cnq" value="' + esc(Q) + '" placeholder="' + esc(X("Chercher un mot ou une note", "Search a word or a note", "Cari kata atau catatan")) + '" aria-label="' + esc(X("Chercher un mot ou une note", "Search a word or a note", "Cari kata atau catatan")) + '"></label><div class="subnav keep cn-f">' + b("toutes", X("Mes phrases", "My phrases", "Kalimatku")) + b("favoris", X("Favoris", "Favourites", "Favorit")) + b("mots", X("Mots", "Words", "Kata")) + '</div><button class="btn sm" data-act="cn-hide" aria-pressed="' + HIDE + '">' + ik(HIDE ? "eye" : "eyeoff") + " " + esc(HIDE ? X("Montrer les réponses", "Show answers", "Tampilkan jawaban") : X("Masquer les réponses", "Hide answers", "Sembunyikan jawaban")) + '</button></div><div id="cnlist" class="cn-pcs" data-tab="' + tab + '">' + phrList(tab) + "</div>";
}

/* ---------- Objets ---------- */
function objects(sel) {
  const k = T(), { K, X, nar } = k, { esc, ik } = K, IT = k.ITEM[K.C.code] || {}, rows = pages().flatMap(p => p.items.filter(z => IT[z] && k.A().items[z]).map(z => ({ z, p })));
  if (!rows.length) return empty(X("Aucun souvenir pour l'instant", "No keepsakes yet", "Belum ada kenang-kenangan"), X("Chaque objet gardé en chemin te ramènera à sa scène.", "Every object you keep will take you back to its scene.", "Setiap barang yang kamu simpan akan membawamu kembali ke adegannya."));
  return '<div class="cn-objs">' + rows.map(({ z, p }) => '<article class="cn-paper cn-obj' + (z === sel ? " on" : "") + '" id="obj-' + esc(z) + '"><span class="cn-oic" aria-hidden="true">' + ik(IT[z].ic || "star") + "</span><h2>" + esc(nar(IT[z].n)) + "</h2><p>" + esc(nar(IT[z].d)) + '</p><p class="small muted">' + ik("pin") + " " + esc(nar(p.title) + " · " + nar(p.place)) + '</p><div class="row">' + go("page/" + p.id, X("Relire la scène", "Read the scene", "Baca adegannya"), "btn sm") + '<button class="linkbtn small" data-act="cn-try" data-nav="1" data-id="' + esc(p.id) + '">' + esc(X("Refaire son exercice", "Redo its exercise", "Ulangi latihannya")) + "</button></div>" + resTag(album(p.id).last) + "</article>").join("") + "</div>";
}

/* ---------- Personnage ---------- */
function person() {
  const k = T(), { K, X, nar, who } = k, { esc, ik } = K, l = k.lastLived(), p = l && page(l.id), fr = K.C.code === "fr", cur = k.current();
  return '<div class="cn-grid cn-perso"><section class="cn-paper cn-hero"><div class="cn-pic">' + g.KBTRAIT({ fr, theme: "avatar", hero: k.fig("me") }) + '</div><div class="cn-pad"><span class="eyebrow">' + esc(X("Le personnage que tu incarnes", "The character you play", "Tokoh yang kamu perankan")) + "</span><h2>" + esc(who("me")) + "</h2><p>" + esc(nar(k.cd().bio) || (fr ? X("Parti{|e} de Yogyakarta pour étudier en France.", "Left Yogyakarta to study in France.", "Berangkat dari Yogyakarta untuk kuliah di Prancis.") : X("Parti de Lyon pour vivre quelques mois en Indonésie.", "Left Lyon to live in Indonesia for a few months.", "Berangkat dari Lyon untuk tinggal beberapa bulan di Indonesia.")).replace("{|e}", k.sub("{|e}"))) + '</p><button class="btn" data-act="heroopen">' + ik("pencil") + " " + esc(X("Personnaliser", "Customise", "Ubah penampilan")) + "</button></div></section>" +
    '<div class="cn-col"><section class="cn-paper cn-pad"><span class="eyebrow">' + esc(X("Le dernier échange", "The latest exchange", "Percakapan terakhir")) + "</span>" + (p ? "<h2>" + esc(nar(p.title)) + "</h2>" + phraseBox(p) + go("page/" + p.id, X("Relire cette page", "Read this page", "Baca halaman ini"), "btn sm") : '<p class="muted">' + esc(X("Pas encore d'échange.", "No exchange yet.", "Belum ada percakapan.")) + "</p>") + "</section>" +
    '<section class="cn-paper cn-pad"><span class="eyebrow">' + esc(X("La suite du voyage", "What's next", "Lanjutan perjalanan")) + "</span>" + (cur ? "<h2>" + esc(nar(cur.title)) + '</h2><p class="small muted">' + ik("pin") + " " + esc(nar(cur.place)) + "</p>" : "") + '<button class="btn primary" data-act="tab" data-v="home">' + esc(X("Reprendre mon voyage", "Resume my journey", "Lanjutkan perjalananku")) + "</button></section></div></div>";
}

/* ---------- écran ---------- */
g.carnetView = function () {
  const k = T(), { K, X } = k, { esc, ik, $ } = K, r = String(K.ROUTE.id || "").split("/"), tab = ["amis", "phrases", "objets", "perso"].includes(r[0]) ? r[0] : "page"; k.decor();
  const b = (v, l, ic, cls) => '<button class="cn-t' + (tab === v ? " on" : "") + (cls ? " " + cls : "") + '" data-act="cn-go" data-to="' + (v === "page" ? "" : v) + '"' + (tab === v ? ' aria-current="page"' : "") + ">" + ik(ic) + "<span>" + esc(l) + "</span></button>";
  $("#app").innerHTML = '<div class="cn notr" data-tab="' + tab + '"><header class="cn-head"><h1>' + esc(X("Mon carnet", "My notebook", "Bukuku")) + '</h1><button class="linkbtn" data-act="tab" data-v="bilan">' + ik("chart") + " " + esc(X("Mes progrès", "My progress", "Kemajuanku")) + arrow + '</button></header><nav class="cn-tabs" aria-label="' + esc(X("Rubriques du carnet", "Notebook sections", "Bagian buku")) + '">' +
    b("page", X("Journal", "Journal", "Jurnal"), "book") + b("amis", X("Rencontres", "People", "Teman"), "friends") + b("phrases", X("Phrases", "Phrases", "Kalimat"), "speak") + b("objets", X("Objets", "Keepsakes", "Barang"), "star") + b("perso", X("Personnage", "Character", "Tokoh"), "user", "cn-last") + "</nav>" +
    (tab === "amis" ? friends(r[1]) : tab === "phrases" ? phrases(r[1]) : tab === "objets" ? objects(r[1]) : tab === "perso" ? person() : journal(r[1])) + "</div>" + k.msgSheet();
  const on = document.querySelector(".cn-tabs .on"), nav = on && on.parentNode; if (nav && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = Math.max(0, on.offsetLeft - nav.offsetLeft - 20);
  if (tab === "objets" && r[1]) { const o = document.getElementById("obj-" + r[1]); if (o) o.scrollIntoView({ block: "nearest" }); }
};
/* ce qui n'est pas enregistré disparaît quand on change d'écran */
g.carnetLeave = function () { EX = null; OK = ""; ASK = ""; SHOWN = {}; };
function redraw(focus) { g.carnetView(); const f = focus && document.querySelector(focus); if (f) try { f.focus({ preventScroll: focus !== "#cnin" }); } catch (e) { } }
function act(e) {
  const k = g.KBADV && T(); if (!k || !k.K.P || !k.K.C) return;
  const el = e.target.closest('[data-act^="cn-"],[data-act="pro-first"]'); if (!el) return;
  e.stopPropagation(); e.preventDefault(); const { K } = k, a = el.dataset.act, id = el.dataset.id;
  switch (a) {
    case "pro-first": { const p = k.A().pro; if (p) { p.st = "open"; p.n = 0; p.tried = []; delete p.hint; } else k.A().pro = { st: "open", n: 0 }; K.save(); K.go("debut"); return; }
    case "cn-go": K.go({ v: "me", id: el.dataset.to }); return;
    case "cn-try": EX = null; if (el.dataset.nav || !document.querySelector('.cn-page[data-page="' + id + '"]')) K.go({ v: "me", id: "page/" + id }); EX = { id }; redraw("#cnin"); { const s = document.getElementById("cnex"); if (s) s.scrollIntoView({ block: "center" }); } return;
    case "cn-tryx": EX = null; redraw('[data-act="cn-try"]'); return;
    case "cn-hint": EX.hint = 1; EX.v = (document.getElementById("cnin") || {}).value || ""; redraw("#cnin"); return;
    case "cn-sol": EX.sol = 1; redraw("#cnin"); return;
    case "cn-check": check((document.getElementById("cnin") || {}).value); K.save(); redraw(EX && EX.ok ? '.cn-ex .opt, .cn-done .btn' : "#cnin"); return;
    case "cn-more": { EX.m = +el.dataset.i; const p = page(EX.id), o = p.v.more[EX.m]; if (K.P.advAudio !== false) k.speakSeq([{ k: "me", s: o.s }, { k: p.v.npc || p.npc, s: o.re.s }]); redraw(".cn-done .btn"); return; }
    case "cn-note": { const t = document.getElementById("cnnote"), v = (t ? t.value : "").trim(), b = alb(id); b.nt = Date.now(); if (v) b.note = v; else delete b.note; delete NOTE[id]; OK = v ? id : ""; ASK = ""; K.save(); redraw("#cnnote"); return; }
    case "cn-notex": if (ASK !== id) { ASK = id; redraw('[data-act="cn-notex"]'); return; } { const b = alb(id); b.nt = Date.now(); delete b.note; delete NOTE[id]; ASK = ""; OK = ""; K.save(); redraw(".cn-note summary"); } return;
    case "cn-fav": { const f = k.A().fav, key = el.dataset.k; f[key] = { on: !isFav(key), t: Date.now() }; K.save(); redraw('[data-act="cn-fav"][data-k="' + CSS.escape(key) + '"]'); return; }
    case "cn-hide": HIDE = !HIDE; SHOWN = {}; redraw('[data-act="cn-hide"]'); return;
    case "cn-show": SHOWN[el.dataset.k] = 1; redraw('.cn-pc[data-p="' + el.dataset.k.slice(2) + '"] .cn-ic'); return;
  }
}
document.addEventListener("click", act, true);
document.addEventListener("input", e => {
  if (e.target.id === "cnq") { Q = e.target.value; const l = document.getElementById("cnlist"); if (l) l.innerHTML = phrList(l.dataset.tab); }
  else if (e.target.id === "cnnote") { NOTE[e.target.dataset.id] = e.target.value; OK = ""; }
}, true);
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "cnin") { e.preventDefault(); const b = document.querySelector('[data-act="cn-check"]'); if (b) b.click(); }
  else if (e.key === "Escape" && EX && document.getElementById("cnex")) { EX = null; redraw('[data-act="cn-try"]'); }
}, true);
/* pour les tests automatiques : la réponse attendue (jamais affichée) */
g.KBCARNET = { answer: id => { const p = page(id); return p && p.v ? split(p.v) : null; }, pages };
})(window);
