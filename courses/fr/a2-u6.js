/* Français A2 · Unité 6 · Lyon (leçons F36 à F42, affichées 29 à 35). Format « par point de langue » décrit dans a1-base.js.
   Réécrit depuis l'ancien format (route-w06.js) : mêmes identifiants, mêmes personnages, points A2 complétés
   (négations, on, pronominaux au passé composé, pronoms COD et COI, comparaison des quantités). Contenu original. */

G({id:"F36",num:36,unit:206,level:"A2",type:"g",title:"Les négations : ne… plus, ne… jamais, ne… rien, ne… personne",en:"Negatives: no longer, never, nothing, nobody",min:25,
 goal:"I can say that something has stopped, never happens, or that there is nothing and nobody.",
 cando:["Use ne… plus, ne… jamais, ne… pas encore","Use ne… rien and ne… personne","Place negatives in the passé composé"],
 words:[["ne… plus","no longer, not any more","nuh… PLÜ"],["ne… jamais","never","nuh… zha-MEH"],["ne… rien","nothing","nuh… RYAN"],["ne… personne","nobody","nuh… pehr-SON"],["pas encore","not yet","pa zahn-KOR"],["déjà","already","day-ZHA"],["encore","still; again","ahn-KOR"],["quelqu'un","someone","kel-KUHN"],["le TGV","high-speed train","luh tay-zhay-VAY"],["la patronne","boss (f.)","la pa-TRON"]],
 steps:[
  {t:"Ne… plus, ne… jamais, ne… pas encore",en:"No longer, never, not yet",
   rule:"Like ne… pas, these negatives go <b>around the conjugated verb</b>. <b>ne… plus</b> = no longer (it has stopped), <b>ne… jamais</b> = never, <b>ne… pas encore</b> = not yet. Each one answers a positive word: <b>encore</b> → ne… plus, <b>souvent, toujours</b> → ne… jamais, <b>déjà</b> → ne… pas encore.",
   table:[["Question","Réponse négative"],["Tu habites encore à Paris ?","Non, je n'habite plus à Paris."],["Tu prends souvent le TGV ?","Non, je ne prends jamais le TGV."],["Tu as déjà vu Lyon ?","Non, pas encore."],["Elle travaille encore ici ?","Non, elle ne travaille plus ici."]],
   note:["À l'oral","In everyday speech, ne often disappears: « J'habite plus à Paris. » Always write it, and say it in formal situations."],
   ex:["Quelle négation ?","Choose.",[
    "J'ai arrêté de fumer : je ne fume ___.|plus|jamais|pas encore","Je suis végétarien depuis toujours : je ne mange ___ de viande.|jamais|plus|rien","Le train n'est ___ arrivé : il a du retard.|pas encore|plus|rien","Tu as déjà mangé ? — Non, ___.|pas encore|pas déjà|plus encore","Négatif : Je travaille encore ici.|Je ne travaille plus ici.|Je ne travaille pas encore ici.|Je travaille ne plus ici."]]},
  {t:"Ne… rien, ne… personne",en:"Nothing, nobody",
   rule:"<b>ne… rien</b> = nothing (the opposite of <i>quelque chose</i>), <b>ne… personne</b> = nobody (the opposite of <i>quelqu'un</i>). They can also be the subject: <b>Rien ne marche.</b> <b>Personne ne répond.</b> As after pas, un / une / des become <b>de</b> after these negatives: <b>je n'ai plus de billet</b>.",
   table:[["Affirmatif","Négatif"],["Je vois quelque chose.","Je ne vois rien."],["Je connais quelqu'un à Lyon.","Je ne connais personne à Lyon."],["Quelqu'un appelle.","Personne n'appelle."],["Tout marche.","Rien ne marche."],["J'ai encore un billet.","Je n'ai plus de billet."]],
   ex:["Rien ou personne ?","Choose.",[
    "Je ne connais ___ à Lyon.|personne|rien|jamais","Il n'y a ___ dans le frigo.|rien|personne|jamais","___ ne répond au téléphone.|Personne|Rien|Jamais","Tu veux quelque chose ? — Non, je ne veux ___, merci.|rien|personne|jamais","Négatif : J'ai encore des tickets.|Je n'ai plus de tickets.|Je n'ai plus des tickets.|Je n'ai rien des tickets."]]},
  {t:"Les négations au passé composé",en:"Negatives in the passé composé",
   rule:"In the passé composé, <b>ne… plus, ne… jamais, ne… rien, ne… pas encore</b> go around the <b>auxiliary</b>: <b>je n'ai rien mangé</b>, <b>elle n'est jamais venue</b>. One exception: <b>personne</b> comes <b>after the participle</b>: <b>je n'ai vu personne</b>.",
   table:[["Négation","Exemple"],["ne… jamais","Elle n'est jamais allée à Lyon."],["ne… rien","Je n'ai rien mangé dans le train."],["ne… pas encore","Nous n'avons pas encore vu Fourvière."],["ne… plus","Il n'a plus téléphoné."],["ne… personne","Je n'ai vu personne."]],
   ex:["Au passé","Choose.",[
    "« I didn't see anybody » =|Je n'ai vu personne.|Je n'ai personne vu.|Je ne personne ai vu.","« She has never come » =|Elle n'est jamais venue.|Elle n'est venue jamais.|Elle jamais n'est venue.","« We haven't visited yet » =|Nous n'avons pas encore visité.|Nous n'avons visité pas encore.|Nous pas encore avons visité.","« I bought nothing » =|Je n'ai rien acheté.|Je n'ai acheté rien.|Je rien n'ai acheté."]]}],
 story:{t:"Le coup de fil",sit:"Gare de Lyon Part-Dieu, dimanche soir. {N} appelle Léa.",lines:[
  ["Léa","Alors, tu es bien {arrivé|arrivée} ? Tu as fait bon voyage ?","So, did you arrive safely? Did you have a good trip?"],
  ["@","Oui ! J'ai pris le TGV à quinze heures. Je n'ai rien fait : j'ai lu un peu et j'ai dormi.","Yes! I took the TGV at 3 p.m. I didn't do anything: I read a little and slept."],
  ["Léa","Tu connais quelqu'un à Lyon ?","Do you know anyone in Lyon?"],
  ["@","Non, je ne connais personne. Et je n'ai pas encore vu Mme Girard, ma nouvelle patronne.","No, I don't know anybody. And I haven't seen Mme Girard, my new boss, yet."],
  ["Léa","Elle ne t'a rien écrit ?","Hasn't she written to you?"],
  ["@","Si, un message : rendez-vous demain à neuf heures. Je n'ai jamais travaillé dans une agence de voyage !","Yes, a message: meeting tomorrow at 9. I've never worked in a travel agency!"],
  ["Léa","Bon courage ! Et tu ne m'oublies pas, d'accord ? Appelle-moi demain soir.","Good luck! And don't forget me, OK? Call me tomorrow evening."]]},
 comp:["Dans le train, le personnage…|a lu et dormi|a travaillé|a téléphoné à Mme Girard","À Lyon, le personnage connaît…|personne|Paul|beaucoup de gens","Le rendez-vous avec Mme Girard est…|demain à 9 h|ce soir|la semaine prochaine"],
 bilan:["J'ai arrêté le café : je ne bois ___ de café.|plus|jamais","Je ne connais ___ ici.|personne|rien","Il n'y a ___ à manger.|rien|personne","Tu as déjà fini ? — Non, ___.|pas encore|pas déjà","___ ne marche !|Rien|Personne","Négatif : J'ai un billet.|Je n'ai pas de billet.|Je n'ai pas un billet.","« I've never seen Lyon » =|Je n'ai jamais vu Lyon.|Je n'ai vu jamais Lyon.","« I saw nobody » =|Je n'ai vu personne.|Je n'ai personne vu.","Elle n'est ___ venue.|jamais|personne","« not yet » =|pas encore|pas déjà"],
 culture:["Lyon, la troisième ville de France","Lyon sits where two rivers meet, the Rhône and the Saône. Founded by the Romans as Lugdunum, it was the capital of the Gauls. Today it is famous for its food, its silk history, its Renaissance old town (a UNESCO World Heritage site) and the Fête des Lumières in December."]});

G({id:"F37",num:37,unit:206,level:"A2",type:"g",title:"Le pronom on et présenter quelqu'un",en:"The pronoun on, introducing people",min:25,
 goal:"I can use on in conversation, understand its three meanings and introduce colleagues.",
 cando:["Use on instead of nous in speech","Recognise on = people in general and on = someone","Introduce someone with tu or vous"],
 words:[["on","we; people; someone","ON"],["présenter","to introduce","pray-zahn-TAY"],["le/la collègue","colleague","kol-LEG"],["le guide","guide","luh GEED"],["le circuit","tour","luh seer-KWEE"],["le client, la cliente","customer","klee-YAHN, klee-YAHNT"],["choisir","to choose","shwa-ZEER"],["tutoyer","to say tu","tü-twa-YAY"],["vouvoyer","to say vous","voo-vwa-YAY"],["ensemble","together","ahn-SAHMBL"]],
 steps:[
  {t:"On = nous",en:"On = we",
   rule:"In everyday French, <b>on</b> very often means <b>nous</b>: <b>on commence à neuf heures</b> = we start at nine. The verb is always in the <b>il / elle</b> form: <b>on mange</b>, <b>on va</b>, <b>on fait</b>. Use nous in writing and in formal speech, on in conversation.",
   table:[["Nous (écrit, soutenu)","On (oral)"],["Nous commençons à 9 h.","On commence à 9 h."],["Nous allons au bouchon.","On va au bouchon."],["Nous faisons une pause.","On fait une pause."],["Nous sommes en retard.","On est en retard."]],
   note:["Accord","When on means nous, adjectives and participles with être often take the plural: « On est arrivés. » « On est contents. » Both on est arrivé and on est arrivés are accepted."],
   ex:["Conjuguez avec on","Choose.",[
    "On ___ à neuf heures.|commence|commençons|commencent","Le midi, on ___ ensemble.|mange|mangeons|mangent","On ___ au cinéma ce soir ?|va|allons|vont","« Nous faisons une pause » à l'oral :|On fait une pause.|On faisons une pause.|On font une pause.","On ___ en retard !|est|sommes|es"]]},
  {t:"On = les gens, on = quelqu'un",en:"On = people, on = someone",
   rule:"<b>On</b> can also mean <b>people in general</b>: <b>En France, on dîne vers vingt heures.</b> Or <b>someone</b> you don't name: <b>On a sonné.</b> (Someone rang the bell.) The context tells you which meaning it is.",
   table:[["Sens","Exemple","English"],["nous","Paul et moi, on part demain.","Paul and I are leaving tomorrow."],["les gens","En France, on se fait la bise.","In France, people kiss on the cheek."],["quelqu'un","On a sonné.","Someone rang the bell."],["les gens","À Lyon, on mange des quenelles.","In Lyon, people eat quenelles."]],
   ex:["Quel sens ?","Choose the meaning of on.",[
    "« En France, on dîne vers 20 h. » on =|les gens en général|nous|quelqu'un","« On a frappé à la porte. » on =|quelqu'un|nous|les gens en général","« Paul et moi, on part à midi. » on =|nous|quelqu'un|les gens en général","« On t'a appelé ce matin. » on =|quelqu'un|nous|les gens en général"]]},
  {t:"Présenter quelqu'un",en:"Introducing someone",
   rule:"To introduce someone: <b>je te présente</b> (tu) or <b>je vous présente</b> (vous) + name. The answer: <b>Enchanté !</b> (a man) or <b>Enchantée !</b> (a woman). At work, colleagues often move from vous to tu: <b>On se tutoie ?</b> With the boss and with customers, people usually keep vous.",
   table:[["Situation","On dit…"],["présenter (tu)","Je te présente Paul."],["présenter (vous)","Je vous présente Mme Girard, la directrice."],["répondre","Enchanté ! / Enchantée !"],["proposer le tu","On se tutoie ?"],["garder le vous","On se vouvoie."]],
   ex:["Que dire ?","Choose.",[
    "À une amie :|Je te présente Paul.|Je vous présente Paul.|Je présente toi Paul.","À la directrice :|Je vous présente Paul.|Je te présente Paul.|Je présente vous Paul.","Pour proposer le tu :|On se tutoie ?|On se vouvoie ?|On te tutoie ?","Léa répond :|Enchantée !|Enchantés !|Enchanter !"]]}],
 story:{t:"Bienvenue chez Voyages Lumière",sit:"Une petite agence de voyage sur la Presqu'île, lundi, 9 h.",lines:[
  ["Mme Girard","Bonjour, et bienvenue chez Voyages Lumière ! Je vous présente Paul Moreau, notre guide.","Hello, and welcome to Voyages Lumière! Let me introduce Paul Moreau, our guide."],
  ["Paul","Enchanté ! On se tutoie ? Ici, tout le monde se tutoie, sauf avec la patronne !","Nice to meet you! Shall we say tu? Here everyone does, except with the boss!"],
  ["@","Avec plaisir, Paul. Qu'est-ce que je vais faire exactement ?","With pleasure, Paul. What exactly am I going to do?"],
  ["Mme Girard","Vous allez répondre aux clients et choisir des hôtels pour nos circuits.","You're going to answer customers and choose hotels for our tours."],
  ["@","Et l'Indonésie ? Vous organisez des voyages là-bas ?","And Indonesia? Do you organise trips there?"],
  ["Mme Girard","Pas encore. C'est pour ça que je vous ai {choisi|choisie} ! On commence à neuf heures et on finit à dix-huit heures.","Not yet. That's why I chose you! We start at 9 and finish at 6 p.m."],
  ["Paul","Et à midi, on mange ensemble. Je connais un bouchon génial !","And at noon, we eat together. I know a great bouchon!"]]},
 comp:["Paul est…|guide|chauffeur|comptable","Le personnage dit « vous » à…|Mme Girard|Paul|tout le monde","À midi, à l'agence, on…|mange ensemble|rentre à la maison|travaille"],
 bilan:["On ___ à 9 h.|commence|commençons","Nous ___ au bouchon.|allons|va","« On a sonné. » on =|quelqu'un|nous","« En France, on dîne tard. » on =|les gens|quelqu'un","À un ami : « Je ___ présente Léa. »|te|vous","À la patronne : « Je ___ présente Paul. »|vous|te","Pour proposer le tu :|On se tutoie ?|On se vouvoie ?","On ___ en retard.|est|sont","« Tutoyer » =|dire tu|dire vous","Avec un client, on dit en général…|vous|tu"],
 culture:["Tu ou vous au travail","In French offices, colleagues of the same level often switch to tu quickly, but many people keep vous with their boss and with customers. When in doubt, start with vous and wait for « On se tutoie ? »."]});

G({id:"F38",num:38,unit:206,level:"A2",type:"g",title:"Les verbes pronominaux au passé composé",en:"Reflexive verbs in the passé composé",min:25,
 goal:"I can tell what I did yesterday with reflexive verbs: je me suis levé, je me suis promené.",
 cando:["Form the passé composé of reflexive verbs with être","Make the participle agree","Make it negative and ask questions"],
 words:[["se réveiller","to wake up","suh ray-vay-YAY"],["se lever","to get up","suh luh-VAY"],["se doucher","to shower","suh doo-SHAY"],["se dépêcher","to hurry","suh day-peh-SHAY"],["se reposer","to rest","suh ruh-po-ZAY"],["se promener","to go for a walk","suh prom-NAY"],["s'ennuyer","to be bored","sahn-nwee-YAY"],["se coucher","to go to bed","suh koo-SHAY"],["avoir l'air","to look, to seem","a-vwar LEHR"],["la série","TV series","la say-REE"]],
 steps:[
  {t:"Être + participe",en:"Être + participle",
   rule:"Reflexive verbs <b>always</b> form the passé composé with <b>être</b>. The reflexive pronoun stays before the auxiliary: <b>je me suis levé</b>, <b>tu t'es levé</b>, <b>il s'est levé</b>. Me, te and se become m', t', s' before es and est.",
   table:[["Pronom","Passé composé de se lever"],["je","me suis levé(e)"],["tu","t'es levé(e)"],["il / elle / on","s'est levé / s'est levée"],["nous","nous sommes levé(e)s"],["vous","vous êtes levé(e)(s)"],["ils / elles","se sont levés / se sont levées"]],
   ex:["Conjuguez","Choose.",[
    "Hier, je ___ levé à 7 h.|me suis|m'ai|me suis été","Tu ___ reposé ?|t'es|t'as|te es","Il ___ promené au bord de la Saône.|s'est|s'a|se est","Nous ___ dépêchés.|nous sommes|nous avons|sommes nous","Ils ___ couchés tard.|se sont|se ont|sont se"]]},
  {t:"L'accord du participe",en:"Making the participle agree",
   rule:"In most cases, the participle agrees with the subject, as with other verbs that take être: <b>elle s'est levée</b>, <b>ils se sont promenés</b>, <b>elles se sont reposées</b>.",
   table:[["Sujet","Exemple"],["Paul","Il s'est réveillé à 5 h."],["Léa","Elle s'est réveillée tard."],["Paul et Léa","Ils se sont promenés."],["Léa et son amie","Elles se sont promenées."]],
   note:["Pour plus tard (B1)","When a direct object follows the verb, there is no agreement: « Elle s'est lavé les mains. »"],
   ex:["Le bon accord","Choose.",[
    "Léa s'est ___ tard.|couchée|couché|couchés","Paul et Léa se sont ___.|promenés|promenées|promené","Mes sœurs se sont ___.|reposées|reposés|reposée","Paul s'est ___ à 6 h.|levé|levée|levés"]]},
  {t:"Négation et questions",en:"Negatives and questions",
   rule:"<b>Ne</b> goes before the reflexive pronoun and <b>pas</b> after the auxiliary: <b>je ne me suis pas levé</b>. To ask: <b>Tu t'es bien reposé ?</b> or <b>À quelle heure est-ce que tu t'es couché ?</b>",
   table:[["Affirmatif","Négatif"],["Je me suis ennuyé.","Je ne me suis pas ennuyé."],["Elle s'est dépêchée.","Elle ne s'est pas dépêchée."],["Nous nous sommes couchés tôt.","Nous ne nous sommes pas couchés tôt."]],
   ex:["Négation et questions","Choose.",[
    "Négatif : Je me suis levé tôt.|Je ne me suis pas levé tôt.|Je me ne suis pas levé tôt.|Je ne suis pas me levé tôt.","Négatif : Elle s'est ennuyée.|Elle ne s'est pas ennuyée.|Elle s'est pas ne ennuyée.|Elle ne s'est ennuyée pas.","Question polie :|À quelle heure est-ce que vous vous êtes levé ?|À quelle heure vous êtes levé ?|À quelle heure vous avez levé ?"]]}],
 story:{t:"À la machine à café",sit:"Jeudi matin, à la machine à café de l'agence.",lines:[
  ["Paul","Tu as l'air {fatigué|fatiguée} ! Tu t'es {couché|couchée} à quelle heure ?","You look tired! What time did you go to bed?"],
  ["@","À une heure du matin. J'ai regardé une série en français.","At one in the morning. I watched a series in French."],
  ["Paul","Et ce matin ?","And this morning?"],
  ["@","Je me suis {réveillé|réveillée} à six heures et demie, je me suis {douché|douchée} et je me suis {dépêché|dépêchée} pour prendre le métro.","I woke up at half past six, I showered and I hurried to catch the metro."],
  ["Paul","Tu ne t'es pas {reposé|reposée} ce week-end ?","Didn't you rest this weekend?"],
  ["@","Non ! Samedi, je me suis {promené|promenée} dans tout Lyon. Et toi ?","No! On Saturday I walked all over Lyon. And you?"],
  ["Paul","Moi, je me suis levé à cinq heures, comme toujours, et je me suis promené avec mon chien au bord de la Saône. Je ne me suis pas ennuyé !","I got up at five, as always, and walked my dog along the Saône. I wasn't bored!"]]},
 comp:["Hier soir, le personnage s'est couché à…|une heure du matin|six heures et demie|cinq heures","Samedi, le personnage…|s'est promené dans Lyon|s'est reposé|s'est levé à 5 h","Paul s'est promené avec…|son chien|Léa|Mme Girard"],
 bilan:["Je me ___ levé.|suis|ai","Elle s'est ___.|levée|levé","Ils se sont ___.|promenés|promené","Nous nous ___ dépêchés.|sommes|avons","Tu ___ reposé ?|t'es|t'as","Négatif : Il s'est couché.|Il ne s'est pas couché.|Il s'est ne pas couché.","Les verbes pronominaux au passé prennent…|être|avoir","Elles se sont ___.|réveillées|réveillés","« Tu as l'air fatigué » =|You look tired|You have a tired air","« s'ennuyer » =|to be bored|to be annoyed"],
 culture:["Les rives de Saône","Lyon has turned the banks of the Saône into long paths for walking and cycling, with gardens and works of art along the water. At weekends, people come to walk, run or have a picnic by the river."]});

G({id:"F39",num:39,unit:206,level:"A2",type:"g",title:"Les pronoms le, la, l', les",en:"Direct object pronouns: le, la, les",min:25,
 goal:"I can avoid repeating a thing or a person with le, la, l', les.",
 cando:["Replace a direct object with le, la, l', les","Place the pronoun in negatives, with an infinitive and in the imperative","Use it in the passé composé"],
 words:[["la traboule","secret passageway (Lyon)","la tra-BOOL"],["le passage","passage","luh pa-SAZH"],["la cour","courtyard","la KOOR"],["le funiculaire","funicular railway","luh fü-nee-kü-LEHR"],["la basilique","basilica","la ba-zee-LEEK"],["à pied","on foot","a PYAY"],["monter","to go up","mon-TAY"],["descendre","to go down","day-SAHNDR"],["chercher","to look for","shehr-SHAY"],["envoyer","to send","ahn-vwa-YAY"]],
 steps:[
  {t:"Remplacer un complément direct",en:"Replacing a direct object",
   rule:"A direct object comes right after the verb, <b>without à</b>: je vois <i>Paul</i>, je prends <i>le funiculaire</i>. To avoid repeating it, use <b>le</b> (masculine), <b>la</b> (feminine), <b>l'</b> (before a vowel or a mute h) or <b>les</b> (plural). The pronoun goes <b>before the verb</b>.",
   table:[["Complément","Pronom","Exemple"],["le funiculaire","le","Je le prends."],["la traboule","la","Tu la vois ?"],["l'hôtel","l'","Je l'aime bien."],["les touristes","les","Paul les guide."],["Paul","le","Je le connais."]],
   note:["Attention","Le, la, les are also articles. As pronouns, they come before the verb: je prends le métro → je le prends."],
   ex:["Le bon pronom","Choose.",[
    "Tu vois la cathédrale ? Oui, je ___ vois.|la|le|les","Tu connais Paul ? Oui, je ___ connais.|le|la|lui","Vous prenez les quenelles ? Oui, je ___ prends.|les|leur|la","Tu aimes Lyon ? Oui, je ___ aime beaucoup.|l'|le|la","Elle cherche son passeport. Elle ___ cherche.|le|la|lui"]]},
  {t:"Négation, infinitif, impératif",en:"Negatives, infinitives, imperatives",
   rule:"In a negative sentence, the pronoun stays just before the verb: <b>je ne le vois pas</b>. With a verb + infinitive, it goes before the infinitive: <b>je vais la visiter</b>, <b>tu peux les appeler</b>. With an affirmative imperative, it goes after the verb, with a hyphen: <b>Prends-le !</b> But: <b>Ne le prends pas !</b>",
   table:[["Structure","Exemple"],["négation","Je ne la trouve pas."],["aller + infinitif","Je vais la visiter."],["pouvoir + infinitif","Tu peux les appeler ?"],["impératif","Prends-le ! / Ne le prends pas !"]],
   ex:["La bonne place","Choose.",[
    "Négatif : Je la vois.|Je ne la vois pas.|Je la ne vois pas.|Je ne vois la pas.","Je vais visiter la traboule. → Je vais ___.|la visiter|visiter la|la la visiter","Tu peux appeler les clients ? → Tu peux ___ ?|les appeler|appeler les|leur appeler","Impératif : Prends le funiculaire ! →|Prends-le !|Le prends !|Prends-la !"]]},
  {t:"Au passé composé",en:"In the passé composé",
   rule:"In the passé composé, the pronoun goes <b>before the auxiliary</b>: <b>je l'ai vu</b>, <b>tu les as pris</b>. In writing, the participle then agrees with le, la, les: <b>la traboule ? je l'ai vue</b>, <b>les photos ? je les ai prises</b>. You only hear it with some participles: prise, faite, écrite.",
   table:[["Phrase","Avec le pronom"],["J'ai vu Paul.","Je l'ai vu."],["J'ai vu la cour.","Je l'ai vue."],["J'ai pris les photos.","Je les ai prises."],["Je n'ai pas trouvé la traboule.","Je ne l'ai pas trouvée."]],
   ex:["Au passé","Choose.",[
    "Tu as visité le musée ? Oui, je ___ visité.|l'ai|ai l'|le ai","Tu as pris les billets ? Oui, je les ai ___.|pris|prises|prisent","La photo ? Je l'ai ___.|prise|pris|prises","Négatif : Je l'ai vue.|Je ne l'ai pas vue.|Je l'ai pas ne vue.|Je ne l'ai vue pas."]]}],
 story:{t:"Le Vieux-Lyon",sit:"Samedi soir. {N} raconte à Léa la visite du Vieux-Lyon avec Paul.",lines:[
  ["Léa","Alors, cette visite avec Paul ? Tu as vu les traboules ?","So, that visit with Paul? Did you see the traboules?"],
  ["@","Oui, je les ai vues ! Paul les connaît toutes.","Yes, I saw them! Paul knows them all."],
  ["Léa","Une traboule ? Explique-moi !","A traboule? Explain!"],
  ["@","C'est un passage secret entre deux rues, à travers les immeubles. On le prend, et on arrive dans une petite cour magnifique.","It's a secret passage between two streets, through the buildings. You take it and you come out into a beautiful little courtyard."],
  ["Léa","Et la basilique de Fourvière, tu l'as visitée ?","And the Fourvière basilica, did you visit it?"],
  ["@","Oui ! Nous sommes montés à pied. Et le funiculaire, je l'ai pris pour descendre !","Yes! We walked up. And the funicular, I took it to come down!"],
  ["Léa","Et tes photos ? Je veux les voir !","And your photos? I want to see them!"],
  ["@","Je vais les envoyer ce soir, promis.","I'll send them tonight, I promise."]]},
 comp:["Paul connaît…|toutes les traboules|une seule traboule|aucune traboule","Pour descendre de Fourvière, le personnage a pris…|le funiculaire|le bus|un taxi","Ce soir, le personnage va envoyer…|les photos|une carte postale|un message à Paul"],
 bilan:["Tu vois Paul ? Oui, je ___ vois.|le|lui","Tu prends la carte ? Oui, je ___ prends.|la|le","Tu aimes les quenelles ? Oui, je ___ aime.|les|leur","Négatif : Je le connais.|Je ne le connais pas.|Je le ne connais pas.","Je vais visiter la cour. → Je vais ___.|la visiter|visiter la","Impératif : Regarde la carte ! →|Regarde-la !|La regarde !","Tu as vu le film ? Oui, je ___ vu.|l'ai|ai le","La photo ? Je l'ai ___.|prise|pris","Devant une voyelle, le et la deviennent…|l'|lu","Les billets ? Je ___ ai achetés.|les|leur"],
 culture:["Les traboules","In Old Lyon and on the Croix-Rousse hill, traboules are passageways that cut through buildings and courtyards from one street to the next. Silk workers used them to carry fabric under shelter. Some are open to visitors during the day: walk in quietly, people live there."]});

G({id:"F40",num:40,unit:206,level:"A2",type:"g",title:"Les pronoms lui et leur",en:"Indirect object pronouns: lui, leur",min:25,
 goal:"I can replace à + a person with lui or leur, and choose between le / la / les and lui / leur.",
 cando:["Replace à + person with lui and leur","Tell direct and indirect verbs apart","Place lui and leur in the past, with an infinitive and in the imperative"],
 words:[["la quenelle","quenelle (Lyon dumpling)","la kuh-NEL"],["la carte","menu","la KART"],["la spécialité","speciality","la spay-sya-lee-TAY"],["conseiller","to recommend","kon-say-YAY"],["expliquer","to explain","eks-plee-KAY"],["téléphoner à","to phone","tay-lay-fo-NAY a"],["répondre à","to answer","ray-PONDR a"],["demander à","to ask","duh-mahn-DAY a"],["donner à","to give (to)","do-NAY a"],["la serveuse","waitress","la sehr-VUHZ"]],
 steps:[
  {t:"Lui et leur",en:"Lui and leur",
   rule:"Many verbs introduce the person with <b>à</b>: parler à, téléphoner à, répondre à, écrire à, donner à, demander à, expliquer à. To replace <b>à + a person</b>, use <b>lui</b> (one person, man or woman) or <b>leur</b> (several people). They go <b>before the verb</b>.",
   table:[["Phrase","Avec le pronom"],["Je parle à Paul.","Je lui parle."],["Je parle à Léa.","Je lui parle."],["Je téléphone aux clients.","Je leur téléphone."],["Elle écrit à ses parents.","Elle leur écrit."]],
   note:["Attention","The pronoun leur never takes -s: je leur parle. Don't confuse it with leurs (their), which goes before a plural noun: leurs enfants."],
   ex:["Lui ou leur ?","Choose.",[
    "Je parle à Mme Girard. → Je ___ parle.|lui|la|leur","Tu réponds aux clients ? → Tu ___ réponds ?|leur|les|leurs","Il écrit à sa mère. → Il ___ écrit.|lui|la|leur","Nous téléphonons à Paul et Léa. → Nous ___ téléphonons.|leur|les|lui","Elle donne la carte au client. → Elle ___ donne la carte.|lui|le|leur"]]},
  {t:"Direct ou indirect ?",en:"Direct or indirect?",
   rule:"Look at the verb. Without à, the object is direct: <b>le, la, les</b>. With à + a person, it is indirect: <b>lui, leur</b>. Watch out for differences with English: <b>regarder, écouter, chercher, attendre, aider</b> are direct in French, but <b>téléphoner à, répondre à, demander à</b> are indirect.",
   table:[["Verbe","Construction","Pronom"],["voir quelqu'un","direct","Je la vois."],["attendre quelqu'un","direct","Je les attends."],["aider quelqu'un","direct","Je l'aide."],["téléphoner à quelqu'un","indirect","Je lui téléphone."],["demander à quelqu'un","indirect","Je leur demande."]],
   ex:["Direct ou indirect ?","Choose.",[
    "J'attends Paul. → Je ___ attends.|l'|lui|leur§Attendre quelqu'un : direct.","Je téléphone à Léa. → Je ___ téléphone.|lui|la|l'","J'aide les clients. → Je ___ aide.|les|leur|lui","Je demande l'addition au serveur. → Je ___ demande l'addition.|lui|le|la","J'écoute la serveuse. → Je ___ écoute.|l'|lui|leur"]]},
  {t:"Au passé, avec un infinitif, à l'impératif",en:"In the past, with an infinitive, in the imperative",
   rule:"Lui and leur take the same places as le, la, les: before avoir in the passé composé (<b>je lui ai dit</b>, with no agreement), before the infinitive (<b>je vais leur répondre</b>), around ne… pas (<b>je ne lui ai pas parlé</b>), and after an affirmative imperative (<b>Explique-lui !</b>).",
   table:[["Structure","Exemple"],["passé composé","Je lui ai donné ton idée."],["négation","On ne leur a pas encore répondu."],["aller + infinitif","On va leur téléphoner."],["impératif","Explique-lui !"]],
   ex:["La bonne place","Choose.",[
    "« I told her » =|Je lui ai dit.|J'ai lui dit.|Je l'ai dit lui.","On va téléphoner aux clients. → On va ___.|leur téléphoner|téléphoner leur|les téléphoner","Négatif : Je lui ai répondu.|Je ne lui ai pas répondu.|Je lui n'ai pas répondu.|Je ne lui ai répondu pas.","Impératif : Explique à Léa ! →|Explique-lui !|Lui explique !|Explique-la !"]]}],
 story:{t:"Chez Mado",sit:"Un petit bouchon aux nappes à carreaux, 12 h 30.",lines:[
  ["La serveuse","Bonjour ! Vous connaissez la carte ?","Hello! Do you know the menu?"],
  ["Paul","Moi oui, mais pas mon {ami|amie}. Vous pouvez lui expliquer ?","I do, but my friend doesn't. Can you explain it to them?"],
  ["La serveuse","Bien sûr. Les quenelles, c'est notre spécialité. Je vous les conseille.","Of course. Quenelles are our speciality. I recommend them."],
  ["@","Je vais les prendre ! Paul, tu as parlé de moi à Mme Girard ?","I'll have them! Paul, did you talk to Mme Girard about me?"],
  ["Paul","Oui, je lui ai dit que tu travailles bien. Et je lui ai donné ton idée de circuit à Java.","Yes, I told her you work well. And I gave her your idea for a Java tour."],
  ["@","Merci ! Et les clients de vendredi ? On leur a répondu ?","Thanks! And Friday's customers? Have we answered them?"],
  ["Paul","Pas encore. On leur téléphone cet après-midi. Mais d'abord, on mange !","Not yet. We'll phone them this afternoon. But first, we eat!"]]},
 comp:["La spécialité du bouchon, ce sont…|les quenelles|les crêpes|la fondue","Paul a donné à Mme Girard…|l'idée de circuit à Java|un cadeau|un rapport","Ils vont téléphoner aux clients…|cet après-midi|ce soir|demain"],
 bilan:["Je parle à Paul. → Je ___ parle.|lui|le","Je téléphone aux clients. → Je ___ téléphone.|leur|les","J'attends Léa. → Je ___ attends.|l'|lui","Il écrit à ses amis. → Il ___ écrit.|leur|leurs","« I answered him » =|Je lui ai répondu.|Je l'ai répondu.","On va parler à la patronne. → On va ___.|lui parler|la parler","Négatif : Je leur téléphone.|Je ne leur téléphone pas.|Je leur ne téléphone pas.","Demander à quelqu'un :|indirect (lui, leur)|direct (le, la, les)","Regarder quelqu'un :|direct (le, la, les)|indirect (lui, leur)","Impératif : Réponds à Paul ! →|Réponds-lui !|Réponds-le !"],
 culture:["Les bouchons lyonnais","A bouchon is a small traditional Lyon restaurant with checked tablecloths and hearty dishes: quenelles, saucisson brioché, cervelle de canut (a fresh cheese with herbs). The label « Les Bouchons Lyonnais » helps you find authentic ones."]});

G({id:"F41",num:41,unit:206,level:"A2",type:"g",title:"Comparer des quantités et des actions",en:"Comparing quantities and actions",min:25,
 goal:"I can compare two flats or two neighbourhoods: more space, less noise, as many buses, better, better.",
 cando:["Compare quantities with plus de, moins de, autant de","Compare actions with plus, moins, autant","Choose between meilleur and mieux"],
 words:[["le studio","studio flat","luh stü-DYO"],["meublé(e)","furnished","muh-BLAY"],["le loyer","rent","luh lwa-YAY"],["les charges (f.)","bills, service charges","lay SHARZH"],["charges comprises","bills included","sharzh kon-PREEZ"],["le propriétaire","landlord","luh pro-pree-ay-TEHR"],["le quartier","neighbourhood","luh kar-TYAY"],["calme","quiet","KALM"],["vivant(e)","lively","vee-VAHN"],["le bruit","noise","luh BRWEE"]],
 steps:[
  {t:"Plus de, moins de, autant de",en:"More, less, as much",
   rule:"To compare <b>quantities</b> (nouns): <b>plus de</b>, <b>moins de</b>, <b>autant de</b> + noun + <b>que</b>. No article after de: <b>plus de place</b>, <b>moins de bruit</b>.",
   table:[["Comparaison","Exemple"],["+","Ce studio a plus de place que l'autre."],["−","Il y a moins de bruit à la Croix-Rousse."],["=","Ce quartier a autant de restaurants que le centre."]],
   ex:["Quantités","Choose.",[
    "Ce studio a ___ place que l'autre. (+)|plus de|plus|plus que","Il y a ___ bruit ici. (−)|moins de|moins du|moins","Lyon a ___ musées que Marseille ? (=)|autant de|aussi de|autant","J'ai plus ___ travail que toi.|de|du|des"]]},
  {t:"Plus, moins, autant avec un verbe",en:"More, less, as much with a verb",
   rule:"To compare <b>actions</b>: verb + <b>plus</b> / <b>moins</b> / <b>autant</b> + <b>que</b>: <b>Paul travaille plus que moi.</b> Remember: <b>aussi</b> goes with an adjective (aussi grand que), <b>autant</b> with a verb (travailler autant que) or a noun (autant de livres que).",
   table:[["Avec…","+ / − / ="],["un adjectif","plus / moins / aussi grand que"],["un nom","plus de / moins de / autant de livres que"],["un verbe","travailler plus / moins / autant que"]],
   ex:["Aussi ou autant ?","Choose.",[
    "Paul travaille ___ que moi. (=)|autant|aussi|autant de","Ce studio est ___ cher que l'autre. (=)|aussi|autant|autant de","Je dors ___ que toi. (−)|moins|moins de|aussi","Elle a ___ patience que lui. (=)|autant de|aussi|autant que"]]},
  {t:"Meilleur ou mieux ?",en:"Meilleur or mieux?",
   rule:"<b>Bon</b> (an adjective, with a noun) becomes <b>meilleur, meilleure, meilleurs, meilleures</b>. <b>Bien</b> (an adverb, with a verb) becomes <b>mieux</b>. Never « plus bon » or « plus bien ». After c'est, to say 'it's better to', use <b>mieux</b>: <b>C'est mieux de visiter ce soir.</b>",
   table:[["Mot","Comparatif","Exemple"],["bon (adjectif)","meilleur(e)(s)","Ce studio est meilleur."],["bien (adverbe)","mieux","Paul parle mieux anglais."],["c'est bien","c'est mieux","C'est mieux de réserver."]],
   ex:["Meilleur ou mieux ?","Choose.",[
    "Ce quartier est ___ pour toi.|meilleur|mieux|plus bon","Elle chante ___ que moi.|mieux|meilleur|plus bien","Ces studios sont ___.|meilleurs|mieux|meilleures","C'est ___ de visiter ce soir.|mieux|meilleur|plus bien","La cuisine ici est ___ qu'à Paris ?|meilleure|mieux|meilleur"]]}],
 story:{t:"Deux annonces",sit:"À l'agence, pendant la pause. {N} montre deux annonces à Paul.",lines:[
  ["@","Regarde ces deux studios. Lequel est le meilleur, à ton avis ?","Look at these two studios. Which one is better, in your opinion?"],
  ["Paul","Celui de la Croix-Rousse est plus grand : il a plus de place et moins de bruit. Mais il est plus cher.","The one in the Croix-Rousse is bigger: more space and less noise. But it's more expensive."],
  ["@","Oui, six cents euros. L'autre, à la Guillotière, coûte cinq cent vingt euros charges comprises.","Yes, six hundred euros. The other one, in la Guillotière, costs 520 euros, bills included."],
  ["Paul","La Guillotière est plus vivante, et il y a autant de métros pour venir ici. Moi, je connais bien ce quartier et je l'adore !","La Guillotière is livelier, and there are just as many metros to get here. I know the area well and I love it!"],
  ["@","Il est meublé ? Je n'ai pas de meubles.","Is it furnished? I don't have any furniture."],
  ["Paul","Oui, c'est écrit « meublé ». Appelle vite le propriétaire : les bons studios partent en un jour !","Yes, it says « furnished ». Call the landlord quickly: good studios go in a day!"],
  ["@","Je l'appelle tout de suite. C'est mieux de visiter ce soir.","I'll call right away. It's better to visit tonight."]]},
 comp:["Le studio le plus grand est à…|la Croix-Rousse|la Guillotière|Fourvière","Le studio de la Guillotière coûte…|520 €|600 €|450 €","Il faut appeler vite parce que…|les bons studios partent en un jour|le propriétaire part ce soir|le prix va augmenter"],
 bilan:["Il y a ___ bruit ici. (−)|moins de|moins","Elle a ___ livres que moi. (=)|autant de|aussi de","Paul travaille ___ que moi. (+)|plus|plus de","Ce studio est ___ grand que l'autre. (=)|aussi|autant","bon →|meilleur|plus bon","bien →|mieux|meilleur","Elle parle ___ que lui.|mieux|meilleur","Ces quartiers sont ___.|meilleurs|mieux","« Charges comprises » =|bills included|furniture included","« Meublé » =|furnished|quiet"],
 culture:["Se loger à Lyon","To rent a flat in France, you usually need a file (le dossier) with payslips and a guarantor. Many students and young workers use Visale, a free guarantee from Action Logement. Furnished studios are popular with newcomers."]});

G({id:"F42",num:42,unit:206,level:"A2",type:"m",review:true,title:"Révision de l'unité 6",en:"Unit 6 review: telling about your first week",min:30,
 goal:"I can tell an old friend about my first week in a new city. And I check the whole unit.",
 cando:["Tell about my week with avoir, être and reflexive verbs","Use le, la, les, lui, leur and negatives","Compare two cities"],
 words:[["signer","to sign","see-NYAY"],["le bail","lease","luh BAY"],["le devis","quote","luh duh-VEE"],["envoyer","to send","ahn-vwa-YAY"],["Quelle surprise !","What a surprise!","kel sür-PREEZ"],["du monde","people (a lot of people)","dü MOND"]],
 steps:[
  {t:"Ce qu'il faut retenir",en:"What to remember",
   rule:"In this unit: <b>negatives</b> (ne… plus, jamais, rien, personne), the pronoun <b>on</b>, <b>reflexive verbs in the passé composé</b> (always with être), the pronouns <b>le, la, les</b> (direct) and <b>lui, leur</b> (with à), and comparisons with <b>plus de, autant, meilleur, mieux</b>.",
   table:[["Point","Exemple"],["négation","Je ne connais personne à Lyon."],["on = nous","On commence à 9 h."],["pronominal au passé","Je me suis levé tôt."],["le, la, les","Le studio ? Je l'ai visité."],["lui, leur","Je leur envoie des devis."],["comparer","On mange mieux à Lyon !"]],
   ex:["Révision","Choose.",[
    "J'ai arrêté le café : je ne bois ___ de café.|plus|jamais|rien","Hier, je me ___ levé à 6 h.|suis|ai|me","Le studio ? Je ___ ai visité hier.|l'|lui|le","Les clients ? Je ___ envoie un devis.|leur|les|lui","Lyon a ___ restaurants que Paris ? (=)|autant de|aussi|autant que","En France, ___ mange tard.|on|nous|ils"]]}],
 story:{t:"Des nouvelles de Lyon",sit:"Dimanche. {N} appelle Antoine, son ancien voisin à Paris.",lines:[
  ["Antoine","Allô ! Quelle surprise ! Alors, cette première semaine à Lyon ?","Hello! What a surprise! So, this first week in Lyon?"],
  ["@","Super ! J'ai trouvé un studio à la Guillotière. Je l'ai visité mardi et j'ai signé le bail hier.","Great! I found a studio in la Guillotière. I visited it on Tuesday and signed the lease yesterday."],
  ["Antoine","Bravo ! Et tu connais du monde ?","Well done! And do you know people?"],
  ["@","Oui ! Ma patronne est sympa, et mon collègue Paul m'a fait visiter la ville. On mange ensemble tous les midis.","Yes! My boss is nice, and my colleague Paul showed me round the city. We have lunch together every day."],
  ["Antoine","Et le travail ?","And work?"],
  ["@","Je réponds aux clients et je leur envoie des devis. Je ne m'ennuie jamais !","I answer customers and send them quotes. I'm never bored!"],
  ["Antoine","Lyon est plus belle que Paris ?","Is Lyon more beautiful than Paris?"],
  ["@","Elle est moins grande, mais aussi belle. Et on mange mieux, je crois !","It's smaller, but just as beautiful. And the food is better, I think!"],
  ["Antoine","Ah, ça, c'est vrai. Repose-toi bien, et appelle-moi bientôt !","Ah, that's true. Rest well, and call me soon!"]]},
 comp:["Le personnage a signé le bail…|hier|mardi|dimanche","Aux clients, le personnage envoie…|des devis|des cartes postales|des photos","Pour le personnage, Lyon est…|moins grande mais aussi belle que Paris|plus grande que Paris|moins belle que Paris"],
 bilan:["J'ai changé de poste : je ne travaille ___ ici.|plus|jamais","Je n'ai vu ___.|personne|pas personne","On ___ à midi. (on = nous)|mange|mangeons","Elle s'est ___ tôt.|levée|levé","Négatif : Je me suis ennuyé.|Je ne me suis pas ennuyé.|Je me ne suis pas ennuyé.","Le film ? Je ___ ai vu.|l'|lui","Je parle à mes parents. → Je ___ parle.|leur|les","Tu as répondu à Paul ? Oui, je ___ ai répondu.|lui|l'","Il y a ___ touristes en été. (+)|plus de|plus","On mange ___ à Lyon !|mieux|meilleur"],
 culture:["La Fête des Lumières","Every year around 8 December, Lyon lights up for four nights: buildings, squares and parks become giant light shows. The tradition goes back to 1852, when the people of Lyon put candles in their windows."]});
