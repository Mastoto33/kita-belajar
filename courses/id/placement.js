/* =====================================================================
   Jalan Bahasa · Tes Penempatan (test de placement)
   ---------------------------------------------------------------------
   8 « demi-niveaux » de 4 questions chacun, du début de l'A1 à la fin du B2.
   Le test avance par niveau (2 demi-niveaux = 8 questions) : on passe au
   niveau suivant seulement si les deux moitiés sont réussies (3 / 4 ou plus).
   Le point de départ conseillé = le début du premier demi-niveau raté.
   Format d'une question : [énoncé, [options], index de la bonne, explication, leçon]
   Contenu 100 % original. Le rendu (écran #placement) est en bas du fichier.
   ===================================================================== */
window.PLACEMENT={
  halves:[
    {lvl:"A1",part:"début",start:1,label:"A1 · les premiers pas",qs:[
      ["« Je viens de France » : Saya ___ Prancis.",["dari","di","ke","pada"],0,"Dari = de, depuis (l'origine). Di = à, dans (le lieu où l'on est), ke = vers.",1],
      ["« Comment ça va ? » : ___ kabar?",["Apa","Siapa","Mana","Berapa"],0,"Apa kabar ? mot à mot « quelle nouvelle ? ».",2],
      ["Dia ___ orang Belanda, dia orang Prancis.",["bukan","tidak","belum","jangan"],0,"Bukan nie un nom (orang Belanda). Tidak nie un verbe ou un adjectif.",6],
      ["« Mon grand frère » se dit :",["kakak saya","saya kakak","adik saya","kakak-kakak"],0,"Le possesseur vient après : kakak saya. Adik = petit frère ou petite sœur.",9]]},
    {lvl:"A1",part:"suite",start:15,label:"A1 · se débrouiller au quotidien",qs:[
      ["« Deux chats » : dua ___ kucing.",["ekor","buah","orang","lembar"],0,"Ekor (« queue ») compte les animaux. Buah les objets, orang les personnes, lembar les choses plates.",16],
      ["Il est 7 h 30 :",["Jam setengah delapan","Jam setengah tujuh","Jam tujuh setengah","Jam delapan setengah"],0,"Setengah delapan = « la moitié vers huit », donc 7 h 30. Le piège classique.",22],
      ["Sudah makan? — ___, nanti saja.",["Belum","Tidak","Bukan","Jangan"],0,"Belum = pas encore. C'est la réponse polie à une question en sudah.",24],
      ["Sur un panneau, « Ne touchez pas » :",["Jangan dipegang","Tidak pegang","Bukan dipegang","Belum pegang"],0,"Jangan exprime l'interdiction. Sur un panneau on emploie volontiers le passif : jangan dipegang.",30]]},
    {lvl:"A2",part:"début",start:36,label:"A2 · les verbes en meN-",qs:[
      ["Saya sedang ___ surat untuk Ibu. (base : tulis)",["menulis","mentulis","menuliskan","meulis"],0,"Devant t, meN- devient men- et le t disparaît : tulis → menulis.",44],
      ["« Je n'ai encore jamais mangé de durian » : Saya belum ___ makan durian.",["pernah","sudah","sedang","akan"],0,"Belum pernah = jamais encore. Pernah parle d'une expérience vécue.",39],
      ["« Le Semeru est le plus haut volcan de Java » : Semeru adalah gunung ___ tinggi di Jawa.",["paling","lebih","se-","cukup"],0,"Paling + adjectif = le plus. Lebih sert à comparer deux choses.",46],
      ["À l'oral, « Lagi ngapain? » veut dire :",["Tu fais quoi, là ?","Tu vas où ?","Pourquoi pas ?","Tu as déjà mangé ?"],0,"Lagi = en train de, ngapain = « faire quoi » (de apa).",41]]},
    {lvl:"A2",part:"suite",start:50,label:"A2 · passif, ke-…-an, ter-",qs:[
      ["« On s'est fait surprendre par la pluie en route » : Kami ___ di jalan.",["kehujanan","berhujan","menghujan","terhujan"],0,"Ke-…-an exprime ce qu'on subit : kehujanan, kepanasan, ketinggalan.",53],
      ["« Le billet, je l'ai déjà réservé » : Tiketnya sudah ___.",["saya pesan","saya memesan","dipesan saya","memesan saya"],0,"Passif de type 2 : objet + (sudah) + pronom + base nue. Pas de meN-.",65],
      ["« J'ai oublié mon portefeuille dans le taxi ! » : Dompetku ___ di taksi!",["tertinggal","meninggal","meninggalkan","tinggal"],0,"Ter- = sans le vouloir. Attention : meninggal veut dire « mourir ».",66],
      ["« Va me chercher ces fleurs, s'il te plaît » : Tolong ___ bunga itu.",["ambilkan","ambili","mengambil","diambil"],0,"-kan = faire l'action pour quelqu'un : ambilkan, belikan, bukakan.",58]]},
    {lvl:"B1",part:"début",start:71,label:"B1 · imprévus, relatives, registres",qs:[
      ["« Je voudrais prolonger mon visa » : Saya ingin ___ visa saya.",["memperpanjang","berpanjang","dipanjang","perpanjangan"],0,"Memper- + adjectif = rendre plus… : panjang → memperpanjang.",72],
      ["« Daeng, dont la maison est sur la plage » : Daeng ___ rumahnya di pantai.",["yang","di mana","dengan","punya"],0,"Le « dont » se fait avec yang + nom-nya. Di mana n'est jamais un relatif en bon indonésien.",78],
      ["Pinisi tidak hanya kapal, ___ juga warisan budaya.",["tetapi","atau","dan","maka"],0,"Tidak hanya… tetapi juga… = non seulement… mais aussi…",82],
      ["Dans un message, « otw » veut dire :",["je suis en route","je ris","pas de souci","je rentre chez moi"],0,"Otw (on the way) : en route. Wkwk = je ris, gpp = pas de souci.",85]]},
    {lvl:"B1",part:"suite",start:92,label:"B1 · argumenter, rapporter, écrire",qs:[
      ["« Katanya kapalnya penuh » veut dire :",["Il paraît que le bateau est plein.","Il dit que le bateau sera plein demain.","Le bateau est-il plein ?","Dis-lui que le bateau est plein."],0,"Katanya = paraît-il, d'après ce qu'on dit.",94],
      ["« Si seulement j'avais apporté des jumelles… » : ___ aku bawa teropong…",["Seandainya","Sehingga","Meskipun","Supaya"],0,"Seandainya introduit l'irréel : ce qui ne s'est pas passé.",100],
      ["La personne qui abat les arbres (tebang) :",["penebang","penebangan","ketebangan","bertebang"],0,"PeN- = la personne ou l'outil. PeN-…-an = l'action (penebangan, le déboisement).",101],
      ["Quelle formule ouvre un courrier formel ?",["Dengan hormat,","Salam kenal,","Apa kabar,","Selamat jalan,"],0,"Dengan hormat (avec respect) est l'ouverture standard d'une lettre officielle.",106]]},
    {lvl:"B2",part:"début",start:113,label:"B2 · presse, rapports, données",qs:[
      ["« Le nombre de visiteurs a doublé » : Jumlah pengunjung naik ___.",["dua kali lipat","dua kali","kedua","dua lipat"],0,"Dua kali lipat = le double. Naik dua kali = monter deux fois (deux hausses).",117],
      ["Titre de presse : « Wisatawan Padati Ampera ». Cela veut dire :",["Les touristes envahissent le pont Ampera.","Le pont Ampera est vide de touristes.","Les touristes quittent le pont Ampera.","Le pont Ampera attire peu de touristes."],0,"Les titres retirent le me- : padati = memadati, remplir en masse.",120],
      ["« Diduga, kebakaran itu disebabkan korsleting » : le journaliste…",["avance une hypothèse","affirme un fait établi","dément une rumeur","cite un témoin"],0,"Diduga = on suppose, il est soupçonné. Le fait n'est pas encore confirmé.",122],
      ["Jumlah wisatawan turun 40 %. ___ menunjukkan bahwa promosinya belum efektif.",["Hal ini","Adapun","Konon","Alkisah"],0,"Hal ini reprend l'idée précédente. Adapun introduit un nouveau point, konon et alkisah servent au récit.",129]]},
    {lvl:"B2",part:"suite",start:134,label:"B2 · débat, style, monde pro",qs:[
      ["« Au lieu de construire un resort, le village a choisi l'écotourisme » : ___ membangun resor, desa itu memilih ekowisata.",["Alih-alih","Berkat","Sehingga","Sejak"],0,"Alih-alih = au lieu de. Berkat = grâce à.",136],
      ["« Di mana bumi dipijak, di situ langit dijunjung » signifie :",["Respecte les coutumes du lieu où tu vis.","Petit à petit, l'oiseau fait son nid.","Qui parle beaucoup en sait peu.","Il ne faut pas fuir ses responsabilités."],0,"Mot à mot : là où l'on foule la terre, on porte haut le ciel de ce lieu.",141],
      ["Jangan jadikan dia ___ : « n'en fais pas le bouc émissaire ».",["kambing hitam","kambing putih","anak emas","tangan kanan"],0,"Kambing hitam = la chèvre noire, le bouc émissaire. Anak emas = le chouchou, tangan kanan = le bras droit.",142],
      ["En entretien : « Je suis disposé à commencer au plus tard le 1er mars » : Saya ___ mulai bekerja paling lambat tanggal 1 Maret.",["bersedia","bersedih","disediakan","sedia kala"],0,"Bersedia = être disposé à. Bersedih = être triste.",148]]}
  ],
  levels:{A1:"A1 · BIPA 1",A2:"A2 · BIPA 2",B1:"B1 · BIPA 3",B2:"B2 · BIPA 4"}
};

/* ---------------------------------------------------------------------
   Écran #placement. Données de passage dans P.place :
   {run:{seed,ans:[]}|null, res:{date,start,scores:[…]}|null}
   ans[i] = index choisi dans l'ordre d'origine, -1 = « je ne sais pas ».
   --------------------------------------------------------------------- */
(function(){
  const PL=window.PLACEMENT,H=PL.halves;
  // app.js est encapsulé : on passe par window.KB
  const K=new Proxy({},{get:(_,k)=>window.KB[k]}),$=s=>document.querySelector(s),save=()=>K.save(),go=r=>K.go(r),hero=(...a)=>K.hero(...a);
  const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const T=(fr,en)=>document.documentElement.lang==="en"?en:fr;
  const st=()=>{K.P.place=K.P.place||{run:null,res:null};return K.P.place;};
  // mélange stable des options (la bonne réponse n'est pas toujours en A)
  function order(n,seed,i){const a=[...Array(n).keys()];let x=(seed*9301+i*49297+233280)%233280;
    for(let k=n-1;k>0;k--){x=(x*9301+49297)%233280;const j=Math.floor(x/233280*(k+1));[a[k],a[j]]=[a[j],a[k]];}return a;}
  const flat=()=>[].concat(...H.map((h,hi)=>h.qs.map((q,qi)=>({q,hi,qi}))));
  // nombre de questions à poser selon les réponses déjà données
  function plan(ans){let n=8;for(let s=0;s<4;s++){if(ans.length<n)return n;
      if(!halfOk(ans,2*s)||!halfOk(ans,2*s+1))return n;n+=8;}return 32;}
  function halfScore(ans,hi){const all=flat();let r=0;for(let k=0;k<4;k++){const i=hi*4+k,x=all[i];if(ans[i]===x.q[2])r++;}return r;}
  function halfOk(ans,hi){return halfScore(ans,hi)>=3;}
  function result(ans){const n=plan(ans),scores=H.map((h,hi)=>hi*4<n?halfScore(ans,hi):null);
    const fail=scores.findIndex(s=>s!==null&&s<3);
    return {start:fail<0?154:H[fail].start,fail,scores};}

  window.placementCard=function(){
    if(!K.C||K.C.code!=="id")return "";const s=K.P.place&&K.P.place.res;
    return '<div class="box deco"><div class="row between"><span class="eyebrow">Tes penempatan</span><span class="small muted">8 min · 8 à 32 questions</span></div>'+
      (s?'<p class="small">Ton dernier test conseillait de commencer à la <b>leçon '+s.start+'</b>.</p>'
        :'<p class="small">Tu as déjà des bases ? Ce test court te dit où commencer dans le parcours, de l\'A1 au B2.</p>')+
      '<div class="row"><button class="btn sm'+(s?"":" primary")+'" data-act="tab" data-v="placement">'+(s?"Refaire le test":"Passer le test de placement")+'</button></div></div>';};

  window.placementView=function(){
    const S=st(),run=S.run;
    let h=hero("A1 → B2","Jalan Bahasa","Tes penempatan","h1");
    if(!run){
      if(S.res)h+=resultBox(S.res,S.lastAns||[]);
      h+=(S.res?'<details class="more"><summary>Comment marche le test ?</summary>':'')+T('<div class="box blue"><p>Ce test sert à <b>trouver ton point de départ</b> dans le parcours. Il commence par des questions très simples et monte en difficulté, niveau par niveau. Il s\'arrête dès qu\'un niveau te résiste : inutile de forcer.</p>'+
        '<ul class="clean small"><li>8 questions par niveau, 4 niveaux au plus (A1, A2, B1, B2).</li><li>Un niveau est validé si tu réussis au moins 3 questions sur 4 dans chacune de ses deux moitiés.</li><li>Si tu ne sais pas, touche <b>Je ne sais pas</b> plutôt que de deviner : le conseil sera plus juste.</li><li>Pas de correction pendant le test, tout s\'affiche à la fin.</li></ul></div>',
        '<div class="box blue"><p>This test helps you <b>find your starting point</b> in the path. It starts with very simple questions and gets harder, level by level. It stops as soon as a level is too hard for you: no need to force it.</p>'+
        '<ul class="clean small"><li>8 questions per level, 4 levels at most (A1, A2, B1, B2).</li><li>A level is passed if you get at least 3 out of 4 questions right in each of its two halves.</li><li>If you don\'t know, tap <b>I don\'t know</b> rather than guessing: the advice will be more accurate.</li><li>No corrections during the test, everything is shown at the end.</li></ul></div>')+(S.res?'</details>':'');
      h+='<div class="row"><button class="btn primary" data-pl="start">'+(S.res?"Refaire le test":"Commencer le test")+'</button><button class="btn" data-act="tab" data-v="path">'+T('Retour au parcours','Back to the path')+'</button></div>';
      $("#app").innerHTML=h;return;}
    const all=flat(),n=plan(run.ans),i=run.ans.length;
    if(i>=n){finish();return;}
    const x=all[i],h0=H[x.hi],stage=Math.floor(i/8),inStage=i%8;
    h+='<div class="row between"><span class="eyebrow">'+T('Niveau ','Level ')+esc(h0.lvl)+' · question '+(inStage+1)+' / 8</span><span class="small muted">'+(stage+1)+' / 4</span></div>'+
      '<div class="meter"><i style="width:'+Math.round(100*(stage*8+inStage)/32)+'%"></i></div>'+
      '<div class="q"><div class="qt">'+esc(x.q[0])+'</div><div class="opts">'+
      order(x.q[1].length,run.seed,i).map(k=>'<button class="opt" data-pl="ans" data-k="'+k+'">'+esc(x.q[1][k])+'</button>').join("")+
      '<button class="opt" data-pl="ans" data-k="-1"><span class="muted">Je ne sais pas</span></button></div></div>'+
      '<div class="row"><button class="linkbtn small" data-pl="quit">Arrêter le test</button></div>';
    $("#app").innerHTML=h;
  };

  function finish(){const S=st(),ans=S.run.ans,r=result(ans);
    S.res={date:new Date().toISOString().slice(0,10),start:r.start,scores:r.scores};S.lastAns=ans.slice();S.run=null;
    save();placementView();try{window.scrollTo(0,0);}catch(e){}}

  function resultBox(res,ans){
    const fail=res.scores.findIndex(s=>s!==null&&s<3),all=flat();
    const L=K.C.L["J"+res.start],h0=fail<0?null:H[fail];
    const lvl=fail<0?T("B2 acquis","B2 achieved"):fail===0?T("Débutant","Beginner"):fail%2===0?PL.levels[H[fail-1].lvl]+T(" acquis"," achieved"):PL.levels[h0.lvl]+T(" en cours"," in progress");
    let b='<div class="box green pop"><span class="eyebrow">Résultat</span><h2>'+esc(lvl)+'</h2>'+
      '<p>'+(fail<0?T("Tu as réussi tout le test. Le parcours n'a plus de secret majeur pour toi : passe l'examen blanc B2 pour vérifier, puis garde le rythme avec la révision.","You passed the whole test. The path holds no big secrets for you: take the B2 mock exam to check, then keep up the pace with reviews.")
        :fail===0?T("Commence au tout début : les premières leçons vont vite et posent des bases solides.","Start at the very beginning: the first lessons go quickly and lay solid foundations.")
        :T("Tu peux commencer à <b>"+esc(h0.label)+"</b>. Les leçons d'avant restent ouvertes si tu veux les relire.","You can start at <b>"+esc(h0.label)+"</b>. Earlier lessons stay open if you want to reread them."))+'</p>'+
      (L?'<p class="small muted">Point de départ conseillé : leçon '+res.start+' · '+esc(L.title)+'</p>':"")+
      '<div class="stack">'+H.map((h,hi)=>{const s=res.scores[hi];return '<div><div class="row between small"><span>'+esc(h.label)+'</span><span class="muted">'+(s===null?"non testé":s+" / 4")+'</span></div><div class="meter mini'+(s!==null&&s>=3?" green":"")+'"><i style="width:'+(s===null?0:s*25)+'%"></i></div></div>';}).join("")+'</div>'+
      '<div class="row">'+(res.start>1?'<button class="btn primary sm" data-pl="go" data-mark="1">'+T('Commencer à la leçon ','Start at lesson ')+res.start+'</button><button class="btn sm" data-pl="go">'+T('Y aller sans rien cocher','Go there without ticking anything')+'</button>':'<button class="btn primary sm" data-pl="go">'+T('Commencer la leçon 1','Start lesson 1')+'</button>')+'</div>'+
      (res.start>1?'<p class="small muted">'+T('« Commencer » marque les leçons 1 à '+(res.start-1)+' comme acquises, pour que le parcours te ramène toujours au bon endroit. Tu peux les rouvrir quand tu veux.','“Start” marks lessons 1 to '+(res.start-1)+' as done, so the path always brings you back to the right place. You can reopen them whenever you like.')+'</p>':"")+'</div>';
    const miss=all.map((x,i)=>({x,i})).filter(o=>o.i<ans.length&&ans[o.i]!==o.x.q[2]);
    if(miss.length)b+='<details class="more"><summary>'+T('Revoir mes erreurs (','Review my mistakes (')+miss.length+')</summary>'+miss.map(o=>{const q=o.x.q,a=ans[o.i];
      return '<div class="q"><div class="qt">'+esc(q[0])+'</div><div class="fb ko">'+(a===-1?T("Je ne sais pas","I don't know"):T("Ta réponse : ","Your answer: ")+esc(q[1][a]))+T(' · Réponse : <b>',' · Answer: <b>')+esc(q[1][q[2]])+'</b>. '+esc(q[3])+
        (K.C.L["J"+q[4]]?'<div class="redo"><button class="linkbtn small" data-act="open" data-id="J'+q[4]+'">'+T('Voir la leçon ','See lesson ')+q[4]+'</button></div>':"")+'</div></div>';}).join("")+'</details>';
    return b;}

  if(window.__plBound)return;window.__plBound=true;
  document.addEventListener("click",e=>{
    const el=e.target.closest("[data-pl]");if(!el||!K.P||K.ROUTE.v!=="placement")return;
    const S=st(),a=el.dataset.pl;
    if(a==="start"){S.run={seed:Math.floor(Math.random()*100000),ans:[]};save();placementView();}
    else if(a==="ans"&&S.run){S.run.ans.push(+el.dataset.k);save();placementView();}
    else if(a==="quit"){S.run=null;save();placementView();}
    else if(a==="go"&&S.res){const start=S.res.start;
      if(el.dataset.mark)for(let k=1;k<start;k++){const id="J"+k;if(K.C.L[id]){K.P.L[id]=K.P.L[id]||{};if(!K.P.L[id].done){K.P.L[id].done=true;K.P.L[id].placed=true;}}}
      K.P.last="J"+start;save();go({v:"lesson",id:"J"+start});}
  });
})();
