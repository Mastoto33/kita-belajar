/* En route · Semaine 2 (leçons 8 à 14) · A1 · La colocation. Contenu original. */
(function(){
const F=o=>{o.kind="jalan";o.id="F"+o.num;LESSONS[o.id]=o;};

F({num:8,unit:202,level:"A1",title:"L'appartement",emoji:"🛋️",
 goal:"Léa shows Ayu around the flat: small, on the fifth floor, without a lift. Very Parisian.",
 dialogues:[{ico:"🏠",title:"La visite",sit:"Fifth floor, rue Oberkampf. Ayu is out of breath.",lines:[
  ["Léa","lea","Voilà, c'est ici ! Ça va, les escaliers ?","Here we are! How were the stairs?"],
  ["Ayu","ayu","Cinq étages… c'est du sport !","Five floors… it's a workout!"],
  ["Léa","lea","Ha ha ! Alors, ici, c'est le salon. Il y a un canapé et une petite table.","Ha ha! So, here is the living room. There's a sofa and a little table."],
  ["Ayu","ayu","C'est joli. Et la cuisine ?","It's pretty. And the kitchen?"],
  ["Léa","lea","La cuisine est à gauche. Elle est petite, mais il y a un grand frigo.","The kitchen is on the left. It's small, but there's a big fridge."],
  ["Ayu","ayu","Et ma chambre, elle est où ?","And my room, where is it?"],
  ["Léa","lea","Au fond du couloir, à côté de la salle de bains.","At the end of the corridor, next to the bathroom."],
  ["Ayu","ayu","Oh, il y a une fenêtre sur la rue ! J'adore.","Oh, there's a window onto the street! I love it."],
  ["Léa","lea","Les toilettes sont séparées, ici, à droite. C'est très français !","The toilet is separate, here, on the right. It's very French!"]]}],
 comp:[
  ["Why is Ayu out of breath?",["She ran","There's no lift","She's ill"],1,"Five floors of stairs."],
  ["How is the kitchen?",["Big, with a small fridge","Small, with a big fridge","There's no kitchen"],1,"« Elle est petite, mais il y a un grand frigo. »"],
  ["Where is Ayu's room?",["Next to the bathroom","Next to the kitchen","Upstairs"],0,"à côté de la salle de bains."]],
 notes:[
  {l:2,t:"Ici, c'est…",h:"<p><b>Ici, c'est le salon</b> = this is the living room. <b>C'est</b> + noun or adjective is everywhere: <i>c'est joli, c'est ici, c'est très français</i>.</p>"},
  {l:4,t:"Petit, grand : before the noun",h:"<p>Most adjectives come <b>after</b> the noun (<i>une table ronde</i>), but a few short common ones come <b>before</b>: <b>petit, grand, bon, beau, joli, jeune, vieux</b>. <i>une petite table, un grand frigo</i>.</p>"},
  {l:5,t:"Où ?",h:"<p><b>où</b> = where. Everyday style: <i>Elle est où, ma chambre ?</i> More careful: <i>Où est ma chambre ?</i> Both are correct.</p>"},
  {l:6,t:"Place words",h:"<div class='tbl'><b>à côté de</b><span>next to</span><b>au fond de</b><span>at the end of</span><b>en face de</b><span>opposite</span><b>sur / sous</b><span>on / under</span><b>dans</b><span>in</span></div><p><b>de + le = du</b>: <i>au fond du couloir</i>.</p>"},
  {l:7,t:"J'adore",h:"<p><b>adorer</b> is stronger than <b>aimer</b> (to like, to love). The French say <i>J'adore !</i> very often, for food, places, films.</p>"}],
 pron:{html:"<p>The letters <b>-er, -ez, -é</b> at the end all sound « ay »: <i>adorer, vous avez, côté</i>. And <b>eau</b> sounds « oh »: <i>bureau, beau</i>.</p>",say:["la salle de bains","à côté de","J'adore !"]},
 culture:{title:"Parisian flats",text:"Many Paris buildings date from the 19th century, when Baron Haussmann rebuilt the city: stone façades, balconies, and small top-floor rooms once used by servants (chambres de bonne). Lifts were added later, if at all."},
 ex1:[["C'est le salon.","This is the living room."],["La cuisine est petite.","The kitchen is small."],["Ma chambre est où ?","Where is my room?"],["À côté de la salle de bains.","Next to the bathroom."],["Il y a une grande fenêtre.","There's a big window."]],
 quiz:[
  ["« a small table » :",["une table petite","une petite table","un petit table"],1,"petit before the noun, feminine petite."],
  ["« next to » :",["à côté de","au fond de","en face de"],0,"à côté de."],
  ["« de + le » becomes:",["de le","du","des"],1,"du."],
  ["« Where is the kitchen? » :",["Où est la cuisine ?","Quelle est la cuisine ?","Combien la cuisine ?"],0,"où = where."],
  ["Which adjective goes after the noun?",["grand","joli","rouge"],2,"Colours go after: une porte rouge."]],
 words:[["🛋️","le salon","living room","luh sah-LOHN"],["🍳","la cuisine","kitchen; cooking","lah kwee-ZEEN"],["🛁","la salle de bains","bathroom","lah sal duh BAN"],["🪟","la fenêtre","window","lah fuh-NEH-truh"],["🪜","l'escalier (m.)","stairs","less-kah-LYAY"],["🧊","le frigo","fridge","luh free-GOH"],["🤏","petit, petite","small","puh-TEE, puh-TEET"],["🗼","grand, grande","big, tall","GRAHN, GRAHND"]],
 cando:["Describe a flat","Say where things are","Place small adjectives correctly"]});

F({num:9,unit:202,level:"A1",title:"La famille d'Ayu",emoji:"👨‍👩‍👧",
 goal:"In the kitchen, Léa sees a photo on Ayu's phone. Time to talk about family.",
 dialogues:[{ico:"📷",title:"Une photo",sit:"Evening, tea in the kitchen.",lines:[
  ["Léa","lea","Oh, c'est ta famille ?","Oh, is that your family?"],
  ["Ayu","ayu","Oui ! Là, c'est mon père et ma mère, à Yogyakarta.","Yes! There, that's my father and my mother, in Yogyakarta."],
  ["Léa","lea","Et le garçon, c'est ton frère ?","And the boy, is that your brother?"],
  ["Ayu","ayu","Oui, c'est mon petit frère, Bima. Il a dix-neuf ans. Il est étudiant.","Yes, that's my little brother, Bima. He's nineteen. He's a student."],
  ["Léa","lea","Tu as des sœurs ?","Do you have sisters?"],
  ["Ayu","ayu","Une sœur, Sari. Elle est mariée et elle a deux enfants.","One sister, Sari. She's married and she has two children."],
  ["Léa","lea","Alors tu es tante ! Moi, je suis fille unique.","So you're an aunt! Me, I'm an only child."],
  ["Ayu","ayu","Ah bon ? Chez nous, les familles sont grandes. J'ai vingt-trois cousins !","Really? At home, families are big. I have twenty-three cousins!"],
  ["Léa","lea","Vingt-trois ! Tes parents sont où, pour Noël ?","Twenty-three! Where are your parents for Christmas?"],
  ["Ayu","ayu","Nous sommes musulmans, mais on fête l'Aïd tous ensemble.","We're Muslim, but we celebrate Eid all together."]]}],
 comp:[
  ["How old is Bima?",["Nine","Nineteen","Twenty-three"],1,"dix-neuf ans."],
  ["What about Sari?",["She's a student","She's married with two children","She lives in Paris"],1,"mariée, deux enfants."],
  ["Does Léa have brothers or sisters?",["One brother","Two sisters","No, she's an only child"],2,"fille unique."]],
 notes:[
  {l:1,t:"Mon, ma, mes",h:"<div class='tbl'><b>mon père</b><span>my (m.)</span><b>ma mère</b><span>my (f.)</span><b>mes parents</b><span>my (pl.)</span><b>ton / ta / tes</b><span>your (tu)</span><b>son / sa / ses</b><span>his / her</span></div><p>The word agrees with the thing owned, not the owner: <i>sa mère</i> = his OR her mother.</p>"},
  {l:3,t:"Avoir … ans",h:"<p>For age, French uses <b>avoir</b> (to have): <i>Il a dix-neuf ans</i> = he is 19 (« he has 19 years »). <i>Tu as quel âge ?</i> = How old are you?</p>"},
  {l:3,t:"No article for jobs",h:"<p><b>Il est étudiant. Elle est médecin.</b> No « un / une » after être with a job. But: <i>C'est un étudiant.</i></p>"},
  {l:4,t:"Avoir : I have",h:"<div class='tbl'><b>j'ai</b><span>nous avons</span><b>tu as</b><span>vous avez</span><b>il / elle a</b><span>ils / elles ont</span></div>"},
  {l:9,t:"On = nous",h:"<p>In everyday French, <b>on</b> often replaces <b>nous</b> (we), with the verb like il/elle: <i>on fête</i> = we celebrate. You'll hear it far more than <i>nous fêtons</i>.</p>"}],
 pron:{html:"<p><b>è / ê</b> sound like « eh »: <i>père, mère, frère, fenêtre</i>. <b>œu</b> in <i>sœur</i> is like « uh » with rounded lips: « sir » without the r.</p>",say:["mon père et ma mère","ma sœur","Il a dix-neuf ans"]},
 culture:{title:"Families in France",text:"French families are smaller than Indonesian ones: on average fewer than two children per woman. France is a secular republic (laïcité): religion is private, and about one French person in ten is Muslim."},
 ex1:[["C'est ma mère.","That's my mother."],["Mon frère a dix-neuf ans.","My brother is nineteen."],["Tu as des sœurs ?","Do you have sisters?"],["Elle est mariée.","She's married."],["Je suis fille unique.","I'm an only child (f.)."]],
 quiz:[
  ["« my sister » :",["mon sœur","ma sœur","mes sœur"],1,"sœur is feminine: ma."],
  ["« He is 19 » :",["Il est dix-neuf ans.","Il a dix-neuf ans.","Il a dix-neuf."],1,"avoir + ans."],
  ["« They have » :",["ils sont","ils ont","ils a"],1,"avoir: ils ont."],
  ["« She is a student » :",["Elle est étudiante.","Elle est une étudiante.","Elle a étudiante."],0,"No article for jobs after être."],
  ["« We celebrate » (everyday) :",["On fête","On fêtons","Nous fête"],0,"on + il/elle form."]],
 words:[["👨","le père","father","luh PAIR"],["👩","la mère","mother","lah MAIR"],["👦","le frère","brother","luh FRAIR"],["👧","la sœur","sister","lah SUR"],["👨‍👩‍👧","les parents","parents","lay pa-RAHN"],["🧒","un enfant","child","uhn nahn-FAHN"],["💍","marié(e)","married","mah-RYAY"],["🎂","avoir … ans","to be … years old","ah-VWAHR … AHN"]],
 cando:["Talk about my family","Say someone's age","Use mon, ma, mes"]});

F({num:10,unit:202,level:"A1",title:"Qu'est-ce que tu fais ?",emoji:"🎓",
 goal:"Antoine, the retired neighbour from the fourth floor, meets Ayu on the stairs. He's curious.",
 dialogues:[{ico:"🪜",title:"Dans l'escalier",sit:"Fourth-floor landing, 8 a.m.",lines:[
  ["Antoine","antoine","Bonjour, mademoiselle. Vous êtes la nouvelle colocataire de Léa ?","Good morning, miss. Are you Léa's new flatmate?"],
  ["Ayu","ayu","Bonjour, monsieur. Oui, je m'appelle Ayu.","Good morning, sir. Yes, my name is Ayu."],
  ["Antoine","antoine","Antoine Petit, enchanté. Vous êtes étudiante ?","Antoine Petit, pleased to meet you. Are you a student?"],
  ["Ayu","ayu","Oui, j'étudie le tourisme à la Sorbonne Nouvelle. Et je travaille dans un restaurant le week-end.","Yes, I study tourism at the Sorbonne Nouvelle. And I work in a restaurant at weekends."],
  ["Antoine","antoine","Vous parlez très bien français !","You speak French very well!"],
  ["Ayu","ayu","Merci, mais je parle encore lentement. Et vous, vous travaillez ?","Thank you, but I still speak slowly. And you, do you work?"],
  ["Antoine","antoine","Non, je suis à la retraite. J'étais professeur d'histoire. Maintenant, je lis et je jardine.","No, I'm retired. I was a history teacher. Now I read and I garden."],
  ["Ayu","ayu","Vous jardinez à Paris ?","You garden in Paris?"],
  ["Antoine","antoine","Sur mon balcon ! Des tomates et du basilic. Venez voir un jour !","On my balcony! Tomatoes and basil. Come and see one day!"]]}],
 comp:[
  ["What does Ayu study?",["History","Tourism","French"],1,"le tourisme."],
  ["When does she work in the restaurant?",["Every evening","At weekends","On Mondays"],1,"le week-end."],
  ["What was Antoine's job?",["A gardener","A history teacher","A cook"],1,"professeur d'histoire."]],
 notes:[
  {l:3,t:"-er verbs",h:"<p>Most French verbs end in <b>-er</b> and follow the same pattern:</p><div class='tbl'><b>je travaille</b><span>nous travaillons</span><b>tu travailles</b><span>vous travaillez</span><b>il / elle travaille</b><span>ils / elles travaillent</span></div><p>Good news: <i>travaille, travailles, travaillent</i> all sound the same!</p>"},
  {l:0,t:"Vous with an older person",h:"<p>Antoine is older and they've just met: they both use <b>vous</b>. Wait until the older person suggests <i>On se tutoie ?</i> before using tu.</p>"},
  {l:4,t:"Parler français",h:"<p><b>parler français</b> (no article) = to speak French. But <i>le français</i> = the French language: <i>J'étudie le français.</i> Languages have no capital letter.</p>"},
  {l:6,t:"À la retraite",h:"<p><b>être à la retraite</b> = to be retired. <i>J'étais</i> = I was (past of être, you'll study it later).</p>"},
  {l:8,t:"Venez voir !",h:"<p><b>Venez</b> (come, vous) + verb: <i>Venez voir !</i> = Come and see! With tu: <i>Viens voir !</i></p>"}],
 pron:{html:"<p>The endings <b>-e, -es, -ent</b> of verbs are silent: <i>ils travaillent</i> = « eel trah-VYE ». Never say the « -ent »!</p>",say:["Je travaille","Ils travaillent","Vous parlez très bien"]},
 culture:{title:"Studying in France",text:"Public universities in France are almost free for French and EU students, and much cheaper than in many countries for others. Campus France helps Indonesian students apply; many work part-time, up to 964 hours a year with a student visa."},
 ex1:[["J'étudie le tourisme.","I study tourism."],["Je travaille le week-end.","I work at weekends."],["Vous parlez français ?","Do you speak French?"],["Il est à la retraite.","He's retired."],["Venez voir !","Come and see!"]],
 quiz:[
  ["« we work » :",["nous travaillons","nous travaillez","nous travaille"],0,"nous → -ons."],
  ["« ils parlent » sounds like:",["« eel parl »","« eel parl-AHNT »","« eel parl-AY »"],0,"-ent is silent."],
  ["« I speak French » :",["Je parle le Français.","Je parle français.","Je parle française."],1,"parler français, lowercase."],
  ["Ayu meets an elderly neighbour. She uses:",["tu","vous","on"],1,"vous for respect."],
  ["« you (vous) study » :",["vous étudiez","vous étudies","vous étudient"],0,"vous → -ez."]],
 words:[["💼","travailler","to work","trah-vah-YAY"],["📚","étudier","to study","ay-tü-DYAY"],["🎓","un étudiant, une étudiante","student","ay-tü-DYAHN(T)"],["👨‍🏫","un professeur","teacher","proh-feh-SUR"],["🌱","jardiner","to garden","zhar-dee-NAY"],["🏖️","à la retraite","retired","ah lah ruh-TRET"],["🌿","le balcon","balcony","luh bal-KOHN"],["🗓️","le week-end","weekend","luh week-END"]],
 cando:["Say what I do","Conjugate -er verbs","Talk politely with an older person"]});

F({num:11,unit:202,level:"A1",title:"Quelle heure est-il ?",emoji:"⏰",
 goal:"Ayu has her first class at the university. Léa helps her plan the morning.",
 dialogues:[{ico:"⏰",title:"Le matin",sit:"7:30 a.m., the kitchen. Coffee and toast.",lines:[
  ["Ayu","ayu","Léa, quelle heure est-il ?","Léa, what time is it?"],
  ["Léa","lea","Il est sept heures et demie. Ton cours est à quelle heure ?","It's half past seven. What time is your class?"],
  ["Ayu","ayu","À neuf heures. C'est à Censier, dans le cinquième.","At nine. It's at Censier, in the fifth."],
  ["Léa","lea","Alors, tu prends la ligne sept. C'est vingt-cinq minutes.","So you take line seven. It's twenty-five minutes."],
  ["Ayu","ayu","Je pars à huit heures et quart, alors ?","So I leave at quarter past eight?"],
  ["Léa","lea","Oui, c'est bien. Le matin, le métro est plein !","Yes, that's good. In the morning, the metro is packed!"],
  ["Ayu","ayu","Et toi, tu commences à quelle heure ?","And you, what time do you start?"],
  ["Léa","lea","Moi, je travaille à la maison aujourd'hui. Je suis graphiste, je commence quand je veux !","Me, I'm working from home today. I'm a graphic designer, I start when I want!"],
  ["Ayu","ayu","La belle vie !","The good life!"]]}],
 comp:[
  ["What time is it?",["7:30","8:15","9:00"],0,"sept heures et demie."],
  ["Which metro line does Ayu take?",["Line 5","Line 7","Line 9"],1,"la ligne sept."],
  ["What is Léa's job?",["Teacher","Graphic designer","Waitress"],1,"graphiste."]],
 notes:[
  {l:0,t:"Quelle heure est-il ?",h:"<p>Ask <b>Quelle heure est-il ?</b> (or everyday: <i>Il est quelle heure ?</i>). Answer: <b>Il est</b> + number + <b>heure(s)</b>: <i>Il est une heure, il est trois heures.</i></p>"},
  {l:1,t:"Et quart, et demie, moins le quart",h:"<div class='tbl'><b>8 h 15</b><span>huit heures et quart</span><b>8 h 30</b><span>huit heures et demie</span><b>8 h 45</b><span>neuf heures moins le quart</span><b>12 h / 0 h</b><span>midi / minuit</span></div><p>Timetables use the 24-hour clock: <i>dix-huit heures</i> = 6 p.m.</p>"},
  {l:3,t:"Prendre",h:"<p><b>prendre</b> (to take) is irregular: <i>je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent</i>. Used for transport, food, drinks: <i>je prends un café</i>.</p>"},
  {l:4,t:"Partir",h:"<p><b>partir</b> = to leave: <i>je pars, tu pars, il part</i>. <i>Je pars à huit heures.</i></p>"},
  {l:7,t:"Quand",h:"<p><b>quand</b> = when. <i>Je commence quand je veux</i> = I start when I want. Question: <i>Tu pars quand ?</i></p>"}],
 pron:{html:"<p><b>heure</b> starts with a silent h, so we link: <i>deux heures</i> = « duh-ZUR », <i>neuf heures</i> = « nuh-VUR » (the f becomes v!).</p>",say:["Quelle heure est-il ?","Il est neuf heures","huit heures et quart"]},
 culture:{title:"French time",text:"Shops usually open around 9 or 10 a.m. and close at 7 or 8 p.m.; in small towns many close for lunch from 12 to 2. Lunch is around 12:30 and dinner around 8 p.m., later than in Indonesia."},
 ex1:[["Quelle heure est-il ?","What time is it?"],["Il est huit heures et demie.","It's half past eight."],["Mon cours est à neuf heures.","My class is at nine."],["Je prends la ligne sept.","I take line seven."],["Je pars maintenant.","I'm leaving now."]],
 quiz:[
  ["10:45 :",["dix heures moins le quart","onze heures moins le quart","dix heures et quart"],1,"11 h minus a quarter."],
  ["12:00 noon:",["minuit","midi","douze"],1,"midi."],
  ["« you take » (vous) :",["vous prenez","vous prendez","vous prennent"],0,"prendre: vous prenez."],
  ["« deux heures » sounds:",["« duh UR »","« duh-ZUR »","« duh-HUR »"],1,"liaison with z sound."],
  ["« I'm leaving at 8 » :",["Je pars à huit heures.","Je part huit heures.","Je pars en huit heures."],0,"partir: je pars, à + time."]],
 words:[["⏰","l'heure (f.)","hour, time","LUR"],["⏱️","une minute","minute","ün mee-NÜT"],["🌞","midi","noon","mee-DEE"],["🌚","minuit","midnight","mee-NWEE"],["🚶","partir","to leave","par-TEER"],["✋","prendre","to take","PRAHN-druh"],["▶️","commencer","to start","koh-mahn-SAY"],["📆","aujourd'hui","today","oh-zhoor-DWEE"]],
 cando:["Ask and tell the time","Use prendre and partir","Plan a schedule"]});

F({num:12,unit:202,level:"A1",title:"Hugo",emoji:"🚲",
 goal:"Léa's friend Hugo drops by with a bike and a big smile. Ayu describes him to her sister afterwards.",
 dialogues:[{ico:"🚲",title:"Un ami de Léa",sit:"Saturday afternoon, the flat's doorbell rings.",lines:[
  ["Hugo","hugo","Salut, Léa ! Oh, bonjour ! Tu dois être Ayu ?","Hi, Léa! Oh, hello! You must be Ayu?"],
  ["Ayu","ayu","Oui, c'est moi. Bonjour !","Yes, that's me. Hello!"],
  ["Hugo","hugo","Moi, c'est Hugo. Léa parle beaucoup de toi !","I'm Hugo. Léa talks about you a lot!"],
  ["Léa","lea","Hugo est livreur à vélo. Il connaît Paris par cœur.","Hugo is a bike courier. He knows Paris by heart."],
  ["Hugo","hugo","Si tu veux, je te montre la ville un dimanche !","If you want, I'll show you the city one Sunday!"]]},
 {ico:"📱",title:"Message à Sari",sit:"That evening, Ayu sends a voice message to her sister.",lines:[
  ["Ayu","ayu","Sari, j'ai un nouvel ami ! Il s'appelle Hugo.","Sari, I have a new friend! His name is Hugo."],
  ["Ayu","ayu","Il est grand et mince, il a les cheveux bruns et les yeux verts.","He's tall and slim, he has brown hair and green eyes."],
  ["Ayu","ayu","Il est très drôle et un peu bavard. Il est sympa !","He's very funny and a bit chatty. He's nice!"],
  ["Ayu","ayu","Non, ce n'est pas mon copain… c'est un ami !","No, he's not my boyfriend… he's a friend!"]]}],
 comp:[
  ["What is Hugo's job?",["Bike courier","Taxi driver","Tour guide"],0,"livreur à vélo."],
  ["What colour are Hugo's eyes?",["Brown","Blue","Green"],2,"les yeux verts."],
  ["What does Hugo offer?",["To cook dinner","To show Ayu the city","To lend her a bike"],1,"je te montre la ville."]],
 notes:[
  {l:0,t:"Tu dois être…",h:"<p><b>Tu dois être Ayu ?</b> = You must be Ayu? <b>devoir</b> = must, to have to. Hugo is young: <b>tu</b> immediately.</p>"},
  {l:2,t:"Moi, c'est…",h:"<p><b>Moi, c'est Hugo</b> = I'm Hugo: the casual way to introduce yourself. <b>moi, toi, lui, elle</b> are stressed pronouns: <i>Et toi ? Lui, il est drôle.</i></p>"},
  {t:"Describing people",h:"<p><b>Il est</b> + adjective (<i>grand, mince, drôle</i>); <b>il a</b> + hair and eyes: <i>il a les cheveux bruns, les yeux verts</i>. Note the article <b>les</b>.</p>"},
  {t:"Feminine adjectives",h:"<p>Masculine → feminine: <i>grand → grande, brun → brune, sportif → sportive, gentil → gentille, bavard → bavarde</i>. Ending in -e already: no change (<i>drôle, mince, sympa</i>).</p>"},
  {t:"Ne… pas",h:"<p>The negative wraps the verb: <b>ne</b> + verb + <b>pas</b>. <i>Ce n'est pas mon copain.</i> Before a vowel <b>ne → n'</b>. In speech, the ne often disappears: <i>C'est pas mon copain !</i></p>"}],
 pron:{html:"<p><b>ch</b> sounds « sh »: <i>cheveux, chat</i>. <b>eu</b> in <i>cheveux, bleu</i> is a rounded « uh ». <b>yeux</b> (eyes) is just « yuh ».</p>",say:["les cheveux bruns","les yeux verts","Il est sympa"]},
 culture:{title:"Copain, ami, petit ami",text:"Careful: « un copain » can be a friend, but « mon copain » usually means my boyfriend! « Un ami » is a friend; « mon petit ami » is a boyfriend. The French tease each other about this all the time."},
 ex1:[["Moi, c'est Ayu.","I'm Ayu."],["Il est grand et mince.","He's tall and slim."],["Elle a les yeux noirs.","She has dark eyes."],["Ce n'est pas mon copain.","He's not my boyfriend."],["Il est très sympa.","He's very nice."]],
 quiz:[
  ["« She is tall » :",["Elle est grand.","Elle est grande.","Elle a grande."],1,"feminine: grande."],
  ["« He has brown hair » :",["Il est les cheveux bruns.","Il a les cheveux bruns.","Il a cheveux brun."],1,"avoir + les cheveux."],
  ["Negative of « Je parle anglais » :",["Je ne parle pas anglais.","Je parle ne pas anglais.","Je pas parle anglais."],0,"ne + verb + pas."],
  ["Feminine of « gentil » :",["gentile","gentille","gentil"],1,"gentille."],
  ["« mon copain » usually means:",["my colleague","my boyfriend","my neighbour"],1,"Careful with copain!"]],
 words:[["🚲","le vélo","bike","luh vay-LOH"],["👫","un ami, une amie","friend","uhn nah-MEE"],["😂","drôle","funny","DROHL"],["🙂","sympa","nice, friendly","san-PAH"],["🧍","mince","slim","MANSS"],["💇","les cheveux","hair","lay shuh-VUH"],["👀","les yeux","eyes","lay ZYUH"],["🗣️","bavard(e)","chatty","bah-VAR(D)"]],
 cando:["Describe someone","Say no with ne… pas","Introduce myself casually"]});

F({num:13,unit:202,level:"A1",title:"Le week-end",emoji:"🎬",
 goal:"Friday evening. Léa, Hugo and Ayu try to agree on a plan for the weekend.",
 dialogues:[{ico:"🍕",title:"Les projets",sit:"Friday, 8 p.m., pizza on the sofa.",lines:[
  ["Léa","lea","Alors, on fait quoi ce week-end ?","So, what are we doing this weekend?"],
  ["Hugo","hugo","Moi, j'aime le cinéma. Il y a un bon film au Grand Rex.","Me, I like the cinema. There's a good film at the Grand Rex."],
  ["Léa","lea","Bof, je n'aime pas trop les films d'action.","Meh, I don't really like action films."],
  ["Ayu","ayu","Et un musée ? J'adore l'art. Le musée d'Orsay, c'est bien ?","And a museum? I love art. The Musée d'Orsay, is it good?"],
  ["Léa","lea","Super idée ! Et c'est gratuit le premier dimanche du mois.","Great idea! And it's free on the first Sunday of the month."],
  ["Hugo","hugo","Les musées, ce n'est pas mon truc… Mais je préfère ça au shopping !","Museums aren't my thing… But I prefer that to shopping!"],
  ["Ayu","ayu","Et après, on mange ensemble ? Je fais la cuisine.","And afterwards, shall we eat together? I'll cook."],
  ["Hugo","hugo","Ah, là, je suis d'accord à cent pour cent !","Ah, now that I agree with a hundred percent!"]]}],
 comp:[
  ["What does Hugo like?",["Cinema","Shopping","Museums"],0,"j'aime le cinéma."],
  ["When is the museum free?",["Every Sunday","The first Sunday of the month","On Mondays"],1,"le premier dimanche du mois."],
  ["What does Hugo agree with 100%?",["The museum","Ayu cooking","The film"],1,"Dinner by Ayu!"]],
 notes:[
  {l:1,t:"Aimer + le / la / les",h:"<p>After <b>aimer, adorer, préférer, détester</b>, use <b>le, la, les</b> (things in general): <i>j'aime le cinéma, j'adore l'art, je déteste les araignées</i>.</p>"},
  {l:2,t:"Ne… pas trop",h:"<p><b>Je n'aime pas trop…</b> = I don't really like… A soft, very French way to say no. <b>Bof</b> = meh, a sound of mild boredom.</p>"},
  {l:5,t:"Préférer",h:"<p><b>préférer</b>: <i>je préfère, tu préfères, il préfère, nous préférons, vous préférez</i>. <i>Je préfère le thé au café</i> = I prefer tea to coffee (à + le = au).</p>"},
  {l:6,t:"Faire",h:"<p><b>faire</b> = to do, to make: <i>je fais, tu fais, il fait, nous faisons, vous faites, ils font</i>. <i>On fait quoi ? Je fais la cuisine. Il fait du sport.</i></p>"},
  {l:7,t:"D'accord",h:"<p><b>D'accord</b> = OK, agreed. <i>Je suis d'accord</i> = I agree. Short version: <b>OK</b> or <b>Ça marche !</b></p>"}],
 pron:{html:"<p>Keep the rhythm even and stress the <b>last syllable</b> of a group: <i>on fait QUOI</i>, <i>super iDÉE</i>, <i>je suis d'acCORD</i>.</p>",say:["On fait quoi ?","J'adore l'art","Je suis d'accord"]},
 culture:{title:"Museums for free",text:"Many national museums in France are free for EU residents under 26, and some (like Orsay) are free for everyone on the first Sunday of certain months. Check the museum website: rules change."},
 ex1:[["J'aime le cinéma.","I like the cinema."],["Je n'aime pas trop le shopping.","I don't really like shopping."],["Je préfère les musées.","I prefer museums."],["On fait quoi ce week-end ?","What are we doing this weekend?"],["Je suis d'accord.","I agree."]],
 quiz:[
  ["« I love art » :",["J'adore art.","J'adore l'art.","J'adore de l'art."],1,"aimer/adorer + le/la/l'."],
  ["« we do » :",["nous faisons","nous faites","nous fons"],0,"faire: nous faisons."],
  ["« you (vous) do » :",["vous faisez","vous faites","vous fais"],1,"irregular: vous faites."],
  ["« I prefer tea to coffee » :",["Je préfère le thé au café.","Je préfère thé à café.","Je préfère le thé que le café."],0,"préférer A à B."],
  ["« Bof » expresses:",["enthusiasm","mild boredom","anger"],1,"meh."]],
 words:[["❤️","aimer","to like, to love","ay-MAY"],["😍","adorer","to love (things)","ah-doh-RAY"],["👍","préférer","to prefer","pray-fay-RAY"],["🔨","faire","to do, to make","FAIR"],["🎬","le cinéma","cinema","luh see-nay-MAH"],["🖼️","un musée","museum","uhn mü-ZAY"],["🆓","gratuit","free (of charge)","grah-TWEE"],["👌","d'accord","OK, agreed","dah-KOR"]],
 cando:["Say what I like and don't like","Suggest a plan","Use faire"]});

F({num:14,unit:202,level:"A1",review:true,title:"Révision 2",emoji:"🔁",
 goal:"Second review: home, family, daily life, tastes.",
 dialogues:[{ico:"✉️",title:"Un mail à Pak Budi",sit:"Ayu writes to her former French teacher in Yogyakarta.",lines:[
  ["Ayu","ayu","Bonjour Pak Budi ! Je suis à Paris depuis deux semaines.","Hello Pak Budi! I've been in Paris for two weeks."],
  ["Ayu","ayu","J'habite avec Léa, une graphiste bretonne. Elle est très gentille.","I live with Léa, a graphic designer from Brittany. She's very kind."],
  ["Ayu","ayu","L'appartement est petit, au cinquième étage, sans ascenseur !","The flat is small, on the fifth floor, without a lift!"],
  ["Ayu","ayu","J'étudie le tourisme le matin et je travaille le week-end.","I study tourism in the morning and work at weekends."],
  ["Ayu","ayu","J'aime les musées, mais je n'aime pas trop le métro le matin.","I like museums, but I don't really like the metro in the morning."],
  ["Ayu","ayu","Merci pour vos cours. À bientôt !","Thank you for your lessons. See you soon!"]]}],
 comp:[
  ["How long has Ayu been in Paris?",["Two days","Two weeks","Two months"],1,"depuis deux semaines."],
  ["What doesn't she really like?",["Museums","The morning metro","Her flat"],1,"le métro le matin."],
  ["Who is Pak Budi?",["Her father","Her former French teacher","Her neighbour"],1,"Her teacher in Yogyakarta."]],
 notes:[
  {t:"Verbs of the week",h:"<div class='tbl'><b>-er</b><span>je travaille, nous travaillons, vous travaillez, ils travaillent</span><b>faire</b><span>je fais, nous faisons, vous faites, ils font</span><b>prendre</b><span>je prends, nous prenons, ils prennent</span><b>partir</b><span>je pars, il part</span></div>"},
  {t:"Possessives",h:"<p><b>mon / ma / mes</b>, <b>ton / ta / tes</b>, <b>son / sa / ses</b>. Before a feminine word starting with a vowel: <b>mon</b> (<i>mon amie</i>), to keep the sound smooth.</p>"},
  {t:"Adjectives",h:"<p>Agreement: <i>grand / grande / grands / grandes</i>. Small common ones before the noun (<i>une petite table</i>), the rest after (<i>les yeux verts</i>).</p>"},
  {t:"Negation and tastes",h:"<p><b>ne… pas</b> around the verb: <i>je n'aime pas</i>. Tastes take <b>le / la / les</b>: <i>j'aime le thé</i>. Time: <i>il est huit heures et demie</i>.</p>"}],
 ex1:[["J'habite au cinquième étage.","I live on the fifth floor."],["Ma sœur a deux enfants.","My sister has two children."],["Je ne travaille pas le lundi.","I don't work on Mondays."],["Il est neuf heures moins le quart.","It's a quarter to nine."],["On fait quoi ce soir ?","What are we doing tonight?"]],
 quiz:[
  ["« my friend (f.) » :",["ma amie","mon amie","mes amie"],1,"mon before a vowel."],
  ["« They do » :",["ils font","ils faisent","ils fait"],0,"faire: ils font."],
  ["9:30 :",["neuf heures et demie","neuf heures et quart","dix heures moins demie"],0,"et demie."],
  ["« She's not tired » :",["Elle n'est pas fatiguée.","Elle pas est fatiguée.","Elle ne pas est fatiguée."],0,"ne… pas around est."],
  ["« big windows » :",["des grandes fenêtres","des fenêtres grand","des grands fenêtres"],0,"grandes (f. pl.), before the noun."],
  ["« How old are you? » (tu) :",["Tu es quel âge ?","Tu as quel âge ?","Quel âge tu es ?"],1,"avoir for age."],
  ["« I take the metro » :",["Je prends le métro.","Je prend le métro.","Je prendre le métro."],0,"je prends."],
  ["« next to the kitchen » :",["à côté de la cuisine","à côté la cuisine","à côté du cuisine"],0,"de + la."]],
 words:[["⏳","depuis","since, for (time)","duh-PWEE"],["👋","à bientôt","see you soon","ah byan-TOH"],["🚫","sans","without","SAHN"],["📧","un mail","email","uhn MEL"]],
 cando:["Write a short email about my life","Describe home, family, routine","Say what I like and dislike"]});

})();
