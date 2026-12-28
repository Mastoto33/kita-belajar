/* Kita Belajar · types d'exercices communs aux deux langues (docs/format-lecon.md §4).
   KBX.parse(chaîne) : lu à la préparation des leçons (scripts/build-lessons.mjs) ; une question reste
   [énoncé, options, bonne, explication] et reçoit en 5e case un objet { y: type, … } quand elle n'est pas un QCM simple.
   KBX.html / KBX.act : affichage et correction dans l'appli (leçons et Réviser > Mes erreurs).
   Un QCM sans préfixe ni « ~ » donne exactement le même tableau qu'avant : les leçons existantes ne changent pas. */
(function (g) {
  "use strict";
  function hsh(s) { let x = 7; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; }
  // mélange déterministe (même résultat à chaque préparation des leçons)
  function mix(a, seed) { const r = a.slice(); let x = hsh(seed); for (let i = r.length - 1; i > 0; i--) { x = (x * 1103515245 + 12345) >>> 0; const j = x % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; }
  const TYPES = { T: 1, R: 1, A: 1, E: 1, X: 1 };

  function parse(s) {
    const cut = s.indexOf("§"), body0 = cut < 0 ? s : s.slice(0, cut), why = cut < 0 ? "" : s.slice(cut + 1);
    let y = "", body = body0;
    if (/^[TRAEX]:/.test(body) && TYPES[body[0]]) { y = body[0]; body = body.slice(2); }
    const a = body.split("|"), stem = a[0], w = {};
    const opts = a.slice(1).map(o => { const k = o.indexOf("~"); if (k < 0) return o; const t = o.slice(0, k); w[t] = o.slice(k + 1); return t; });
    const hasW = Object.keys(w).length > 0;
    if (y === "" || y === "E") {
      const ok = opts[0], wr = opts.slice(1), r = hsh(stem) % (wr.length + 1); wr.splice(r, 0, ok);
      const q = [stem, wr, r, why || ("→ " + ok)];
      if (y === "E") { const p = stem.split(">>"); q[0] = p.length > 1 ? p[0].trim() : ""; q[4] = { y: "E", s: (p.length > 1 ? p[1] : p[0]).trim() }; }
      if (hasW) (q[4] = q[4] || { y: "" }).w = w;
      return q;
    }
    if (y === "T" || y === "X") {
      const acc = opts[0].split("/").map(x => x.trim()).filter(Boolean);
      const q = [stem, [acc[0]].concat(opts.slice(1)), 0, why || ("→ " + acc[0]), { y, a: acc }];
      if (hasW) q[4].w = w;
      return q;
    }
    if (y === "R") {
      const ans = opts[0].trim(), tk = ans.split(/\s+/), extra = opts.slice(1).map(x => x.trim()).filter(Boolean);
      return [stem, [ans], 0, why || ("→ " + ans), { y, tk: mix(tk.concat(extra), stem + ans) }];
    }
    // A : association
    const pairs = opts.map(p => { const k = p.indexOf("="); return [p.slice(0, k).trim(), p.slice(k + 1).trim()]; });
    return [stem, [pairs.map(p => p[0] + " = " + p[1]).join(" · ")], 0, why || "", { y, p: pairs, r: mix(pairs.map((_, i) => i), stem) }];
  }

  // --- correction des réponses tapées -------------------------------------------------
  function base(x) { return String(x || "").replace(/[’ʼ`´]/g, "'").replace(/ /g, " ").toLowerCase().replace(/\s*'\s*/g, "'").replace(/[.!?…;:,«»"“”]+/g, " ").replace(/\s+/g, " ").trim(); }
  function bare(x) { return base(x).normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  // { ok, acc } : acc = juste, mais un accent manque ou est faux (accepté, signalé)
  function match(typed, accepted) {
    const b = base(typed); if (!b) return { ok: false, acc: false };
    if (accepted.some(a => base(a) === b)) return { ok: true, acc: false };
    if (accepted.some(a => bare(a) === bare(typed))) return { ok: true, acc: true };
    return { ok: false, acc: false };
  }

  // --- affichage ------------------------------------------------------------------------
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function st(a) { a.t = a.t || []; return a; }
  // T : textes de l'interface (check, clear, play, tryAgain, answer, accent, listenQ, pairs)
  function html(q, a, key, T, opt) {
    const m = q[4] || {}, y = m.y || "", K = ' data-key="' + esc(key) + '"', lang = (opt && opt.lang) || "";
    st(a); let h = "";
    if (y === "E") h += '<div class="row"><button class="btn sm primary" data-act="say" data-t="' + esc(m.s) + '">' + esc(T.play) + '</button></div>';
    if (y === "" || y === "E") {
      const order = (opt && opt.order) || q[1].map((_, k) => k);
      h += '<div class="opts">' + order.map(k => { let c = "opt"; if (a.ok && k === q[2]) c += " right"; else if (a.t.includes(k)) c += " wrong";
        return '<button class="' + c + '" data-act="kbx" data-op="pick" data-k="' + k + '"' + K + (a.ok || a.t.includes(k) ? " disabled" : "") + '>' + esc(q[1][k]) + '</button>'; }).join("") + '</div>';
    } else if (y === "T" || y === "X") {
      h += a.ok ? '<div class="typed ok">' + esc(a.v) + '</div>'
        : '<form class="typeit" onsubmit="return false"><input class="input kbxin"' + K + ' autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"' + (lang ? ' lang="' + lang + '"' : "") + ' value="' + esc(a.v || "") + '" aria-label="' + esc(T.answer) + '"><button class="btn primary" data-act="kbx" data-op="type"' + K + '>' + esc(T.check) + '</button></form>';
    } else if (y === "R") {
      const sel = a.sel || [];
      h += '<div class="build' + (a.ok ? " ok" : "") + '">' + sel.map((k, p) => '<button class="tok" data-act="kbx" data-op="un" data-p="' + p + '"' + K + (a.ok ? " disabled" : "") + '>' + esc(m.tk[k]) + '</button>').join("") + '</div>';
      if (!a.ok) h += '<div class="chips">' + m.tk.map((w, k) => '<button class="tok" data-act="kbx" data-op="tok" data-k="' + k + '"' + K + (sel.includes(k) ? " disabled" : "") + '>' + esc(w) + '</button>').join("") + '</div>' +
        '<div class="row"><button class="btn primary sm" data-act="kbx" data-op="build"' + K + (sel.length ? "" : " disabled") + '>' + esc(T.check) + '</button><button class="btn sm" data-act="kbx" data-op="clear"' + K + '>' + esc(T.clear) + '</button></div>';
    } else if (y === "A") {
      const done = a.m || {};
      h += '<p class="small muted">' + esc(T.pairs) + '</p><div class="kbxpairs"><div class="stack">' + m.p.map((p, i) => '<button class="opt' + (done[i] != null ? " right" : a.pk === i ? " on" : "") + '" data-act="kbx" data-op="left" data-k="' + i + '"' + K + (done[i] != null ? " disabled" : "") + '>' + esc(p[0]) + '</button>').join("") + '</div>' +
        '<div class="stack">' + m.r.map(j => { const used = Object.values(done).includes(j); return '<button class="opt' + (used ? " right" : a.bad === j ? " wrong" : "") + '" data-act="kbx" data-op="right" data-k="' + j + '"' + K + (used ? " disabled" : "") + '>' + esc(m.p[j][1]) + '</button>'; }).join("") + '</div></div>';
    }
    // retour après une erreur (le retour « juste » est affiché par l'appli, avec l'explication générale)
    if (!a.ok && a.t.length) {
      const reveal = (y === "T" || y === "X" || y === "R") && a.t.length >= 2;
      h += '<div class="fb ko pop">' + esc(a.wx || T.tryAgain) + (reveal ? ' ' + esc(T.answer) + '<b>' + esc(q[1][0]) + '</b>' : "") + '</div>';
    }
    return h;
  }
  function accentNote(q, a, T) { return a && a.acc ? esc(T.accent) + '<b>' + esc(q[1][q[2]]) + '</b>' : ""; }

  // Applique une action. Renvoie "ok" (réussi), "ko" (erreur comptée) ou null (simple manipulation).
  function act(q, a, op, k, typed) {
    const m = q[4] || {}; st(a); if (a.ok) return null;
    const ko = mark => { a.t.push(mark); return "ko"; };
    switch (op) {
      case "pick": { if (a.t.includes(k)) return null; if (k === q[2]) { a.ok = true; a.wx = ""; return "ok"; } a.wx = (m.w && m.w[q[1][k]]) || ""; return ko(k); }
      case "type": {
        a.v = typed || ""; if (!a.v.trim()) return null; const r = match(a.v, m.a);
        if (r.ok) { a.ok = true; a.acc = r.acc; a.wx = ""; return "ok"; }
        const w = m.w ? Object.keys(m.w).find(x => bare(x) === bare(a.v)) : null; a.wx = w ? m.w[w] : ""; return ko(a.v);
      }
      case "tok": { a.sel = a.sel || []; if (!a.sel.includes(k)) a.sel.push(k); a.wx = ""; return null; }
      case "un": { (a.sel || []).splice(k, 1); return null; }
      case "clear": { a.sel = []; return null; }
      case "build": { const s = (a.sel || []).map(i => m.tk[i]).join(" "); if (bare(s) === bare(q[1][0])) { a.ok = true; a.v = s; return "ok"; } a.wx = ""; return ko(s); }
      case "left": { a.pk = k; a.bad = null; return null; }
      case "right": {
        if (a.pk == null) return null; a.m = a.m || {};
        if (k === a.pk) { a.m[a.pk] = k; a.pk = null; a.bad = null; if (Object.keys(a.m).length === m.p.length) { a.ok = true; return "ok"; } return null; }
        a.bad = k; a.pk = null; return ko(k);
      }
    }
    return null;
  }
  // Entrée valide la réponse tapée
  if (g.document) g.document.addEventListener("keydown", e => {
    const t = e.target; if (e.key !== "Enter" || !t || !t.classList || !t.classList.contains("kbxin")) return;
    e.preventDefault(); e.stopPropagation(); const b = t.parentNode.querySelector('[data-op="type"]'); if (b) b.click();
  }, true);

  // Bilan d'unité ou de niveau : qs = [[point de langue, compétence (oral|ecrit|ecrire|langue), "question"], …]
  function bilan(o) {
    const src = o.qs || []; o.kind = "bilan"; o.scope = o.scope || "unit";
    o.qp = src.map(x => x[0]); o.qc = src.map(x => x[1]); o.qs = src.map(x => parse(x[2]));
    if (g.LESSONS && o.id) g.LESSONS[o.id] = o; return o;
  }
  /* Ordre d'affichage des options pour les questions qui valident une leçon (bilan, quiz) : la bonne réponse occupe
     chaque place à parts égales, dans un ordre imprévisible mais toujours le même pour une leçon donnée (reprise).
     null = question sans options. */
  const TURN = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]];
  function order(id, qs, i) {
    const q = qs[i], n = q[1].length, mc = z => { const y = (z[4] && z[4].y) || ""; return (y === "" || y === "E") && z[1].length === n; };
    if (n < 2 || !mc(q)) return null;
    const k = qs.slice(0, i).filter(mc).length, h = hsh(id), b = Math.floor(k / 3);
    const to = n === 3 ? TURN[(h + b * (1 + h % 5)) % 6][k % 3] : n === 2 ? (k + (h >> (k >> 1) % 16)) % 2 : (h + k) % n;
    const o = mix(q[1].map((_, j) => j).filter(j => j !== q[2]), id + i); o.splice(to, 0, q[2]); return o;
  }
  g.KBX = { parse, bilan, order, match, html, act, accentNote, typed: q => !!(q && q[4] && q[4].y) };
})(typeof window !== "undefined" ? window : globalThis);
