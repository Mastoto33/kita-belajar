/* En route · Semaine 10 (leçons 64 à 70) · A2 · Bordeaux. Contenu original.
   Hypothèse (si + présent + futur), adverbes en -ment, conditionnel (souhaits, suggestions), parler de son expérience,
   discours rapporté simple, préparation au DELF A2 et bilan du niveau. Fin du stage : Mme Girard propose un contrat à Ayu. */
(function(){
const F=o=>{o.kind="jalan";o.id="F"+o.num;LESSONS[o.id]=o;};

F({num:64,unit:210,level:"A2",title:"Le miroir d'eau",emoji:"🌊",
 goal:"Ayu accompanies a group of customers to Bordeaux. Making plans that depend on something: si + present + future.",
 dialogues:[{ico:"🌊",title:"Place de la Bourse",sit:"Bordeaux, in front of the famous water mirror. Ayu briefs her group.",lines:[
  ["Ayu","ayu","Bienvenue à Bordeaux ! Si vous regardez le miroir d'eau, vous verrez la place de la Bourse à l'envers.","Welcome to Bordeaux! If you look at the water mirror, you'll see Place de la Bourse upside down."],
  ["Cliente","other","Et s'il pleut demain, qu'est-ce qu'on fera ?","And if it rains tomorrow, what will we do?"],
  ["Ayu","ayu","S'il pleut, on visitera la Cité du Vin. S'il fait beau, on ira en bateau sur la Garonne.","If it rains, we'll visit the Cité du Vin. If it's nice, we'll go on a boat on the Garonne."],
  ["Client","other","Et si on veut acheter du vin ?","And if we want to buy wine?"],
  ["Ayu","ayu","Si vous avez le temps jeudi, je vous emmènerai chez un caviste. Il vous conseillera.","If you have time on Thursday, I'll take you to a wine shop. He'll advise you."],
  ["Cliente","other","Et ce soir, si on est fatigués ?","And tonight, if we're tired?"],
  ["Ayu","ayu","Si vous êtes fatigués, vous pourrez rester à l'hôtel. Mais vous raterez les canelés !","If you're tired, you can stay at the hotel. But you'll miss the canelés!"]]}],
 comp:[
  ["What will you see in the water mirror?",["The river","Place de la Bourse upside down","The stars"],1,"à l'envers."],
  ["What's the plan if it rains?",["A boat trip","The Cité du Vin","Stay at the hotel"],1,"la Cité du Vin."],
  ["Where will Ayu take them to buy wine?",["A supermarket","A wine shop","A castle"],1,"chez un caviste."]],
 notes:[
  {l:2,t:"Si + present → future",h:"<p>For a real possibility: <b>si + present</b>, <b>future</b> (or imperative). <i>S'il pleut, on visitera le musée. Si tu as faim, mange !</i> Never a future after si!</p>"},
  {l:1,t:"Si → s'il",h:"<p><b>si</b> becomes <b>s'</b> only before <i>il / ils</i>: <i>s'il pleut, s'ils viennent</i>. But: <i>si elle vient, si on part</i>.</p>"},
  {l:0,t:"À l'envers",h:"<p><b>à l'envers</b> = upside down / inside out / backwards. <i>Ton pull est à l'envers !</i></p>"},
  {l:6,t:"Rater",h:"<p><b>rater</b> (informal) = to miss, to fail. <i>J'ai raté mon train. Le gâteau est raté.</i> Formal: <i>manquer</i>.</p>"},
  {l:4,t:"Chez + shop person",h:"<p><b>chez</b> + a person's job = at their shop: <i>chez le caviste, chez le boulanger, chez le coiffeur</i>.</p>"}],
 pron:{html:"<p>The si-sentence has a melody: voice goes <b>up</b> at the end of the si-part, then <b>down</b> at the end. <i>S'il pleut ↗ | on visitera la Cité du Vin ↘</i></p>",say:["S'il pleut, on visitera la Cité du Vin","Si vous avez le temps","Vous raterez les canelés"]},
 culture:{title:"Bordeaux",text:"Bordeaux, on the Garonne, was once dark with soot; since its 2000s makeover it shines in golden stone and is a UNESCO site (« Port of the Moon »). The water mirror, 3,450 m², alternates thin water and fog. Try canelés, small caramelised cakes with a soft rum-vanilla inside."},
 ex1:[["S'il fait beau, on ira à la plage.","If it's nice, we'll go to the beach."],["Si tu veux, je t'aiderai.","If you want, I'll help you."],["Si vous avez faim, mangez !","If you're hungry, eat!"],["J'ai raté le bus.","I missed the bus."],["On ira chez le caviste.","We'll go to the wine shop."]],
 quiz:[
  ["« If it rains, we'll stay » :",["S'il pleut, on restera.","S'il pleuvra, on restera.","Si il pleut, on reste-ra."],0,"si + present."],
  ["« if he comes » :",["si il vient","s'il vient","s'il viendra"],1,"s'il + present."],
  ["« if she comes » :",["s'elle vient","si elle vient","si elle viendra"],1,"no elision with elle."],
  ["« upside down » :",["à l'envers","à l'endroit","au-dessous"],0,"à l'envers."],
  ["« I missed my train » (informal):",["J'ai raté mon train.","J'ai manqué à mon train.","Je suis raté mon train."],0,"rater."]],
 words:[["🪞","un miroir","mirror","uhn mee-RWAR"],["🔃","à l'envers","upside down","ah lahn-VAIR"],["🍷","le vin","wine","luh VAN"],["🧑‍🍳","un caviste","wine merchant","uhn kah-VEEST"],["🌧️","pleuvoir","to rain","pluh-VWAR"],["❌","rater","to miss","rah-TAY"],["🧁","un canelé","canelé (Bordeaux cake)","uhn kahn-LAY"],["👥","un groupe","group","uhn GROOP"]],
 cando:["Make plans with si + present + future","Give alternatives to a group","Guide visitors in a city"]});

F({num:65,unit:210,level:"A2",title:"Dégustation à Saint-Émilion",emoji:"🍇",
 goal:"A wine tasting in a château. Describing how: adverbs ending in -ment.",
 dialogues:[{ico:"🍇",title:"Dans le chai",sit:"A cool wine cellar in a château near Saint-Émilion. The owner pours a glass.",lines:[
  ["Vigneron","other","Regardez d'abord la couleur. Ensuite, sentez doucement. Et enfin, goûtez lentement.","First look at the colour. Then smell gently. And finally, taste slowly."],
  ["Cliente","other","Je sens des fruits rouges… et un peu de vanille ?","I smell red fruit… and a bit of vanilla?"],
  ["Vigneron","other","Exactement ! Le vin vieillit dix-huit mois dans des barriques de chêne.","Exactly! The wine ages eighteen months in oak barrels."],
  ["Ayu","ayu","Moi, je ne bois pas d'alcool, mais je goûte volontiers votre jus de raisin !","Me, I don't drink alcohol, but I'll gladly taste your grape juice!"],
  ["Vigneron","other","Bien sûr. Il est fait ici, naturellement, avec nos raisins de merlot.","Of course. It's made here, naturally, with our merlot grapes."],
  ["Ayu","ayu","Il est vraiment délicieux. Vous parlez de votre métier tellement passionnément !","It's really delicious. You talk about your job so passionately!"],
  ["Vigneron","other","C'est ma vie, mademoiselle. Ma famille fait du vin ici depuis cinq générations.","It's my life, miss. My family has made wine here for five generations."]]}],
 comp:[
  ["What are the three steps of tasting?",["Look, smell, taste","Smell, drink, buy","Taste, look, spit"],0,"couleur, sentez, goûtez."],
  ["How long does the wine age in barrels?",["Six months","Eighteen months","Five years"],1,"dix-huit mois."],
  ["What does Ayu taste?",["Red wine","Grape juice","Water"],1,"votre jus de raisin."]],
 notes:[
  {l:0,t:"Adverbs in -ment",h:"<p>Take the <b>feminine</b> adjective + <b>-ment</b>: <i>doux → douce → doucement, lent → lente → lentement, naturel → naturelle → naturellement</i>. Like English -ly.</p>"},
  {l:5,t:"Special cases",h:"<p>Adjective ending in a vowel: masculine + ment: <i>vrai → vraiment, poli → poliment</i>. <i>-ent / -ant</i> → <b>-emment / -amment</b>: <i>évident → évidemment, courant → couramment</i>. Irregular: <i>gentil → gentiment</i>.</p>"},
  {l:0,t:"Where the adverb goes",h:"<p>After the verb: <i>Goûtez lentement. Il parle couramment.</i> In the past, short ones go between avoir and the participle: <i>j'ai <b>bien</b> dormi, j'ai <b>vraiment</b> aimé</i>.</p>"},
  {l:3,t:"Volontiers",h:"<p><b>volontiers</b> = gladly, with pleasure. <i>Un café ? — Volontiers !</i></p>"},
  {l:3,t:"Saying no to alcohol",h:"<p><i>Je ne bois pas d'alcool.</i> No one will insist. A non-alcoholic alternative: <i>un jus de raisin, un sans-alcool</i>.</p>"}],
 pron:{html:"<p>The <b>-emment / -amment</b> adverbs sound the same: « ah-MAHN ». <i>évidemment</i> « ay-vee-dah-MAHN », <i>couramment</i> « koo-rah-MAHN ».</p>",say:["Goûtez lentement","Il est vraiment délicieux","Je parle couramment"]},
 culture:{title:"Bordeaux wine",text:"The Bordeaux region has around 6,000 wine estates, called châteaux even when they're simple farms. The medieval village of Saint-Émilion, perched above its vineyards, is a UNESCO site, with a church carved into the rock. Tastings are often free; spitting is perfectly polite, and non-drinkers are welcome."},
 ex1:[["Parlez lentement, s'il vous plaît.","Speak slowly, please."],["Elle parle couramment anglais.","She speaks English fluently."],["C'est vraiment bon.","It's really good."],["J'ai bien dormi.","I slept well."],["Un thé ? Volontiers !","A tea? Gladly!"]],
 quiz:[
  ["« slowly » :",["lentement","lentment","lentamment"],0,"lente + ment."],
  ["« really » :",["vraiement","vraiment","vrayment"],1,"vrai + ment."],
  ["« fluently » :",["courantment","couramment","couremment"],1,"-ant → -amment."],
  ["« I really liked » :",["J'ai vraiment aimé.","J'ai aimé vraiment.","Vraiment j'ai aimé."],0,"between avoir and participle."],
  ["« gladly » :",["volontiers","volontairement","voulant"],0,"volontiers."]],
 words:[["🍇","le raisin","grapes","luh ray-ZAN"],["🍷","une dégustation","tasting","ün day-güs-tah-SYOHN"],["🛢️","un tonneau, une barrique","barrel","uhn toh-NOH"],["🏰","un château","castle, wine estate","uhn shah-TOH"],["🧑‍🌾","un vigneron","winemaker","uhn vee-nyuh-ROHN"],["🐢","lentement","slowly","lahnt-MAHN"],["💯","vraiment","really","vray-MAHN"],["😊","volontiers","gladly","voh-lohn-TYAY"]],
 cando:["Form adverbs in -ment","Describe how something is done","Take part in a tasting politely"]});

F({num:66,unit:210,level:"A2",title:"La dune du Pilat",emoji:"🏜️",
 goal:"On top of Europe's highest sand dune, Ayu and Paul dream about the future. Wishes and suggestions with the conditional.",
 dialogues:[{ico:"🏜️",title:"Au sommet de la dune",sit:"The Dune du Pilat, 100 m high, the ocean on one side, the pine forest on the other.",lines:[
  ["M. Moreau","moreau","Alors, ton stage se termine dans deux semaines. Qu'est-ce que tu aimerais faire après ?","So, your internship ends in two weeks. What would you like to do afterwards?"],
  ["Ayu","ayu","J'aimerais rester à l'agence. Ce serait mon rêve de créer des circuits en Indonésie.","I'd like to stay at the agency. It would be my dream to create tours in Indonesia."],
  ["M. Moreau","moreau","Tu devrais en parler à Mme Girard. On pourrait travailler ensemble sur ce projet !","You should talk to Mme Girard about it. We could work together on this project!"],
  ["Ayu","ayu","Tu crois qu'elle serait d'accord ?","Do you think she'd agree?"],
  ["M. Moreau","moreau","À ta place, je lui proposerais un plan précis : les destinations, les prix, les dates.","If I were you, I'd suggest a precise plan to her: destinations, prices, dates."],
  ["Ayu","ayu","Bonne idée. Et toi, tu voudrais venir en Indonésie ?","Good idea. And you, would you like to come to Indonesia?"],
  ["M. Moreau","moreau","Avec plaisir ! Ça me plairait de grimper sur le Bromo. Allez, on descend en courant ?","With pleasure! I'd love to climb Bromo. Come on, shall we run down?"]]}],
 comp:[
  ["When does Ayu's internship end?",["Tomorrow","In two weeks","In two months"],1,"dans deux semaines."],
  ["What is Ayu's dream?",["To open a restaurant","To create tours in Indonesia","To live in Bordeaux"],1,"créer des circuits en Indonésie."],
  ["What does Paul advise?",["To wait","To propose a precise plan","To change jobs"],1,"un plan précis."]],
 notes:[
  {l:1,t:"The conditional",h:"<p>Same stem as the <b>future</b> + endings of the <b>imparfait</b>: <i>j'aimer<b>ais</b>, tu pourr<b>ais</b>, il ser<b>ait</b>, nous voudr<b>ions</b>, vous devr<b>iez</b>, ils fer<b>aient</b></i>.</p>"},
  {l:1,t:"Wishes",h:"<p><b>J'aimerais / Je voudrais</b> + infinitive = I'd like to. <b>Ce serait</b> + noun / adjective = it would be. <b>Ça me plairait de</b> = I'd love to.</p>"},
  {l:2,t:"Suggestions",h:"<p><b>On pourrait</b> + infinitive = we could. <b>Tu devrais</b> = you should. <b>À ta place, je…</b> + conditional = If I were you, I'd…</p>"},
  {l:0,t:"Se terminer",h:"<p><b>se terminer</b> / <b>finir</b> = to end. <i>Le film se termine à 22 h.</i></p>"},
  {l:6,t:"En courant",h:"<p><b>en</b> + -ant = while / by doing: <i>descendre en courant</i> (run down), <i>chanter en marchant</i>. You'll learn this (the gérondif) properly in B1.</p>"}],
 pron:{html:"<p>Future vs conditional with <i>je</i>: <i>j'aimerai</i> (« ay », closed) vs <i>j'aimerais</i> (« è », open). Many French speakers mix them up; just keep a slightly more open sound for the conditional.</p>",say:["J'aimerais rester à l'agence","On pourrait travailler ensemble","À ta place, je lui proposerais un plan"]},
 culture:{title:"The Arcachon Bay",text:"The Dune du Pilat, about 100 m high and 3 km long, is Europe's tallest sand dune, and it moves a few metres inland every year. It overlooks the Arcachon Bay, famous for its oysters, its stilt fishermen's huts and the Île aux Oiseaux. Climb it at sunset, with water, and run down barefoot!"},
 ex1:[["J'aimerais voyager au Japon.","I'd like to travel to Japan."],["Ce serait génial !","It would be great!"],["On pourrait aller au cinéma.","We could go to the cinema."],["À ta place, je partirais.","If I were you, I'd leave."],["Tu voudrais un café ?","Would you like a coffee?"]],
 quiz:[
  ["« I'd like » :",["j'aimerais","j'aimais","j'aimerai"],0,"conditional."],
  ["« It would be » :",["ce sera","ce serait","c'était"],1,"serait."],
  ["« We could » :",["on pourra","on pourrait","on peut"],1,"pourrait."],
  ["« If I were you » :",["Si j'étais toi","À ta place","Both"],2,"Both are correct."],
  ["« They would do » :",["ils feraient","ils faisaient","ils feront"],0,"fer- + aient."]],
 words:[["🏜️","une dune","dune","ün DÜN"],["🌊","l'océan","ocean","loh-say-AHN"],["🌲","une forêt de pins","pine forest","ün foh-RAY duh PAN"],["✨","un rêve","dream","uhn REV"],["🛠️","créer","to create","kray-AY"],["📌","précis(e)","precise","pray-SEE"],["🧗","grimper","to climb","gran-PAY"],["🔚","se terminer","to end","suh tair-mee-NAY"]],
 cando:["Express wishes with the conditional","Make suggestions and give advice","Talk about my plans for the future"]});

F({num:67,unit:210,level:"A2",title:"L'entretien",emoji:"💼",
 goal:"Mme Girard meets Ayu for a real job interview. Talking about your experience and skills.",
 dialogues:[{ico:"💼",title:"Dans le bureau",sit:"Back in Lyon, Mme Girard's office. The door is closed.",lines:[
  ["Mme Girard","girard","Ayu, j'ai lu votre projet. Parlez-moi de votre expérience.","Ayu, I've read your project. Tell me about your experience."],
  ["Ayu","ayu","Ça fait six mois que je travaille ici. J'ai déjà organisé trois circuits et accompagné un groupe à Bordeaux.","I've been working here for six months. I've already organised three tours and accompanied a group to Bordeaux."],
  ["Mme Girard","girard","Et avant ?","And before?"],
  ["Ayu","ayu","En Indonésie, j'ai travaillé deux ans dans un hôtel à Yogyakarta. Je parle indonésien, anglais, javanais et maintenant français.","In Indonesia, I worked for two years in a hotel in Yogyakarta. I speak Indonesian, English, Javanese and now French."],
  ["Mme Girard","girard","Quels sont vos points forts ? Et vos points faibles ?","What are your strengths? And your weaknesses?"],
  ["Ayu","ayu","Je suis organisée et j'aime le contact avec les clients. Mon point faible : je n'ai pas encore beaucoup d'expérience en vente.","I'm organised and I like contact with customers. My weakness: I don't have much experience in sales yet."],
  ["Mme Girard","girard","C'est honnête. Je vous donnerai ma réponse vendredi.","That's honest. I'll give you my answer on Friday."]]}],
 comp:[
  ["How long has Ayu worked at the agency?",["Two months","Six months","Two years"],1,"six mois."],
  ["Where did Ayu work before?",["In a restaurant","In a hotel in Yogyakarta","In a school"],1,"dans un hôtel."],
  ["What is Ayu's weakness?",["Languages","Not much sales experience","Being late"],1,"en vente."]],
 notes:[
  {l:1,t:"Ça fait… que",h:"<p><b>Ça fait</b> + duration + <b>que</b> + present = I've been … for. <i>Ça fait six mois que je travaille ici</i> = <i>Je travaille ici depuis six mois</i>.</p>"},
  {l:1,t:"Déjà, jamais, pas encore",h:"<p><b>J'ai déjà…</b> (I've already). <b>Je n'ai jamais…</b> (I've never). <b>Je n'ai pas encore…</b> (I haven't yet). Essential for talking about experience.</p>"},
  {l:4,t:"Points forts, points faibles",h:"<p><b>un point fort</b> = a strength, <b>un point faible</b> = a weakness. Also: <i>Je suis organisé(e), motivé(e), sérieux / sérieuse, curieux / curieuse, à l'écoute.</i></p>"},
  {l:3,t:"Languages",h:"<p>Languages are masculine, no capital: <i>le français, l'indonésien, le javanais</i>. <b>parler</b> + language without article: <i>je parle anglais</i>.</p>"},
  {l:0,t:"Parlez-moi de…",h:"<p><b>Parlez-moi de vous / de votre parcours</b> = Tell me about yourself / your background. The classic first interview question.</p>"}],
 pron:{html:"<p><b>Ça fait six mois</b>: « sah fay see MWAH » (the x of six is silent before a consonant). But <i>six ans</i> « see-ZAHN » and alone <i>six</i> « SEESS ».</p>",say:["Ça fait six mois que je travaille ici","J'ai déjà organisé trois circuits","Je suis organisée"]},
 culture:{title:"Work contracts in France",text:"The two main contracts are the CDI (permanent) and the CDD (fixed-term). A « stage » is an internship; above two months it must be paid (« gratification »). Interviews are rather formal: use vous, be on time, and prepare a CV of one page. Non-EU citizens need a work permit, often via a « titre de séjour salarié »."},
 ex1:[["Ça fait deux ans que j'habite ici.","I've been living here for two years."],["J'ai déjà travaillé dans un hôtel.","I've already worked in a hotel."],["Je n'ai jamais vu la mer.","I've never seen the sea."],["Je n'ai pas encore fini.","I haven't finished yet."],["Mon point fort, c'est l'organisation.","My strength is organisation."]],
 quiz:[
  ["« I've been studying for a year » :",["Ça fait un an que j'étudie.","Ça fait un an que j'ai étudié.","C'est un an que j'étudie."],0,"ça fait… que + present."],
  ["« I've never been to Rome » :",["Je ne suis jamais allé à Rome.","Je suis jamais pas allé à Rome.","Je n'ai jamais allé à Rome."],0,"aller → être."],
  ["« I haven't eaten yet » :",["Je n'ai pas encore mangé.","Je n'ai déjà pas mangé.","Je n'ai mangé pas encore."],0,"pas encore."],
  ["« a weakness » :",["un point fort","un point faible","un point bas"],1,"faible = weak."],
  ["« I speak Javanese » :",["Je parle le Javanais.","Je parle javanais.","Je parle en javanais."],1,"no article, no capital."]],
 words:[["💼","un entretien","interview","uhn ahn-truh-TYAN"],["📄","un CV","CV, résumé","uhn say-VAY"],["🧠","l'expérience","experience","lex-pay-RYAHNSS"],["🗂️","organisé(e)","organised","or-gah-nee-ZAY"],["💪","un point fort","strength","uhn pwan FOR"],["🪫","un point faible","weakness","uhn pwan FEBL"],["🛒","la vente","sales","lah VAHNT"],["🤝","honnête","honest","oh-NET"]],
 cando:["Talk about my experience and skills","Use ça fait… que, déjà, jamais, pas encore","Answer classic interview questions"]});

F({num:68,unit:210,level:"A2",title:"Elle m'a dit que…",emoji:"📞",
 goal:"Friday: Mme Girard has called. Ayu reports the conversation to Léa. Reported speech.",
 dialogues:[{ico:"📞",title:"La bonne nouvelle",sit:"Ayu calls Léa right after the call with Mme Girard.",lines:[
  ["Léa","lea","Alors ? Qu'est-ce qu'elle a dit ? Je n'en peux plus d'attendre !","So? What did she say? I can't stand waiting any longer!"],
  ["Ayu","ayu","Elle a dit que mon projet était excellent ! Et elle m'a demandé si je voulais un CDD d'un an.","She said my project was excellent! And she asked me if I wanted a one-year contract."],
  ["Léa","lea","Nooon ! C'est génial ! Et qu'est-ce que tu as répondu ?","Nooo! That's great! And what did you answer?"],
  ["Ayu","ayu","J'ai répondu que j'acceptais, évidemment ! Elle m'a expliqué qu'elle voulait ouvrir une destination Indonésie.","I answered that I accepted, of course! She explained that she wanted to open an Indonesia destination."],
  ["Léa","lea","Et elle t'a dit quand tu commençais ?","And did she tell you when you start?"],
  ["Ayu","ayu","Oui, le premier du mois. Mais d'abord, elle veut que je fasse une mission en Bretagne avec Paul.","Yes, on the first of the month. But first, she wants me to do an assignment in Brittany with Paul."],
  ["Léa","lea","En Bretagne ? C'est chez moi ! Je te dirai où il faut aller.","In Brittany? That's my home! I'll tell you where you have to go."]]}],
 comp:[
  ["What did Mme Girard think of the project?",["Too expensive","Excellent","Too long"],1,"excellent."],
  ["What contract is Ayu offered?",["A permanent contract","A one-year contract","An internship"],1,"un CDD d'un an."],
  ["Where is Ayu's first assignment?",["Indonesia","Brittany","Paris"],1,"en Bretagne."]],
 notes:[
  {l:1,t:"Reporting a statement",h:"<p><b>Il / Elle a dit que…</b>, <b>a expliqué que…</b>, <b>a répondu que…</b>. After a verb in the past, the present becomes <b>imparfait</b>: « Ton projet <i>est</i> excellent » → <i>Elle a dit que mon projet <b>était</b> excellent.</i></p>"},
  {l:1,t:"Reporting a question",h:"<p>Yes/no question → <b>si</b>: « Tu veux un CDD ? » → <i>Elle m'a demandé <b>si</b> je voulais un CDD.</i> Other questions keep their word: <i>Elle m'a demandé quand / où / pourquoi…</i></p>"},
  {l:1,t:"Pronouns change too",h:"<p>« <b>Ton</b> projet » becomes « <b>mon</b> projet » when Ayu reports it. Think about who is speaking!</p>"},
  {l:0,t:"Je n'en peux plus",h:"<p><b>Je n'en peux plus !</b> = I can't take it any more! (tired, impatient, or full after a big meal).</p>"},
  {l:5,t:"Elle veut que je fasse (preview)",h:"<p><i>vouloir que + subjonctif</i>: <i>que je fasse</i>. That's the subjunctive, a B1 point. Just recognise it for now!</p>"}],
 pron:{html:"<p>In reported speech, the voice stays flat: no rising question tone. Compare: <i>Tu veux un CDD ?</i> ↗ and <i>Elle m'a demandé si je voulais un CDD.</i> → ↘</p>",say:["Elle a dit que mon projet était excellent","Elle m'a demandé si je voulais un CDD","J'ai répondu que j'acceptais"]},
 culture:{title:"French bureaucracy for foreigners",text:"To work in France after studies or an internship, non-EU citizens change their residence permit at the préfecture, usually online now (ANEF website). The employer may need an authorisation. Expect paperwork, but it's very doable: keep copies of everything, and start early."},
 ex1:[["Il a dit qu'il était fatigué.","He said he was tired."],["Elle m'a demandé si j'avais faim.","She asked me if I was hungry."],["Il m'a demandé où j'habitais.","He asked me where I lived."],["J'ai répondu que oui.","I said yes."],["Je n'en peux plus !","I can't take it any more!"]],
 quiz:[
  ["« Je suis prête » → She said that…",["elle était prête","elle est prête","je suis prête"],0,"est → était."],
  ["« Tu viens ? » → He asked me…",["si je venais","que je venais","si tu viens"],0,"si + imparfait."],
  ["« Où tu habites ? » → She asked me…",["si j'habitais","où j'habitais","que j'habitais"],1,"keep où."],
  ["« I can't take it any more! » :",["Je n'en peux plus !","Je ne peux pas plus !","Je ne peux en plus !"],0,"n'en peux plus."],
  ["To report a yes/no question, use:",["que","si","quoi"],1,"si."]],
 words:[["📞","un appel","call","uhn ah-PEL"],["🗣️","demander si","to ask if","duh-mahn-DAY SEE"],["💬","expliquer","to explain","eks-plee-KAY"],["📝","un CDD","fixed-term contract","uhn say-day-DAY"],["👍","accepter","to accept","ak-sep-TAY"],["🎯","une mission","assignment","ün mee-SYOHN"],["📰","une nouvelle","piece of news","ün noo-VEL"],["😮‍💨","Je n'en peux plus !","I can't take it any more!","zhuh nahn puh PLÜ"]],
 cando:["Report what someone said","Report a question with si","Share good news"]});

F({num:69,unit:210,level:"A2",title:"Objectif DELF A2",emoji:"🎓",
 goal:"Paul suggests Ayu takes the DELF A2 exam for her residence permit. A mock speaking test.",
 dialogues:[{ico:"🎓",title:"L'oral blanc",sit:"The agency after work. Paul plays the examiner.",lines:[
  ["M. Moreau","moreau","Première partie : présentez-vous. Parlez de vous, de votre famille, de vos loisirs.","Part one: introduce yourself. Talk about yourself, your family, your hobbies."],
  ["Ayu","ayu","Je m'appelle Ayu, j'ai vingt-huit ans, je viens de Yogyakarta. J'ai un frère et une sœur. J'adore la randonnée et la cuisine.","My name is Ayu, I'm 28, I come from Yogyakarta. I have a brother. I love hiking and cooking."],
  ["M. Moreau","moreau","Deuxième partie : parlez d'un voyage qui vous a plu.","Part two: talk about a trip you enjoyed."],
  ["Ayu","ayu","L'été dernier, je suis allée en Provence. Il faisait très chaud. D'abord, j'ai vu le festival d'Avignon, ensuite…","Last summer I went to Provence. It was very hot. First, I saw the Avignon festival, then…"],
  ["M. Moreau","moreau","Parfait. Troisième partie, jeu de rôle : vous êtes au restaurant, votre plat est froid. Je suis le serveur.","Perfect. Part three, role play: you're at a restaurant, your dish is cold. I'm the waiter."],
  ["Ayu","ayu","Excusez-moi, monsieur, mon plat est froid. Pourriez-vous le réchauffer, s'il vous plaît ?","Excuse me, sir, my dish is cold. Could you warm it up, please?"],
  ["M. Moreau","moreau","Bravo ! Tu as utilisé le passé composé, l'imparfait et le conditionnel. Tu es prête !","Well done! You used the passé composé, the imparfait and the conditional. You're ready!"]]}],
 comp:[
  ["What is part one of the speaking test?",["A role play","Introducing yourself","Reading aloud"],1,"présentez-vous."],
  ["What is the role-play situation?",["A cold dish at a restaurant","A lost bag","A hotel booking"],0,"votre plat est froid."],
  ["Which tenses did Ayu use?",["Only the present","Passé composé, imparfait, conditional","Only the future"],1,"trois temps."]],
 notes:[
  {l:0,t:"DELF A2 speaking",h:"<p>About 6-8 minutes, with 10 minutes' preparation for parts 2 and 3: <b>1.</b> guided interview (introduce yourself), <b>2.</b> short monologue on a topic, <b>3.</b> role play (shop, restaurant, travel agency, complaint).</p>"},
  {l:3,t:"Show your tenses",h:"<p>Examiners love variety: one <b>passé composé</b> + one <b>imparfait</b> + one <b>futur</b> or <b>conditionnel</b>. Use connectors: <i>d'abord, ensuite, parce que, mais, donc</i>.</p>"},
  {l:5,t:"Role-play kit",h:"<p>Start with <b>Bonjour / Excusez-moi</b>, use <b>vous</b>, explain the problem, ask politely (<b>pourriez-vous…</b>), thank and close (<b>Merci, bonne journée</b>).</p>"},
  {l:1,t:"If you're stuck",h:"<p><i>Pardon, vous pouvez répéter ? Je ne connais pas le mot, mais c'est une chose pour… Comment dit-on… ?</i> Keep talking: the examiner rewards communication, not perfection.</p>"},
  {l:6,t:"Prêt(e)",h:"<p><b>prêt(e)</b> = ready. <i>Tu es prête ? — Oui, je suis prête !</i></p>"}],
 pron:{html:"<p>Speak a bit slower than you'd like, and finish your sentences with a falling tone: it sounds confident. Breathe between ideas. Clarity counts more than speed.</p>",say:["Je m'appelle Ayu, j'ai vingt-huit ans","L'été dernier, je suis allée en Provence","Pourriez-vous le réchauffer, s'il vous plaît ?"]},
 culture:{title:"Taking the DELF",text:"The DELF is taken in an Alliance Française or an exam centre (in Indonesia: the IFI in Jakarta, Bandung, Yogyakarta, Surabaya). Sessions are held several times a year. The A2 is often required for a multi-year French residence permit, and B1 for French citizenship. Practise with past papers on France Éducation International's website."},
 ex1:[["Je m'appelle… et je viens de…","My name is… and I come from…"],["L'été dernier, je suis allé(e) à…","Last summer, I went to…"],["Pourriez-vous répéter, s'il vous plaît ?","Could you repeat, please?"],["Comment dit-on… en français ?","How do you say… in French?"],["Je suis prête !","I'm ready!"]],
 quiz:[
  ["How many parts does the DELF A2 speaking test have?",["Two","Three","Five"],1,"three."],
  ["In a role play with a waiter, you use:",["tu","vous","both"],1,"vous."],
  ["« Could you repeat? » :",["Pourriez-vous répéter ?","Pouvez répéter vous ?","Répétez-vous pourriez ?"],0,"pourriez-vous."],
  ["« last summer » :",["l'été dernier","le dernier été","l'été passé dernier"],0,"l'été dernier."],
  ["« How do you say…? » :",["Comment dit-on… ?","Comment on dit-il… ?","Quoi dire… ?"],0,"comment dit-on."]],
 words:[["🎓","un examen","exam","uhn eg-zah-MAN"],["🧑‍⚖️","un examinateur","examiner","uhn eg-zah-mee-nah-TUR"],["🎭","un jeu de rôle","role play","uhn zhuh duh ROHL"],["⚽","les loisirs","hobbies","lay lwah-ZEER"],["🔁","répéter","to repeat","ray-pay-TAY"],["🔥","réchauffer","to warm up","ray-shoh-FAY"],["✅","prêt(e)","ready","PRAY, PRET"],["🏅","un diplôme","diploma","uhn dee-PLOHM"]],
 cando:["Introduce myself in an exam","Talk about a past trip for two minutes","Handle a role play at a restaurant or shop"]});

F({num:70,unit:210,level:"A2",review:true,title:"Révision de l'unité 10 · Bilan A2",emoji:"🏁",
 goal:"The end of A2! Ayu signs her contract and gets ready for Brittany. A review of the whole level.",
 dialogues:[{ico:"🥂",title:"Le pot de départ… et d'arrivée",sit:"The agency, Friday evening, a small party. Léa came from Paris, Antoine sent a card.",lines:[
  ["Mme Girard","girard","Chers collègues, il y a sept mois, Ayu ne connaissait pas Lyon. Aujourd'hui, elle signe un contrat chez nous !","Dear colleagues, seven months ago Ayu didn't know Lyon. Today she's signing a contract with us!"],
  ["Ayu","ayu","Merci à tous. Quand je suis arrivée, je ne comprenais pas la moitié des conversations. Maintenant, je rêve en français !","Thank you all. When I arrived, I didn't understand half the conversations. Now I dream in French!"],
  ["M. Moreau","moreau","Et elle a même appris à aimer le mistral !","And she even learned to like the mistral!"],
  ["Léa","lea","Antoine t'a écrit une carte. Il dit qu'il est fier de toi et qu'il viendra te voir à Lyon.","Antoine wrote you a card. He says he's proud of you and that he'll come and see you in Lyon."],
  ["Ayu","ayu","Ça me touche beaucoup. Si tout va bien, on lancera la destination Indonésie au printemps.","That touches me a lot. If all goes well, we'll launch the Indonesia destination in spring."],
  ["Mme Girard","girard","Mais d'abord, la Bretagne ! Paul et vous partirez lundi.","But first, Brittany! Paul and you will leave on Monday."],
  ["Léa","lea","Et moi, je serai votre guide officieuse. À la vôtre !","And I'll be your unofficial guide. Cheers!"]]}],
 comp:[
  ["What is Ayu signing?",["A lease","A work contract","A postcard"],1,"un contrat."],
  ["What does Antoine say in his card?",["He's proud of her","He's moving to Lyon","He's sad"],0,"il est fier de toi."],
  ["When will they launch the Indonesia destination?",["In spring","Next week","In winter"],0,"au printemps."]],
 notes:[
  {t:"Your A2 toolkit",h:"<p>You can tell stories in the past, describe your childhood, talk about plans and the future, compare, give your opinion, complain politely, write a formal e-mail, talk about your experience and handle the DELF A2. Félicitations !</p>"},
  {t:"Five tenses",h:"<div class='tbl'><b>présent</b><span>je travaille</span><b>passé composé</b><span>j'ai travaillé, je suis allée</span><b>imparfait</b><span>je travaillais</span><b>futur simple</b><span>je travaillerai</span><b>conditionnel</b><span>je travaillerais</span></div>"},
  {t:"The pronoun family",h:"<p><b>le, la, les</b> (direct) · <b>lui, leur</b> (to someone) · <b>y</b> (there) · <b>en</b> (some, of it) · <b>qui, que, où</b> (relatives) · <b>celui, le mien</b>.</p>"},
  {t:"Next: B1 in Brittany",h:"<p>In B1, Ayu explores Brittany, the Loire, Alsace and more. You'll learn the subjunctive, the plus-que-parfait, the gérondif and how to argue and debate.</p>"}],
 ex1:[["Il y a un an, je ne parlais pas français.","A year ago, I didn't speak French."],["Quand je suis arrivée, il pleuvait.","When I arrived, it was raining."],["Si tout va bien, je partirai au printemps.","If all goes well, I'll leave in spring."],["J'aimerais travailler en France.","I'd like to work in France."],["Il m'a dit qu'il était fier de moi.","He told me he was proud of me."]],
 quiz:[
  ["« I went » (a woman):",["Je suis allée.","J'ai allé.","Je suis allé."],0,"être + e."],
  ["« When I was little » :",["Quand j'étais petite","Quand j'ai été petite","Quand je suis petite"],0,"imparfait."],
  ["« I'll go » :",["j'irai","j'allerai","j'irais"],0,"futur."],
  ["« I'd like » :",["j'aimerais","j'aimerai","j'aimais"],0,"conditionnel."],
  ["« I'm calling them » :",["Je leur téléphone.","Je les téléphone.","Je lui téléphone."],0,"téléphoner à + plural."],
  ["« Yes, I'm going there » :",["Oui, j'y vais.","Oui, j'en vais.","Oui, je vais là-y."],0,"y."],
  ["« There are two (of them) » :",["Il y en a deux.","Il en y a deux.","Il y a deux en."],0,"il y en a."],
  ["« the book ___ I'm reading » :",["que","qui","où"],0,"subject after."],
  ["« If it's nice, we'll go out » :",["S'il fait beau, on sortira.","S'il fera beau, on sortira.","Si il fait beau, on sortirait."],0,"si + present → future."],
  ["« She asked me if I was ready » :",["Elle m'a demandé si j'étais prête.","Elle m'a demandé que j'étais prête.","Elle m'a demandé si je suis prête."],0,"si + imparfait."]],
 words:[["🥂","un pot","drinks party (at work)","uhn POH"],["📜","un contrat","contract","uhn kohn-TRAH"],["🦁","fier, fière","proud","FYAIR"],["💓","toucher","to touch, to move","too-SHAY"]],
 cando:["Use five tenses to talk about my life","Use all the A2 pronouns","Be ready for the DELF A2"]});

})();
