/* Français A1 · format V2 « par point de langue » (inspiré de la progression de petitfr.com et des plans des Profs du Futur ; textes originaux).
   G({...}) : num, unit, type (g = grammaire, v = vocabulaire, m = mission), title (français), en (titre anglais), min (durée),
   goal, cando, words [français, anglais, prononciation],
   steps [{t, en, rule (HTML court), table [[en-têtes], [lignes]…], note [titre, texte] ou [[…],[…]], ex [titre, consigne, questions]}],
   story {t, sit, lines [[qui ("@" = le personnage de l'élève), français, anglais]]}, comp, bilan, culture [titre, texte].
   Une question = "énoncé|bonne réponse|mauvaise|mauvaise§explication" (les réponses sont mélangées ici, une fois pour toutes).
   Autres types d'exercices (préfixes T:, R:, A:, E:, X:) et explication par mauvaise réponse (~) : docs/format-lecon.md §4.
   Dans les textes : {N} = prénom du personnage, {masculin|féminin} = accord selon son genre. Pas de {…} dans les questions. */
(function(){
/* lecture des questions : engine/exercices.js (types T:, R:, A:, E:, X: et « ~ » décrits dans docs/format-lecon.md §4) */
function Q(s){return window.KBX.parse(s);}
const TY={g:"Grammar",v:"Vocabulary",m:"Mission"};
window.G=function(o){o.kind="gram";o.id=o.id||"FA"+o.num;o.level=o.level||"A1";o.emoji="";
  o.sub=TY[o.type]+" · "+o.en+" · "+o.min+" min";
  o.words=(o.words||[]).map(w=>["",w[0],w[1],w[2]||""]);
  o.steps.forEach((s,i)=>{if(s.ex)o["x"+i]=s.ex[2].map(Q);});
  o.comp=(o.comp||[]).map(Q);o.bilan=(o.bilan||[]).map(Q);
  LESSONS[o.id]=o;};
/* Bilan écrit à part (courses/fr/bilan-uNNN.js, docs/format-lecon.md §4 bis) : blocs de 4 lignes
   « étape question », explication en français, en anglais, en indonésien. La question reçoit en 6e case
   { s: étape de la règle, w: [fr, en, id] }, plus l quand la règle est dans une autre leçon (« F36.0 question »). L.bal signale un bilan écrit à part : l'appli efface une fois les réponses
   données à l'ancien bilan (newBilan, app.js). La place des bonnes réponses est équilibrée à l'affichage (KBX.order). */
window.B=function(id,text){const L=LESSONS[id],ln=text.split("\n").map(x=>x.trim()).filter(Boolean);
  if(!L)throw new Error("bilan : leçon "+id+" inconnue");if(ln.length%4)throw new Error("bilan "+id+" : "+ln.length+" lignes, il en faut 4 par question");
  L.bilan=[];for(let i=0;i<ln.length;i+=4){const m=/^(?:(F\w+)\.)?(\d+) (.+)$/.exec(ln[i]);if(!m)throw new Error("bilan "+id+" : ligne « "+ln[i]+" »");
    const q=Q(/^R:/.test(m[3])?m[3].replace(/ ?[.!?](?=\||$)/g,(x,k,s)=>s.indexOf("|")<0||k<s.indexOf("|")?x:""):m[3]);
    q[3]=ln[i+1];if(!q[4])q[4]={y:""};q[5]={s:+m[2],w:ln.slice(i+1,i+4)};if(m[1])q[5].l=m[1];L.bilan.push(q);}
  L.bal=1;};
})();
