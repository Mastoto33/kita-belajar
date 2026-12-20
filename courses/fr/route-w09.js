/* En route · Semaine 9 (leçons 57 à 63) · A2 · Provence. Contenu original.
   Repères de temps (il y a, depuis, pendant, dans), pronoms démonstratifs et possessifs, raconter (connecteurs),
   sentiments, impératif avec pronoms, e-mail formel (épreuve écrite du DELF A2). Léa rejoint Ayu au Festival d'Avignon. */
(function(){
const F=o=>{o.kind="jalan";o.id="F"+o.num;LESSONS[o.id]=o;};

F({num:57,unit:209,level:"A2",title:"Le Festival d'Avignon",emoji:"🎭",
 goal:"Léa joins Ayu in Avignon for the theatre festival. Placing actions in time: il y a, depuis, pendant, dans.",
 dialogues:[{ico:"🎭",title:"Place de l'Horloge",sit:"July, Avignon. Actors hand out flyers in the street.",lines:[
  ["Léa","lea","Ayu ! Ça fait plaisir ! On s'est vues il y a quatre mois, c'est ça ?","Ayu! So good to see you! We saw each other four months ago, right?"],
  ["Ayu","ayu","Oui, depuis mon départ de Paris. Tu es arrivée quand ?","Yes, since I left Paris. When did you arrive?"],
  ["Léa","lea","Il y a une heure. J'ai voyagé pendant trois heures, le train était plein !","An hour ago. I travelled for three hours, the train was full!"],
  ["Ayu","ayu","Le spectacle commence dans vingt minutes. Il dure pendant combien de temps ?","The show starts in twenty minutes. How long does it last?"],
  ["Léa","lea","Une heure et demie. Ce soir, on en verra un autre dans la Cour d'honneur du Palais des papes.","An hour and a half. Tonight, we'll see another one in the Cour d'honneur of the Palais des Papes."],
  ["Ayu","ayu","Il y a combien de spectacles pendant le festival ?","How many shows are there during the festival?"],
  ["Léa","lea","Avec le Off, plus de mille ! Je viens ici depuis dix ans et je n'ai jamais tout vu.","With the Off, over a thousand! I've been coming here for ten years and I've never seen everything."]]}],
 comp:[
  ["When did they last see each other?",["Four weeks ago","Four months ago","A year ago"],1,"il y a quatre mois."],
  ["When does the show start?",["In twenty minutes","In an hour","Now"],0,"dans vingt minutes."],
  ["How long has Léa been coming to the festival?",["Two years","Ten years","Since she was born"],1,"depuis dix ans."]],
 notes:[
  {l:0,t:"Il y a = ago",h:"<p><b>il y a</b> + duration = ago, with a past tense: <i>Je suis arrivée il y a une heure.</i></p>"},
  {l:6,t:"Depuis = since / for (still true)",h:"<p><b>depuis</b> + present = an action that started in the past and <b>continues</b>: <i>Je viens ici depuis dix ans</i> (and I still come). <i>depuis 2020, depuis mon arrivée</i>.</p>"},
  {l:2,t:"Pendant = during / for (finished)",h:"<p><b>pendant</b> = the length of a <b>closed</b> period: <i>J'ai voyagé pendant trois heures. Pendant le festival.</i></p>"},
  {l:3,t:"Dans = in (future)",h:"<p><b>dans</b> + duration = in, from now: <i>Le spectacle commence dans vingt minutes. Je pars dans deux jours.</i></p>"},
  {l:0,t:"Ça fait plaisir !",h:"<p><b>Ça fait plaisir !</b> = It's so nice (to see you)! Also as a reply to thanks: <i>Merci ! — Ça me fait plaisir.</i></p>"}],
 pron:{html:"<p>The four time words in one breath: <i>il y a</i> « eel-YAH » (often « yah »), <i>depuis</i> « duh-PWEE », <i>pendant</i> « pahn-DAHN », <i>dans</i> « DAHN ».</p>",say:["Je suis arrivée il y a une heure","Je viens ici depuis dix ans","Le spectacle commence dans vingt minutes"]},
 culture:{title:"The Avignon Festival",text:"Every July since 1947, Avignon becomes the world's theatre capital. The official « In » festival plays in prestigious places like the Cour d'honneur of the Palais des Papes, where the popes lived in the 14th century. The « Off » festival has over 1,500 shows in every cellar, chapel and café of the town."},
 ex1:[["Je suis arrivé il y a deux jours.","I arrived two days ago."],["J'apprends le français depuis un an.","I've been learning French for a year."],["J'ai dormi pendant huit heures.","I slept for eight hours."],["On part dans une semaine.","We're leaving in a week."],["Ça fait plaisir de te voir !","It's so nice to see you!"]],
 quiz:[
  ["« I arrived an hour ago » :",["Je suis arrivée il y a une heure.","Je suis arrivée depuis une heure.","Je suis arrivée dans une heure."],0,"il y a = ago."],
  ["« I've lived here for two years » (still):",["J'habite ici pendant deux ans.","J'habite ici depuis deux ans.","J'habite ici il y a deux ans."],1,"depuis + present."],
  ["« I worked for three hours » (finished):",["J'ai travaillé pendant trois heures.","J'ai travaillé depuis trois heures.","Je travaille dans trois heures."],0,"pendant."],
  ["« The train leaves in 10 minutes » :",["… dans dix minutes","… il y a dix minutes","… pendant dix minutes"],0,"dans = from now."],
  ["« since 2020 » :",["depuis 2020","pendant 2020","il y a 2020"],0,"depuis."]],
 words:[["🎭","un spectacle","show","uhn spek-TAKL"],["🎪","un festival","festival","uhn fes-tee-VAL"],["👑","le pape","the pope","luh PAP"],["🏰","un palais","palace","uhn pah-LAY"],["🎟️","un billet","ticket","uhn bee-YAY"],["⏪","il y a","ago","eel ee-YAH"],["↔️","pendant","during, for","pahn-DAHN"],["⏩","dans","in (time from now)","DAHN"]],
 cando:["Place actions in time","Choose il y a, depuis, pendant, dans","Talk about a festival"]});

F({num:58,unit:209,level:"A2",title:"Le marché d'Aix",emoji:"🧺",
 goal:"A Provençal market in Aix-en-Provence. Choosing with celui-ci, celle-là, and saying mine, yours.",
 dialogues:[{ico:"🧺",title:"Entre les étals",sit:"Saturday morning market under the plane trees of Aix.",lines:[
  ["Marchande","other","Goûtez mes olives, mesdemoiselles ! Les noires, les vertes…","Taste my olives, ladies! The black ones, the green ones…"],
  ["Léa","lea","Je préfère celles-ci, aux herbes de Provence. Et toi ?","I prefer these, with herbs of Provence. And you?"],
  ["Ayu","ayu","Moi, celles-là, avec l'ail. Et ce savon, il vient d'où ?","Me, those, with garlic. And this soap, where does it come from?"],
  ["Marchande","other","C'est du vrai savon de Marseille. Celui-ci est à l'huile d'olive, celui-là à la lavande.","It's real Marseille soap. This one's made with olive oil, that one with lavender."],
  ["Ayu","ayu","Je prends celui à la lavande pour ma mère. Léa, c'est ton sac ou le mien ?","I'll take the lavender one for my mother. Léa, is that your bag or mine?"],
  ["Léa","lea","C'est le tien, le mien est rouge. Tiens, ton porte-monnaie est tombé !","It's yours, mine's red. Here, your purse fell!"],
  ["Ayu","ayu","Oh, merci ! Heureusement que tu es là.","Oh, thanks! Luckily you're here."]]}],
 comp:[
  ["Which olives does Léa prefer?",["With garlic","With herbs of Provence","Plain black ones"],1,"aux herbes de Provence."],
  ["Who is the lavender soap for?",["Léa","Ayu's mother","Mme Girard"],1,"pour ma mère."],
  ["What fell?",["Ayu's purse","Léa's bag","A soap"],0,"ton porte-monnaie."]],
 notes:[
  {l:1,t:"Celui, celle, ceux, celles",h:"<div class='tbl'><b>m. sing.</b><span>celui</span><b>f. sing.</b><span>celle</span><b>m. plural</b><span>ceux</span><b>f. plural</b><span>celles</span></div><p>Add <b>-ci</b> (this one, here) or <b>-là</b> (that one, there): <i>celui-ci, celles-là</i>. Or a detail: <i>celui à la lavande, celle de Léa</i>.</p>"},
  {l:4,t:"Possessive pronouns",h:"<div class='tbl'><b>mine</b><span>le mien, la mienne, les miens, les miennes</span><b>yours (tu)</b><span>le tien, la tienne…</span><b>his / hers</b><span>le sien, la sienne…</span><b>ours / yours (vous)</b><span>le / la nôtre, le / la vôtre</span><b>theirs</b><span>le / la leur</span></div><p>They agree with the <b>object</b>: <i>le sac → le mien</i>.</p>"},
  {l:5,t:"Tiens !",h:"<p><b>Tiens !</b> / <b>Tenez !</b> = Here (take this)! Also surprise: <i>Tiens, c'est toi !</i> = Oh, it's you!</p>"},
  {l:6,t:"Heureusement",h:"<p><b>heureusement</b> = luckily. <b>malheureusement</b> = unfortunately. <i>Heureusement que tu es là !</i></p>"},
  {l:0,t:"Goûter",h:"<p><b>goûter</b> = to taste. <b>le goûter</b> = the children's afternoon snack (around 4:30 p.m.).</p>"}],
 pron:{html:"<p><b>Celui</b> « suh-LWEE », <b>celle</b> « SEL », <b>ceux</b> « SUH ». <b>le mien</b> « luh MYAN », <b>la mienne</b> « lah MYEN »: the nasal opens up in the feminine.</p>",say:["Je préfère celles-ci","C'est le tien, le mien est rouge","Heureusement que tu es là"]},
 culture:{title:"Provençal markets",text:"Every town in Provence has its market: Aix's is daily, under plane trees, with olives, tapenade, goat's cheese, calissons (Aix's almond sweets), lavender and Marseille soap. A real savon de Marseille is cube-shaped, stamped with « 72% » oil, and made by a few historic soap makers only."},
 ex1:[["Je préfère celui-ci.","I prefer this one."],["Celle de Léa est rouge.","Léa's is red."],["C'est ton téléphone ou le mien ?","Is it your phone or mine?"],["Tiens, c'est pour toi.","Here, it's for you."],["Heureusement, il fait beau.","Luckily, the weather is nice."]],
 quiz:[
  ["« this one » (la robe):",["celui-ci","celle-ci","ceux-ci"],1,"robe = f."],
  ["« those » (les livres):",["ceux-là","celles-là","celui-là"],0,"m. plural."],
  ["« mine » (la valise):",["le mien","la mienne","les miens"],1,"valise = f."],
  ["« Is it yours? » (le sac, tu):",["C'est le tien ?","C'est la tienne ?","C'est ton ?"],0,"le tien."],
  ["« unfortunately » :",["heureusement","malheureusement","seulement"],1,"mal- = bad."]],
 words:[["🫒","une olive","olive","ün oh-LEEV"],["🧼","un savon","soap","uhn sah-VOHN"],["🪻","la lavande","lavender","lah lah-VAHND"],["🛢️","l'huile d'olive","olive oil","lweel doh-LEEV"],["👛","un porte-monnaie","purse","uhn port-moh-NAY"],["👅","goûter","to taste","goo-TAY"],["🍀","heureusement","luckily","uh-ruhz-MAHN"],["🙋","le mien, la mienne","mine","luh MYAN, lah MYEN"]],
 cando:["Choose with celui-ci, celle-là","Use possessive pronouns","Shop at a market"]});

F({num:59,unit:209,level:"A2",title:"Arles, sur les pas de Van Gogh",emoji:"🌻",
 goal:"Ayu tells the story of Van Gogh in Arles for the agency's blog. Linking a story: d'abord, ensuite, puis, enfin.",
 dialogues:[{ico:"🌻",title:"Le café de nuit",sit:"Place du Forum, in front of the yellow café Van Gogh painted. Ayu reads her draft to Léa.",lines:[
  ["Ayu","ayu","Écoute mon texte : « En 1888, Vincent van Gogh est arrivé à Arles. Il cherchait la lumière du Sud. »","Listen to my text: « In 1888, Vincent van Gogh arrived in Arles. He was looking for the light of the South. »"],
  ["Léa","lea","Bon début. Et ensuite ?","Good start. And then?"],
  ["Ayu","ayu","« D'abord, il a loué la Maison jaune. Ensuite, il a peint ce café, la nuit, sous les étoiles. »","« First, he rented the Yellow House. Then he painted this café, at night, under the stars. »"],
  ["Ayu","ayu","« Puis son ami Gauguin est venu. Ils se disputaient souvent. Un soir, Vincent s'est coupé l'oreille. »","« Then his friend Gauguin came. They often argued. One evening, Vincent cut off his ear. »"],
  ["Léa","lea","Ouh, c'est triste. Et à la fin ?","Ooh, that's sad. And at the end?"],
  ["Ayu","ayu","« Finalement, il est parti à l'hôpital de Saint-Rémy. En un an, il avait peint plus de trois cents tableaux. »","« Finally, he went to the hospital in Saint-Rémy. In one year, he had painted over three hundred paintings. »"],
  ["Léa","lea","Bravo, c'est clair et vivant. Les clients vont adorer !","Well done, it's clear and lively. The customers will love it!"]]}],
 comp:[
  ["Why did Van Gogh come to Arles?",["For the light of the South","For his family","For work"],0,"la lumière du Sud."],
  ["Who came to stay with him?",["His brother","Gauguin","Picasso"],1,"Gauguin."],
  ["How many paintings did he paint in Arles?",["About 30","Over 300","Over 3,000"],1,"plus de trois cents."]],
 notes:[
  {l:2,t:"Story connectors",h:"<p><b>d'abord</b> (first) → <b>ensuite</b> / <b>puis</b> / <b>après</b> (then) → <b>finalement</b> / <b>enfin</b> (finally). Add <b>un jour / un soir</b> (one day / evening) for the key event.</p>"},
  {l:0,t:"Telling a story in the past",h:"<p>Imparfait for the background (<i>il cherchait la lumière</i>), habits (<i>ils se disputaient souvent</i>); passé composé for the events (<i>il est arrivé, il a loué, il a peint</i>).</p>"},
  {l:3,t:"Reflexives in the past",h:"<p><i>Il <b>s'est</b> coupé l'oreille</i>: all reflexive verbs use <b>être</b> in the passé composé. With a body part, French uses <b>le / la</b>, not « his »: <i>il s'est coupé <b>l'</b>oreille</i>.</p>"},
  {l:2,t:"Peindre",h:"<p><b>peindre</b> = to paint: <i>je peins, nous peignons</i>; past: <b>peint</b>. <i>un peintre</i> (painter), <i>une peinture / un tableau</i> (painting).</p>"},
  {l:5,t:"Il avait peint (preview)",h:"<p><i>il avait peint</i> = he had painted. That's the plus-que-parfait, a B1 tense. Just recognise it for now!</p>"}],
 pron:{html:"<p>Story telling has a rhythm: pause after each connector. <i>D'abord… | il a loué la Maison jaune. | Ensuite… | il a peint ce café.</i> <b>Van Gogh</b> in French: « vahn GOG ».</p>",say:["D'abord, il a loué la Maison jaune","Ensuite, il a peint ce café","Finalement, il est parti"]},
 culture:{title:"Arles",text:"Arles, on the Rhône, has a Roman arena still used for bullfights and concerts, a Roman theatre and some of France's finest Romanesque art. Van Gogh lived there from 1888 to 1889. The town now hosts the Rencontres de la photographie every summer and the striking LUMA arts tower by Frank Gehry."},
 ex1:[["D'abord, j'ai pris un café.","First, I had a coffee."],["Ensuite, je suis allée au musée.","Then I went to the museum."],["Puis on a mangé au restaurant.","Then we ate at a restaurant."],["Finalement, on est rentrés à minuit.","Finally, we came home at midnight."],["Un jour, il est parti.","One day, he left."]],
 quiz:[
  ["« First » :",["D'abord","Enfin","Puis"],0,"d'abord."],
  ["« Finally » :",["Ensuite","Finalement","Un jour"],1,"finalement."],
  ["« He was looking for the light » (background):",["Il a cherché la lumière.","Il cherchait la lumière.","Il cherchera la lumière."],1,"imparfait."],
  ["« She cut her finger » :",["Elle a coupé son doigt.","Elle s'est coupé le doigt.","Elle s'a coupé le doigt."],1,"se + être + le."],
  ["« painted » :",["peindu","peint","peigné"],1,"peindre → peint."]],
 words:[["🎨","un peintre","painter","uhn PANTR"],["🖼️","un tableau","painting","uhn tah-BLOH"],["🖌️","peindre (peint)","to paint (painted)","PANDR (PAN)"],["☀️","la lumière","light","lah lü-MYAIR"],["⭐","une étoile","star","ün ay-TWAHL"],["😠","se disputer","to argue","suh dees-pü-TAY"],["👂","l'oreille","ear","loh-RAY"],["🔚","finalement","finally","fee-nahl-MAHN"]],
 cando:["Tell a story in order with connectors","Mix imparfait and passé composé in a story","Write a short text for a blog"]});

F({num:60,unit:209,level:"A2",title:"Les champs de lavande",emoji:"🪻",
 goal:"Sunrise in the lavender fields of Valensole. Talking about feelings and wishes.",
 dialogues:[{ico:"🪻",title:"Le lever du soleil",sit:"Valensole plateau, 6 a.m., purple rows as far as the eye can see.",lines:[
  ["Ayu","ayu","Je suis tellement contente d'être ici avec toi. C'est un rêve.","I'm so happy to be here with you. It's a dream."],
  ["Léa","lea","Moi aussi. Mais je suis triste de rentrer à Paris demain.","Me too. But I'm sad to go back to Paris tomorrow."],
  ["Ayu","ayu","J'ai envie de rester en France après mon stage. Mais j'ai peur de ne pas trouver de travail.","I want to stay in France after my internship. But I'm afraid I won't find a job."],
  ["Léa","lea","Ne t'inquiète pas ! Mme Girard t'adore. Et tu parles de mieux en mieux.","Don't worry! Mme Girard loves you. And your French is getting better and better."],
  ["Ayu","ayu","J'espère que tu as raison. Ma famille me manque, mais ma vie ici me plaît.","I hope you're right. I miss my family, but I like my life here."],
  ["Léa","lea","Tu sais quoi ? J'ai hâte de venir te voir en Indonésie, un jour !","You know what? I can't wait to come and see you in Indonesia, one day!"],
  ["Ayu","ayu","Promis, je t'emmènerai voir le lever du soleil sur Borobudur !","Promise, I'll take you to see the sunrise over Borobudur!"]]}],
 comp:[
  ["Why is Léa sad?",["The weather is bad","She goes back to Paris tomorrow","She lost her bag"],1,"rentrer à Paris demain."],
  ["What is Ayu afraid of?",["Not finding a job","Flying","Speaking French"],0,"ne pas trouver de travail."],
  ["What does Ayu promise?",["To call every day","A sunrise at Borobudur","To come back to Paris"],1,"Borobudur."]],
 notes:[
  {l:0,t:"Être + feeling + de",h:"<p><b>Je suis content(e) / heureux(se) / triste / désolé(e) de</b> + infinitive. <i>Je suis contente d'être ici. Je suis désolé d'être en retard.</i></p>"},
  {l:2,t:"Avoir envie de, avoir peur de",h:"<p><b>avoir envie de</b> = to feel like / want. <b>avoir peur de</b> = to be afraid of. <b>avoir hâte de</b> = can't wait to. All with avoir!</p>"},
  {l:4,t:"Plaire, manquer",h:"<p>Two « upside-down » verbs: <i>Ma vie ici <b>me plaît</b></i> (I like my life here). <i>Ma famille <b>me manque</b></i> (I miss my family). The thing liked or missed is the subject.</p>"},
  {l:3,t:"Ne t'inquiète pas",h:"<p><b>s'inquiéter</b> = to worry. <i>Ne t'inquiète pas ! / Ne vous inquiétez pas !</i> = Don't worry!</p>"},
  {l:4,t:"J'espère que",h:"<p><b>espérer</b> = to hope. <i>J'espère que tu vas bien. J'espère qu'il fera beau.</i> (normal indicative after it)</p>"}],
 pron:{html:"<p><b>Hâte</b> has an aspirated h: no liaison, no elision. <i>j'ai hâte</i> « zhay AHT », not « zhay-zaht ». Same with <i>le héros, les haricots</i>.</p>",say:["Je suis tellement contente","J'ai hâte de venir","Ne t'inquiète pas !"]},
 culture:{title:"Lavender in Provence",text:"The lavender of Provence blooms from mid-June to mid-July, then is harvested for oil and perfume (Grasse, the world's perfume capital, is nearby). The Valensole plateau and the Abbey of Sénanque are the most photographed spots. Please stay on the paths: the fields are farmers' livelihoods, not decor!"},
 ex1:[["Je suis heureux d'être ici.","I'm happy to be here."],["J'ai envie d'une glace.","I feel like an ice cream."],["J'ai peur de l'avion.","I'm scared of flying."],["J'ai hâte de te voir !","I can't wait to see you!"],["Paris me manque.","I miss Paris."]],
 quiz:[
  ["« I'm happy to see you » :",["Je suis content de te voir.","Je suis content à te voir.","J'ai content de te voir."],0,"être content de."],
  ["« I can't wait » :",["J'ai hâte !","Je suis hâte !","Je ne peux pas attendre hâte !"],0,"avoir hâte."],
  ["« I like this town » (plaire):",["Je plais cette ville.","Cette ville me plaît.","Je me plais la ville."],1,"the town pleases me."],
  ["« Don't worry » (tu):",["Ne t'inquiète pas.","Ne inquiète pas.","Pas t'inquiète."],0,"s'inquiéter."],
  ["« I feel like going out » :",["J'ai envie de sortir.","Je suis envie de sortir.","J'ai envie sortir."],0,"avoir envie de."]],
 words:[["😊","content(e)","happy, pleased","kohn-TAHN"],["😢","triste","sad","TREEST"],["🌅","le lever du soleil","sunrise","luh luh-VAY dü soh-LAY"],["💭","un rêve","dream","uhn REV"],["🙏","espérer","to hope","es-pay-RAY"],["😟","s'inquiéter","to worry","san-kyay-TAY"],["⏳","avoir hâte de","can't wait to","ah-vwar AHT duh"],["💜","plaire","to please (be liked)","PLAIR"]],
 cando:["Express feelings and wishes","Use avoir envie, peur, hâte de","Reassure a friend"]});

F({num:61,unit:209,level:"A2",title:"Les gorges du Verdon",emoji:"🛶",
 goal:"Paul leads a canoe trip in the Verdon gorges. Instructions with the imperative and pronouns.",
 dialogues:[{ico:"🛶",title:"En canoë",sit:"Sainte-Croix lake, at the entrance of the gorges. Paul gives instructions to Ayu and two customers.",lines:[
  ["M. Moreau","moreau","Mettez votre gilet de sauvetage. Fermez-le bien !","Put on your life jacket. Do it up properly!"],
  ["Client","other","Et mon téléphone ? Je le prends ?","And my phone? Should I take it?"],
  ["M. Moreau","moreau","Non, ne le prenez pas ! Donnez-le-moi, je le mets dans le sac étanche.","No, don't take it! Give it to me, I'll put it in the waterproof bag."],
  ["Ayu","ayu","Paul, on va à gauche ou à droite ?","Paul, do we go left or right?"],
  ["M. Moreau","moreau","Allez tout droit, et ne vous approchez pas des rochers. Ayu, vas-y, passe devant !","Go straight on, and don't go near the rocks. Ayu, go on, go first!"],
  ["Ayu","ayu","Oh là là, l'eau est si turquoise ! On peut se baigner ?","Wow, the water is so turquoise! Can we swim?"],
  ["M. Moreau","moreau","Oui, mais pas ici. Attendez-moi, on s'arrêtera sur la petite plage. Ne vous inquiétez pas !","Yes, but not here. Wait for me, we'll stop at the little beach. Don't worry!"]]}],
 comp:[
  ["What must they put on?",["A hat","A life jacket","Sun cream"],1,"gilet de sauvetage."],
  ["What does Paul do with the phone?",["Puts it in a waterproof bag","Throws it","Takes a photo"],0,"le sac étanche."],
  ["Where can they swim?",["Here","At the little beach","Nowhere"],1,"sur la petite plage."]],
 notes:[
  {l:0,t:"Imperative + pronoun",h:"<p>Positive imperative: the pronoun goes <b>after</b>, with a hyphen: <i>Fermez-<b>le</b> ! Prends-<b>la</b> ! Attendez-<b>moi</b> !</i> (<i>me</i> → <b>moi</b>, <i>te</i> → <b>toi</b>)</p>"},
  {l:2,t:"Negative imperative",h:"<p>Negative: back to the normal order, <b>before</b> the verb: <i>Ne <b>le</b> prenez pas ! Ne <b>t'</b>inquiète pas !</i></p>"},
  {l:2,t:"Two pronouns",h:"<p><i>Donnez-<b>le-moi</b></i> = Give it to me. In the imperative, the « it » comes first: <i>Montre-<b>la-moi</b>, dis-<b>le-lui</b></i>.</p>"},
  {l:4,t:"Vas-y !",h:"<p><i>Va !</i> but <b>Vas-y !</b> (an s returns before y for the sound). = Go on! Go for it! Plural: <b>Allez-y !</b></p>"},
  {l:4,t:"Directions on the move",h:"<p><b>tout droit</b> (straight on), <b>à gauche / à droite</b>, <b>devant</b> (in front), <b>derrière</b> (behind), <b>s'approcher de</b> (to go near), <b>s'arrêter</b> (to stop).</p>"}],
 pron:{html:"<p><b>tout droit</b> « too DRWAH » (straight on) vs <b>à droite</b> « ah DRWAHT » (to the right): the final t changes the direction! Practise them, it's a classic mix-up.</p>",say:["Donnez-le-moi","Ne vous inquiétez pas","Allez tout droit"]},
 culture:{title:"The Verdon Gorge",text:"The Gorges du Verdon, in Haute-Provence, are among Europe's deepest canyons (up to 700 m). The river's colour, a milky emerald green, comes from minerals and microalgae. Visitors rent canoes or pedal boats on Lake Sainte-Croix, drive the cliff-top roads, or hike the famous Blanc-Martel trail."},
 ex1:[["Prends-le !","Take it!"],["Ne le prends pas !","Don't take it!"],["Attends-moi !","Wait for me!"],["Donne-le-moi, s'il te plaît.","Give it to me, please."],["Allez-y, allez tout droit !","Go on, go straight ahead!"]],
 quiz:[
  ["« Take it! » (la photo, tu):",["Prends-la !","La prends !","Prends-le !"],0,"after, la."],
  ["« Don't take it! » :",["Ne prends-le pas !","Ne le prends pas !","Le ne prends pas !"],1,"negative → before."],
  ["« Wait for me! » (vous):",["Attendez-me !","Attendez-moi !","M'attendez !"],1,"me → moi."],
  ["« Go on! » (tu):",["Va-y !","Vas-y !","Allez-y !"],1,"vas-y."],
  ["« straight on » :",["à droite","tout droit","tout à droite"],1,"tout droit."]],
 words:[["🛶","un canoë","canoe","uhn kah-noh-AY"],["🦺","un gilet de sauvetage","life jacket","uhn zhee-LAY duh sohv-TAHZH"],["💧","étanche","waterproof","ay-TAHNSH"],["🪨","un rocher","rock","uhn roh-SHAY"],["⬆️","tout droit","straight on","too DRWAH"],["🏊","se baigner","to swim, bathe","suh bay-NYAY"],["🛑","s'arrêter","to stop","sah-reh-TAY"],["👀","s'approcher de","to go near","sah-proh-SHAY duh"]],
 cando:["Give instructions with pronouns","Use positive and negative imperatives","Understand safety instructions"]});

F({num:62,unit:209,level:"A2",title:"Un e-mail professionnel",emoji:"📧",
 goal:"A customer has written to the agency. Ayu writes her first formal e-mail in French.",
 dialogues:[{ico:"📧",title:"La relecture",sit:"The agency, Monday. Mme Girard reads Ayu's draft on screen.",lines:[
  ["Mme Girard","girard","Lisez-moi votre réponse à Mme Dupuis, s'il vous plaît.","Read me your reply to Mme Dupuis, please."],
  ["Ayu","ayu","« Madame, Je vous remercie pour votre message du 3 septembre. »","« Dear Madam, Thank you for your message of 3 September. »"],
  ["Ayu","ayu","« Suite à votre demande, je vous envoie notre programme pour la Provence. Vous trouverez les prix en pièce jointe. »","« Following your request, I am sending you our programme for Provence. You will find the prices attached. »"],
  ["Mme Girard","girard","Très bien. Et pour la fin ?","Very good. And for the ending?"],
  ["Ayu","ayu","« Je reste à votre disposition pour toute information complémentaire. Cordialement, Ayu. »","« I remain at your disposal for any further information. Kind regards, Ayu. »"],
  ["Mme Girard","girard","Parfait. Une petite chose : on écrit « Madame, » seul, pas « Chère Madame » avec une cliente qu'on ne connaît pas.","Perfect. One small thing: we write « Madame, » alone, not « Chère Madame » to a customer we don't know."],
  ["Ayu","ayu","Merci, je le note. Je l'envoie maintenant ?","Thank you, I'll note that. Shall I send it now?"]]}],
 comp:[
  ["What does Ayu send the customer?",["An invoice","The Provence programme and prices","A brochure by post"],1,"programme… prix en pièce jointe."],
  ["How does she end the e-mail?",["Bises","Cordialement","À plus"],1,"Cordialement."],
  ["What does Mme Girard correct?",["The date","The greeting","The prices"],1,"« Madame, » seul."]],
 notes:[
  {l:1,t:"Opening a formal e-mail",h:"<p><b>Madame, / Monsieur,</b> (unknown person, no « cher »). <b>Bonjour Madame Dupuis,</b> is accepted in modern e-mails. Then: <i>Je vous remercie pour… / Je vous écris pour…</i></p>"},
  {l:2,t:"Useful formal phrases",h:"<p><b>Suite à votre demande</b> (following your request), <b>Vous trouverez ci-joint / en pièce jointe</b> (attached), <b>Pourriez-vous me confirmer…</b> (could you confirm…).</p>"},
  {l:4,t:"Closing",h:"<p><b>Je reste à votre disposition.</b> Then <b>Cordialement</b> or <b>Bien cordialement</b> (standard), <b>Bien à vous</b>. Very formal letters: <i>Veuillez agréer, Madame, mes salutations distinguées.</i></p>"},
  {l:5,t:"Informal vs formal",h:"<div class='tbl'><b>friends</b><span>Salut / Coucou … Bises, À plus</span><b>work, people you know</b><span>Bonjour X … Bonne journée, Cordialement</span><b>formal</b><span>Madame, Monsieur … Cordialement, Bien à vous</span></div>"},
  {l:2,t:"Ci-joint",h:"<p>A <b>pièce jointe</b> (PJ) = attachment. <i>Je vous envoie le devis en PJ.</i></p>"}],
 pron:{html:"<p>When you read a formal text aloud, keep the liaisons: <i>Je vous_envoie</i> « voo-zahn-VWAH », <i>Vous_trouverez</i> — but none after <i>et</i>. Formal French sounds smooth and linked.</p>",say:["Je vous remercie pour votre message","Vous trouverez les prix en pièce jointe","Je reste à votre disposition"]},
 culture:{title:"The DELF A2 exam",text:"The DELF A2 is the official French diploma for this level, valid for life, recognised worldwide and run by France Éducation International. It has four parts: listening, reading, writing (two short texts, like an e-mail or a message) and speaking (introduce yourself, a short monologue, a role play). You need 50/100, with at least 5/25 in each part."},
 ex1:[["Je vous remercie pour votre réponse.","Thank you for your reply."],["Suite à notre conversation, …","Following our conversation, …"],["Vous trouverez le devis en pièce jointe.","Please find the quote attached."],["Pourriez-vous me confirmer la date ?","Could you confirm the date?"],["Je reste à votre disposition.","I remain at your disposal."]],
 quiz:[
  ["Formal greeting, unknown woman:",["Chère Madame,","Madame,","Salut Madame,"],1,"Madame, alone."],
  ["« attached » :",["en pièce jointe","en pièce collée","avec le joint"],0,"PJ."],
  ["Standard e-mail ending:",["Bises","Cordialement","À plus"],1,"cordialement."],
  ["« Following your request » :",["Suite à votre demande","Après votre question","Pour votre demande"],0,"suite à."],
  ["« Thank you for… » (formal):",["Je vous remercie pour…","Merci beaucoup de toi…","Je te remercie pour…"],0,"vous."]],
 words:[["📧","un e-mail, un courriel","e-mail","uhn ee-MEL, uhn koo-RYEL"],["📎","une pièce jointe","attachment","ün pyess ZHWANT"],["🙏","remercier","to thank","ruh-mair-SYAY"],["📨","une demande","request","ün duh-MAHND"],["✅","confirmer","to confirm","kohn-feer-MAY"],["📋","un programme","programme, schedule","uhn proh-GRAM"],["🤝","cordialement","kind regards","kor-dyahl-MAHN"],["🔎","relire","to proofread","ruh-LEER"]],
 cando:["Write a short formal e-mail","Use formal openings and closings","Choose the right register"]});

F({num:63,unit:209,level:"A2",review:true,title:"Révision de l'unité 9",emoji:"🔁",
 goal:"Unit 9 review. Ayu writes a message to her family in Yogyakarta, in French, to practise.",
 dialogues:[{ico:"✉️",title:"Une lettre à Yogyakarta",sit:"Ayu's studio, Sunday evening. She reads her letter aloud before translating it for her parents.",lines:[
  ["Ayu","ayu","« Chers Papa et Maman, je suis en France depuis neuf mois. Je suis rentrée de Provence il y a deux jours. »","« Dear Dad and Mum, I've been in France for nine months. I came back from Provence two days ago. »"],
  ["Ayu","ayu","« D'abord, j'ai vu Léa à Avignon. Ensuite, nous sommes allées au marché d'Aix. Je vous ai acheté du savon : celui à la lavande est pour toi, Maman. »","« First, I saw Léa in Avignon. Then we went to the market in Aix. I bought you some soap: the lavender one is for you, Mum. »"],
  ["Ayu","ayu","« Pendant le voyage, Paul nous a emmenés en canoë. L'eau était turquoise, comme à Raja Ampat. »","« During the trip, Paul took us canoeing. The water was turquoise, like in Raja Ampat. »"],
  ["Ayu","ayu","« Vous me manquez beaucoup, mais j'ai envie de rester ici encore un peu. Ne vous inquiétez pas pour moi ! »","« I miss you a lot, but I want to stay here a little longer. Don't worry about me! »"],
  ["Ayu","ayu","« Dans un mois, mon stage sera fini. J'ai hâte de savoir la suite. Je vous embrasse fort. Ayu. »","« In a month, my internship will be over. I can't wait to know what's next. Big hugs. Ayu. »"]]}],
 comp:[
  ["How long has Ayu been in France?",["Six months","Nine months","A year"],1,"depuis neuf mois."],
  ["Who is the lavender soap for?",["Her mother","Her father","Léa"],0,"pour toi, Maman."],
  ["When will her internship finish?",["In a week","In a month","It's finished"],1,"dans un mois."]],
 notes:[
  {t:"Time words",h:"<p><b>il y a</b> (ago), <b>depuis</b> + present (still going), <b>pendant</b> (closed period), <b>dans</b> (from now).</p>"},
  {t:"Pronouns everywhere",h:"<p>Demonstratives: <i>celui, celle, ceux, celles</i>. Possessives: <i>le mien, la tienne</i>. Imperative: <i>Donne-le-moi ! Ne le prends pas !</i></p>"},
  {t:"Telling a story",h:"<p>Connectors: <i>d'abord, ensuite, puis, finalement</i>. Imparfait for description, passé composé for events.</p>"},
  {t:"Two registers",h:"<p>Family: <i>Chers Papa et Maman … Je vous embrasse fort</i>. Work: <i>Madame, … Cordialement</i>.</p>"}],
 ex1:[["Je suis en France depuis un an.","I've been in France for a year."],["Je suis rentrée il y a deux jours.","I came back two days ago."],["Celle-ci est pour toi.","This one is for you."],["Ne vous inquiétez pas !","Don't worry!"],["Je vous embrasse fort.","Big hugs."]],
 quiz:[
  ["« I left two days ago » :",["Je suis partie il y a deux jours.","Je suis partie depuis deux jours.","Je pars dans deux jours."],0,"il y a."],
  ["« I've been learning French for a year » :",["J'apprends le français depuis un an.","J'ai appris le français pendant un an.","J'apprends le français il y a un an."],0,"depuis + present."],
  ["« this one » (le savon):",["celle-ci","celui-ci","ceux-ci"],1,"m."],
  ["« It's mine » (la valise):",["C'est le mien.","C'est la mienne.","C'est ma."],1,"f."],
  ["« Give it to me! » :",["Donne-le-moi !","Donne-moi-le !","Me le donne !"],0,"le before moi."],
  ["« Then » (story):",["Ensuite","D'abord","Enfin"],0,"ensuite."],
  ["« I feel like staying » :",["J'ai envie de rester.","Je suis envie de rester.","J'envie rester."],0,"avoir envie de."],
  ["Formal e-mail ending:",["Cordialement","Je t'embrasse","Bisous"],0,"cordialement."]],
 words:[["✉️","une lettre","letter","ün LETR"],["👨‍👩‍👧","les parents","parents","lay pah-RAHN"],["🫂","embrasser","to kiss, to hug","ahn-brah-SAY"],["➡️","la suite","what comes next","lah SWEET"]],
 cando:["Write a personal letter about my news","Use time expressions correctly","Use the pronouns of A2"]});

})();
