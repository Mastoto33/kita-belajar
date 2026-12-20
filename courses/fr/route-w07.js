/* En route · Semaine 7 (leçons 43 à 49) · A2 · Les Alpes. Contenu original.
   Imparfait (description, habitudes), imparfait / passé composé, conditionnel de politesse, pronoms y et en.
   Ayu et Paul partent préparer un circuit à Annecy et Chamonix. */
(function(){
const F=o=>{o.kind="jalan";o.id="F"+o.num;LESSONS[o.id]=o;};

F({num:43,unit:207,level:"A2",title:"Le lac d'Annecy",emoji:"🏞️",
 goal:"The agency sends Ayu and Paul to the Alps to prepare a winter tour. First stop: Annecy. Describing the past with the imparfait.",
 dialogues:[{ico:"🏞️",title:"Le rapport",sit:"Back at the hotel, Ayu reads her notes to Mme Girard on the phone.",lines:[
  ["Mme Girard","girard","Alors, Ayu, comment était Annecy ?","So, Ayu, how was Annecy?"],
  ["Ayu","ayu","Magnifique. Il faisait froid mais le ciel était bleu. Le lac était vert et très clair.","Magnificent. It was cold but the sky was blue. The lake was green and very clear."],
  ["Mme Girard","girard","Il y avait beaucoup de touristes ?","Were there many tourists?"],
  ["Ayu","ayu","Non, il n'y avait presque personne. Les gens se promenaient au bord de l'eau, c'était très calme.","No, there was almost nobody. People were walking by the water, it was very calm."],
  ["Mme Girard","girard","Et la vieille ville ?","And the old town?"],
  ["Ayu","ayu","Très jolie, avec des canaux. Paul disait que c'est « la Venise des Alpes ».","Very pretty, with canals. Paul was saying it's « the Venice of the Alps »."],
  ["Mme Girard","girard","Parfait. Notez tout, vous écrirez la fiche du circuit la semaine prochaine.","Perfect. Note everything down, you'll write the tour sheet next week."]]}],
 comp:[
  ["What was the weather like?",["Cold with a blue sky","Rainy","Hot"],0,"il faisait froid, ciel bleu."],
  ["Were there many tourists?",["Yes, lots","Almost nobody","Only children"],1,"presque personne."],
  ["What is Annecy called?",["The Paris of the Alps","The Venice of the Alps","The pearl of the lake"],1,"la Venise des Alpes."]],
 notes:[
  {l:1,t:"The imparfait",h:"<p>The <b>imparfait</b> describes the past: weather, places, feelings, the background of a scene. Take the <i>nous</i> form of the present, drop <i>-ons</i>, add the endings:</p><div class='tbl'><b>je</b><span>parl<b>ais</b></span><b>tu</b><span>parl<b>ais</b></span><b>il / elle / on</b><span>parl<b>ait</b></span><b>nous</b><span>parl<b>ions</b></span><b>vous</b><span>parl<b>iez</b></span><b>ils / elles</b><span>parl<b>aient</b></span></div>"},
  {l:1,t:"Être: the only exception",h:"<p><b>être</b> → <i>j'<b>ét</b>ais, c'était, nous étions</i>. All other verbs follow the rule: <i>faire (nous faisons) → il faisait</i>, <i>avoir → il y avait</i>.</p>"},
  {l:3,t:"Ne… personne",h:"<p><b>ne… personne</b> = nobody. <i>Il n'y avait personne.</i> <b>presque personne</b> = almost nobody.</p>"},
  {l:3,t:"Three magic phrases",h:"<p><b>c'était</b> (it was), <b>il y avait</b> (there was / were), <b>il faisait</b> + weather (it was…). With them you can describe any memory.</p>"},
  {l:6,t:"Noter",h:"<p><b>noter</b> = to write down. <i>Notez mon numéro.</i> <b>une note</b> = a note, also a mark at school.</p>"}],
 pron:{html:"<p>Five imparfait endings sound exactly the same: <i>-ais, -ais, -ait, -aient</i> = « ay ». Only <i>nous -ions</i> « yohn » and <i>vous -iez</i> « yay » are different. Good news for speaking!</p>",say:["Il faisait froid","C'était très calme","Il y avait presque personne"]},
 culture:{title:"Annecy",text:"Annecy, in Haute-Savoie, sits on one of Europe's cleanest lakes, fed by mountain springs. Its old town is crossed by canals, with the famous Palais de l'Isle, a 12th-century prison on a tiny island. Summer: swimming and cycling round the lake. Winter: Christmas market and skiing nearby."},
 ex1:[["Il faisait beau.","The weather was nice."],["C'était magnifique.","It was magnificent."],["Il y avait beaucoup de monde.","There were lots of people."],["Les enfants jouaient dans le parc.","The children were playing in the park."],["Il n'y avait personne.","There was nobody."]],
 quiz:[
  ["« It was » (description):",["c'était","c'est été","ça a été"],0,"c'était."],
  ["« there were » :",["il y était","il y avait","il y a eu"],1,"il y avait."],
  ["« we were talking » :",["nous parlions","nous parlons","nous parlerons"],0,"-ions."],
  ["Imparfait of « faire », il :",["il faisait","il fait","il faitait"],0,"from nous faisons."],
  ["« nobody » :",["ne… rien","ne… personne","ne… jamais"],1,"personne."]],
 words:[["🏞️","un lac","lake","uhn LAK"],["☁️","le ciel","sky","luh SYEL"],["💧","clair(e)","clear","KLAIR"],["🚣","un canal (des canaux)","canal","uhn kah-NAL"],["🚫","personne","nobody","pair-SON"],["🏔️","la montagne","mountain","lah mohn-TAHNY"],["✏️","noter","to write down","noh-TAY"],["📋","une fiche","sheet, record card","ün FEESH"]],
 cando:["Describe a place in the past","Form the imparfait","Use c'était, il y avait, il faisait"]});

F({num:44,unit:207,level:"A2",title:"Quand j'étais petite",emoji:"🧒",
 goal:"In the car to Chamonix, Paul and Ayu talk about their childhood. The imparfait for habits.",
 dialogues:[{ico:"🚗",title:"Sur la route",sit:"The motorway in the valley, snowy peaks ahead.",lines:[
  ["M. Moreau","moreau","Tu as déjà vu la neige, avant la France ?","Had you ever seen snow, before France?"],
  ["Ayu","ayu","Jamais ! Quand j'étais petite, à Yogyakarta, il faisait chaud toute l'année.","Never! When I was little, in Yogyakarta, it was hot all year."],
  ["M. Moreau","moreau","Et qu'est-ce que tu faisais après l'école ?","And what did you use to do after school?"],
  ["Ayu","ayu","Je jouais avec mes cousins dans la rue. Le dimanche, on allait à la plage de Parangtritis.","I used to play with my cousins in the street. On Sundays, we'd go to Parangtritis beach."],
  ["M. Moreau","moreau","Moi, j'habitais à Marseille. Chaque été, mes parents louaient une maison ici, à la montagne.","I used to live in Marseille. Every summer my parents rented a house here, in the mountains."],
  ["Ayu","ayu","Vous faisiez de la randonnée ?","Did you go hiking?"],
  ["M. Moreau","moreau","Tous les jours ! Mon père se levait à cinq heures. Je détestais ça… Maintenant, c'est mon métier !","Every day! My father used to get up at five. I hated it… Now it's my job!"]]}],
 comp:[
  ["Had Ayu seen snow before France?",["Yes, often","Never","Once"],1,"jamais."],
  ["Where did Ayu go on Sundays?",["To the mountains","To the beach","To the market"],1,"la plage de Parangtritis."],
  ["Where did Paul spend his summers?",["In the mountains","In Marseille","In Indonesia"],0,"ici, à la montagne."]],
 notes:[
  {l:1,t:"Imparfait for habits",h:"<p>The imparfait also tells what you <b>used to</b> do, again and again: <i>Je jouais dans la rue</i> = I used to play / I played (regularly).</p>"},
  {l:3,t:"Habit words",h:"<p>These words call for the imparfait: <b>le dimanche</b> (on Sundays), <b>chaque été</b> (every summer), <b>tous les jours</b> (every day), <b>souvent</b>, <b>d'habitude</b> (usually), <b>quand j'étais petit(e)</b>.</p>"},
  {l:1,t:"Quand j'étais petit(e)",h:"<p>The classic way to start a childhood memory: <b>Quand j'étais petit(e)…</b> or <b>Quand j'avais dix ans…</b></p>"},
  {l:4,t:"Louer",h:"<p><b>louer</b> = to rent (and to rent out). <i>On loue une voiture. Location de vélos</i> = bike rental. Careful: <b>une location</b> = a rental, not a place!</p>"},
  {l:6,t:"Détester",h:"<p>Feelings scale: <b>adorer > aimer bien > ne pas aimer > détester</b>. <i>Je détestais ça !</i> = I hated it!</p>"}],
 pron:{html:"<p>Liaison in <i>j'étais</i> is natural: « zhay-TAY ». In <i>nous allions</i>, link the s: « noo zah-LYOHN ». And <i>vous faisiez</i> « voo fuh-ZYAY »: the « ai » of faire sounds like « uh » here.</p>",say:["Quand j'étais petite","On allait à la plage","Vous faisiez de la randonnée ?"]},
 culture:{title:"Les colonies de vacances",text:"Many French people remember « la colo »: holiday camps in the mountains or by the sea, with games, hiking and campfire songs. The French have five weeks of paid holiday a year, and the long summer break (July-August) is when cities empty and everyone heads south or to the mountains."},
 ex1:[["Quand j'étais petit, j'habitais à Lyon.","When I was little, I lived in Lyon."],["Le dimanche, on allait chez ma grand-mère.","On Sundays, we used to go to my grandmother's."],["Chaque été, nous louions une maison.","Every summer, we rented a house."],["D'habitude, je me levais tôt.","Usually I got up early."],["Je détestais les légumes.","I hated vegetables."]],
 quiz:[
  ["« When I was ten » :",["Quand j'avais dix ans","Quand j'ai eu dix ans","Quand je suis dix ans"],0,"avoir + ans, imparfait."],
  ["« We used to go » (on):",["on allait","on est allé","on va"],0,"habit → imparfait."],
  ["« every summer » :",["chaque été","tout été","chaque étés"],0,"chaque + singular."],
  ["« You (vous) used to do » :",["vous faisiez","vous faisez","vous faites"],0,"-iez."],
  ["« to rent » :",["louer","loger","lourer"],0,"louer."]],
 words:[["❄️","la neige","snow","lah NEZH"],["🧒","petit(e)","little, young","puh-TEE"],["🏫","l'école","school","lay-KOL"],["👫","un cousin, une cousine","cousin","uhn koo-ZAN"],["🏖️","la plage","beach","lah PLAHZH"],["🏡","louer","to rent","loo-AY"],["🥾","la randonnée","hiking","lah rahn-doh-NAY"],["🔁","d'habitude","usually","dah-bee-TÜD"]],
 cando:["Talk about my childhood","Use the imparfait for habits","Use time expressions of habit"]});

F({num:45,unit:207,level:"A2",title:"Une chute à ski",emoji:"⛷️",
 goal:"Ayu's first ski lesson in Chamonix ends badly. Passé composé or imparfait?",
 dialogues:[{ico:"⛷️",title:"Que s'est-il passé ?",sit:"The ski school office. The instructor asks Ayu what happened.",lines:[
  ["Moniteur","other","Qu'est-ce qui s'est passé, mademoiselle ?","What happened, miss?"],
  ["Ayu","ayu","Je descendais doucement la piste verte. Il neigeait un peu.","I was going down the green slope slowly. It was snowing a little."],
  ["Moniteur","other","Oui, et après ?","Yes, and then?"],
  ["Ayu","ayu","Tout à coup, un enfant est passé devant moi. J'ai eu peur et je suis tombée.","Suddenly, a child went in front of me. I got scared and I fell."],
  ["M. Moreau","moreau","Elle a crié, je suis arrivé tout de suite. Elle avait mal à la cheville.","She shouted, I got there right away. Her ankle hurt."],
  ["Moniteur","other","Vous pouvez marcher ?","Can you walk?"],
  ["Ayu","ayu","Oui, un peu. Mais le ski, c'est fini pour aujourd'hui !","Yes, a little. But skiing is over for today!"]]}],
 comp:[
  ["What was the weather like?",["Sunny","Snowing a little","Very windy"],1,"il neigeait un peu."],
  ["Why did Ayu fall?",["She went too fast","A child went in front of her","She lost a ski"],1,"un enfant est passé devant moi."],
  ["What hurt?",["Her knee","Her ankle","Her back"],1,"la cheville."]],
 notes:[
  {l:1,t:"Imparfait = the scene",h:"<p>The <b>imparfait</b> sets the scene, what <b>was going on</b>: <i>je descendais, il neigeait</i>. It's the background of the film.</p>"},
  {l:3,t:"Passé composé = the event",h:"<p>The <b>passé composé</b> is what <b>happened</b>, the action that interrupts: <i>un enfant est passé, je suis tombée</i>. Formula: <i>J'étais… quand … est arrivé.</i></p>"},
  {l:3,t:"Tout à coup",h:"<p><b>tout à coup</b> / <b>soudain</b> = suddenly. They almost always bring a passé composé.</p>"},
  {l:0,t:"Qu'est-ce qui s'est passé ?",h:"<p><b>Qu'est-ce qui s'est passé ?</b> = What happened? Shorter: <i>Qu'est-ce qui se passe ?</i> (What's going on?)</p>"},
  {l:3,t:"Avoir peur",h:"<p><b>avoir peur</b> = to be scared (with avoir!). <i>J'ai eu peur</i> = I got scared. Also <i>avoir froid, avoir faim, avoir mal</i>.</p>"}],
 pron:{html:"<p>Listen for the difference: <i>je tombais</i> « tohn-BAY » (I was falling) and <i>je suis tombée</i> « swee tohn-BAY » (I fell). The little « suis » changes everything.</p>",say:["Je descendais doucement","Tout à coup, je suis tombée","Qu'est-ce qui s'est passé ?"]},
 culture:{title:"Chamonix and skiing",text:"Chamonix, at the foot of Mont Blanc (4,806 m, the highest peak in Western Europe), hosted the first Winter Olympics in 1924. French slopes are colour-coded: green (beginner), blue, red, black (expert). The ESF ski school, with its red jackets, teaches most children to ski."},
 ex1:[["Je dormais quand le téléphone a sonné.","I was sleeping when the phone rang."],["Il pleuvait, alors on est restés à la maison.","It was raining, so we stayed home."],["Tout à coup, j'ai vu un chamois.","Suddenly I saw a chamois."],["Qu'est-ce qui s'est passé ?","What happened?"],["J'ai eu très peur.","I got very scared."]],
 quiz:[
  ["« I was reading when he arrived » :",["Je lisais quand il est arrivé.","J'ai lu quand il arrivait.","Je lisais quand il arrivait."],0,"scene + event."],
  ["« Suddenly » brings mostly:",["the imparfait","the passé composé","the future"],1,"an event."],
  ["« It was snowing » :",["Il a neigé","Il neigeait","Il neige"],1,"background."],
  ["« I got scared » :",["J'ai eu peur.","Je suis eu peur.","J'étais peur."],0,"avoir peur."],
  ["« What happened? » :",["Qu'est-ce qui s'est passé ?","Qu'est-ce que passé ?","Quoi est passé ?"],0,"qu'est-ce qui."]],
 words:[["⛷️","le ski","skiing","luh SKEE"],["🟢","une piste","ski slope","ün PEEST"],["🤕","une chute","fall","ün SHÜT"],["🦶","la cheville","ankle","lah shuh-VEE"],["🦵","le genou","knee","luh zhuh-NOO"],["⚡","tout à coup","suddenly","too tah KOO"],["😱","avoir peur","to be scared","ah-vwar PUR"],["📣","crier","to shout","kree-AY"]],
 cando:["Tell a story with imparfait and passé composé","Explain an accident","Ask what happened"]});

F({num:46,unit:207,level:"A2",title:"À la pharmacie",emoji:"💊",
 goal:"Ayu needs something for her ankle. Being polite with the conditional, and giving advice.",
 dialogues:[{ico:"💊",title:"La pharmacienne",sit:"A pharmacy with a green cross in Chamonix town centre.",lines:[
  ["Ayu","ayu","Bonjour, je voudrais quelque chose pour la cheville. Je suis tombée à ski.","Hello, I'd like something for my ankle. I fell skiing."],
  ["Pharmacienne","other","Elle est gonflée ? Vous pourriez me la montrer ?","Is it swollen? Could you show me?"],
  ["Ayu","ayu","Un peu gonflée, oui. Et j'ai mal quand je marche.","A bit swollen, yes. And it hurts when I walk."],
  ["Pharmacienne","other","Je vous donne une crème et une bande. Vous devriez mettre de la glace trois fois par jour.","I'll give you a cream and a bandage. You should put ice on it three times a day."],
  ["Ayu","ayu","Est-ce que je devrais voir un médecin ?","Should I see a doctor?"],
  ["Pharmacienne","other","Si ça ne va pas mieux dans deux jours, oui. En attendant, évitez de marcher.","If it's not better in two days, yes. In the meantime, avoid walking."],
  ["Ayu","ayu","D'accord. J'aurais aussi besoin de quelque chose pour la gorge, s'il vous plaît.","OK. I'd also need something for my throat, please."]]}],
 comp:[
  ["What does the pharmacist give Ayu?",["Pills and a bandage","A cream and a bandage","Only ice"],1,"une crème et une bande."],
  ["How often should she put ice on it?",["Once a day","Three times a day","Every hour"],1,"trois fois par jour."],
  ["When should she see a doctor?",["Right away","If it's not better in two days","Never"],1,"dans deux jours."]],
 notes:[
  {l:1,t:"The polite conditional",h:"<p>The <b>conditional</b> softens a request. You know <i>je voudrais</i>; now: <b>pourriez-vous / vous pourriez</b> (could you), <b>j'aimerais</b> (I'd like), <b>j'aurais besoin de</b> (I'd need).</p>"},
  {l:3,t:"Vous devriez : advice",h:"<p><b>devoir</b> in the conditional = should. <i>Tu devrais te reposer. Vous devriez voir un médecin. Je devrais…?</i> = Should I…?</p>"},
  {l:2,t:"Avoir mal (reminder)",h:"<p><b>J'ai mal à la cheville / au genou / à la gorge / aux dents.</b> à + le = au, à + les = aux.</p>"},
  {l:5,t:"Éviter de",h:"<p><b>éviter de</b> + infinitive = to avoid doing. <i>Évitez de marcher. J'évite de manger tard.</i></p>"},
  {l:3,t:"Fois",h:"<p><b>une fois</b> = once, <b>deux fois</b> = twice, <b>trois fois par jour</b> = three times a day.</p>"}],
 pron:{html:"<p>Conditional endings sound like the imparfait, with an <b>r</b> before: <i>je voudrais</i> « voo-DRAY », <i>vous devriez</i> « duh-vree-YAY », <i>j'aimerais</i> « zhem-RAY ».</p>",say:["Vous pourriez me la montrer ?","Vous devriez mettre de la glace","J'aurais besoin de quelque chose"]},
 culture:{title:"French pharmacies",text:"Look for the green cross. Pharmacists are highly trained and give real medical advice, so they're the first stop for small problems. Many medicines (even paracetamol, « Doliprane ») are only sold in pharmacies. At night and on Sundays, a « pharmacie de garde » stays open: the address is posted on every pharmacy door."},
 ex1:[["Pourriez-vous m'aider ?","Could you help me?"],["Tu devrais te reposer.","You should rest."],["J'aimerais un rendez-vous.","I'd like an appointment."],["J'ai mal à la gorge.","I have a sore throat."],["Évitez de courir.","Avoid running."]],
 quiz:[
  ["« You should » (vous):",["Vous devez","Vous devriez","Vous deviez"],1,"conditional."],
  ["« Could you…? » (polite):",["Pouvez-vous…?","Pourriez-vous…?","Both, the second is more polite"],2,"conditional = softer."],
  ["« I have a sore throat » :",["J'ai mal à la gorge.","J'ai mal la gorge.","Je suis mal à la gorge."],0,"avoir mal à."],
  ["« twice a day » :",["deux fois par jour","deux temps par jour","deux fois le jour"],0,"fois par."],
  ["« Avoid walking » :",["Évitez marcher.","Évitez de marcher.","Évitez à marcher."],1,"éviter de."]],
 words:[["💊","un médicament","medicine","uhn may-dee-kah-MAHN"],["🧴","une crème","cream","ün KREM"],["🩹","une bande","bandage","ün BAHND"],["🧊","la glace","ice (also ice cream)","lah GLASS"],["🎈","gonflé(e)","swollen","gohn-FLAY"],["🗣️","la gorge","throat","lah GORZH"],["🩺","un médecin","doctor","uhn mayd-SAN"],["🚫","éviter de","to avoid","ay-vee-TAY duh"]],
 cando:["Ask for help at a pharmacy","Make polite requests with the conditional","Give and understand advice"]});

F({num:47,unit:207,level:"A2",title:"Au refuge",emoji:"🏔️",
 goal:"Ayu's ankle is better. Paul takes her to a mountain hut by cable car. The pronoun y.",
 dialogues:[{ico:"🚠",title:"L'Aiguille du Midi",sit:"The cable car station, early morning, Mont Blanc shining in the sun.",lines:[
  ["M. Moreau","moreau","Tu es déjà allée à l'Aiguille du Midi ?","Have you ever been to the Aiguille du Midi?"],
  ["Ayu","ayu","Non, je n'y suis jamais allée. On y va comment ?","No, I've never been there. How do we get there?"],
  ["M. Moreau","moreau","En téléphérique. On y monte en vingt minutes, jusqu'à trois mille huit cents mètres.","By cable car. We go up there in twenty minutes, up to 3,800 metres."],
  ["Ayu","ayu","Trois mille huit cents ? Je vais avoir froid !","Three thousand eight hundred? I'm going to be cold!"],
  ["M. Moreau","moreau","Mets ton gros manteau. Après, on descend au refuge. J'y mange une omelette chaque année.","Wear your big coat. Afterwards, we go down to the hut. I eat an omelette there every year."],
  ["Ayu","ayu","Pour les clients, c'est possible aussi ?","Is it possible for the customers too?"],
  ["M. Moreau","moreau","Oui, mais il faut y penser tôt : il faut réserver. Allez, on y va !","Yes, but you have to think about it early: you need to book. Come on, let's go!"]]}],
 comp:[
  ["Has Ayu been to the Aiguille du Midi before?",["Yes, once","No, never","Yes, with Léa"],1,"je n'y suis jamais allée."],
  ["How long does the cable car take?",["Five minutes","Twenty minutes","An hour"],1,"vingt minutes."],
  ["What does Paul eat at the hut every year?",["Fondue","An omelette","A sandwich"],1,"une omelette."]],
 notes:[
  {l:1,t:"Y = there",h:"<p><b>y</b> replaces a place (à, en, dans, chez + place): <i>Tu vas à Lyon ? Oui, j'y vais.</i> It goes before the verb: <i>j'y vais, on y monte, je n'y suis jamais allée</i>.</p>"},
  {l:6,t:"On y va !",h:"<p><b>On y va !</b> = Let's go! One of the most used phrases in French. Also <b>Allons-y !</b> And <b>Vas-y !</b> = Go on! / Go for it!</p>"},
  {l:6,t:"Penser à → y penser",h:"<p><b>y</b> also replaces <b>à + thing</b>: <i>Tu penses à la réservation ? Oui, j'y pense.</i></p>"},
  {l:1,t:"Ne… jamais in the past",h:"<p>The negation goes around the whole group: <i>je <b>n'y</b> suis <b>jamais</b> allée</i>. Order: ne + y + être/avoir + jamais + participle.</p>"},
  {l:2,t:"Jusqu'à",h:"<p><b>jusqu'à</b> = up to, until. <i>jusqu'à 3 800 mètres, jusqu'à demain, jusqu'à la gare</i>.</p>"}],
 pron:{html:"<p><b>y</b> is just « ee », linked to what's before: <i>on y va</i> « oh-nee-VAH », <i>j'y vais</i> « zhee VAY », <i>allons-y</i> « ah-lohn-ZEE ».</p>",say:["On y va !","J'y vais demain","Je n'y suis jamais allée"]},
 culture:{title:"Mountain huts",text:"France has hundreds of « refuges », mountain huts run by guardians, where hikers sleep in dormitories and eat simple hot meals. Booking is essential in summer. The Aiguille du Midi cable car, built in 1955, climbs to 3,842 m; at the top, the glass box « Pas dans le vide » hangs over a 1,000 m drop."},
 ex1:[["Tu vas à Paris ? Oui, j'y vais demain.","Are you going to Paris? Yes, I'm going tomorrow."],["On y va !","Let's go!"],["Je n'y suis jamais allé.","I've never been there."],["Tu penses au rendez-vous ? Oui, j'y pense.","Are you thinking about the meeting? Yes, I am."],["On monte jusqu'au sommet.","We go up to the top."]],
 quiz:[
  ["« I'm going there » :",["J'y vais.","Je vais y.","Je y vais."],0,"j'y before the verb."],
  ["« Let's go! » :",["On y va !","On va y !","Y on va !"],0,"on y va."],
  ["« I've never been there » :",["Je n'y suis jamais allé.","Je ne suis jamais allé y.","J'y ne suis jamais allé."],0,"ne + y + suis + jamais."],
  ["« y » can replace:",["à + place","de + quantity","a person"],0,"a place, or à + thing."],
  ["« until tomorrow » :",["jusqu'à demain","pour demain","depuis demain"],0,"jusqu'à."]],
 words:[["🚠","le téléphérique","cable car","luh tay-lay-fay-REEK"],["🛖","un refuge","mountain hut","uhn ruh-FÜZH"],["⛰️","le sommet","summit","luh soh-MAY"],["🧥","un manteau","coat","uhn mahn-TOH"],["🍳","une omelette","omelette","ün om-LET"],["📏","un mètre","metre","uhn METR"],["🤔","penser à","to think about","pahn-SAY ah"],["➡️","jusqu'à","up to, until","zhüs-KAH"]],
 cando:["Replace a place with y","Say let's go in different ways","Talk about places I have or haven't visited"]});

F({num:48,unit:207,level:"A2",title:"La fondue savoyarde",emoji:"🫕",
 goal:"Last evening in the Alps: a fondue with Paul. Talking about quantities with en.",
 dialogues:[{ico:"🫕",title:"Au restaurant d'altitude",sit:"A wooden chalet restaurant, candles, snow outside.",lines:[
  ["Serveur","other","Vous prenez la fondue ? Il en faut deux portions minimum.","Are you having the fondue? You need two portions of it minimum."],
  ["M. Moreau","moreau","Oui, deux portions. Et du vin blanc de Savoie, vous en avez ?","Yes, two portions. And white Savoy wine, do you have any?"],
  ["Serveur","other","Bien sûr, j'en ai trois sortes. Je vous en apporte un verre ?","Of course, I have three kinds. Shall I bring you a glass?"],
  ["Ayu","ayu","Moi, je n'en bois pas. Une eau gazeuse, s'il vous plaît. Il y a combien de fromages dans la fondue ?","I don't drink any. A sparkling water, please. How many cheeses are there in the fondue?"],
  ["Serveur","other","Il y en a trois : beaufort, comté et emmental.","There are three: beaufort, comté and emmental."],
  ["M. Moreau","moreau","Attention, la tradition : si tu perds ton pain dans le fromage, tu dois chanter !","Careful, it's tradition: if you lose your bread in the cheese, you have to sing!"],
  ["Ayu","ayu","Oh non… Encore du pain, s'il vous plaît. J'en ai déjà perdu deux morceaux !","Oh no… More bread, please. I've already lost two pieces!"]]}],
 comp:[
  ["How many cheeses are in the fondue?",["Two","Three","Five"],1,"il y en a trois."],
  ["What does Ayu drink?",["White wine","Sparkling water","Beer"],1,"une eau gazeuse."],
  ["What happens if you lose your bread?",["You pay the bill","You sing","You leave the table"],1,"tu dois chanter."]],
 notes:[
  {l:1,t:"En = some, of it",h:"<p><b>en</b> replaces <b>du / de la / des + noun</b>: <i>Vous avez du vin ? Oui, j'en ai.</i> Negative: <i>Je n'en bois pas.</i></p>"},
  {l:4,t:"En + number",h:"<p>With a number or quantity, keep it at the end: <i>Il y <b>en</b> a <b>trois</b>. J'<b>en</b> ai perdu <b>deux morceaux</b>. J'<b>en</b> veux <b>beaucoup</b>.</i></p>"},
  {l:4,t:"Y or en?",h:"<p><b>y</b> = there / à + thing. <b>en</b> = some / de + thing / a quantity. <i>Il y en a</i> = there is / are some (both together!).</p>"},
  {l:6,t:"Encore du…",h:"<p><b>encore du pain</b> = more bread. <i>Encore un peu ? Encore un café !</i></p>"},
  {l:2,t:"Apporter",h:"<p><b>apporter</b> = to bring (a thing). <i>Je vous apporte l'addition.</i> For people: <b>amener</b>.</p>"}],
 pron:{html:"<p><b>en</b> is a nasal « ahn ». Link it: <i>j'en ai</i> « zhahn-NAY », <i>il y en a</i> « eel-yahn-NAH »: say it fast, it's one word in real life!</p>",say:["Il y en a trois","Je n'en bois pas","J'en ai perdu deux"]},
 culture:{title:"Savoy cheese dishes",text:"Savoie and Haute-Savoie are the land of melted cheese: fondue (cheese melted with white wine), raclette (melted on potatoes and cured meats) and tartiflette (reblochon, potatoes, bacon and onions). Local cheeses like beaufort and reblochon have a protected origin label (AOP)."},
 ex1:[["Tu as du pain ? Oui, j'en ai.","Do you have bread? Yes, I have some."],["Je n'en veux pas, merci.","I don't want any, thanks."],["Il y en a combien ?","How many are there?"],["J'en ai acheté deux kilos.","I bought two kilos of it."],["Encore un peu de fromage ?","A bit more cheese?"]],
 quiz:[
  ["« Do you have any? Yes, I have some » :",["Oui, j'en ai.","Oui, j'y ai.","Oui, je l'ai."],0,"en = some."],
  ["« I don't drink any » :",["Je n'en bois pas.","Je ne bois pas en.","Je n'y bois pas."],0,"ne + en + verb + pas."],
  ["« There are three (of them) » :",["Il y a trois.","Il y en a trois.","Il en y a trois."],1,"il y en a."],
  ["« more bread » :",["plus pain","encore du pain","encore pain"],1,"encore du."],
  ["« Shall I bring you…? » :",["Je vous apporte… ?","Je vous amène… ?","Je vous porte… ?"],0,"apporter (things)."]],
 words:[["🫕","la fondue","fondue","lah fohn-DÜ"],["🧀","le fromage","cheese","luh froh-MAHZH"],["🍞","un morceau","piece","uhn mor-SOH"],["🍷","un verre","glass","uhn VAIR"],["🫧","gazeux, gazeuse","sparkling","gah-ZUH, gah-ZUHZ"],["🎵","chanter","to sing","shahn-TAY"],["😩","perdre (perdu)","to lose (lost)","PAIRDR (pair-DÜ)"],["🛎️","apporter","to bring","ah-por-TAY"]],
 cando:["Replace quantities with en","Use il y en a","Order and talk about food at a mountain restaurant"]});

F({num:49,unit:207,level:"A2",review:true,title:"Révision de l'unité 7",emoji:"🔁",
 goal:"Unit 7 review. Back in Lyon, Ayu presents her Alps tour to Mme Girard.",
 dialogues:[{ico:"📊",title:"La présentation",sit:"The agency meeting room, a map of the Alps on the screen.",lines:[
  ["Mme Girard","girard","Alors, ce circuit dans les Alpes ? Racontez-moi.","So, this Alps tour? Tell me."],
  ["Ayu","ayu","Le premier jour, on visite Annecy. Quand on y était, il faisait froid mais c'était magnifique.","On the first day, we visit Annecy. When we were there, it was cold but magnificent."],
  ["Mme Girard","girard","Et le ski ? Paul m'a dit que vous êtes tombée…","And skiing? Paul told me you fell…"],
  ["Ayu","ayu","Oui ! Je descendais une piste verte quand un enfant est passé devant moi. Mais je vais mieux.","Yes! I was going down a green slope when a child went in front of me. But I'm better."],
  ["Mme Girard","girard","Et l'Aiguille du Midi ?","And the Aiguille du Midi?"],
  ["Ayu","ayu","Il faut y aller ! Mais vous devriez réserver le téléphérique tôt. Et pour la fondue, il en faut deux portions minimum !","You must go there! But you should book the cable car early. And for the fondue, you need two portions minimum!"],
  ["Mme Girard","girard","Excellent travail. Le mois prochain, Paul vous emmène à Marseille.","Excellent work. Next month, Paul is taking you to Marseille."]]}],
 comp:[
  ["What was Annecy like?",["Cold but magnificent","Hot and crowded","Rainy"],0,"froid mais magnifique."],
  ["What does Ayu advise for the cable car?",["Go late","Book early","Skip it"],1,"réserver tôt."],
  ["Where will Ayu go next month?",["Bordeaux","Marseille","Paris"],1,"à Marseille."]],
 notes:[
  {t:"Imparfait or passé composé?",h:"<p><b>Imparfait</b>: description, habits, background (<i>il faisait froid, je descendais</i>). <b>Passé composé</b>: an event, a finished action (<i>un enfant est passé, je suis tombée</i>).</p>"},
  {t:"Y and en",h:"<p><b>y</b> = there (<i>on y va</i>). <b>en</b> = some / of it, with quantities (<i>il en faut deux</i>). Both go before the verb.</p>"},
  {t:"Polite and advice",h:"<p><b>je voudrais, j'aimerais, pourriez-vous</b> to ask politely; <b>tu devrais / vous devriez</b> to give advice.</p>"},
  {t:"Emmener",h:"<p><b>emmener</b> = to take someone somewhere. <i>Paul vous emmène à Marseille.</i> For things: <b>emporter</b>.</p>"}],
 ex1:[["Quand j'étais petite, j'allais à la plage.","When I was little, I used to go to the beach."],["Il pleuvait quand je suis sortie.","It was raining when I went out."],["J'y vais demain.","I'm going there tomorrow."],["Il y en a deux.","There are two of them."],["Vous devriez réserver.","You should book."]],
 quiz:[
  ["« It was beautiful » :",["C'était beau.","C'est été beau.","Il était beau temps."],0,"c'était."],
  ["« I was sleeping when you called » :",["Je dormais quand tu as appelé.","J'ai dormi quand tu appelais.","Je dormais quand tu appelais."],0,"scene + event."],
  ["« Every Sunday, we went… » :",["Chaque dimanche, on allait…","Chaque dimanche, on est allés…","Chaque dimanches, on allait…"],0,"habit → imparfait."],
  ["« Are you going to Nice? Yes, I'm going there » :",["Oui, j'en vais.","Oui, j'y vais.","Oui, je le vais."],1,"y."],
  ["« I'd like » :",["j'aimerais","j'aimais","j'aimerai"],0,"conditional -ais."],
  ["« Do you want some? No, I don't want any » :",["Non, je n'en veux pas.","Non, je ne veux pas en.","Non, je n'y veux pas."],0,"en."],
  ["« You should rest » (tu):",["Tu devrais te reposer.","Tu dois reposer.","Tu devrais reposer toi."],0,"devrais + te reposer."],
  ["« nobody » :",["ne… personne","ne… rien","ne… plus"],0,"personne."]],
 words:[["📊","une présentation","presentation","ün pray-zahn-tah-SYOHN"],["🗣️","raconter","to tell (a story)","rah-kohn-TAY"],["🚗","emmener","to take (someone)","ahm-NAY"],["👏","excellent(e)","excellent","ek-say-LAHN"]],
 cando:["Present a trip using past tenses","Use y and en","Give polite advice"]});

})();
