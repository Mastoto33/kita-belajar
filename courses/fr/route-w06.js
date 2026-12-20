/* En route · Semaine 6 (leçons 36 à 42) · A2 · Lyon. Contenu original.
   Programme A2 calqué sur le CECRL et le DELF A2 : passé composé (avoir, être), verbes pronominaux,
   pronoms COD / COI, comparatif. Ayu commence son stage dans une agence de voyage lyonnaise. */
(function(){
const F=o=>{o.kind="jalan";o.id="F"+o.num;LESSONS[o.id]=o;};

F({num:36,unit:206,level:"A2",title:"Arrivée à Lyon",emoji:"🚄",
 goal:"Ayu arrives in Lyon and calls Léa to tell her about the journey. Time to master the passé composé with avoir.",
 dialogues:[{ico:"📱",title:"Le coup de fil",sit:"Lyon Part-Dieu station, Sunday evening. Ayu calls Léa.",lines:[
  ["Léa","lea","Alors, tu es bien arrivée ? Tu as fait bon voyage ?","So, did you arrive safely? Did you have a good trip?"],
  ["Ayu","ayu","Oui ! J'ai pris le TGV à quinze heures. Le voyage a duré deux heures.","Yes! I took the TGV at 3 p.m. The journey took two hours."],
  ["Léa","lea","Deux heures seulement ? Et qu'est-ce que tu as fait dans le train ?","Only two hours? And what did you do on the train?"],
  ["Ayu","ayu","J'ai lu un guide sur Lyon et j'ai bu un café. Et j'ai dormi un peu.","I read a guide about Lyon and drank a coffee. And I slept a little."],
  ["Léa","lea","Tu as vu Mme Girard, ta nouvelle patronne ?","Have you seen Mme Girard, your new boss?"],
  ["Ayu","ayu","Pas encore. Elle m'a écrit un message : rendez-vous demain à neuf heures.","Not yet. She sent me a message: meeting tomorrow at 9 a.m."],
  ["Léa","lea","Bon courage ! Et tu m'appelles demain soir, d'accord ?","Good luck! And you call me tomorrow evening, OK?"]]}],
 comp:[
  ["How long was the train journey?",["One hour","Two hours","Four hours"],1,"deux heures."],
  ["What did Ayu read on the train?",["A novel","A guide about Lyon","A newspaper"],1,"un guide sur Lyon."],
  ["When will Ayu meet Mme Girard?",["Tonight","Tomorrow at 9","Next week"],1,"demain à neuf heures."]],
 notes:[
  {l:0,t:"The passé composé",h:"<p>Most verbs: <b>avoir</b> (present) + <b>past participle</b>. -er verbs: <i>parler → j'ai parlé</i>. -ir verbs: <i>dormir → j'ai dormi</i>. It tells a finished action: <i>Hier, j'ai mangé une crêpe.</i></p>"},
  {l:1,t:"Irregular participles",h:"<div class='tbl'><b>prendre</b><span>pris</span><b>faire</b><span>fait</span><b>lire</b><span>lu</span><b>boire</b><span>bu</span><b>voir</b><span>vu</span><b>écrire</b><span>écrit</span><b>avoir / être</b><span>eu / été</span></div><p>Learn them as a little song: <i>pris, fait, lu, bu, vu, écrit</i>.</p>"},
  {l:4,t:"Questions in the past",h:"<p>Same as the present, just with the past: <i>Tu as vu… ?</i> / <i>Est-ce que tu as vu… ?</i> / <i>Qu'est-ce que tu as fait ?</i></p>"},
  {l:5,t:"Pas encore",h:"<p><b>pas encore</b> = not yet. <b>déjà</b> = already. <i>Tu as déjà mangé ? Non, pas encore.</i></p>"},
  {l:6,t:"Bon courage !",h:"<p><b>Bon courage !</b> = Good luck / Hang in there! Used before work, an exam, a hard day. <b>Bonne chance !</b> is more for luck (a game, a draw).</p>"}],
 pron:{html:"<p>Don't swallow the <b>avoir</b> part: <i>j'ai</i> sounds like « zhay ». <i>J'ai lu</i> « zhay lü » is different from <i>je lis</i> « zhuh lee » (I read, present). That tiny « ay » is the past!</p>",say:["J'ai pris le TGV","J'ai lu un guide","Tu as fait bon voyage ?"]},
 culture:{title:"Lyon, France's third city",text:"Lyon sits where two rivers meet, the Rhône and the Saône. Founded by the Romans as Lugdunum, it was the capital of Gaul. Today it's famous for food, silk history, its old Renaissance quarter (a UNESCO site) and the Fête des Lumières every December 8th."},
 ex1:[["J'ai pris le train hier.","I took the train yesterday."],["Qu'est-ce que tu as fait ce week-end ?","What did you do this weekend?"],["J'ai vu un film.","I saw a film."],["Tu as déjà mangé ? Non, pas encore.","Have you eaten already? No, not yet."],["Elle m'a écrit un message.","She wrote me a message."]],
 quiz:[
  ["« I took » :",["j'ai prendu","j'ai pris","je pris"],1,"prendre → pris."],
  ["« We did » :",["on a fait","on a faisé","on fait"],0,"faire → fait."],
  ["« She read » :",["elle a lisé","elle a lu","elle lu"],1,"lire → lu."],
  ["« not yet » :",["pas encore","pas déjà","pas plus"],0,"pas encore."],
  ["« Did you sleep well? » :",["Tu as bien dormi ?","Tu es bien dormi ?","Tu as dormé ?"],0,"avoir + dormi."]],
 words:[["🚄","le TGV","high-speed train","luh tay-zhay-VAY"],["📖","lire (lu)","to read (read)","LEER (lü)"],["☕","boire (bu)","to drink (drank)","BWAR (bü)"],["😴","dormir","to sleep","dor-MEER"],["👩‍💼","la patronne","boss (f.)","lah pah-TRON"],["⏳","pas encore","not yet","pah zahn-KOR"],["✅","déjà","already","day-ZHAH"],["💪","Bon courage !","Hang in there!","bohn koo-RAHZH"]],
 cando:["Tell what I did with the passé composé","Use the most common irregular participles","Ask someone about their trip"]});

F({num:37,unit:206,level:"A2",title:"Premier jour à l'agence",emoji:"🏢",
 goal:"Ayu meets her boss and her new colleague at the agency « Voyages Lumière ».",
 dialogues:[{ico:"🏢",title:"Bienvenue chez Voyages Lumière",sit:"A small travel agency in the Presqu'île, Monday 9 a.m.",lines:[
  ["Mme Girard","girard","Bonjour, Ayu, bienvenue ! Je vous présente Paul Moreau, notre guide.","Hello, Ayu, welcome! Let me introduce Paul Moreau, our guide."],
  ["M. Moreau","moreau","Enchanté ! On se tutoie ? Ici, tout le monde se tutoie, sauf avec la patronne !","Nice to meet you! Shall we use tu? Here everyone does, except with the boss!"],
  ["Ayu","ayu","Avec plaisir, Paul. Qu'est-ce que je vais faire exactement ?","With pleasure, Paul. What exactly will I be doing?"],
  ["Mme Girard","girard","Vous allez répondre aux clients et choisir des hôtels pour nos circuits.","You'll answer customers and choose hotels for our tours."],
  ["Ayu","ayu","Et pour l'Indonésie ? Vous avez des voyages là-bas ?","And Indonesia? Do you have trips there?"],
  ["Mme Girard","girard","Pas encore. C'est pour ça que je vous ai choisie ! On commence à neuf heures et on finit à dix-huit heures.","Not yet. That's why I chose you! We start at 9 and finish at 6 p.m."],
  ["M. Moreau","moreau","Et à midi, on mange ensemble. Je connais un bouchon génial !","And at noon, we eat together. I know a great bouchon!"]]}],
 comp:[
  ["What is Paul's job?",["Driver","Guide","Accountant"],1,"notre guide."],
  ["Who does Ayu say « vous » to?",["Paul","Mme Girard","Everyone"],1,"sauf avec la patronne."],
  ["Why did Mme Girard choose Ayu?",["For Indonesian trips","Because she speaks English","Because she's from Lyon"],0,"pour l'Indonésie."]],
 notes:[
  {l:0,t:"Je vous présente…",h:"<p><b>Je vous présente X</b> = Let me introduce X (formal). Friendly: <i>Je te présente Léa.</i> Answer: <i>Enchanté(e) !</i></p>"},
  {l:3,t:"-ir and -re verbs",h:"<div class='tbl'><b>finir</b><span>je finis, nous finissons, ils finissent</span><b>choisir</b><span>je choisis, nous choisissons</span><b>répondre</b><span>je réponds, nous répondons, ils répondent</span></div><p>Same family: <i>attendre, vendre, entendre</i> (like répondre).</p>"},
  {l:3,t:"Répondre à",h:"<p>You answer <b>to</b> someone: <i>répondre <b>aux</b> clients, répondre <b>à</b> un e-mail</i>. à + les = <b>aux</b>.</p>"},
  {l:5,t:"C'est pour ça que…",h:"<p><b>C'est pour ça que</b> = That's why. <i>Il pleut, c'est pour ça que je reste ici.</i></p>"},
  {l:2,t:"Avec plaisir",h:"<p><b>Avec plaisir</b> = with pleasure, gladly. A warm way to say yes.</p>"}],
 pron:{html:"<p>-ir verbs in the plural have a hidden <b>-ss-</b>: <i>nous finissons</i> « noo fee-nee-SOHN », <i>ils choisissent</i> « eel shwah-ZEESS ». The singular stays short: <i>je finis</i> « fee-NEE ».</p>",say:["Je vous présente Paul","On finit à dix-huit heures","Nous choisissons un hôtel"]},
 culture:{title:"Working hours in France",text:"The legal working week is 35 hours. Lunch is sacred: often one hour, many people eat a proper meal, sometimes with luncheon vouchers (tickets-restaurant). In most offices colleagues use tu quickly, but the boss may stay vous."},
 ex1:[["Je vous présente ma collègue.","Let me introduce my colleague."],["Je réponds aux clients.","I answer customers."],["Nous choisissons un hôtel.","We choose a hotel."],["On finit à six heures.","We finish at six."],["C'est pour ça que je suis ici.","That's why I'm here."]],
 quiz:[
  ["« We finish » :",["nous finons","nous finissons","nous finirons"],1,"-iss-."],
  ["« I answer the e-mail » :",["Je réponds l'e-mail.","Je réponds à l'e-mail.","Je répond à l'e-mail."],1,"répondre à."],
  ["« They choose » :",["ils choisissent","ils choisent","ils choisons"],0,"-issent."],
  ["« Let me introduce Paul » (formal):",["Je vous présente Paul.","Je présente vous Paul.","Je te présente Paul."],0,"vous."],
  ["« That's why » :",["C'est pour quoi","C'est pour ça que","C'est parce"],1,"pour ça que."]],
 words:[["🏢","une agence","agency","ün ah-ZHAHNSS"],["🧑‍🤝‍🧑","un(e) collègue","colleague","uhn koh-LEG"],["🧭","un guide","guide","uhn GEED"],["🗺️","un circuit","tour, round trip","uhn seer-KWEE"],["🏁","finir","to finish","fee-NEER"],["👉","choisir","to choose","shwah-ZEER"],["💬","répondre à","to answer","ray-POHNDR ah"],["⏰","attendre","to wait","ah-TAHNDR"]],
 cando:["Introduce people at work","Use -ir and -re verbs","Talk about my working hours"]});

F({num:38,unit:206,level:"A2",title:"Ma nouvelle routine",emoji:"⏰",
 goal:"Paul asks Ayu about her new daily life. Reflexive verbs: se lever, se doucher, se coucher.",
 dialogues:[{ico:"☕",title:"À la machine à café",sit:"The agency coffee machine, Thursday morning.",lines:[
  ["M. Moreau","moreau","Tu as l'air fatiguée ! Tu te lèves à quelle heure ?","You look tired! What time do you get up?"],
  ["Ayu","ayu","Je me lève à six heures et demie. Je me douche, je m'habille et je cours au métro.","I get up at half past six. I shower, get dressed and run to the metro."],
  ["M. Moreau","moreau","Tu ne prends pas de petit-déjeuner ?","You don't have breakfast?"],
  ["Ayu","ayu","Non, je n'ai pas le temps. Le soir, je me couche tard, je regarde des séries en français.","No, I don't have time. In the evening I go to bed late, I watch series in French."],
  ["M. Moreau","moreau","C'est bien pour ton français, mais repose-toi un peu !","That's good for your French, but rest a bit!"],
  ["Ayu","ayu","Tu as raison. Et toi, tu te lèves tôt ?","You're right. And you, do you get up early?"],
  ["M. Moreau","moreau","À cinq heures ! Je me promène avec mon chien au bord de la Saône. Je ne m'ennuie jamais.","At five! I walk my dog along the Saône. I'm never bored."]]}],
 comp:[
  ["What time does Ayu get up?",["6:00","6:30","7:30"],1,"six heures et demie."],
  ["Why does Ayu go to bed late?",["She works","She watches series in French","She goes out"],1,"des séries en français."],
  ["What does Paul do early in the morning?",["He runs","He walks his dog","He reads"],1,"avec mon chien."]],
 notes:[
  {l:0,t:"Reflexive verbs",h:"<p>Some verbs need a little pronoun: you do the action to yourself.</p><div class='tbl'><b>je</b><span>me lève</span><b>tu</b><span>te lèves</span><b>il / elle / on</b><span>se lève</span><b>nous</b><span>nous levons</span><b>vous</b><span>vous levez</span><b>ils / elles</b><span>se lèvent</span></div>"},
  {l:1,t:"The daily routine",h:"<p><b>se réveiller</b> (wake up), <b>se lever</b> (get up), <b>se doucher</b> (shower), <b>s'habiller</b> (get dressed), <b>se dépêcher</b> (hurry), <b>se coucher</b> (go to bed). Before a vowel: <i>je m'habille</i>.</p>"},
  {l:0,t:"Avoir l'air",h:"<p><b>avoir l'air</b> + adjective = to look, to seem. <i>Tu as l'air content. Elle a l'air fatiguée.</i></p>"},
  {l:4,t:"Repose-toi !",h:"<p>Imperative of a reflexive verb: the pronoun goes after, and <i>te</i> becomes <b>toi</b>. <i>Lève-toi ! Dépêche-toi ! Repose-toi !</i></p>"},
  {l:6,t:"Ne… jamais",h:"<p><b>ne… jamais</b> = never. <i>Je ne m'ennuie jamais. Il ne mange jamais de viande.</i></p>"}],
 pron:{html:"<p><b>Lever</b> takes an accent when the ending is silent: <i>je me <b>lè</b>ve</i> « LEV », but <i>nous nous <b>le</b>vons</i> « luh-VOHN ». Same with <i>se promener → je me promène</i>.</p>",say:["Je me lève à six heures","Dépêche-toi !","Je ne m'ennuie jamais"]},
 culture:{title:"Le petit-déjeuner",text:"A typical French breakfast is light and sweet: coffee or hot chocolate in a bowl, bread with butter and jam, sometimes a croissant at the weekend. Dipping your tartine in your coffee is perfectly normal!"},
 ex1:[["Je me lève à sept heures.","I get up at seven."],["Elle se couche tard.","She goes to bed late."],["Nous nous promenons au parc.","We go for a walk in the park."],["Dépêche-toi, on est en retard !","Hurry up, we're late!"],["Tu as l'air fatigué.","You look tired."]],
 quiz:[
  ["« I get dressed » :",["Je habille.","Je m'habille.","Je me habille."],1,"m' before a vowel."],
  ["« We go to bed » :",["Nous couchons.","Nous nous couchons.","Nous se couchons."],1,"nous nous."],
  ["« Hurry up! » (tu):",["Te dépêche !","Dépêche-toi !","Dépêche-te !"],1,"-toi."],
  ["« She's never bored » :",["Elle ne s'ennuie jamais.","Elle s'ennuie ne jamais.","Elle ne jamais s'ennuie."],0,"ne… jamais around the verb."],
  ["« You look happy » :",["Tu as l'air content.","Tu es l'air content.","Tu regardes content."],0,"avoir l'air."]],
 words:[["⏰","se réveiller","to wake up","suh ray-vay-YAY"],["🛏️","se lever","to get up","suh luh-VAY"],["🚿","se doucher","to shower","suh doo-SHAY"],["👕","s'habiller","to get dressed","sah-bee-YAY"],["🏃","se dépêcher","to hurry","suh day-peh-SHAY"],["🌙","se coucher","to go to bed","suh koo-SHAY"],["🐕","se promener","to go for a walk","suh prom-NAY"],["😪","s'ennuyer","to be bored","sahn-nwee-YAY"]],
 cando:["Describe my daily routine","Use reflexive verbs in the present","Tell someone to hurry or rest"]});

F({num:39,unit:206,level:"A2",title:"Les traboules",emoji:"🏛️",
 goal:"Paul takes Ayu through Lyon's secret passageways. The passé composé with être.",
 dialogues:[{ico:"🏛️",title:"Le Vieux-Lyon",sit:"Saturday morning, a narrow street in Old Lyon. Ayu tells Léa about it by video call in the evening.",lines:[
  ["Léa","lea","Alors, ta visite avec Paul ?","So, your visit with Paul?"],
  ["Ayu","ayu","Génial ! Nous sommes allés dans le Vieux-Lyon. Nous sommes entrés dans une traboule.","Great! We went to Old Lyon. We went into a traboule."],
  ["Léa","lea","Une traboule ? Qu'est-ce que c'est ?","A traboule? What's that?"],
  ["Ayu","ayu","Un passage secret entre deux rues, à travers les immeubles. On est sortis dans une petite cour magnifique.","A secret passage between two streets, through the buildings. We came out in a beautiful little courtyard."],
  ["Léa","lea","Et après ?","And then?"],
  ["Ayu","ayu","Après, nous sommes montés à Fourvière à pied. Je suis arrivée en haut épuisée !","Then we walked up to Fourvière. I arrived at the top exhausted!"],
  ["Léa","lea","Tu es restée combien de temps là-haut ?","How long did you stay up there?"],
  ["Ayu","ayu","Une heure. Et je suis descendue en funiculaire, bien sûr !","An hour. And I came down by funicular, of course!"]]}],
 comp:[
  ["What is a traboule?",["A Lyon dish","A secret passage through buildings","A small boat"],1,"un passage secret."],
  ["How did Ayu go up to Fourvière?",["On foot","By funicular","By bus"],0,"à pied."],
  ["How did she come down?",["On foot","By funicular","By taxi"],1,"en funiculaire."]],
 notes:[
  {l:1,t:"Passé composé with être",h:"<p>About 15 verbs of movement use <b>être</b>, not avoir: <i>aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, retourner, passer</i>. <i>Je suis allé(e), tu es venu(e)…</i></p>"},
  {l:5,t:"Agreement",h:"<p>With être, the participle agrees like an adjective: <i>il est arrivé, elle est arrivé<b>e</b>, ils sont arrivé<b>s</b>, elles sont arrivé<b>es</b></i>. Ayu writes <i>je suis arrivée</i> with an <b>e</b>: she's a woman.</p>"},
  {l:1,t:"The house of être",h:"<p>Picture a house: you <i>arrive</i>, <i>enter</i>, <i>go up</i> the stairs, <i>stay</i>, <i>go down</i>, <i>fall</i>, <i>go out</i>, <i>leave</i>. Every movement in the house takes <b>être</b>.</p>"},
  {l:3,t:"On est sortis",h:"<p>With <b>on</b> meaning « we », the participle often agrees with the group: <i>on est sortis, on est allées</i> (all women). Both are accepted.</p>"},
  {l:4,t:"Après",h:"<p><b>après</b> = after, then. <i>Et après ?</i> = And then? To tell a story: <i>d'abord… après… enfin…</i></p>"}],
 pron:{html:"<p>In speech, <i>elle est arrivée</i> and <i>il est arrivé</i> sound the same: « ah-ree-VAY ». But <i>elle est sortie</i> is « sor-TEE » like <i>il est sorti</i>. The difference is only written. Phew!</p>",say:["Nous sommes allés dans le Vieux-Lyon","Je suis arrivée épuisée","Je suis descendue en funiculaire"]},
 culture:{title:"Traboules and silk",text:"Lyon has around 400 traboules, covered passages crossing from one street to another through buildings and courtyards. Silk workers (canuts) used them to carry fabric without getting it wet. Some are open to the public: walk in quietly, people live there!"},
 ex1:[["Je suis allée au musée.","I went to the museum. (f.)"],["Il est arrivé à huit heures.","He arrived at eight."],["Nous sommes restés une heure.","We stayed an hour."],["Elles sont parties hier.","They left yesterday. (f.)"],["Tu es venu à pied ?","Did you come on foot?"]],
 quiz:[
  ["« I went » (Ayu speaking):",["J'ai allé","Je suis allé","Je suis allée"],2,"être + agreement."],
  ["« He stayed » :",["Il a resté","Il est resté","Il est restée"],1,"rester → être."],
  ["« They (f.) left » :",["Elles sont parties","Elles ont parti","Elles sont parti"],0,"-es."],
  ["Which verb uses avoir?",["monter","manger","tomber"],1,"manger → j'ai mangé."],
  ["« Did you come? » (vous, a man):",["Vous êtes venu ?","Vous avez venu ?","Vous êtes venue ?"],0,"venu."]],
 words:[["🚪","entrer","to go in","ahn-TRAY"],["🚶","sortir","to go out","sor-TEER"],["⬆️","monter","to go up","mohn-TAY"],["⬇️","descendre","to go down","day-SAHNDR"],["🏠","rester","to stay","res-TAY"],["🤕","tomber","to fall","tohn-BAY"],["😮‍💨","épuisé(e)","exhausted","ay-pwee-ZAY"],["🚡","le funiculaire","funicular","luh fü-nee-kü-LAIR"]],
 cando:["Use the passé composé with être","Make the participle agree","Tell a short story of a visit"]});

F({num:40,unit:206,level:"A2",title:"Au bouchon lyonnais",emoji:"🍽️",
 goal:"Lunch in a traditional bouchon with Paul. Talking about people with lui and leur.",
 dialogues:[{ico:"🍽️",title:"Chez Mado",sit:"A small bouchon with checked tablecloths, 12:30 p.m.",lines:[
  ["Serveuse","other","Bonjour ! Vous connaissez la carte ?","Hello! Do you know the menu?"],
  ["M. Moreau","moreau","Moi oui, mais pas mon amie. Vous pouvez lui expliquer ?","I do, but not my friend. Can you explain it to her?"],
  ["Serveuse","other","Bien sûr. Les quenelles, c'est notre spécialité. Je vous les conseille.","Of course. Quenelles are our speciality. I recommend them."],
  ["Ayu","ayu","Je vais les prendre ! Paul, tu as parlé de moi à Mme Girard ?","I'll have them! Paul, did you talk to Mme Girard about me?"],
  ["M. Moreau","moreau","Oui, je lui ai dit que tu travailles bien. Et je lui ai donné ton idée de circuit à Java.","Yes, I told her you work well. And I gave her your idea for a Java tour."],
  ["Ayu","ayu","Merci ! Et les clients de vendredi ? On leur a répondu ?","Thanks! And Friday's customers? Did we answer them?"],
  ["M. Moreau","moreau","Pas encore. On leur téléphone cet après-midi. Mais d'abord, on mange !","Not yet. We'll call them this afternoon. But first, we eat!"]]}],
 comp:[
  ["What is the bouchon's speciality?",["Quenelles","Crêpes","Fondue"],0,"les quenelles."],
  ["What did Paul give Mme Girard?",["A gift","Ayu's tour idea","A report"],1,"ton idée de circuit."],
  ["When will they call the customers?",["Tonight","This afternoon","Tomorrow"],1,"cet après-midi."]],
 notes:[
  {l:1,t:"Lui, leur : to him, to her, to them",h:"<p>Verbs with <b>à + person</b> (parler à, dire à, donner à, téléphoner à, répondre à) use <b>lui</b> (to him / her) and <b>leur</b> (to them). <i>Je parle à Paul → Je lui parle. Je téléphone aux clients → Je leur téléphone.</i></p>"},
  {l:2,t:"Le, la, les vs lui, leur",h:"<p><b>le / la / les</b> = the thing or person directly (<i>je les prends</i>). <b>lui / leur</b> = to someone (<i>je lui donne</i>). Ask yourself: is there an <b>à</b>?</p>"},
  {l:4,t:"Pronouns in the past",h:"<p>The pronoun goes before <b>avoir</b>: <i>je <b>lui</b> ai dit, on <b>leur</b> a répondu, je <b>les</b> ai pris</i>.</p>"},
  {l:3,t:"Parler de",h:"<p><b>parler à</b> someone, <b>parler de</b> something or someone. <i>Je parle de mon voyage à mes amis.</i></p>"},
  {l:6,t:"D'abord",h:"<p><b>d'abord</b> = first. <i>D'abord on mange, ensuite on travaille.</i></p>"}],
 pron:{html:"<p><b>Lui</b> is one quick syllable: « lwee », lips rounded then smiling. Don't confuse with <b>leur</b> « lur », which rhymes with <i>heure</i>.</p>",say:["Je lui ai dit","On leur téléphone","Je vous les conseille"]},
 culture:{title:"Les bouchons lyonnais",text:"A bouchon is a small, friendly Lyon restaurant serving hearty local food: quenelles (fish or chicken dumplings in sauce), saucisson brioché, cervelle de canut (a herby fresh cheese dip) and tarte aux pralines. The official label « Les Bouchons Lyonnais » helps you find the real ones."},
 ex1:[["Je lui téléphone ce soir.","I'm calling him / her tonight."],["Tu leur as répondu ?","Did you answer them?"],["Je vous le conseille.","I recommend it to you."],["Elle m'a parlé de son voyage.","She told me about her trip."],["D'abord, on mange !","First, we eat!"]],
 quiz:[
  ["« I speak to Paul » → « I speak to him » :",["Je le parle.","Je lui parle.","Je leur parle."],1,"parler à → lui."],
  ["« I call the customers » → :",["Je les téléphone.","Je leur téléphone.","Je lui téléphone."],1,"plural → leur."],
  ["« I take the quenelles » → :",["Je les prends.","Je leur prends.","Je lui prends."],0,"direct → les."],
  ["« I told her » :",["Je lui ai dit.","J'ai lui dit.","Je l'ai dit lui."],0,"before avoir."],
  ["« to talk about » :",["parler à","parler de","parler pour"],1,"parler de."]],
 words:[["🥘","les quenelles","quenelles (dumplings)","lay kuh-NEL"],["⭐","une spécialité","speciality","ün spay-see-ah-lee-TAY"],["👍","conseiller","to recommend","kohn-say-YAY"],["🗣️","dire (dit)","to say (said)","DEER (dee)"],["🎁","donner","to give","doh-NAY"],["📞","téléphoner à","to call","tay-lay-foh-NAY ah"],["1️⃣","d'abord","first","dah-BOR"],["💡","une idée","idea","ün ee-DAY"]],
 cando:["Replace people with lui and leur","Choose between le / la / les and lui / leur","Order in a traditional restaurant"]});

F({num:41,unit:206,level:"A2",title:"Chercher un studio",emoji:"🔑",
 goal:"Ayu is staying in a hostel and looks for a studio. Comparing: plus, moins, aussi… que.",
 dialogues:[{ico:"🔑",title:"Deux annonces",sit:"The agency, lunch break. Ayu shows Paul two ads on her phone.",lines:[
  ["Ayu","ayu","Regarde ces deux studios. Lequel est le mieux ?","Look at these two studios. Which one is better?"],
  ["M. Moreau","moreau","Celui de la Croix-Rousse est plus grand, mais il est plus cher.","The one in the Croix-Rousse is bigger, but it's more expensive."],
  ["Ayu","ayu","Oui, six cents euros. L'autre, à Guillotière, coûte cinq cent vingt euros charges comprises.","Yes, six hundred euros. The other one, in Guillotière, costs 520 euros including bills."],
  ["M. Moreau","moreau","Guillotière est moins calme, mais c'est aussi pratique pour venir ici. Et c'est un quartier très vivant.","Guillotière is less quiet, but it's just as handy for getting here. And it's a very lively area."],
  ["Ayu","ayu","Il est meublé ? Je n'ai pas de meubles.","Is it furnished? I don't have any furniture."],
  ["M. Moreau","moreau","Oui, c'est écrit « meublé ». Appelle vite le propriétaire, les bons studios partent en un jour !","Yes, it says « furnished ». Call the owner quickly, good studios go in a day!"],
  ["Ayu","ayu","Je l'appelle tout de suite. Le mieux, c'est de visiter ce soir.","I'll call right away. The best thing is to visit tonight."]]}],
 comp:[
  ["Which studio is bigger?",["Croix-Rousse","Guillotière","They're the same"],0,"plus grand."],
  ["How much is the Guillotière studio?",["€600","€520","€450"],1,"cinq cent vingt euros."],
  ["Why must Ayu call quickly?",["The owner leaves tonight","Good studios go in a day","The price will rise"],1,"partent en un jour."]],
 notes:[
  {l:1,t:"Comparing",h:"<p><b>plus</b> + adjective + <b>que</b> (more… than), <b>moins</b> … <b>que</b> (less… than), <b>aussi</b> … <b>que</b> (as… as). <i>Lyon est moins grand que Paris. Ce studio est aussi cher que l'autre.</i></p>"},
  {l:0,t:"Meilleur, mieux",h:"<p><i>bon</i> → <b>meilleur</b> (never « plus bon »): <i>un meilleur studio</i>. <i>bien</i> → <b>mieux</b>: <i>il parle mieux</i>. <b>Le mieux, c'est de…</b> = the best thing is to…</p>"},
  {l:1,t:"Celui, celle",h:"<p><b>celui</b> (m.), <b>celle</b> (f.) = the one. <i>Celui de la Croix-Rousse</i> = the one in the Croix-Rousse.</p>"},
  {l:2,t:"Housing ads",h:"<p><b>CC</b> = charges comprises (bills included). <b>meublé</b> = furnished. <b>T1 / F1</b> = one main room. <b>caution</b> = deposit. <b>propriétaire</b> = landlord.</p>"},
  {l:6,t:"Tout de suite",h:"<p><b>tout de suite</b> = right away, immediately. <i>J'arrive tout de suite !</i></p>"}],
 pron:{html:"<p><b>plus</b> in comparisons: « plü » before a consonant (<i>plus grand</i>), « plüz » before a vowel (<i>plus_intéressant</i>). <b>moins</b> « mwan » is nasal, like <i>vin</i> with a w.</p>",say:["plus grand que","moins calme que","aussi pratique que"]},
 culture:{title:"Renting in France",text:"Renting is hard: owners ask for a deposit, payslips and often a guarantor (garant). Foreign students can use the free state guarantee Visale. Housing aid (APL from the CAF) can cover part of the rent, even for students. Lyon's popular areas: Croix-Rousse (village feel), Guillotière (lively, international), Presqu'île (central)."},
 ex1:[["Paris est plus grand que Lyon.","Paris is bigger than Lyon."],["Ce studio est moins cher.","This studio is cheaper."],["Il est aussi grand que l'autre.","It's as big as the other one."],["C'est le meilleur quartier.","It's the best area."],["Je l'appelle tout de suite.","I'll call him right away."]],
 quiz:[
  ["« better » (adjective):",["plus bon","meilleur","mieux"],1,"bon → meilleur."],
  ["« She sings better » :",["Elle chante meilleur.","Elle chante mieux.","Elle chante plus bien."],1,"bien → mieux."],
  ["« as… as » :",["aussi… que","autant… comme","si… comme"],0,"aussi… que."],
  ["« CC » in an ad:",["charges comprises","centre-ville","cuisine complète"],0,"bills included."],
  ["« the one (f.) in Lyon » :",["celui de Lyon","celle de Lyon","cela de Lyon"],1,"celle (f.)."]],
 words:[["🏠","un studio","studio flat","uhn stü-DYOH"],["📰","une annonce","ad","ün ah-NOHNSS"],["🛋️","meublé(e)","furnished","muh-BLAY"],["🔑","le / la propriétaire","landlord","luh proh-pree-ay-TAIR"],["💶","le loyer","rent","luh lwah-YAY"],["🔒","la caution","deposit","lah koh-SYOHN"],["🎉","vivant(e)","lively","vee-VAHN"],["⚡","tout de suite","right away","toot SWEET"]],
 cando:["Compare two things with plus, moins, aussi","Use meilleur and mieux","Read a housing ad"]});

F({num:42,unit:206,level:"A2",review:true,title:"Révision de l'unité 6",emoji:"🔁",
 goal:"Unit 6 review. Ayu has her studio and tells Antoine, her old neighbour, about her first week in Lyon.",
 dialogues:[{ico:"📞",title:"Des nouvelles de Lyon",sit:"Sunday, Ayu calls Antoine in Paris.",lines:[
  ["Antoine","antoine","Ayu ! Quelle surprise ! Alors, cette première semaine ?","Ayu! What a surprise! So, this first week?"],
  ["Ayu","ayu","Super ! J'ai trouvé un studio à Guillotière. Je suis arrivée dimanche et j'ai signé le bail hier.","Great! I found a studio in Guillotière. I arrived on Sunday and I signed the lease yesterday."],
  ["Antoine","antoine","Bravo ! Et le travail ?","Well done! And work?"],
  ["Ayu","ayu","Ma patronne est sympa. Je réponds aux clients, je leur envoie des devis. Et mon collègue Paul m'a fait visiter la ville.","My boss is nice. I answer customers, I send them quotes. And my colleague Paul showed me round the town."],
  ["Antoine","antoine","Lyon est plus belle que Paris ?","Is Lyon more beautiful than Paris?"],
  ["Ayu","ayu","Elle est moins grande, mais aussi belle. Et on mange mieux, je crois !","It's smaller, but just as beautiful. And you eat better, I think!"],
  ["Antoine","antoine","Ah, ça, c'est vrai. Repose-toi bien, et appelle-moi bientôt !","Ah, that's true. Rest well, and call me soon!"]]}],
 comp:[
  ["When did Ayu sign the lease?",["Sunday","Yesterday","Today"],1,"hier."],
  ["What does Ayu send customers?",["Postcards","Quotes","Brochures"],1,"des devis."],
  ["How does Ayu compare Lyon to Paris?",["Bigger and more beautiful","Smaller but just as beautiful","Less beautiful"],1,"moins grande, mais aussi belle."]],
 notes:[
  {t:"Avoir or être?",h:"<p>Most verbs: <b>avoir</b> (<i>j'ai trouvé, j'ai signé</i>). Movement verbs and all reflexive verbs: <b>être</b> (<i>je suis arrivée, je me suis levée</i>). With être, the participle agrees.</p>"},
  {t:"Reflexives in the past",h:"<p>Reflexive verbs always use être: <i>je me suis levé(e), tu t'es dépêché(e), nous nous sommes promené(e)s</i>.</p>"},
  {t:"Pronoun recap",h:"<div class='tbl'><b>direct</b><span>me, te, le, la, nous, vous, les</span><b>to someone (à)</b><span>me, te, lui, nous, vous, leur</span></div><p>Both go before the verb, or before avoir in the past.</p>"},
  {t:"Comparisons",h:"<p><b>plus / moins / aussi</b> + adjective + <b>que</b>. <i>bon → meilleur, bien → mieux</i>.</p>"}],
 ex1:[["J'ai trouvé un studio.","I found a studio."],["Je me suis levée tôt.","I got up early. (f.)"],["Je leur envoie un devis.","I send them a quote."],["Lyon est moins grande que Paris.","Lyon is smaller than Paris."],["Appelle-moi bientôt !","Call me soon!"]],
 quiz:[
  ["« I got up » (Ayu):",["Je me suis levée.","Je m'ai levée.","Je suis levé."],0,"reflexive → être."],
  ["« We arrived » (men):",["Nous avons arrivé.","Nous sommes arrivés.","Nous sommes arrivé."],1,"être + s."],
  ["« She drank » :",["Elle a bu.","Elle a buvé.","Elle est bue."],0,"boire → bu."],
  ["« I answer them » :",["Je les réponds.","Je leur réponds.","Je lui réponds."],1,"répondre à → leur."],
  ["« We finish » :",["nous finissons","nous finons","nous finissions"],0,"present."],
  ["« It's better » (adjective, f.):",["Elle est meilleure.","Elle est mieux bonne.","Elle est plus bonne."],0,"meilleure."],
  ["« Get up! » (tu):",["Lève-toi !","Te lève !","Lève-te !"],0,"-toi."],
  ["« I've never been bored » → present:",["Je ne m'ennuie jamais.","Je m'ennuie jamais ne.","Je ne jamais m'ennuie."],0,"ne… jamais."]],
 words:[["📝","signer","to sign","see-NYAY"],["📄","le bail","lease","luh BAÏ"],["🧾","un devis","quote","uhn duh-VEE"],["✉️","envoyer","to send","ahn-vwah-YAY"]],
 cando:["Tell about my week with avoir and être","Use pronouns lui, leur, le, la, les","Compare two cities"]});

})();
