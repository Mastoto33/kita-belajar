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
})();
