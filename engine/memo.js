/* Kita Belajar — page Mémo : les règles rangées par thème, à consulter librement.
   Aucun contenu ici : l'organisation est dans courses/<langue>/memo.js, les points de langue dans points.js,
   et le texte des règles est lu dans les leçons (notes, étapes). Les fiches visuelles résumées sont dans courses/<langue>/fiches.js ;
   quand un point en a une, elle s'affiche en premier et les explications des leçons restent repliées dessous.
   Adresses : #memo (accueil), #memo/<thème>, #memo/lecons (tout, leçon par leçon). Fiches gardées : P.memo[point] = date (0 = retirée). */
(function(g){
"use strict";
g.KBMEMO={make(K){
const {esc,$,ik,pTxt,pLoc,hf,gTable,gNote,go,render,save,norm,loadUnit,curCefr,levelExists,pUnitLevel,pathUnitTitle,pathLessonInfo,dnum,DEV}=K;
const X=pTxt,PAGE=12;
let S={};                                   // état d'écran, un par langue apprise
const LOAD=new Map();
const D=()=>g.MEMO[K.C.code],st=()=>S[K.C.code]||(S[K.C.code]={lv:"",sel:{},aff:1,vb:0,q:"",unit:0,les:0,all:0,wlv:""});
const LS=()=>K.LESSONS,pc=()=>DEV()==="pc";
const point=s=>(g.POINTS[K.C.code]||[]).find(p=>p.id===K.C.code+"."+s);
const theme=id=>D().themes.find(x=>x[0]===id);
const kept=s=>!!(K.P.memo&&K.P.memo[s]);
const ART={
 phrase:'<path class="f" d="M6 8h34v20H20l-8 7v-7H6z"/><path d="M13 15h20M13 21h12"/><path d="M46 18h12v16h-5v6l-6-6H30v-3"/>',
 nom:'<path class="f" d="M8 38V20l14-11 14 11v18z"/><path d="M18 38V27h8v11M42 38c0-8 14-8 14 0M4 38h56"/><circle cx="49" cy="22.500" r="4.500"/>',
 pron:'<circle class="f" cx="22" cy="17" r="7"/><path class="f" d="M9 39c0-16 26-16 26 0z"/><circle cx="45" cy="19" r="5.500"/><path d="M39 28c8-3 17 1 17 11H40"/>',
 temps:'<circle class="f" cx="24" cy="25" r="15"/><path d="M24 15v10l7 5M46 12l3-5M52 18l6-3M53 26h7"/>',
 aff:'<rect class="f" x="4" y="16" width="17" height="18" rx="4"/><path d="M25 16h16v5a4 4 0 0 1 0 8v5H25zM46 16h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H46v-5a4 4 0 0 0 0-8zM9 25h7"/>',
 parler:'<path class="f" d="M6 22l5-11h42l5 11z"/><path d="M4 38h56M10 38V22h44v16M22 11l-2 11M42 11l2 11M18 31h10M36 29v5"/>',
 mots:'<rect x="8" y="12" width="26" height="28" rx="3" transform="rotate(-8 21 26)"/><rect class="f" x="24" y="9" width="28" height="30" rx="3"/><path d="M31 30l5-11 5 11M33 26.500h6"/>'};
const art=k=>'<svg class="mm-art" viewBox="0 0 64 48" aria-hidden="true">'+ART[k]+'</svg>';
const say=(t,c)=>'<button class="say mm-say'+(c?" "+c:"")+'" data-act="say" data-t="'+esc(t)+'" aria-label="'+esc(X("Écouter","Listen","Dengarkan")+" : "+t)+'">'+ik("spk")+'</button>';
const chev='<svg class="mm-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const chips=(act,items,cur,label)=>'<div class="mm-chips" role="group" aria-label="'+esc(label)+'">'+items.map(x=>'<button class="'+(x[0]===cur?"on":"")+'" data-act="'+act+'" data-k="'+esc(x[0])+'" aria-pressed="'+(x[0]===cur)+'">'+esc(x[1])+'</button>').join("")+'</div>';
const LVL=()=>X("Filtrer par niveau","Filter by level","Saring menurut tingkat");

/* ---------- lecture des règles dans les leçons ---------- */
function refs(s){return (D().refs[s]||"").split(";").filter(Boolean).map(r=>{const [id,ix]=r.split(":");return {id,ix:ix.split(",")};});}
function wordsTable(L){return '<div class="mm-words">'+(L.words||[]).map(wordCard).join("")+'</div>';}
function stepBody(s){return (s.rule?'<div class="grule">'+hf(s.rule)+'</div>':"")+gTable(s.table)+(s.note?(Array.isArray(s.note[0])?s.note:[s.note]).map(gNote).join(""):"");}
function parts(L,ix){                       // -> [{t:titre, h:contenu}]
  if(!L)return [];
  return ix.map(i=>{
    if(i==="w")return {t:X("Les mots de la leçon","Words from the lesson","Kosakata pelajaran"),h:wordsTable(L)};
    if(L.kind==="gram"){const s=(L.steps||[])[+i];return s&&{t:s.t,h:stepBody(s)};}
    const n=i[0]==="m"?(L.more||[]).filter(x=>x.t)[+i.slice(1)]:(L.notes||[])[+i];
    return n&&{t:n.t,h:'<div class="grule">'+n.h+'</div>'};
  }).filter(Boolean);
}
const sect=(p,open)=>open?'<section class="mm-part"><h4>'+hf(p.t)+'</h4>'+p.h+'</section>':
  '<details class="mm-fold"><summary><span>'+hf(p.t)+'</span>'+chev+'</summary><div>'+p.h+'</div></details>';
function duo(s){const d=(D().duo||{})[s];if(!d)return "";
  return '<div class="mm-duo">'+d.map((x,i)=>{const tr=pLoc(x[3]);return '<div class="c'+(i+1)+'"><b class="w">'+esc(x[0])+'</b><p>'+esc(pLoc(x[1]))+'</p><p class="ex">'+esc(x[2])+'</p>'+(tr?'<small>'+esc(tr)+'</small>':"")+say(x[2])+'</div>';}).join("")+'</div>';}
/* ---------- fiche visuelle résumée (blocs décrits dans courses/id/fiches.js) ---------- */
const FI=s=>((g.FICHES||{})[K.C.code]||{})[s];
const L2=(a,i)=>a[K.UIL==="fr"?i:i+1]||"";                // [.., fr, en] : français, sinon anglais
function clock(v){const [h,m]=v.slice(1).split(":").map(Number),p=(a,r)=>(20+r*Math.sin(a)).toFixed(1)+" "+(20-r*Math.cos(a)).toFixed(1),t=2*Math.PI;
  return '<svg class="mm-clock" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/>'+[0,1,2,3].map(i=>'<path d="M'+p(i*t/4,14)+'L'+p(i*t/4,17)+'"/>').join("")+'<path class="h" d="M20 20L'+p((h%12+m/60)/12*t,8.5)+'"/><path class="m" d="M20 20L'+p(m/60*t,13)+'"/></svg>';}
const visu=v=>!v?"":v[0]==="#"&&v.length===7?'<span class="v sw" style="background:'+v+'"></span>':/^h\d/.test(v)?'<span class="v">'+clock(v)+'</span>':'<span class="v" data-emo aria-hidden="true">'+esc(v)+'</span>';
const tile=x=>'<button class="mm-g" data-act="say" data-t="'+esc(x[0].replace(/…/g," "))+'">'+visu(x[3])+'<span><b lang="'+K.C.code+'">'+esc(x[0])+'</b><small>'+esc(L2(x,1))+'</small></span></button>';
const cap=t=>t?'<p class="mm-cap">'+esc(L2(t,0))+'</p>':"";
const BLOC={
  g:b=>cap(b[2])+'<div class="mm-gs">'+b[1].map(tile).join("")+'</div>',
  l:b=>cap(b[2])+'<div class="mm-line">'+b[1].map(tile).join("")+'</div>',
  f:b=>'<div class="mm-f"><div class="fx">'+b[1].map(x=>x.length>1?'<span>'+esc(L2(x,0))+'</span>':'<span class="w" lang="'+K.C.code+'">'+esc(x[0])+'</span>').join('<i aria-hidden="true">+</i>')+'</div><div class="ex"><span><b lang="'+K.C.code+'">'+esc(b[2])+'</b><small>'+esc(L2(b,3))+'</small></span>'+say(b[2])+'</div></div>',
  d:b=>'<div class="mm-duo">'+b[1].map((x,i)=>'<div class="c'+(i+1)+(x[0].length>11?" long":"")+'"><b class="w">'+esc(x[0])+'</b><p>'+esc(L2(x,1))+'</p>'+(x[3]?'<p class="ex">'+esc(x[3])+'</p>':"")+(L2(x,4)?'<small>'+esc(L2(x,4))+'</small>':"")+say(x[3]||x[0])+'</div>').join("")+'</div>',
  p:b=>'<div class="mm-reg"><small>'+esc(X("standard","standard","baku"))+'</small><small>'+esc(X("familier","informal","gaul"))+'</small><small></small>'+b[1].map(x=>'<b>'+esc(x[0])+'</b><b class="fam">'+esc(x[1])+'</b><span>'+esc(L2(x,2))+'</span>').join("")+'</div>',
  e:b=>b[1].map(x=>'<div class="mm-ex"><span><b lang="'+K.C.code+'">'+esc(x[0])+'</b><small>'+esc(L2(x,1))+'</small></span>'+say(x[0])+'</div>').join(""),
  t:b=>'<p class="mm-trap">'+ik("bulb")+'<span>'+esc(L2(b,1))+'</span></p>'};
const fiche=F=>'<div class="mm-fi"><p class="mm-k">'+esc(L2(F.k,0))+'</p>'+F.b.map(b=>BLOC[b[0]](b)).join("")+'</div>';
function sheet(s){
  const p=point(s),R=refs(s),d=duo(s),L0=LS()[p.by[0]];let h=d;
  const F=FI(s),N=R.flatMap((r,i)=>parts(LS()[r.id],r.ix).map(x=>sect(x,i===0&&!d&&!F))).join("");
  h=F?fiche(F)+'<details class="mm-fold"><summary><span>'+esc(X("Les explications des leçons","Explanations from the lessons","Penjelasan dari pelajaran"))+'</span>'+chev+'</summary><div>'+N+'</div></details>':d+N;
  return h+'<div class="mm-acts"><button class="btn sm'+(kept(s)?" on":"")+'" data-act="mm-keep" data-k="'+s+'" aria-pressed="'+kept(s)+'">'+ik("star")+' <span>'+esc(kept(s)?X("Gardée","Saved","Tersimpan"):X("Garder","Save","Simpan"))+'</span></button>'+
    (L0?'<button class="btn sm" data-act="open" data-id="'+L0.id+'">'+esc(X("Voir la leçon ","Go to lesson ","Buka pelajaran ")+dnum(L0))+'</button>':"")+'</div>';
}
const hint=s=>D().hint[s]||"";             // petit exemple sous le titre

/* ---------- chargement des leçons utiles ---------- */
function need(units){                       // -> "" si tout est prêt, sinon l'écran d'attente
  const us=[...new Set(units)].filter(u=>Object.values(LS()).some(L=>L.unit===u&&L.stub));
  if(!us.length)return "";
  const key=K.C.code+"|"+us.join(",");
  if(!LOAD.has(key))LOAD.set(key,Promise.allSettled(us.map(u=>loadUnit(u))).then(r=>{LOAD.set(key,r.every(x=>x.status==="fulfilled")?"ok":"failed");if(K.ROUTE.v==="memo")render();}));
  return LOAD.get(key)==="failed"?'<p class="muted">'+esc(X("Fiches indisponibles pour le moment.","Sheets unavailable right now.","Catatan belum tersedia saat ini."))+'</p><button class="btn sm" data-act="mm-retry">'+esc(X("Réessayer","Try again","Coba lagi"))+'</button>':
    '<p class="muted" role="status">'+esc(X("Chargement des fiches…","Loading…","Memuat…"))+'</p>';
}
const unitsOf=pts=>pts.flatMap(s=>refs(s).map(r=>r.id).concat(point(s).by[0])).map(id=>LS()[id]&&LS()[id].unit).filter(Boolean);

/* ---------- morceaux d'écran ---------- */
const inLv=(s,lv)=>!lv||point(s).lv===lv;
const row=(s,open)=>{const p=point(s),h=hint(s);return '<details class="mm-acc" data-p="'+s+'"'+(open?" open":"")+'><summary><span class="t"><b>'+esc(pLoc(p.t))+'</b>'+(h?'<small>'+esc(h)+'</small>':"")+'</span>'+(kept(s)?ik("star","mm-star"):"")+'<span class="mm-lv">'+p.lv+'</span>'+chev+'</summary><div class="mm-body">'+sheet(s)+'</div></details>';};
function ptList(pts,id){                    // volets (téléphone, tablette) ; liste + fiche côte à côte (ordinateur)
  const wait=need(unitsOf(pts));if(wait)return wait;
  const o=st();
  if(!pc())return '<div class="mm-list">'+pts.map(s=>row(s,o.sel[id]===s)).join("")+'</div>';
  const cur=pts.includes(o.sel[id])?o.sel[id]:pts[0];
  return '<div class="mm-two"><div class="mm-list" role="group">'+pts.map(s=>{const p=point(s);return '<button class="mm-it'+(s===cur?" on":"")+'" data-act="mm-pick" data-k="'+s+'" data-th="'+id+'" aria-pressed="'+(s===cur)+'"><span class="t"><b>'+esc(pLoc(p.t))+'</b><small>'+esc(hint(s))+'</small></span>'+(kept(s)?ik("star","mm-star"):"")+'<span class="mm-lv">'+p.lv+'</span></button>';}).join("")+'</div>'+
    '<article class="mm-sheet" aria-live="polite"><h2>'+esc(pLoc(point(cur).t))+'</h2>'+sheet(cur)+'</article></div>';
}
function levels(pts){const ls_=["A1","A2","B1","B2"].filter(l=>pts.some(s=>point(s).lv===l));return ls_.length<2?"":chips("mm-lv",[["",X("Tout","All","Semua")]].concat(ls_.map(l=>[l,l])),st().lv,LVL());}
const more=(pts,id)=>pts.length?'<h3 class="mm-h">'+esc(X("Les règles en détail","The rules in detail","Aturan lengkap"))+'</h3>'+'<div class="mm-list">'+(need(unitsOf(pts))||pts.map(s=>row(s,st().sel[id]===s)).join(""))+'</div>':"";

function affixes(){
  const A=D().affix,o=st(),a=A[o.aff]||A[0],tr=x=>x[K.UIL==="fr"?0:1];
  const mot=X("mot × 2","word × 2","kata × 2"),nm=x=>x==="mot × 2"?mot:x;
  return '<p class="mm-lead">'+esc(X("Le verbe ne se conjugue pas : le sens change avec les affixes ajoutés à la racine.","Verbs are not conjugated: affixes added to the root change the meaning.","Kata kerja tidak berubah menurut waktu: imbuhan mengubah arti kata dasar."))+'</p>'+
    '<div class="mm-grid" role="group" aria-label="'+esc(X("Choisir un affixe","Choose an affix","Pilih imbuhan"))+'">'+A.map((x,i)=>'<button class="'+(x===a?"on":"")+'" data-act="mm-aff" data-k="'+i+'" aria-pressed="'+(x===a)+'">'+esc(nm(x[0]))+'</button>').join("")+'</div>'+
    '<article class="mm-card"><h2>'+esc(nm(a[0]))+'</h2><p class="muted">'+esc(tr(a[1]))+'</p>'+
    a[2].map(e=>{let r="";const bits=[];e[0].split(" ").forEach(b=>{if(b[0]==="-"){r='<s>'+esc(b.slice(1))+'</s>';return;}bits.push(b[0]==="+"?'<i class="af">'+esc(b.slice(1))+'</i>':'<i class="ro">'+r+esc(b)+'</i>');});
      return '<div class="mm-eq"><span class="p">'+bits.join("")+'</span><span class="ar" aria-hidden="true">→</span><span class="o"><b>'+esc(e[1])+'</b><small>'+esc(tr(e[2]))+'</small></span>'+say(e[1])+'</div>';}).join("")+
    (a[4]?'<details class="mm-fold"><summary><span>'+esc(X("Quelle lettre donne quel préfixe ?","Which letter takes which prefix?","Huruf apa mendapat awalan apa?"))+'</span>'+chev+'</summary><div><div class="tbl">'+a[4].map(x=>'<b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span>').join("")+'</div><p class="small muted">'+esc(X("Entre parenthèses : la lettre disparaît.","In brackets: the letter drops out.","Dalam kurung: huruf itu luluh."))+'</p></div></details>':"")+
    '</article>'+more(a[3],"affixes");
}
function verbs(){
  const V=D().verbs,o=st(),v=V[o.vb]||V[0],PR=["je","tu","il / elle / on","nous","vous","ils / elles"],SJ=["je ","tu ","il ","nous ","vous ","ils "],refl=/^s('|e )/.test(v[0]),gl=K.UIL==="fr"?"":v[1][K.UIL==="id"?1:0];
  const full=(f,i)=>!refl&&i===0&&/^[aeéèiouh]/i.test(f)?"j'"+f:SJ[i]+f;
  return '<p class="mm-lead">'+esc(X("Le présent des verbes de base. Choisis un verbe.","The present tense of basic verbs. Pick a verb.","Bentuk kini kata kerja dasar. Pilih satu kata kerja."))+'</p>'+
    '<div class="mm-grid" role="group" aria-label="'+esc(X("Choisir un verbe","Choose a verb","Pilih kata kerja"))+'">'+V.map((x,i)=>'<button class="'+(x===v?"on":"")+'" data-act="mm-vb" data-k="'+i+'" aria-pressed="'+(x===v)+'">'+esc(x[0])+'</button>').join("")+'</div>'+
    '<article class="mm-card"><div class="mm-ch"><h2>'+esc(v[0])+'</h2>'+(gl?'<span class="muted">'+esc(gl)+'</span>':"")+say(v[0])+'</div><div class="mm-conj">'+[0,3,1,4,2,5].map(i=>'<div><small>'+PR[i]+'</small><b>'+esc(v[2][i])+'</b>'+say(full(v[2][i],i))+'</div>').join("")+'</div></article>';
}
function wordCard(w){return '<div class="mm-w">'+say(w[1])+'<span class="em" data-emo aria-hidden="true">'+esc(w[0]||"")+'</span><b>'+esc(w[1])+'</b><small>'+esc(w[2])+'</small></div>';}
const lessonsOf=u=>u.items.filter(i=>i.type==="lesson").map(i=>LS()[i.id]).filter(Boolean);
function lvPick(){const o=st(),ls_=["A1","A2","B1","B2"].filter(levelExists);if(!ls_.includes(o.wlv)){const c=curCefr();o.wlv=ls_.includes(c)?c:ls_[0];}return ls_;}
function words(){
  const o=st(),ls_=lvPick(),us=K.C.units.filter(u=>pUnitLevel(u)===o.wlv&&lessonsOf(u).some(L=>(L.words||[]).length)),u=us.find(x=>x.n===o.unit)||us[0];
  let h=chips("mm-wlv",ls_.map(l=>[l,l]),o.wlv,LVL());if(!u)return h;
  const les=lessonsOf(u).filter(L=>(L.words||[]).length),i=Math.min(o.les,les.length-1),L=les[i],W=L.words,shown=o.all?W:W.slice(0,PAGE);
  h+='<label class="mm-sel"><span class="eyebrow">'+esc(X("Thème","Topic","Tema"))+'</span><select class="input" data-mm="unit">'+us.map(x=>'<option value="'+x.n+'"'+(x===u?" selected":"")+'>'+esc(pathUnitTitle(x))+'</option>').join("")+'</select></label>'+
    '<div class="mm-pager"><button class="btn sm" data-act="mm-les" data-k="'+(i-1)+'"'+(i?"":" disabled")+' aria-label="'+esc(X("Leçon précédente","Previous lesson","Pelajaran sebelumnya"))+'">←</button><span><b>'+esc(X("Leçon ","Lesson ","Pelajaran ")+dnum(L))+'</b><small>'+esc(L.title)+' · '+W.length+' '+esc(X("mots","words","kata"))+'</small></span><button class="btn sm" data-act="mm-les" data-k="'+(i+1)+'"'+(i<les.length-1?"":" disabled")+' aria-label="'+esc(X("Leçon suivante","Next lesson","Pelajaran berikutnya"))+'">→</button></div>'+
    '<div class="mm-words">'+shown.map(wordCard).join("")+'</div>'+(shown.length<W.length?'<button class="btn mm-more" data-act="mm-all">'+esc(X("Voir les ","Show the other ","Tampilkan ")+(W.length-PAGE)+X(" autres mots"," words"," kata lainnya"))+'</button>':"");
  return h;
}
/* Tout le contenu, leçon par leçon (l'ancien classement ; c'est aussi l'accès aux niveaux B1 et B2). */
function byLesson(){
  const o=st(),ls_=lvPick(),us=K.C.units.filter(u=>pUnitLevel(u)===o.wlv),h=chips("mm-wlv",ls_.map(l=>[l,l]),o.wlv,LVL()),wait=need(us.map(u=>u.n));
  if(wait)return h+wait;
  return h+'<div class="mm-list">'+us.map(u=>{const les=lessonsOf(u).filter(L=>L.kind==="gram"?L.type==="g":(L.notes||[]).length);if(!les.length)return "";
    return '<details class="mm-acc"><summary><span class="t"><b>'+esc(pathUnitTitle(u))+'</b><small>'+les.length+' '+esc(X("leçons","lessons","pelajaran"))+'</small></span>'+chev+'</summary><div class="mm-body">'+les.map(L=>{
      const ps=L.kind==="gram"?parts(L,L.steps.map((_,i)=>String(i))):parts(L,L.notes.map((_,i)=>String(i)).concat((L.more||[]).filter(x=>x.t).map((_,i)=>"m"+i)));
      return '<details class="mm-fold"><summary><span><span class="mm-n">'+dnum(L)+'</span> '+esc(pathLessonInfo(L)[0])+'</span>'+chev+'</summary><div>'+ps.map(p=>sect(p,1)).join("")+'</div></details>';}).join("")+'</div></details>';}).join("")+'</div>';
}

/* ---------- recherche dans le Mémo ---------- */
function find(q){
  const n=norm(q);if(n.length<2)return "";
  const has=(...x)=>x.some(y=>norm(y).includes(n)),pts=[],aff=[],w=[],seen=new Set();
  D().themes.forEach(t=>t[3].forEach(s=>{const p=point(s),F=FI(s);if(has(...p.t)||F&&F.b.some(b=>Array.isArray(b[1])&&"gldp".includes(b[0])&&b[1].some(x=>norm(x[0])===n||b[0]==="p"&&norm(x[1])===n))||((D().duo||{})[s]||[]).some(d=>has(d[0])))pts.push([t,s]);}));
  (D().affix||[]).forEach((a,i)=>{if(has(a[0],...a[2].map(e=>e[1])))aff.push([a,i]);});
  (D().verbs||[]).forEach((v,i)=>{if(has(v[0],...v[2]))aff.push([v,i,1]);});
  for(const id of K.C.lessonIds)for(const x of LS()[id]&&LS()[id].words||[]){const k=norm(x[1]);if(seen.has(k)||!has(x[1],x[2]))continue;seen.add(k);w.push(x);}
  const rk=x=>{const a=norm(x[1]);return a===n?0:a.startsWith(n)?1:norm(x[2]).startsWith(n)?2:3;};w.sort((a,b)=>rk(a)-rk(b));
  if(!pts.length&&!aff.length&&!w.length)return '<p class="muted">'+esc(X("Rien trouvé pour « ","Nothing found for “","Tidak ditemukan: “")+q+X(" ».","”.","”."))+'</p>';
  return (pts.length+aff.length?'<h3 class="mm-h">'+esc(X("Règles","Rules","Aturan"))+'</h3><div class="mm-list">'+
      pts.slice(0,8).map(([t,s])=>'<button class="mm-it" data-act="mm-goto" data-th="'+t[0]+'" data-k="'+s+'"><span class="t"><b>'+esc(pLoc(point(s).t))+'</b><small>'+esc(pLoc(t[2]))+'</small></span><span class="mm-lv">'+point(s).lv+'</span></button>').join("")+
      aff.slice(0,5).map(([a,i,v])=>'<button class="mm-it" data-act="mm-goto" data-i="'+i+'" data-th="'+(v?"conjugaison":"affixes")+'"><span class="t"><b>'+esc(a[0])+'</b><small>'+esc(pLoc(theme(v?"conjugaison":"affixes")[2]))+'</small></span></button>').join("")+'</div>':"")+
    (w.length?'<h3 class="mm-h">'+esc(X("Mots","Words","Kata"))+(w.length>PAGE?' <small class="muted">'+PAGE+' / '+w.length+'</small>':"")+'</h3><div class="mm-words">'+w.slice(0,PAGE).map(wordCard).join("")+'</div>':"");
}
const search=()=>'<div class="catsearch mm-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input id="mmq" class="input" type="search" value="'+esc(st().q)+'" placeholder="'+esc(X("Chercher une règle ou un mot…","Look up a rule or a word…","Cari aturan atau kata…"))+'" aria-label="'+esc(X("Chercher dans le Mémo","Search the Memo","Cari di Memo"))+'" autocomplete="off" enterkeyhint="search"></div>';

/* ---------- écrans ---------- */
const count=(t,lv)=>t[3].filter(s=>inLv(s,lv)).length;
const nWords=()=>{const s=new Set();K.C.lessonIds.forEach(id=>(LS()[id]&&LS()[id].words||[]).forEach(w=>s.add(norm(w[1]))));return s.size;};
const sub=t=>t[0]==="mots"?nWords()+" "+X("mots","words","kata"):count(t)+" "+X("fiches","sheets","catatan");
const BL=()=>X("Leçon par leçon","Lesson by lesson","Per pelajaran");
function content(id){
  if(id==="lecons")return byLesson();
  const t=theme(id),o=st();
  if(id==="gardees"){const k=Object.keys(K.P.memo||{}).filter(s=>K.P.memo[s]&&point(s)).sort((a,b)=>K.P.memo[b]-K.P.memo[a]);
    return k.length?ptList(k,id):'<p class="muted">'+esc(X("Aucune fiche gardée pour l'instant.","No saved sheets yet.","Belum ada catatan tersimpan."))+'</p>';}
  if(id==="affixes"&&D().affix)return affixes();
  if(id==="conjugaison")return verbs()+more(t[3],id);
  if(id==="mots")return words()+more(t[3],id);
  if(o.lv&&!t[3].some(s=>inLv(s,o.lv)))o.lv="";
  return levels(t[3])+ptList(t[3].filter(s=>inLv(s,o.lv)),id);
}
function home(){
  const k=Object.keys(K.P.memo||{}).filter(s=>K.P.memo[s]&&point(s)).length;
  return '<div class="mm-tiles">'+D().themes.map(t=>'<button class="mm-tile" data-act="mm-th" data-k="'+t[0]+'">'+art(t[1])+'<b>'+esc(pLoc(t[2]))+'</b><small>'+esc(sub(t))+'</small></button>').join("")+'</div><div class="mm-list">'+
    (k?'<button class="mm-it" data-act="mm-th" data-k="gardees">'+ik("star","mm-star")+'<span class="t"><b>'+esc(X("Mes fiches gardées","My saved sheets","Catatan tersimpan"))+'</b></span><span class="mm-lv">'+k+'</span></button>':"")+
    '<button class="mm-it" data-act="mm-th" data-k="lecons">'+ik("book")+'<span class="t"><b>'+esc(BL())+'</b><small>'+esc(X("Toutes les règles, dans l'ordre du cours","All the rules, in course order","Semua aturan, sesuai urutan kursus"))+'</small></span></button></div>';
}
const title=id=>id==="lecons"?BL():id==="gardees"?X("Mes fiches gardées","My saved sheets","Catatan tersimpan"):pLoc(theme(id)[2]);
const valid=id=>id==="lecons"||id==="gardees"||!!theme(id);
function view(){
  let id=valid(K.ROUTE.id)?K.ROUTE.id:"";const o=st(),q=o.q.trim();let h;
  if(pc()){
    id=id||D().themes[0][0];
    const side=(k,a,b,s)=>'<button class="mm-side'+(k===id?" on":"")+'" data-act="mm-th" data-k="'+k+'"'+(k===id?' aria-current="page"':"")+'>'+a+'<span><b>'+esc(b)+'</b>'+(s?'<small>'+esc(s)+'</small>':"")+'</span></button>';
    h='<div class="mm-top"><h1>'+X("Mémo","Memo","Memo")+'</h1>'+search()+'</div><div class="mm-pc"><nav aria-label="'+esc(X("Thèmes du Mémo","Memo topics","Tema memo"))+'">'+D().themes.map(t=>side(t[0],art(t[1]),pLoc(t[2]),sub(t))).join("")+'<hr>'+
      (Object.values(K.P.memo||{}).some(Boolean)?side("gardees",ik("star"),title("gardees")):"")+side("lecons",ik("book"),BL())+'</nav><div id="mmc">'+(q.length>1?find(q):content(id))+'</div></div>';
  }else h=(id?'<button class="linkbtn mm-back" data-act="mm-th" data-k="">← '+X("Mémo","Memo","Memo")+'</button><h1>'+esc(title(id))+'</h1>':'<h1>'+X("Mémo","Memo","Memo")+'</h1>'+search())+
      '<div id="mmc">'+(!id&&q.length>1?find(q):id?content(id):home())+'</div>';
  $("#app").innerHTML='<div class="mm notr">'+h+'</div>';
}
const jump=s=>{const e=document.querySelector('.mm details[data-p="'+s+'"]');if(e){e.open=true;e.scrollIntoView({block:"start"});scrollBy(0,-72);}};

document.addEventListener("click",e=>{
  const el=e.target.closest&&e.target.closest('[data-act^="mm-"]');if(!el)return;
  e.stopPropagation();e.preventDefault();
  const o=st(),k=el.dataset.k;
  switch(el.dataset.act){
    case "mm-th":o.q="";go(k?{v:"memo",id:k}:"memo");return;
    case "mm-goto":{const th=el.dataset.th;o.q="";o.lv="";if(k)o.sel[th]=k;else if(th==="affixes")o.aff=+el.dataset.i;else o.vb=+el.dataset.i;
      if(k&&th==="affixes"&&D().affix)o.aff=Math.max(0,D().affix.findIndex(a=>a[3].includes(k)));
      go({v:"memo",id:th});if(k){const u=unitsOf([k]);Promise.allSettled(u.map(x=>loadUnit(x))).then(()=>setTimeout(()=>jump(k),60));}return;}
    case "mm-pick":o.sel[el.dataset.th]=k;break;
    case "mm-lv":o.lv=k;break;
    case "mm-wlv":o.wlv=k;o.unit=0;o.les=0;o.all=0;break;
    case "mm-aff":o.aff=+k;break;
    case "mm-vb":o.vb=+k;break;
    case "mm-les":o.les=+k;o.all=0;break;
    case "mm-all":o.all=1;break;
    case "mm-retry":LOAD.clear();break;
    case "mm-keep":{K.P.memo=K.P.memo||{};K.P.memo[k]=kept(k)?0:Date.now();save();const d=el.closest("details.mm-acc");if(d)o.sel[K.ROUTE.id]=k;break;}
    default:return;
  }
  const y=scrollY,foc=el.dataset.act+"|"+(k||"");render();scrollTo(0,y);
  const b=[...document.querySelectorAll('.mm [data-act]')].find(x=>x.dataset.act+"|"+(x.dataset.k||"")===foc);if(b)b.focus({preventScroll:true});
},true);
/* une seule fiche ouverte à la fois, à chaque niveau de volets */
document.addEventListener("toggle",e=>{const d=e.target;if(!d.matches||!d.matches(".mm details"))return;
  if(!d.open){if(d.dataset.p&&st().sel[K.ROUTE.id]===d.dataset.p)delete st().sel[K.ROUTE.id];return;}
  [...d.parentNode.children].forEach(x=>{if(x!==d&&x.tagName==="DETAILS")x.open=false;});
  if(d.dataset.p)st().sel[K.ROUTE.id]=d.dataset.p;
  const top=d.getBoundingClientRect().top;if(top<64)scrollBy(0,top-72);
},true);
document.addEventListener("input",e=>{if(e.target.id!=="mmq")return;const o=st();o.q=e.target.value;const q=o.q.trim(),c=$("#mmc");if(c)c.innerHTML=q.length>1?find(q):pc()?content(valid(K.ROUTE.id)?K.ROUTE.id:D().themes[0][0]):home();});
document.addEventListener("change",e=>{if(!e.target.matches||!e.target.matches('.mm [data-mm=unit]'))return;const o=st();o.unit=+e.target.value;o.les=0;o.all=0;const y=scrollY;render();scrollTo(0,y);});
g.KBMEMO.view=view;
}};
})(window);
