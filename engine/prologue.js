/* Kita Belajar — le premier échange (route #debut), juste après le choix de la langue apprise.
   Moins d'une minute : destination, personnage, un message, une décision. Données : aventures/<langue>/carnet.js (prologue).
   État : P.adv.pro = { st: "open" | "done" | "skip", n: écran, tries, hint, t }. Il n'existe pas sur les anciens profils : ils ne voient
   donc jamais cet écran d'eux-mêmes. Ni XP ni leçon validée : seul un mot est ajouté aux mots rencontrés.
   Une relecture (depuis le Carnet) ne réécrit pas ce qui a été vécu. */
(function (g) {
"use strict";
const T = () => g.KBADV.kit;
let RE = null; /* relecture en cours : { n, tried, hint, ok } ; jamais enregistrée */
/* nouveau profil : le prologue est à jouer */
g.proStart = function (p) { if (g.KBADV && g.KBADV.CD[p.course]) { p.adv = p.adv || {}; if (!p.adv.pro) p.adv.pro = { st: "open", n: 0, t: Date.now() }; } };
g.proOpen = p => !!(p && p.adv && p.adv.pro && p.adv.pro.st === "open");
/* on a choisi une autre entrée (Programme, niveau, lien direct) : on ne repropose plus le prologue */
g.proSkip = function (p) { if (g.proOpen(p)) { p.adv.pro.st = "skip"; p.adv.pro.t = Date.now(); } };
g.proMerge = function (x, y) { const R = { done: 3, skip: 2, open: 1 }, a = x.pro, b = y.pro; if (b && (!a || (R[b.st] || 0) > (R[a.st] || 0))) x.pro = b; };
function state() { const a = T().A(); if (RE) return RE; if (!a.pro) a.pro = { st: "skip", n: 0 }; return a.pro; }
g.proReplay = function () { RE = { re: 1, n: 1, tried: [], st: "open" }; T().K.go({ v: "debut" }); };
g.proView = function () {
  const k = T(), { K, X, nar, trl, E, fig, who, bubble, sayBtn } = k, { esc, ik, $ } = K, D = k.cd().prologue;
  if (!D) return K.go("home");
  k.decor();
  const s = state(), fr = K.C.code === "fr", done = s.st === "done", n = done ? 2 : s.n ? 1 : 0, name = who(D.npc);
  const art = g.KBTRAIT({ fr, theme: "avatar", hero: fig("me") });
  const msg = '<div class="adv-phone kb-pm"><div class="adv-ph-h"><span class="adv-av" aria-hidden="true">' + fig(D.npc) + '</span><b>' + esc(name) + '</b><span class="small muted">' + esc(nar(D.time)) + '</span></div><div class="adv-ph-m"><b lang="' + esc(K.C.lang) + '">' + E(D.msg.s) + '</b>' +
    ((done || s.hint) && trl(D.msg.tr) ? '<span class="adv-tr">' + esc(trl(D.msg.tr)) + '</span>' : "") + '</div>' + sayBtn(D.msg.s, D.npc, "ph") + '</div>';
  const exits = '<p class="kb-exits"><button class="linkbtn small" data-act="pro-out" data-v="path">' + esc(X("Accéder au programme", "Go to the Programme", "Buka Program")) + '</button><button class="linkbtn small" data-act="pro-out" data-v="start">' + esc(X("Choisir mon niveau", "Choose my level", "Pilih tingkatku")) + '</button></p>';
  let h;
  if (n === 0) h = '<div class="kb-pt"><span class="eyebrow">' + esc(D.from + " → " + D.city) + '</span><h1>' + esc(nar(D.head)) + '</h1><p>' + esc(nar(D.intro)) + '</p><button class="btn primary" id="advgo" data-act="pro-go">' + esc(nar(D.cta)) + '</button></div>';
  else if (n === 1) h = '<div class="kb-pt"><h1 class="kb-ph">' + esc(nar(D.head)) + '</h1>' + msg + '<h2 class="kb-pq">' + esc(nar(D.ask)) + '</h2><div class="opts">' + D.opts.map((o, i) => { const bad = (s.tried || []).includes(i);
      return '<button class="opt' + (bad ? " wrong" : "") + '" data-act="pro-pick" data-k="' + i + '"' + (bad ? " disabled" : "") + '><b lang="' + esc(K.C.lang) + '">' + E(o) + '</b></button>'; }).join("") + '</div>' +
      ((s.tried || []).length ? '<div class="fb ko adv-fb pop" role="status">' + esc(nar(D.miss)) + '</div>' : s.hint ? '<div class="adv-note" role="status">' + ik("bulb") + ' ' + esc(nar(D.hint)) + '</div>' : '<button class="linkbtn small" data-act="pro-hint">' + ik("bulb") + ' ' + esc(X("Un indice", "A hint", "Petunjuk")) + '</button>') + '</div>';
  else {
    const nx = k.sceneById(D.next), seen = nx && k.isDone(nx);
    h = '<div class="kb-pt">' + msg + bubble("me", D.opts[D.ok], trl(D.tr)) + bubble(D.npc, D.re.s, trl(D.re.tr)) + '<p class="small">' + esc(nar(D.why)) + '</p>' +
      '<div class="kb-pdone" role="status"><h1>' + esc(X("Ta première page est écrite", "Your first page is written", "Halaman pertamamu sudah tertulis")) + '</h1><div class="row"><button class="btn primary" id="advgo" data-act="pro-next">' + esc(seen ? X("Revenir à mon voyage", "Back to my journey", "Kembali ke perjalananku") : X("Continuer l'aventure", "Continue the story", "Lanjutkan cerita")) + '</button>' +
      '<button class="btn" data-act="cn-go" data-to="page/' + esc(D.id) + '">' + esc(X("Ouvrir mon carnet", "Open my notebook", "Buka bukuku")) + '</button></div></div></div>';
  }
  $("#app").innerHTML = '<div class="kb-pro notr" data-n="' + n + '"><section class="kb-pcard">' + (n === 1 ? "" : art) + h + '</section>' + (done || s.re ? "" : exits) + '</div>';
};
/* l'écran est quitté : une relecture s'arrête là */
g.proLeave = function () { RE = null; };
function act(e) {
  const k = g.KBADV && T(); if (!k || !k.K.P || !k.K.C) return;
  const el = e.target.closest('[data-act^="pro-"]'); if (!el) return;
  e.stopPropagation(); e.preventDefault();
  const { K, A, speakSeq } = k, D = k.cd().prologue, a = el.dataset.act; if (!D) return;
  const s = state(), sound = K.P.advAudio !== false;
  if (a === "pro-go") { s.n = 1; if (s.st === "skip") s.st = "open"; if (sound) speakSeq([{ k: D.npc, s: D.msg.s }]); }
  else if (a === "pro-hint") s.hint = 1;
  else if (a === "pro-pick") {
    const i = +el.dataset.k; s.tried = s.tried || []; if (s.st === "done" || s.tried.includes(i)) return;
    if (i === D.ok) {
      s.st = "done"; s.t = Date.now(); K.fx(true);
      if (!s.re) { const w = D.word; if (!A().dict[w[0]]) A().dict[w[0]] = { tr: w[1], sc: D.id, t: Date.now() }; }
      if (sound) speakSeq([{ k: "me", s: D.opts[i] }, { k: D.npc, s: D.re.s }]);
    } else { s.tried.push(i); K.fx(false); }
  }
  else if (a === "pro-next") { const nx = k.sceneById(D.next); K.save(); return K.go(nx && !k.isDone(nx) ? { v: "adv", id: nx.id } : "home"); }
  else if (a === "pro-out") { K.hush(); if (!s.re) g.proSkip(K.P); K.save(); return K.go(el.dataset.v); }
  else if (a === "pro-replay") return g.proReplay();
  K.save(); g.proView(); window.scrollTo(0, 0);
}
document.addEventListener("click", act, true);
document.addEventListener("keydown", e => {
  const k = g.KBADV && g.KBADV.kit; if (!k || !k.K.P || !k.K.C || k.K.ROUTE.v !== "debut" || e.key !== "Enter" || e.metaKey || e.ctrlKey || /input|textarea|select|button|a/i.test((e.target && e.target.tagName) || "") && e.target !== document.body) return;
  const b = document.getElementById("advgo"); if (b) { e.preventDefault(); b.click(); }
});
})(window);
