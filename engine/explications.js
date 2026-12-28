/* Kita Belajar · explications après une réponse, communes aux deux langues.
   Trois cas, du plus précis au plus général :
   1. l'explication écrite pour la question : 6e case { s: étape, w: [fr, en, id] }, ou 4e case rédigée ;
   2. sinon, la réponse replacée dans sa phrase, ou la réplique du dialogue qui la contenait ;
   3. la règle de l'étape concernée, à ouvrir sous la correction (jamais montrée d'office pendant un bilan).
   Fonctions pures : l'appli passe la leçon et la langue de l'interface. */
(function (g) {
  "use strict";
  const UI = { fr: 0, en: 1, id: 2 };
  const plain = s => String(s == null ? "" : s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const bare = s => plain(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  /* étape de la leçon travaillée par chaque question d'un bilan A1 (« leçon.étape » pour une révision) :
     un chiffre par question, dans l'ordre du bilan */
  const A1 = {
    FA1: "0111220000", FA2: "0111222311", FA3: "1212120121", FA4: "0011221220", FA5: "1122033332", FA6: "0011101110", FA7: "0001200220",
    FA8: "0122210100", FA9: "0100210210", FA10: "0011122111", FA11: "0001111101", FA12: "0000000000", FA13: "0011112222", FA14: "0011122100",
    FA15: "0001112200", FA16: "0000001111", FA17: "0112223333", FA18: "0000000000", FA19: "0011122221", FA20: "0000012100", FA21: "0000021101",
    FA22: "0001022121", FA23: "0011122222", FA25: "0011112202", FA26: "0011002010", FA27: "000101202",
    FA24: "FA1.1 FA2.1 FA4.1 FA4.2 FA2.2 FA9.0 FA13.1 FA14.1 FA16.0 FA16.1 FA19.2 FA20.0 FA21.0 FA22.2 FA23.2 FA24.0",
    FA28: "FA1.1 FA2.1 FA4.1 FA4.2 FA13.1 FA14.1 FA21.0 FA24.0 FA25.0 FA26.1 FA25.2 FA27.0 FA28.0 FA25.1"
  };
  /* où est la règle : { l: leçon, s: étape } */
  function ref(L, sec, i, q) {
    if (!L || L.kind !== "gram") return null;
    if (q && q[5]) return { l: q[5].l || L.id, s: q[5].s };
    const x = /^x(\d+)$/.exec(sec); if (x) return { l: L.id, s: +x[1] };
    if (sec === "bilan" && A1[L.id]) {
      const m = A1[L.id]; if (m.indexOf(".") > 0) { const r = (m.split(" ")[i] || "").split("."); return r[1] ? { l: r[0], s: +r[1] } : null; }
      return m[i] ? { l: L.id, s: +m[i] } : null;
    }
    return null;
  }
  /* l'énoncé complété par la bonne réponse */
  function full(q) {
    const ans = String(q[1][q[2]]), stem = String(q[0] || "");
    if (stem.split("___").length !== 2) return "";
    const gap = /^(—|\(rien\))$/.test(ans) ? "" : ans;
    return stem.replace("___", gap).replace(/\s*\([^)]*\)/g, "").replace(/\s+([.,])/g, "$1").replace(/\b([ldjnmtsc]|qu)' (?=\S)/gi, "$1'").replace(/\s{2,}/g, " ").trim();
  }
  /* la réplique du dialogue où se trouve la réponse à une question de compréhension */
  function line(q, L) {
    const ls = L.story ? (L.story.lines || []).map(l => [l[0], l[1]]) : [];
    const cut = s => bare(s).split(/[^a-z0-9]+/).filter(w => w.length > 2 || /\d/.test(w));
    const want = cut(q[1][q[2]]), ctx = cut(q[0]); if (!want.length) return null;
    let best = null, top = 0;
    ls.forEach(l => { const has = new Set(cut(l[1])), a = want.filter(w => has.has(w)).length, b = ctx.filter(w => has.has(w)).length, v = a / want.length + b / 100; if (a / want.length >= .5 && v > top) { top = v; best = l; } });
    return best;
  }
  function own(q, ui) { if (q[5]) return q[5].w[UI[ui]] || q[5].w[0]; return q[3] && !/^→ /.test(q[3]) ? q[3] : ""; }
  g.KBWHY = { ref, full, line, own, A1, plain };
})(typeof window !== "undefined" ? window : globalThis);
