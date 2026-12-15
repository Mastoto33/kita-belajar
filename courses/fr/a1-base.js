/* Français A1 · format V2 « par point de langue » (inspiré de la progression de petitfr.com et des plans des Profs du Futur ; textes originaux).
   G({...}) : num, unit, type (g = grammaire, v = vocabulaire, m = mission), title (français), en (titre anglais), min (durée),
   goal, cando, words [français, anglais, prononciation],
   steps [{t, en, rule (HTML court), table [[en-têtes], [lignes]…], note [titre, texte] ou [[…],[…]], ex [titre, consigne, questions]}],
   story {t, sit, lines [[qui ("@" = le personnage de l'élève), français, anglais]]}, comp, bilan, culture [titre, texte].
   Une question = "énoncé|bonne réponse|mauvaise|mauvaise§explication" (les réponses sont mélangées ici, une fois pour toutes).
   Dans les textes : {N} = prénom du personnage, {masculin|féminin} = accord selon son genre. Pas de {…} dans les questions. */
(function(){
function hsh(s){let x=7;for(const c of s)x=(x*31+c.charCodeAt(0))>>>0;return x;}
function Q(s){const p=s.split("§"),a=p[0].split("|"),q=a[0],ok=a[1],w=a.slice(2),r=hsh(q)%(w.length+1);w.splice(r,0,ok);return [q,w,r,p[1]||("→ "+ok)];}
const TY={g:"Grammar",v:"Vocabulary",m:"Mission"};
window.G=function(o){o.kind="gram";o.id="FA"+o.num;o.level=o.level||"A1";o.emoji="";
  o.sub=TY[o.type]+" · "+o.en+" · "+o.min+" min";
  o.words=(o.words||[]).map(w=>["",w[0],w[1],w[2]||""]);
  o.steps.forEach((s,i)=>{if(s.ex)o["x"+i]=s.ex[2].map(Q);});
  o.comp=(o.comp||[]).map(Q);o.bilan=(o.bilan||[]).map(Q);
  LESSONS[o.id]=o;};
})();
