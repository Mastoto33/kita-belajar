/* En route · Semaine 5 (leçons 29 à 35) · A1 · Week-end en Normandie. Contenu original. */
(function(){
const F=o=>{o.kind="jalan";o.id="F"+o.num;LESSONS[o.id]=o;};

F({num:29,unit:205,level:"A1",title:"À la gare Saint-Lazare",emoji:"🚆",
 goal:"Spring at last. Léa, Hugo and Ayu take the train to Normandy for a long weekend.",
 dialogues:[{ico:"🚆",title:"Le départ",sit:"Gare Saint-Lazare, Friday 6:40 p.m. Departure boards everywhere.",lines:[
  ["Hugo","hugo","Notre train part à dix-neuf heures pour Rouen. Voie quatorze.","Our train leaves at 7 p.m. for Rouen. Platform fourteen."],
  ["Ayu","ayu","On a nos billets ?","Do we have our tickets?"],
  ["Léa","lea","Oui, dans l'appli. Trois allers-retours, voiture six.","Yes, in the app. Three returns, carriage six."],
  ["Haut-parleur","other","Le train numéro 3115 à destination de Rouen partira avec un retard de dix minutes.","Train number 3115 to Rouen will depart ten minutes late."],
  ["Ayu","ayu","Il a combien de retard ? Je n'ai pas compris.","How late is it? I didn't understand."],
  ["Hugo","hugo","Dix minutes. Classique ! On a le temps d'acheter un sandwich.","Ten minutes. Typical! We have time to buy a sandwich."],
  ["Ayu","ayu","Le voyage dure combien de temps ?","How long is the journey?"],
  ["Léa","lea","Une heure et quart. On arrive vers vingt heures trente.","An hour and a quarter. We arrive around 8:30 p.m."]]}],
 comp:[
  ["Where are they going?",["Rouen","Rennes","Lyon"],0,"pour Rouen."],
  ["How late is the train?",["5 minutes","10 minutes","1 hour"],1,"dix minutes de retard."],
  ["How long is the journey?",["45 minutes","An hour and a quarter","Two hours"],1,"une heure et quart."]],
 notes:[
  {l:2,t:"Un aller-retour",h:"<p><b>un aller simple</b> = a one-way ticket; <b>un aller-retour</b> = a return ticket. On trains: <b>la voie</b> (platform), <b>la voiture</b> (carriage), <b>la place</b> (seat).</p>"},
  {l:3,t:"Station announcements",h:"<p>Key words: <b>à destination de</b> (to), <b>en provenance de</b> (from), <b>un retard</b> (a delay), <b>supprimé</b> (cancelled), <b>départ / arrivée</b>. Announcements use the future: <i>partira</i> (will leave).</p>"},
  {l:4,t:"Je n'ai pas compris",h:"<p><b>Je n'ai pas compris</b> = I didn't understand (past). Present: <i>je ne comprends pas</i>. Both are very useful!</p>"},
  {l:6,t:"Durer",h:"<p><b>Ça dure combien de temps ?</b> = How long does it last? <i>Le film dure deux heures. Le voyage dure une heure.</i></p>"},
  {l:7,t:"Vers",h:"<p><b>vers</b> + time = around: <i>vers vingt heures</i>. <b>vers</b> + place = towards.</p>"}],
 pron:{html:"<p>Station announcements use the 24-hour clock and full numbers: « dix-neuf heures quarante-deux ». Practise reading departure boards aloud: <i>19 h 05 → dix-neuf heures cinq</i>.</p>",say:["un aller-retour","Voie quatorze","Je n'ai pas compris"]},
 culture:{title:"Trains in France",text:"France has one of Europe's densest rail networks. TGV high-speed trains link big cities; regional TER and Intercités trains serve smaller towns. Book on SNCF Connect, and keep your ticket on your phone: inspectors check on board."},
 ex1:[["Un aller-retour pour Rouen, s'il vous plaît.","A return ticket to Rouen, please."],["Le train part de quelle voie ?","Which platform does the train leave from?"],["Le train a dix minutes de retard.","The train is ten minutes late."],["Le voyage dure une heure.","The journey takes an hour."],["On arrive vers vingt heures.","We arrive around 8 p.m."]],
 quiz:[
  ["« a one-way ticket » :",["un aller simple","un aller-retour","un retour"],0,"aller simple."],
  ["« platform » :",["la voie","la voiture","la place"],0,"la voie."],
  ["« en provenance de Lyon » means:",["going to Lyon","coming from Lyon","stopping at Lyon"],1,"provenance = origin."],
  ["« I didn't understand » :",["Je ne comprends pas.","Je n'ai pas compris.","Je ne compris pas."],1,"past."],
  ["« around 8 p.m. » :",["vers vingt heures","à peu vingt heures","pour vingt heures"],0,"vers."]],
 words:[["🚆","le train","train","luh TRAN"],["🎟️","un billet","ticket (train, show)","uhn bee-YAY"],["🚉","la gare","railway station","lah GAR"],["🛤️","la voie","platform, track","lah VWAH"],["⏰","un retard","delay","uhn ruh-TAR"],["↔️","un aller-retour","return ticket","uhn ah-lay ruh-TOOR"],["⌛","durer","to last","dü-RAY"],["🛬","arriver","to arrive","ah-ree-VAY"]],
 cando:["Buy a train ticket","Understand a station announcement","Ask how long a journey takes"]});

F({num:30,unit:205,level:"A1",title:"Rouen",emoji:"⛪",
 goal:"Saturday morning in Rouen: half-timbered houses, a huge cathedral, and the place where Joan of Arc died.",
 dialogues:[{ico:"⛪",title:"La ville aux cent clochers",sit:"Rue du Gros-Horloge, under the great clock.",lines:[
  ["Ayu","ayu","Regardez ces maisons ! Elles sont toutes de travers !","Look at these houses! They're all crooked!"],
  ["Léa","lea","Ce sont des maisons à colombages. Elles ont cinq cents ans.","They're half-timbered houses. They're five hundred years old."],
  ["Hugo","hugo","Et voilà le Gros-Horloge. Cette horloge n'a qu'une aiguille !","And here's the Gros-Horloge. This clock has only one hand!"],
  ["Ayu","ayu","Une seule ? Pourquoi ?","Only one? Why?"],
  ["Hugo","hugo","Au Moyen Âge, on n'avait pas besoin des minutes !","In the Middle Ages, people didn't need minutes!"],
  ["Léa","lea","Après, on va à la place du Vieux-Marché. C'est là que Jeanne d'Arc est morte, en 1431.","After that, we're going to the Place du Vieux-Marché. That's where Joan of Arc died, in 1431."],
  ["Ayu","ayu","Jeanne d'Arc… C'est une héroïne nationale, comme Kartini chez nous ?","Joan of Arc… She's a national heroine, like Kartini for us?"],
  ["Léa","lea","Oui, un peu. Mais Jeanne était une guerrière. Elle avait dix-neuf ans.","Yes, a bit. But Joan was a warrior. She was nineteen."]]}],
 comp:[
  ["How old are the half-timbered houses?",["50 years","500 years","5,000 years"],1,"cinq cents ans."],
  ["What's special about the Gros-Horloge?",["It's silent","It has only one hand","It's made of gold"],1,"une seule aiguille."],
  ["How old was Joan of Arc when she died?",["Nineteen","Thirty-one","Ninety"],0,"dix-neuf ans."]],
 notes:[
  {l:0,t:"Ce, cet, cette, ces",h:"<p>Demonstratives = this / that / these: <b>ce</b> train (m.), <b>cet</b> homme (m. + vowel), <b>cette</b> maison (f.), <b>ces</b> maisons (pl.).</p>"},
  {l:0,t:"Regardez !",h:"<p><b>Regardez !</b> (vous) / <b>Regarde !</b> (tu) = Look! <b>regarder</b> = to look at; <b>voir</b> = to see.</p>"},
  {l:1,t:"Ce sont…",h:"<p><b>C'est</b> + singular, <b>ce sont</b> + plural: <i>c'est une maison, ce sont des maisons</i>. In speech, many people say <i>c'est des maisons</i>.</p>"},
  {l:2,t:"Ne… que",h:"<p><b>ne… que</b> = only: <i>Elle n'a qu'une aiguille</i> = it has only one hand. Same as <i>seulement</i>: <i>Elle a seulement une aiguille.</i></p>"},
  {l:5,t:"C'est là que…",h:"<p><b>C'est là que</b> = that's where. <i>C'est là que j'habite.</i> You'll also see <i>c'est ici que</i>.</p>"}],
 pron:{html:"<p><i>Rouen</i> = « roo-AHN ». <i>Jeanne d'Arc</i> = « zhahn DARK ». <i>Moyen Âge</i> = « mwah-yen AHZH ». <i>horloge</i> = « or-LOZH ».</p>",say:["Regardez ces maisons !","C'est là que…","Jeanne d'Arc"]},
 culture:{title:"Rouen and Joan of Arc",text:"Rouen, capital of Normandy, was painted over thirty times by Monet (his famous cathedral series). Joan of Arc, a peasant girl who led French armies in the Hundred Years' War, was burnt there in 1431 by the English and their allies. She became a saint in 1920."},
 ex1:[["Regardez cette cathédrale !","Look at this cathedral!"],["Ces maisons sont très vieilles.","These houses are very old."],["Cette horloge n'a qu'une aiguille.","This clock has only one hand."],["C'est là que Jeanne d'Arc est morte.","That's where Joan of Arc died."],["Ce sont des maisons à colombages.","They're half-timbered houses."]],
 quiz:[
  ["« this man » :",["ce homme","cet homme","cette homme"],1,"cet before a vowel sound."],
  ["« these streets » :",["cettes rues","ces rues","ce rues"],1,"ces."],
  ["« I only have ten euros » :",["Je n'ai que dix euros.","Je n'ai pas que dix euros.","J'ai que ne dix euros."],0,"ne… que."],
  ["« They are tourists » :",["C'est des touristes. / Ce sont des touristes.","Il sont touristes.","Ce est des touristes."],0,"ce sont (or spoken c'est)."],
  ["« Look! » (tu) :",["Regarde !","Regardes !","Voir !"],0,"-er imperative drops the s."]],
 words:[["⛪","une cathédrale","cathedral","ün kah-tay-DRAL"],["🏘️","une maison","house","ün meh-ZOHN"],["🕰️","une horloge","clock","ün or-LOZH"],["👀","regarder","to look at","ruh-gar-DAY"],["👁️","voir","to see","VWAHR"],["🏰","le Moyen Âge","the Middle Ages","luh mwah-yen AHZH"],["👴","vieux, vieille","old","VYUH, VYAY"],["☝️","seulement","only","suhl-MAHN"]],
 cando:["Point things out with ce, cette, ces","Say only with ne… que","Visit a historic town"]});

F({num:31,unit:205,level:"A1",title:"Le Mont-Saint-Michel",emoji:"🏰",
 goal:"Sunday: the Mont-Saint-Michel, rising from the sand. Ayu has seen it on a thousand postcards.",
 dialogues:[{ico:"🌊",title:"Dans la baie",sit:"The footbridge to the Mont, wind and sun.",lines:[
  ["Ayu","ayu","Quelle merveille ! C'est encore plus beau qu'en photo.","What a marvel! It's even more beautiful than in photos."],
  ["Léa","lea","Attends de voir la marée. Ici, la mer monte très vite.","Wait until you see the tide. Here, the sea comes in very fast."],
  ["Hugo","hugo","On dit qu'elle monte à la vitesse d'un cheval au galop !","They say it rises as fast as a galloping horse!"],
  ["Ayu","ayu","C'est vrai ?","Is that true?"],
  ["Léa","lea","C'est un peu exagéré. Mais c'est dangereux de marcher seul dans la baie.","It's a bit exaggerated. But it's dangerous to walk alone in the bay."],
  ["Ayu","ayu","Il y a combien de marches jusqu'à l'abbaye ?","How many steps are there up to the abbey?"],
  ["Hugo","hugo","Beaucoup trop ! Mais la vue en haut est magnifique.","Far too many! But the view at the top is magnificent."],
  ["Ayu","ayu","C'est comme Borobudur : on monte, et on mérite la vue !","It's like Borobudur: you climb, and you earn the view!"]]}],
 comp:[
  ["What does Ayu think of the Mont?",["It's smaller than in photos","It's even more beautiful than in photos","It's too crowded"],1,"plus beau qu'en photo."],
  ["What's dangerous?",["Walking alone in the bay","Climbing the stairs","Swimming"],0,"marcher seul dans la baie."],
  ["What does Ayu compare the Mont to?",["Prambanan","Borobudur","Bromo"],1,"comme Borobudur."]],
 notes:[
  {l:0,t:"Quel(le) + noun !",h:"<p><b>Quelle merveille !</b> = What a marvel! <b>Quel</b> + noun makes an exclamation: <i>Quel temps ! Quelle vue ! Quels beaux enfants !</i></p>"},
  {l:0,t:"Plus… que",h:"<p>Comparison: <b>plus</b> + adjective + <b>que</b> = more … than; <b>moins … que</b> = less … than; <b>aussi … que</b> = as … as. <i>C'est plus beau qu'en photo.</i> Careful: <b>bon → meilleur</b> (better).</p>"},
  {l:2,t:"On dit que…",h:"<p><b>On dit que</b> = they say that, people say that. <b>on</b> can mean « people in general ».</p>"},
  {l:4,t:"C'est + adjective + de + verb",h:"<p><i>C'est dangereux <b>de</b> marcher seul.</i> = It's dangerous to walk alone. <i>C'est facile de comprendre. C'est important de dormir.</i></p>"},
  {l:6,t:"En haut, en bas",h:"<p><b>en haut</b> = at the top, upstairs; <b>en bas</b> = at the bottom, downstairs. <i>monter</i> = to go up, <i>descendre</i> = to go down.</p>"}],
 pron:{html:"<p><i>Mont-Saint-Michel</i> = « mohn san mee-SHEL ». <b>ch</b> = « sh ». <i>merveille</i> = « mair-VAY ». <i>abbaye</i> = « ah-bay-EE ».</p>",say:["Quelle merveille !","C'est plus beau qu'en photo","La vue est magnifique"]},
 culture:{title:"The Mont-Saint-Michel",text:"A rocky island crowned by an abbey founded in 708, on the border between Normandy and Brittany. The bay has some of Europe's biggest tides: up to 14 metres between low and high water. Never cross the sand without a qualified guide."},
 ex1:[["Quelle belle vue !","What a beautiful view!"],["C'est plus grand que Rouen.","It's bigger than Rouen."],["C'est dangereux de nager ici.","It's dangerous to swim here."],["On monte jusqu'à l'abbaye.","We're going up to the abbey."],["La mer monte très vite.","The sea comes in very fast."]],
 quiz:[
  ["« What a day! » :",["Quel jour !","Quelle jour !","Que jour !"],0,"le jour (m.): quel."],
  ["« Paris is bigger than Rouen » :",["Paris est plus grand que Rouen.","Paris est plus grand de Rouen.","Paris est grand plus que Rouen."],0,"plus … que."],
  ["« better » (bon) :",["plus bon","meilleur","mieux bon"],1,"bon → meilleur."],
  ["« It's easy to understand » :",["C'est facile de comprendre.","C'est facile comprendre.","Il est facile à comprendre de."],0,"c'est + adj + de + verb."],
  ["« at the top » :",["en haut","en bas","au fond"],0,"en haut."]],
 words:[["🌊","la mer","sea","lah MAIR"],["🌗","la marée","tide","lah mah-RAY"],["🏞️","la baie","bay","lah BAY"],["🏯","une abbaye","abbey","ün ah-bay-EE"],["⬆️","monter","to go up","mohn-TAY"],["⬇️","descendre","to go down","day-SAHN-druh"],["🌅","la vue","view","lah VÜ"],["✨","magnifique","magnificent","mah-nyee-FEEK"]],
 cando:["Exclaim with quel","Compare things","Describe a landscape"]});

F({num:32,unit:205,level:"A1",title:"Crêpes, cidre et camembert",emoji:"🥞",
 goal:"Lunch in a crêperie near the Mont. A Normandy-Brittany feast, and a polite way to say « not for me ».",
 dialogues:[{ico:"🥞",title:"À la crêperie",sit:"A stone house, wooden tables, a smell of butter.",lines:[
  ["La serveuse","other","Vous avez choisi ?","Have you chosen?"],
  ["Léa","lea","Oui, une galette complète pour moi : jambon, œuf, fromage.","Yes, a galette complète for me: ham, egg, cheese."],
  ["Ayu","ayu","Pour moi, une galette sans jambon, avec des champignons et du fromage, s'il vous plaît.","For me, a galette without ham, with mushrooms and cheese, please."],
  ["La serveuse","other","Pas de problème. Et à boire ? Une bolée de cidre ?","No problem. And to drink? A bowl of cider?"],
  ["Ayu","ayu","Le cidre, c'est de l'alcool ?","Is cider alcoholic?"],
  ["La serveuse","other","Oui, un peu. Mais on a aussi du jus de pomme de la ferme.","Yes, a little. But we also have farm apple juice."],
  ["Ayu","ayu","Alors un jus de pomme. Et en dessert, une crêpe au caramel au beurre salé !","Then an apple juice. And for dessert, a salted butter caramel crêpe!"],
  ["Hugo","hugo","Et un plateau de fromages normands pour finir ! Camembert, livarot, pont-l'évêque…","And a Normandy cheese board to finish! Camembert, livarot, pont-l'évêque…"],
  ["Ayu","ayu","Euh… le livarot, ça sent très fort. Non merci, ce n'est pas pour moi !","Um… livarot smells really strong. No thanks, it's not for me!"]]}],
 comp:[
  ["What's in Léa's galette?",["Ham, egg, cheese","Mushrooms and cheese","Caramel"],0,"complète."],
  ["What does Ayu drink?",["Cider","Apple juice","Water"],1,"un jus de pomme."],
  ["Which cheese does Ayu refuse?",["Camembert","Livarot","Comté"],1,"Ça sent très fort."]],
 notes:[
  {l:2,t:"Avec, sans",h:"<p><b>avec</b> = with, <b>sans</b> = without. <i>Une galette sans jambon. Un café sans sucre. Du thé avec du lait.</i> Perfect to adapt any dish.</p>"},
  {l:0,t:"Vous avez choisi ?",h:"<p>« Have you chosen? » uses the <b>passé composé</b>: <b>avoir</b> + past participle (<i>choisi</i>). Answer: <i>Oui, j'ai choisi.</i> You'll see much more of it in A2.</p>"},
  {l:6,t:"Au, à la : flavours",h:"<p>Flavours and fillings use <b>à</b> + article: <i>une crêpe <b>au</b> sucre, <b>au</b> chocolat, <b>à la</b> confiture, <b>aux</b> pommes</i>.</p>"},
  {l:8,t:"Saying no politely",h:"<p><b>Non merci, ce n'est pas pour moi</b>, <b>Je n'aime pas trop</b>, <b>Je n'ai plus faim</b> (I'm full). All polite, nobody will insist… except a French grandmother.</p>"},
  {l:4,t:"C'est de l'alcool ?",h:"<p>Asking what's inside: <b>Il y a de l'alcool / du porc / des noix dedans ?</b> Useful for halal, vegetarian or allergies.</p>"}],
 pron:{html:"<p><i>galette</i> = « gah-LET ». <i>cidre</i> = « SEE-druh ». <i>champignons</i> = « shahn-pee-NYOHN » (gn = ny). <i>jambon</i> = « zhahn-BOHN ».</p>",say:["une galette sans jambon","un jus de pomme","Non merci, ce n'est pas pour moi"]},
 culture:{title:"Galettes and crêpes",text:"In Brittany and Normandy, the savoury galette is made from buckwheat flour and the sweet crêpe from wheat flour. Normandy's apples give cider, apple juice and calvados; its cows give camembert, butter and cream. Salted butter caramel was invented in Brittany in the 1970s."},
 ex1:[["Une galette sans jambon, s'il vous plaît.","A galette without ham, please."],["Il y a de l'alcool dedans ?","Is there alcohol in it?"],["Une crêpe au chocolat.","A chocolate crêpe."],["Non merci, ce n'est pas pour moi.","No thanks, it's not for me."],["Vous avez choisi ?","Have you chosen?"]],
 quiz:[
  ["« without sugar » :",["sans sucre","avec sucre","pas sucre"],0,"sans."],
  ["« a strawberry (la fraise) ice cream » :",["une glace à la fraise","une glace au fraise","une glace de fraise"],0,"à la + feminine."],
  ["« apple tart » :",["une tarte aux pommes","une tarte à pommes","une tarte des pommes"],0,"aux + plural."],
  ["« I'm full » :",["Je suis plein.","Je n'ai plus faim.","J'ai fini faim."],1,"je n'ai plus faim."],
  ["The buckwheat pancake is:",["une crêpe","une galette","une gaufre"],1,"galette."]],
 words:[["🥞","une crêpe","crêpe","ün KREP"],["🫓","une galette","buckwheat pancake","ün gah-LET"],["🍎","le cidre","cider","luh SEE-druh"],["🧃","un jus","juice","uhn ZHÜ"],["🍄","un champignon","mushroom","uhn shahn-pee-NYOHN"],["🥓","le jambon","ham","luh zhahn-BOHN"],["➕","avec","with","ah-VEK"],["➖","sans","without","SAHN"]],
 cando:["Adapt a dish with avec and sans","Order flavours with au, à la, aux","Refuse food politely"]});

F({num:33,unit:205,level:"A1",title:"Omaha Beach",emoji:"🕊️",
 goal:"On the way back, a stop at the D-Day beaches. Antoine asked them to bring back a photo of the American cemetery.",
 dialogues:[{ico:"🕊️",title:"Sur la plage",sit:"Omaha Beach, late afternoon, very quiet.",lines:[
  ["Ayu","ayu","C'est calme ici. C'est difficile d'imaginer la guerre.","It's calm here. It's hard to imagine the war."],
  ["Léa","lea","Le 6 juin 1944, des milliers de soldats sont arrivés sur ces plages.","On 6 June 1944, thousands of soldiers arrived on these beaches."],
  ["Hugo","hugo","Des Américains, des Britanniques, des Canadiens… et des Français aussi.","Americans, Britons, Canadians… and French too."],
  ["Ayu","ayu","Pourquoi ils sont venus en Normandie ?","Why did they come to Normandy?"],
  ["Léa","lea","Pour libérer la France et l'Europe des nazis. C'est le Débarquement.","To free France and Europe from the Nazis. It's the D-Day landings."],
  ["Ayu","ayu","Mon grand-père parlait de la guerre en Indonésie, contre les Japonais, puis l'indépendance en 1945.","My grandfather used to talk about the war in Indonesia, against the Japanese, then independence in 1945."],
  ["Léa","lea","La même année que la fin de la guerre en Europe. C'est fou, l'histoire.","The same year as the end of the war in Europe. History is crazy."],
  ["Hugo","hugo","Allez, on fait la photo pour Antoine. Il va être ému.","Come on, let's take the photo for Antoine. He'll be moved."]]}],
 comp:[
  ["What happened on 6 June 1944?",["The war began","The D-Day landings","Paris was freed"],1,"le Débarquement."],
  ["Which nationalities does Hugo mention?",["Americans, Britons, Canadians, French","Germans and Italians","Only Americans"],0,"et des Français aussi."],
  ["What links 1945 for France and Indonesia?",["End of the war in Europe / Indonesian independence","Two Olympic Games","Two kings"],0,"la même année."]],
 notes:[
  {l:1,t:"Dates",h:"<p>Dates: <b>le</b> + number + month + year: <i>le 6 juin 1944</i> (« le six juin mil neuf cent quarante-quatre »). The first day: <b>le premier</b> mai. <b>en</b> + year: <i>en 1945</i>.</p>"},
  {l:1,t:"Big numbers",h:"<p><b>mille</b> (1,000, never with s), <b>deux mille</b>, <b>un million</b>. Years: <i>1944</i> = mille neuf cent quarante-quatre; <i>2026</i> = deux mille vingt-six. <b>des milliers</b> = thousands.</p>"},
  {l:2,t:"Nationalities in the plural",h:"<p>As nouns, nationalities take a capital: <b>des Américains, les Français</b>. As adjectives, no capital: <i>un soldat américain</i>.</p>"},
  {l:3,t:"Sont venus, sont arrivés",h:"<p>Some verbs make their past with <b>être</b>: <i>ils sont venus, ils sont arrivés, elle est morte</i>. Just recognise them for now: A2 will explain.</p>"},
  {l:5,t:"Parlait : used to talk",h:"<p><i>Mon grand-père parlait</i> = my grandfather used to talk. That's the <b>imparfait</b>, for habits in the past. Another A2 preview!</p>"}],
 pron:{html:"<p><i>mil neuf cent quarante-quatre</i>: practise years in one breath. <i>Débarquement</i> = « day-bar-kuh-MAHN ». <i>ému</i> = « ay-MÜ ».</p>",say:["le six juin mille neuf cent quarante-quatre","des milliers de soldats","le Débarquement"]},
 culture:{title:"D-Day",text:"Operation Overlord, on 6 June 1944, was the largest seaborne invasion in history: about 156,000 Allied soldiers landed on five Normandy beaches. Paris was liberated on 25 August 1944. Museums, cemeteries and memorials line the coast; visitors are asked to stay respectful and quiet."},
 ex1:[["Le six juin mille neuf cent quarante-quatre.","The sixth of June 1944."],["Des milliers de soldats sont arrivés.","Thousands of soldiers arrived."],["L'Indonésie est indépendante depuis 1945.","Indonesia has been independent since 1945."],["C'est difficile d'imaginer la guerre.","It's hard to imagine the war."],["On fait une photo ?","Shall we take a photo?"]],
 quiz:[
  ["« 1 May » :",["le un mai","le premier mai","le première mai"],1,"le premier."],
  ["2,000 :",["deux milles","deux mille","deux mil"],1,"mille never takes s."],
  ["« in 1945 » :",["en 1945","à 1945","dans 1945"],0,"en + year."],
  ["« the French » (people) :",["les français","les Français","le Français"],1,"capital for people."],
  ["« thousands of » :",["des milliers de","des mille de","milles de"],0,"des milliers de."]],
 words:[["🏖️","la plage","beach","lah PLAHZH"],["⚔️","la guerre","war","lah GAIR"],["🪖","un soldat","soldier","uhn sol-DAH"],["🗽","libérer","to free","lee-bay-RAY"],["🇮🇩","l'indépendance (f.)","independence","lan-day-pahn-DAHNSS"],["🔢","mille","thousand","MEEL"],["📜","l'histoire (f.)","history; story","lees-TWAHR"],["🥹","ému(e)","moved (emotion)","ay-MÜ"]],
 cando:["Say dates and years","Use big numbers","Talk about a historic place"]});

F({num:34,unit:205,level:"A1",title:"Une carte postale",emoji:"💌",
 goal:"Back in Paris, Ayu writes a postcard to her grandmother in Yogyakarta, in French: her grandmother's neighbour is a retired French teacher.",
 dialogues:[{ico:"💌",title:"Chère Eyang",sit:"Sunday night, the postcard of the Mont-Saint-Michel.",lines:[
  ["Ayu","ayu","Chère Eyang,","Dear Grandma,"],
  ["Ayu","ayu","Je t'écris de Paris. Je vais très bien et je parle de mieux en mieux français !","I'm writing to you from Paris. I'm very well and my French is getting better and better!"],
  ["Ayu","ayu","Ce week-end, j'ai visité la Normandie avec mes amis Léa et Hugo.","This weekend, I visited Normandy with my friends Léa and Hugo."],
  ["Ayu","ayu","J'ai vu le Mont-Saint-Michel. C'est un peu comme Borobudur, mais sur la mer !","I saw the Mont-Saint-Michel. It's a bit like Borobudur, but on the sea!"],
  ["Ayu","ayu","J'ai mangé des crêpes, mais je n'ai pas aimé le fromage qui sent fort.","I ate crêpes, but I didn't like the smelly cheese."],
  ["Ayu","ayu","Il fait encore frais, mais le printemps arrive. Tu me manques.","It's still cool, but spring is coming. I miss you."],
  ["Ayu","ayu","Je t'embrasse très fort. Ta petite-fille, Ayu.","Big hugs and kisses. Your granddaughter, Ayu."]]}],
 comp:[
  ["Who is the postcard for?",["Her mother","Her grandmother","Her sister"],1,"Eyang = Grandma."],
  ["What didn't Ayu like?",["The crêpes","The smelly cheese","The train"],1,"le fromage qui sent fort."],
  ["How does Ayu say « I miss you »?",["Je te manque","Tu me manques","Je manque toi"],1,"Tu me manques."]],
 notes:[
  {l:0,t:"Cher, chère",h:"<p>Letters open with <b>Cher</b> (m.) / <b>Chère</b> (f.) + name. They end with <b>Je t'embrasse</b> (family, friends), <b>Bises</b> (casual), <b>Amitiés</b> (friendly), or <b>Cordialement</b> (formal).</p>"},
  {l:2,t:"J'ai visité : the passé composé",h:"<p>Your first real past tense: <b>avoir</b> + past participle. <i>j'ai visité, j'ai mangé, j'ai aimé</i> (-er → -é). Irregular: <i>voir → j'ai vu, faire → j'ai fait, prendre → j'ai pris</i>.</p>"},
  {l:4,t:"Negative in the past",h:"<p><b>ne… pas</b> goes around <b>avoir</b>: <i>je <b>n'</b>ai <b>pas</b> aimé</i>, <i>il <b>n'</b>a <b>pas</b> mangé</i>.</p>"},
  {l:5,t:"Tu me manques",h:"<p>Upside down! <b>Tu me manques</b> = I miss you (« you are missing to me »). <i>Paris me manque</i> = I miss Paris. <i>Ma famille me manque.</i></p>"},
  {l:1,t:"De mieux en mieux",h:"<p><b>de mieux en mieux</b> = better and better; <b>de plus en plus</b> = more and more. <i>Il fait de plus en plus chaud.</i></p>"}],
 pron:{html:"<p>Past or present? <i>je mange</i> = « zhuh MAHNZH », <i>j'ai mangé</i> = « zhay mahn-ZHAY ». The « ay » sound at both ends tells you it's the past.</p>",say:["J'ai visité la Normandie","Tu me manques","Je t'embrasse"]},
 culture:{title:"La bise",text:"Between friends and family, the French greet each other with kisses on the cheeks (la bise): two in Paris, sometimes three or four elsewhere! In writing, « bises » or « je t'embrasse » is the warm way to sign off."},
 ex1:[["J'ai visité Rouen.","I visited Rouen."],["J'ai mangé des crêpes.","I ate crêpes."],["Je n'ai pas aimé le cidre.","I didn't like the cider."],["Ma famille me manque.","I miss my family."],["Je parle de mieux en mieux.","I speak better and better."]],
 quiz:[
  ["« I watched » :",["j'ai regardé","je regardé","j'ai regarder"],0,"avoir + -é."],
  ["« I saw » :",["j'ai voyé","j'ai vu","j'ai voir"],1,"voir → vu."],
  ["« I didn't eat » :",["je n'ai pas mangé","je n'ai mangé pas","je ne mangé pas"],0,"ne… pas around ai."],
  ["« I miss you » :",["Je te manque.","Tu me manques.","Je manque toi."],1,"Upside down!"],
  ["Formal letter ending:",["Bises","Cordialement","Je t'embrasse"],1,"cordialement."]],
 words:[["💌","une carte postale","postcard","ün kart pos-TAL"],["✍️","écrire","to write","ay-KREER"],["🗺️","visiter","to visit (a place)","vee-zee-TAY"],["😘","embrasser","to kiss, to hug","ahn-brah-SAY"],["💭","manquer","to be missed","mahn-KAY"],["👵","la grand-mère","grandmother","lah grahn-MAIR"],["🍃","frais, fraîche","cool, fresh","FREH, FRESH"],["📈","de mieux en mieux","better and better","duh myuh zahn MYUH"]],
 cando:["Write a postcard","Tell what I did with the passé composé","Say I miss someone"]});

F({num:35,unit:205,level:"A1",review:true,title:"Révision 5 · Bilan A1",emoji:"🏁",
 goal:"The end of A1! A review of the whole level, before Ayu heads south to Lyon.",
 dialogues:[{ico:"🎓",title:"Le bilan",sit:"The flat, a farewell dinner: Ayu is leaving for an internship in Lyon.",lines:[
  ["Antoine","antoine","Alors, Ayu, six mois en France. Votre français est excellent maintenant !","So, Ayu, six months in France. Your French is excellent now!"],
  ["Ayu","ayu","Merci, Antoine. Au début, je ne comprenais rien. Maintenant, je comprends presque tout.","Thank you, Antoine. At the start, I understood nothing. Now I understand almost everything."],
  ["Léa","lea","Et elle parle plus vite que moi !","And she speaks faster than me!"],
  ["Hugo","hugo","Lyon, c'est la capitale de la gastronomie. Tu vas adorer.","Lyon is the capital of gastronomy. You're going to love it."],
  ["Ayu","ayu","Je vais faire un stage dans une agence de voyage. Pour faire découvrir l'Indonésie aux Français !","I'm doing an internship in a travel agency. To introduce the French to Indonesia!"],
  ["Antoine","antoine","On peut se tutoyer, maintenant ? Tu vas me manquer, Ayu.","Can we use « tu » now? I'll miss you, Ayu."],
  ["Ayu","ayu","Toi aussi, Antoine. Vous allez tous me manquer. Mais je reviens bientôt !","You too, Antoine. I'll miss you all. But I'll be back soon!"]]}],
 comp:[
  ["How long has Ayu been in France?",["Six weeks","Six months","A year"],1,"six mois."],
  ["Why is Ayu going to Lyon?",["To study cooking","For an internship in a travel agency","To visit Léa's family"],1,"un stage dans une agence de voyage."],
  ["What does Antoine finally suggest?",["Using tu","Visiting Lyon","Writing letters"],0,"se tutoyer."]],
 notes:[
  {t:"Your A1 toolkit",h:"<p>You can greet, introduce yourself, describe people and places, buy things, order food, ask the way, talk about time, weather and plans, deal with simple paperwork, and tell what you did. Bravo!</p>"},
  {t:"Key verbs",h:"<div class='tbl'><b>être, avoir</b><span>je suis, j'ai</span><b>aller, faire</b><span>je vais, je fais</span><b>vouloir, pouvoir, devoir</b><span>je veux, je peux, je dois</span><b>prendre, venir, mettre, boire</b><span>je prends, je viens, je mets, je bois</span></div>"},
  {t:"Three times",h:"<p><b>Present</b>: <i>je mange</i>. <b>Near future</b>: <i>je vais manger</i>. <b>Passé composé</b> (preview): <i>j'ai mangé</i>. That's enough to tell almost any story!</p>"},
  {t:"Se tutoyer",h:"<p><b>se tutoyer</b> = to use tu with each other; <b>se vouvoyer</b> = to use vous. When an older person offers tu, it's a sign of friendship. Accept it!</p>"}],
 ex1:[["Je comprends presque tout.","I understand almost everything."],["Je vais faire un stage à Lyon.","I'm going to do an internship in Lyon."],["J'ai visité la Normandie.","I visited Normandy."],["On peut se tutoyer ?","Can we use tu?"],["Vous allez me manquer.","I'll miss you."]],
 quiz:[
  ["« We're going to leave » :",["On va partir.","On part aller.","On allons partir."],0,"aller + infinitive."],
  ["« I've lived here for six months » :",["J'habite ici depuis six mois.","J'ai habité ici pour six mois.","J'habite ici pendant six mois."],0,"depuis + present."],
  ["« some bread » :",["du pain","de la pain","des pain"],0,"du."],
  ["« Is there a lift? » :",["Il y a un ascenseur ?","Il est ascenseur ?","Y a-t-il ascenseur ?"],0,"il y a."],
  ["« I took the train » :",["J'ai pris le train.","J'ai prendu le train.","Je suis pris le train."],0,"prendre → pris."],
  ["« this street » :",["ce rue","cette rue","cet rue"],1,"cette (f.)."],
  ["« I'm a size 38 » :",["Je fais du 38.","Je suis 38.","J'ai 38."],0,"faire du + size."],
  ["« She's taller than me » :",["Elle est plus grande que moi.","Elle est plus grand de moi.","Elle est grande plus que moi."],0,"plus … que."],
  ["« Happy birthday! » :",["Bon anniversaire !","Joyeux anniversaire !","Les deux"],2,"Both are used."],
  ["« I miss France » :",["Je manque la France.","La France me manque.","Je manque à la France."],1,"La France me manque."]],
 words:[["💼","un stage","internship","uhn STAHZH"],["🧳","une agence de voyage","travel agency","ün ah-ZHAHNSS duh vwah-YAHZH"],["🤏","presque","almost","PRESK"],["🫂","se tutoyer","to say tu to each other","suh tü-twah-YAY"]],
 cando:["Talk about my progress","Use present, near future and past","Use everything from A1 in a conversation"]});

})();
