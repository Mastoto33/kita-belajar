/* Français A2 · Unité 9 · La Provence (leçons F57 à F63, affichées 50 à 56). Format « par point de langue » décrit dans a1-base.js.
   Réécrit depuis l'ancien format (route-w09.js) : mêmes identifiants et personnages ; ajouts A2 : ça fait… que, celui qui / celui de,
   en + durée. Contenu original. */

G({id:"F57",num:57,unit:209,level:"A2",type:"g",title:"Situer dans le temps : il y a, depuis, pendant, dans",en:"Placing actions in time",min:25,
 goal:"I can say when something happened, how long it lasted, since when it has been going on and when it will happen.",
 cando:["Use il y a and dans","Choose between depuis and pendant","Ask how long and since when"],
 words:[["le spectacle","show","luh spek-TAKL"],["la pièce de théâtre","play","la pyes duh tay-ATR"],["l'acteur, l'actrice","actor, actress","lak-TUHR, lak-TREESS"],["le tract","flyer","luh TRAKT"],["durer","to last","dü-RAY"],["plein(e)","full","PLAN, PLEN"],["la cour","courtyard","la KOOR"],["le palais","palace","luh pa-LEH"],["Ça fait plaisir !","So nice (to see you)!","sa feh pleh-ZEER"],["le départ","departure","luh day-PAR"]],
 steps:[
  {t:"Il y a et dans",en:"Ago and in",
   rule:"<b>Il y a</b> + duration = <b>ago</b>, with a past tense: <b>Je suis arrivée il y a une heure.</b> <b>Dans</b> + duration = <b>in</b> (from now), with a present or a future: <b>Le spectacle commence dans vingt minutes.</b>",
   table:[["Expression","Exemple","English"],["il y a + durée","Je suis arrivé il y a une heure.","I arrived an hour ago."],["il y a + durée","On s'est vus il y a quatre mois.","We saw each other four months ago."],["dans + durée","Le spectacle commence dans vingt minutes.","The show starts in twenty minutes."],["dans + durée","Je partirai dans deux jours.","I'll leave in two days."]],
   ex:["Il y a ou dans ?","Choose.",[
    "Je suis arrivé ___ une heure.|il y a|dans|depuis","Le train part ___ dix minutes.|dans|il y a|pendant","Elle a téléphoné ___ deux jours.|il y a|dans|pendant","Nous partirons ___ une semaine.|dans|il y a|depuis"]]},
  {t:"Depuis ou pendant ?",en:"Since/for or for?",
   rule:"<b>Depuis</b> + <b>present</b> = an action that started in the past and <b>is still going on</b>: <b>Je viens ici depuis dix ans</b> (and I still come). Same meaning: <b>Ça fait dix ans que je viens ici.</b> <b>Pendant</b> = the length of a <b>closed</b> period: <b>J'ai voyagé pendant trois heures.</b>",
   table:[["Expression","Exemple","Sens"],["depuis + présent","J'habite à Lyon depuis neuf mois.","I still live there."],["ça fait… que","Ça fait neuf mois que j'habite à Lyon.","Same meaning."],["depuis + date","Je suis ici depuis lundi.","Since Monday."],["pendant","J'ai voyagé pendant trois heures.","The trip is over."],["pendant + nom","Pendant le festival, il y a beaucoup de monde.","During the festival."]],
   note:["Attention","With depuis, English uses 'have been doing'; French uses the present: I have been living here for a year = J'habite ici depuis un an."],
   ex:["Depuis ou pendant ?","Choose.",[
    "J'apprends le français ___ un an.|depuis|pendant|il y a","Hier, j'ai dormi ___ dix heures.|pendant|depuis|dans","Ça fait deux ans ___ je viens ici.|que|depuis|qui","« I've been living here for a month » =|J'habite ici depuis un mois.|J'ai habité ici depuis un mois.|J'habite ici pendant un mois.","___ le festival, la ville est pleine.|Pendant|Depuis|Il y a"]]},
  {t:"Poser des questions sur le temps",en:"Asking about time",
   rule:"Each expression has its question: <b>Il y a combien de temps… ?</b> (how long ago), <b>Depuis quand… ?</b> (since when), <b>Depuis combien de temps… ?</b> (for how long, still going), <b>Pendant combien de temps… ?</b> (for how long, closed), <b>Dans combien de temps… ?</b> (how soon).",
   table:[["Question","Réponse"],["Tu es arrivée quand ?","Il y a une heure."],["Depuis quand tu viens ici ?","Depuis 2015."],["Depuis combien de temps tu habites à Lyon ?","Depuis neuf mois."],["Le spectacle dure combien de temps ?","Une heure et demie."],["Dans combien de temps ça commence ?","Dans vingt minutes."]],
   ex:["La bonne question","Choose.",[
    "— Depuis neuf mois. La question :|Depuis combien de temps tu habites ici ?|Dans combien de temps tu habites ici ?|Il y a combien de temps tu habites ici ?","— Dans vingt minutes. La question :|Dans combien de temps ça commence ?|Depuis quand ça commence ?|Pendant combien de temps ça commence ?","— Il y a une heure. La question :|Tu es arrivée quand ?|Tu arrives depuis quand ?|Tu arrives dans combien de temps ?"]]}],
 story:{t:"Place de l'Horloge",sit:"Juillet, à Avignon. Des comédiens distribuent des tracts dans la rue.",lines:[
  ["Léa","Ça fait plaisir ! On s'est {vus|vues} il y a quatre mois, c'est ça ?","So good to see you! We saw each other four months ago, right?"],
  ["@","Oui, juste avant mon départ de Paris. Tu es arrivée quand ?","Yes, just before I left Paris. When did you arrive?"],
  ["Léa","Il y a une heure. J'ai voyagé pendant trois heures, et le train était plein !","An hour ago. I travelled for three hours, and the train was full!"],
  ["@","Le spectacle commence dans vingt minutes. Il dure combien de temps ?","The show starts in twenty minutes. How long does it last?"],
  ["Léa","Une heure et demie. Ce soir, on en verra un autre dans la Cour d'honneur du Palais des papes.","An hour and a half. Tonight, we'll see another one in the Cour d'honneur of the Palais des Papes."],
  ["@","Il y a combien de spectacles pendant le festival ?","How many shows are there during the festival?"],
  ["Léa","Avec le Off, plus de mille ! Je viens ici depuis dix ans, et je n'ai jamais tout vu.","With the Off, more than a thousand! I've been coming here for ten years, and I've never seen everything."]]},
 comp:["Léa est arrivée…|il y a une heure|il y a trois heures|hier","Le spectacle commence…|dans vingt minutes|dans une heure|ce soir","Léa vient au festival depuis…|dix ans|quatre mois|un an"],
 bilan:["Je suis parti ___ deux heures.|il y a|dans","On arrive ___ cinq minutes.|dans|il y a","J'habite ici ___ un an.|depuis|pendant","J'ai travaillé ___ trois heures.|pendant|depuis","Ça fait un an ___ j'apprends le français.|que|depuis","« I've been waiting for an hour » =|J'attends depuis une heure.|J'ai attendu depuis une heure.","___ quand tu es là ?|Depuis|Pendant","___ le concert, il a plu.|Pendant|Depuis","Depuis + action qui continue → verbe au…|présent|passé composé","« Ça fait plaisir ! » =|So nice!|It makes pleasure."],
 culture:["Avignon et le Palais des papes","In the 14th century, the popes lived in Avignon for nearly seventy years and built the Palais des Papes, the largest Gothic palace in Europe. Every July, its Cour d'honneur becomes the main stage of the Festival d'Avignon."]});

G({id:"F58",num:58,unit:209,level:"A2",type:"g",title:"Celui-ci, celle-là ; le mien, le tien",en:"Demonstrative and possessive pronouns",min:25,
 goal:"I can choose between things without repeating the noun: celui-ci, celle-là, celui de…, le mien, la tienne.",
 cando:["Use celui, celle, ceux, celles + -ci / -là","Use celui de, celui qui, celui à","Use possessive pronouns: le mien, la tienne…"],
 words:[["le marché","market","luh mar-SHAY"],["l'étal (m.)","market stall","lay-TAL"],["l'olive (f.)","olive","lo-LEEV"],["les herbes de Provence","herbes de Provence","lay ZEHRB duh pro-VAHNS"],["le savon","soap","luh sa-VON"],["la lavande","lavender","la la-VAHND"],["le porte-monnaie","purse, wallet","luh port-mo-NEH"],["goûter","to taste","goo-TAY"],["Tiens !","Here! / Oh!","TYAN"],["heureusement","luckily","uh-ruhz-MAHN"]],
 steps:[
  {t:"Celui-ci, celle-là",en:"This one, that one",
   rule:"To avoid repeating a noun, use <b>celui</b> (m.), <b>celle</b> (f.), <b>ceux</b> (m. pl.), <b>celles</b> (f. pl.). To point: add <b>-ci</b> (this one, here) or <b>-là</b> (that one, there). In everyday speech, -là is often used for both.",
   table:[["Nom","Pronom","Exemple"],["le savon","celui","Je prends celui-ci."],["la bouteille","celle","Celle-là est plus grande."],["les savons","ceux","Ceux-ci sont à la lavande."],["les olives","celles","Je préfère celles-là."]],
   ex:["Celui, celle, ceux, celles ?","Choose.",[
    "Ce savon ? Je prends ___.|celui-ci|celle-ci|ceux-ci","Quelle olive ? ___.|Celle-là|Celui-là|Celles-là","Ces sacs ? Je préfère ___.|ceux-là|celles-là|celui-là","Ces tomates ? ___ sont plus mûres.|Celles-ci|Ceux-ci|Celle-ci"]]},
  {t:"Celui de, celui qui, celui à",en:"The one from, the one that, the one with",
   rule:"Instead of -ci / -là, you can add a description: <b>celui de</b> + noun (the one of / from), <b>celui qui</b> + verb, <b>celui que</b> + subject, and in everyday French <b>celui à</b> + ingredient (the one with): <b>celui à la lavande</b>.",
   table:[["Forme","Exemple","English"],["celui de","Le savon de Marseille ? Celui d'Aix est aussi bon.","The one from Aix is good too."],["celle qui","La marchande ? C'est celle qui vend des olives.","The one who sells olives."],["ceux que","Les savons ? Ce sont ceux que je préfère.","The ones I prefer."],["celui à","Je prends celui à la lavande.","I'll take the lavender one."]],
   ex:["Le bon pronom","Choose.",[
    "Ce n'est pas mon sac, c'est ___ de Léa.|celui|celle|ceux","La marchande ? C'est ___ qui vend du savon.|celle|celui|celles","Les olives ? Ce sont ___ que je préfère.|celles|ceux|celle","Quel savon ? ___ à l'huile d'olive.|Celui|Celle|Ceux"]]},
  {t:"Le mien, le tien, le sien…",en:"Mine, yours, his / hers…",
   rule:"Possessive pronouns replace <b>possessive + noun</b>: mon sac → <b>le mien</b>. They agree with the <b>thing owned</b>, not with the owner: Léa's bag = <b>le sien</b> (sac is masculine).",
   table:[["Possesseur","m. sing.","f. sing.","m. pl.","f. pl."],["je","le mien","la mienne","les miens","les miennes"],["tu","le tien","la tienne","les tiens","les tiennes"],["il / elle","le sien","la sienne","les siens","les siennes"],["nous","le nôtre","la nôtre","les nôtres","les nôtres"],["vous","le vôtre","la vôtre","les vôtres","les vôtres"],["ils / elles","le leur","la leur","les leurs","les leurs"]],
   ex:["Le mien ou la mienne ?","Choose.",[
    "C'est ton sac ? Non, ce n'est pas ___.|le mien|la mienne|les miens","C'est ta valise ? Oui, c'est ___.|la mienne|le mien|les miennes","Ce sont les clés de Léa ? Oui, ce sont ___.|les siennes|les siens|la sienne","C'est votre voiture ? Oui, c'est ___.|la nôtre|le nôtre|les nôtres"]]}],
 story:{t:"Entre les étals",sit:"Samedi matin, le marché sous les platanes d'Aix-en-Provence. {N} et Léa font des achats.",lines:[
  ["La marchande","Goûtez mes olives ! Les noires, les vertes…","Taste my olives! The black ones, the green ones…"],
  ["Léa","Je préfère celles-ci, aux herbes de Provence. Et toi ?","I prefer these, with herbes de Provence. And you?"],
  ["@","Moi, celles-là, à l'ail. Et ces savons, ils viennent d'où ?","Me, those, with garlic. And these soaps, where are they from?"],
  ["La marchande","Celui-ci, c'est du savon de Marseille à l'huile d'olive. Celui-là, c'est un savon à la lavande, fait ici.","This one is Marseille soap made with olive oil. That one is a lavender soap, made here."],
  ["@","Je prends celui à la lavande pour ma mère. Léa, c'est ton sac ou le mien ?","I'll take the lavender one for my mother. Léa, is that your bag or mine?"],
  ["Léa","C'est le tien. Le mien est rouge. Tiens, ton porte-monnaie est tombé !","It's yours. Mine is red. Here, your purse fell!"],
  ["@","Oh, merci ! Heureusement que tu es là.","Oh, thanks! Luckily you're here."]]},
 comp:["Léa préfère les olives…|aux herbes de Provence|à l'ail|noires","Le savon pour la mère du personnage est…|à la lavande|à l'huile d'olive|au citron","Le sac de Léa est…|rouge|bleu|vert"],
 bilan:["Ce pull ? Je prends ___.|celui-ci|celle-ci","Ces chaussures ? ___ sont belles.|Celles-là|Ceux-là","C'est le livre de Paul ? Non, c'est ___ de Léa.|celui|celle","La dame ? C'est ___ qui parle.|celle|celui","Mon sac → …|le mien|la mienne","Ta voiture → …|la tienne|le tien","Les clés de Léa → …|les siennes|les leurs","Notre maison → …|la nôtre|le nôtre","Leurs enfants → …|les leurs|les leur","« Heureusement » =|luckily|unfortunately"],
 culture:["Le savon de Marseille","Real Marseille soap is cooked in a cauldron with vegetable oils, traditionally olive oil, and has no added perfume or colour. The cube is stamped with the maker's name and the percentage of oil, often 72 %."]});

G({id:"F59",num:59,unit:209,level:"A2",type:"g",title:"Structurer un récit",en:"Structuring a story",min:25,
 goal:"I can write a short, clear story in the past for a blog: in order, with the right tenses and time words.",
 cando:["Order a story with connectors","Mix imparfait and passé composé in a story","Use en + duration and pendant"],
 words:[["le peintre","painter","luh PANTR"],["peindre","to paint","PANDR"],["le tableau","painting","luh ta-BLOH"],["la lumière","light","la lü-MYEHR"],["l'étoile (f.)","star","lay-TWAL"],["se disputer","to argue","suh dees-pü-TAY"],["l'oreille (f.)","ear","lo-RAY"],["l'hôpital (m.)","hospital","lo-pee-TAL"],["le brouillon","draft","luh broo-YON"],["le blog","blog","luh BLOG"]],
 steps:[
  {t:"Les étapes du récit",en:"The steps of a story",
   rule:"To guide the reader: start with <b>au début</b> or <b>d'abord</b>, continue with <b>ensuite, puis, après</b>, add a turning point with <b>un jour, un soir, tout à coup, à ce moment-là</b>, and end with <b>finalement</b> or <b>enfin</b>. Give a date or a place at the start: <b>En 1888, à Arles,…</b>",
   table:[["Étape","Mots"],["le début","En 1888… / Au début… / D'abord…"],["la suite","Ensuite… / Puis… / Après…"],["un événement","Un jour… / Un soir… / Tout à coup…"],["la fin","Finalement… / Enfin… / À la fin…"]],
   ex:["Dans l'ordre","Choose.",[
    "Pour commencer un récit :|Au début,…|Finalement,…|Ensuite,…","Pour annoncer un événement :|Un soir,…|D'abord,…|Enfin,…","Pour terminer :|Finalement,…|Puis,…|Au début,…"]]},
  {t:"Les temps du récit",en:"The tenses of a story",
   rule:"In a written story: the <b>imparfait</b> for the background, descriptions and habits (il cherchait la lumière, ils se disputaient souvent); the <b>passé composé</b> for the events, in order (il est arrivé, il a loué la maison). Reflexive verbs take être: <b>il s'est coupé l'oreille</b> (with a body part, French says l'oreille, not « son oreille »).",
   table:[["Imparfait (fond)","Passé composé (événements)"],["Il cherchait la lumière du Sud.","En 1888, il est arrivé à Arles."],["Ils se disputaient souvent.","Un soir, il s'est coupé l'oreille."],["La nuit était belle.","Il a peint le café sous les étoiles."]],
   note:["Pour reconnaître (B1)","« Il avait peint » is the plus-que-parfait (had painted): an action before another past action. You'll learn it in B1."],
   ex:["Le bon temps","Choose.",[
    "En 1888, Van Gogh ___ à Arles.|est arrivé|arrivait|arrive","Il ___ la lumière du Sud.|cherchait|a cherché|cherche§Background: imparfait.","Ils ___ souvent.|se disputaient|se sont disputés|se disputent","Un soir, il ___ l'oreille.|s'est coupé|se coupait|a coupé son"]]},
  {t:"En ou pendant ?",en:"En or pendant?",
   rule:"<b>Pendant</b> + duration = how long an action lasted: <b>Il a vécu à Arles pendant quinze mois.</b> <b>En</b> + duration = the time needed to complete something: <b>En quinze mois, il a peint environ deux cents tableaux.</b> <b>J'ai écrit ce texte en une heure.</b>",
   table:[["Expression","Exemple","English"],["pendant","Il a vécu à Arles pendant quinze mois.","He lived in Arles for fifteen months."],["en","Il a peint ce tableau en une nuit.","He painted this picture in one night."],["en","J'ai écrit le texte en une heure.","I wrote the text in an hour."]],
   ex:["En ou pendant ?","Choose.",[
    "J'ai fait ce gâteau ___ trente minutes.|en|pendant|depuis","Il a habité à Paris ___ deux ans.|pendant|en|dans","Elle a lu le livre ___ un week-end.|en|pendant que|depuis"]]}],
 story:{t:"Le café de nuit",sit:"Arles, place du Forum, devant le café jaune peint par Van Gogh. {N} lit à Léa son brouillon pour le blog de l'agence.",lines:[
  ["@","Écoute mon texte : « En 1888, Vincent van Gogh est arrivé à Arles. Il cherchait la lumière du Sud. »","Listen to my text: « In 1888, Vincent van Gogh arrived in Arles. He was looking for the light of the South. »"],
  ["Léa","Bon début. Et ensuite ?","Good start. And then?"],
  ["@","« D'abord, il a loué la Maison jaune. Ensuite, il a peint ce café, la nuit, sous les étoiles. »","« First, he rented the Yellow House. Then he painted this café, at night, under the stars. »"],
  ["@","« Puis son ami Gauguin est venu. Ils se disputaient souvent. Un soir, Vincent s'est coupé l'oreille. »","« Then his friend Gauguin came. They often argued. One evening, Vincent cut off his ear. »"],
  ["Léa","Oh, c'est triste. Et à la fin ?","Oh, that's sad. And at the end?"],
  ["@","« Finalement, il est parti à l'hôpital de Saint-Rémy. En quinze mois à Arles, il avait peint environ deux cents tableaux. »","« Finally, he went to the hospital in Saint-Rémy. In fifteen months in Arles, he had painted about two hundred pictures. »"],
  ["Léa","Bravo, c'est clair et vivant. Les clients vont adorer !","Well done, it's clear and lively. The customers will love it!"]]},
 comp:["Van Gogh est arrivé à Arles en…|1888|1890|1900","Van Gogh et Gauguin…|se disputaient souvent|ne se parlaient jamais|habitaient à Paris","À la fin, Van Gogh est parti…|à l'hôpital de Saint-Rémy|à Paris|en Hollande"],
 bilan:["Pour commencer :|Au début|Finalement","Pour finir :|Enfin|Ensuite","Un événement soudain :|Tout à coup|D'habitude","Il ___ beau ce jour-là.|faisait|a fait","Un soir, il ___ malade.|est tombé|tombait","Ils ___ souvent.|se disputaient|se sont disputés","Il s'est coupé ___ oreille.|l'|son","J'ai fini ___ une heure.|en|pendant","Il a vécu là ___ un an.|pendant|en","« Il avait peint » est…|le plus-que-parfait|le passé composé"],
 culture:["Van Gogh à Arles","Vincent van Gogh lived in Arles from February 1888 to May 1889. There he painted some of his most famous works: the Sunflowers, the Yellow House, the Café Terrace at Night. Today, a walking trail leads you to the places he painted."]});

G({id:"F60",num:60,unit:209,level:"A2",type:"g",title:"Exprimer ses sentiments et ses souhaits",en:"Expressing feelings and wishes",min:25,
 goal:"I can say how I feel, what I hope and what I'm afraid of, and reassure a friend.",
 cando:["Use être + feeling + de + infinitive","Use avoir envie, peur, hâte de and espérer que","Use plaire and manquer"],
 words:[["content(e)","happy, glad","kon-TAHN, kon-TAHNT"],["heureux, heureuse","happy","uh-RUH, uh-RUHZ"],["triste","sad","TREEST"],["avoir envie de","to feel like","a-vwar ahn-VEE duh"],["avoir peur de","to be afraid of","a-vwar PUHR duh"],["avoir hâte de","can't wait to","a-vwar AT duh"],["espérer","to hope","ays-pay-RAY"],["manquer","to be missed","mahn-KAY"],["plaire","to please","PLEHR"],["s'inquiéter","to worry","san-kyay-TAY"]],
 steps:[
  {t:"Être + sentiment + de",en:"Être + feeling + de",
   rule:"To say how you feel about doing something: <b>être</b> + adjective + <b>de</b> + infinitive. The adjective agrees: <b>Je suis contente d'être ici</b> (a woman speaking). <b>Je suis désolé d'être en retard.</b>",
   table:[["Sentiment","Exemple"],["content(e) de","Je suis content d'être ici avec toi."],["heureux, heureuse de","Elle est heureuse de te voir."],["triste de","Je suis triste de partir."],["désolé(e) de","Je suis désolé d'être en retard."],["fier, fière de","Je suis fière de toi."]],
   ex:["Sentiments","Choose.",[
    "Je suis content ___ te voir.|de|à|que","Léa est triste ___ rentrer.|de|à|pour","Je suis ___ d'être en retard.|désolé|désolant|désoler","Elle est ___ de son travail.|fière|fier|fiers"]]},
  {t:"Envie, peur, hâte, espoir",en:"Wanting, fearing, looking forward, hoping",
   rule:"With <b>avoir</b>: <b>avoir envie de</b> (to feel like, to want), <b>avoir peur de</b> (to be afraid of), <b>avoir hâte de</b> (can't wait to) + infinitive or noun. <b>Espérer que</b> + an ordinary verb (indicative): <b>J'espère que tu vas bien.</b> <b>J'espère qu'il fera beau.</b>",
   table:[["Expression","Exemple"],["avoir envie de","J'ai envie de rester en France."],["avoir peur de","J'ai peur de ne pas trouver de travail."],["avoir hâte de","J'ai hâte de venir te voir."],["espérer que","J'espère que tu as raison."],["espérer + infinitif","J'espère revenir l'année prochaine."]],
   note:["Attention","Negative infinitive: ne pas goes together before the infinitive: j'ai peur de ne pas trouver."],
   ex:["Avoir…","Choose.",[
    "J'ai ___ de dormir.|envie|faim|besoin à","J'ai peur ___ ne pas réussir.|de|à|que","J'ai ___ de te voir !|hâte|vite|presse","J'espère que tu ___ bien.|vas|ailles|aller"]]},
  {t:"Plaire, manquer ; rassurer",en:"Plaire, manquer; reassuring",
   rule:"Two verbs work « upside down » compared with English: the thing you like or miss is the <b>subject</b>. <b>Ma vie ici me plaît</b> = I like my life here. <b>Ma famille me manque</b> = I miss my family. <b>Tu me manques</b> = I miss you. To reassure: <b>Ne t'inquiète pas !</b> / <b>Ne vous inquiétez pas !</b>",
   table:[["Français","English"],["Lyon me plaît.","I like Lyon."],["Ma famille me manque.","I miss my family."],["Tu me manques.","I miss you."],["Mes amis me manquent.","I miss my friends."],["Ne t'inquiète pas !","Don't worry!"]],
   ex:["À l'envers","Choose.",[
    "« I miss you » =|Tu me manques.|Je te manque.|Je manque toi.","« I miss my parents » =|Mes parents me manquent.|Je manque mes parents.|Mes parents me manque.","« She likes Paris » =|Paris lui plaît.|Elle plaît Paris.|Paris la plaît.","« Don't worry! » (tu) =|Ne t'inquiète pas !|Ne inquiète pas !|Ne t'inquiètes pas toi !"]]}],
 story:{t:"Le lever du soleil",sit:"Plateau de Valensole, six heures du matin. Des rangées violettes à perte de vue.",lines:[
  ["@","Je suis tellement {content|contente} d'être ici avec toi. C'est un rêve.","I'm so happy to be here with you. It's a dream."],
  ["Léa","Moi aussi. Mais je suis triste de rentrer à Paris demain.","Me too. But I'm sad to go back to Paris tomorrow."],
  ["@","J'ai envie de rester en France après mon stage. Mais j'ai peur de ne pas trouver de travail.","I want to stay in France after my internship. But I'm afraid of not finding a job."],
  ["Léa","Ne t'inquiète pas ! Mme Girard t'adore. Et tu parles de mieux en mieux.","Don't worry! Mme Girard loves you. And your French is getting better and better."],
  ["@","J'espère que tu as raison. Ma famille me manque, mais ma vie ici me plaît.","I hope you're right. I miss my family, but I like my life here."],
  ["Léa","Tu sais quoi ? J'ai hâte de venir te voir en Indonésie, un jour !","You know what? I can't wait to come and see you in Indonesia, one day!"],
  ["@","Promis, je t'emmènerai voir le lever du soleil à Borobudur !","Promise, I'll take you to see the sunrise at Borobudur!"]]},
 comp:["Léa est triste parce qu'elle…|rentre à Paris demain|n'aime pas la lavande|est fatiguée","Le personnage a peur de…|ne pas trouver de travail|prendre l'avion|rentrer en Indonésie","Léa a hâte de…|aller en Indonésie|rentrer à Paris|voir Mme Girard"],
 bilan:["Je suis heureux ___ être là.|d'|à","Elle est ___ de partir.|triste|tristement","J'ai ___ d'une glace.|envie|besoin à","J'ai peur ___ tomber.|de|à","J'ai ___ de partir en vacances !|hâte|vite","J'espère qu'il ___ beau demain.|fera|faire","« I miss Léa » =|Léa me manque.|Je manque Léa.","« We like Lyon » =|Lyon nous plaît.|Nous plaisons Lyon.","Ne ___ inquiète pas !|t'|te","« de mieux en mieux » =|better and better|more and more"],
 culture:["La lavande de Provence","On the Valensole plateau, lavender fields bloom from mid-June to mid-July. Much of it is lavandin, a hybrid grown for its oil, used in soaps and perfumes. The fields are private farmland: admire them from the edge."]});

G({id:"F61",num:61,unit:209,level:"A2",type:"g",title:"Donner des consignes : l'impératif et les pronoms",en:"Giving instructions: imperative and pronouns",min:25,
 goal:"I can give and understand instructions, for example safety rules, with the imperative and pronouns.",
 cando:["Place pronouns in the affirmative imperative","Place pronouns in the negative imperative","Understand directions and safety instructions"],
 words:[["le canoë","canoe","luh ka-no-AY"],["le gilet de sauvetage","life jacket","luh zhee-LEH duh sov-TAZH"],["le sac étanche","waterproof bag","luh sak ay-TAHNSH"],["la pagaie","paddle","la pa-GAY"],["le rocher","rock","luh ro-SHAY"],["tout droit","straight on","too DRWA"],["devant","in front","duh-VAHN"],["derrière","behind","deh-RYEHR"],["s'approcher de","to go near","sa-pro-SHAY duh"],["se baigner","to swim, to bathe","suh beh-NYAY"]],
 steps:[
  {t:"L'impératif affirmatif et les pronoms",en:"Affirmative imperative with pronouns",
   rule:"In the <b>affirmative</b> imperative, the pronoun goes <b>after</b> the verb, with a hyphen: <b>Fermez-le !</b> <b>Prends-la !</b> <b>Donnez-lui !</b> <b>Me</b> and <b>te</b> become <b>moi</b> and <b>toi</b>: <b>Attendez-moi !</b> <b>Dépêche-toi !</b> With <b>y</b> and <b>en</b>, the -s of the tu form comes back: <b>Vas-y !</b> <b>Manges-en !</b>",
   table:[["Phrase","Impératif"],["Tu fermes le gilet.","Ferme-le !"],["Vous m'attendez.","Attendez-moi !"],["Tu te dépêches.","Dépêche-toi !"],["Vous parlez au guide.","Parlez-lui !"],["Tu vas là-bas.","Vas-y !"]],
   ex:["Affirmatif","Choose.",[
    "Fermez votre gilet ! →|Fermez-le !|Le fermez !|Fermez-la !","Tu m'attends ? →|Attends-moi !|Attends-me !|M'attends !","Tu te lèves ! →|Lève-toi !|Lève-te !|Te lève !","Va là-bas ! →|Vas-y !|Va-y !|Y va !"]]},
  {t:"L'impératif négatif",en:"Negative imperative",
   rule:"In the <b>negative</b> imperative, the normal order comes back: <b>ne</b> + pronoun + verb + <b>pas</b>. <b>Ne le prenez pas !</b> <b>Ne t'inquiète pas !</b> <b>Ne vous approchez pas des rochers !</b>",
   table:[["Affirmatif","Négatif"],["Prenez-le !","Ne le prenez pas !"],["Inquiète-toi !","Ne t'inquiète pas !"],["Approchez-vous !","Ne vous approchez pas !"],["Vas-y !","N'y va pas !"]],
   ex:["Négatif","Choose.",[
    "Ne prenez pas votre téléphone ! →|Ne le prenez pas !|Ne prenez-le pas !|Le ne prenez pas !","Négatif de « Approche-toi ! » :|Ne t'approche pas !|Ne approche-toi pas !|Ne toi approche pas !","Négatif de « Vas-y ! » :|N'y va pas !|Ne vas-y pas !|N'y vas pas !"]]},
  {t:"Deux pronoms (pour reconnaître)",en:"Two pronouns (to recognise)",
   rule:"You will often hear two pronouns together. In the affirmative imperative, the « it » comes first: <b>Donnez-le-moi</b> (Give it to me), <b>Dis-le-lui</b> (Tell him/her). In the negative: <b>Ne me le donnez pas.</b> At A2, just recognise them; you will practise them in B1.",
   table:[["Phrase","English"],["Donnez-le-moi !","Give it to me!"],["Montre-la-moi !","Show it to me!"],["Dis-le-lui !","Tell him / her!"],["Ne me le donne pas !","Don't give it to me!"]],
   ex:["Comprendre","Choose the meaning.",[
    "« Donnez-le-moi ! » =|Give it to me!|Give me to him!|I give it to you!","« Dis-le-lui ! » =|Tell him!|Tell me!|He tells you!"]]}],
 story:{t:"En canoë",sit:"Lac de Sainte-Croix, à l'entrée des gorges du Verdon. Paul donne les consignes à {N} et à deux clients.",lines:[
  ["Paul","Mettez votre gilet de sauvetage. Fermez-le bien !","Put on your life jacket. Do it up properly!"],
  ["Un client","Et mon téléphone ? Je le prends ?","And my phone? Should I take it?"],
  ["Paul","Non, ne le prenez pas ! Donnez-le-moi, je le mets dans le sac étanche.","No, don't take it! Give it to me, I'll put it in the waterproof bag."],
  ["@","Paul, on va à gauche ou à droite ?","Paul, do we go left or right?"],
  ["Paul","Allez tout droit, et ne vous approchez pas des rochers. Vas-y, passe devant !","Go straight on, and don't go near the rocks. Go on, you go first!"],
  ["@","Oh là là, l'eau est tellement turquoise ! On peut se baigner ?","Wow, the water is so turquoise! Can we swim?"],
  ["Paul","Oui, mais pas ici. Attendez-moi : on s'arrêtera sur la petite plage. Ne vous inquiétez pas !","Yes, but not here. Wait for me: we'll stop at the little beach. Don't worry!"]]},
 comp:["Paul met le téléphone…|dans le sac étanche|dans sa poche|dans le canoë","Il faut aller…|tout droit|à gauche|à droite","On pourra se baigner…|sur la petite plage|ici|au lac"],
 bilan:["Ferme ton sac ! →|Ferme-le !|Le ferme !","Attendez ___ !|-moi|-me","Dépêche-___ !|toi|te","Négatif : Prends-le !|Ne le prends pas !|Ne prends-le pas !","Ne ___ inquiétez pas !|vous|vous-","Parle à Léa ! →|Parle-lui !|Lui parle !","Va à la plage ! →|Vas-y !|Va-y !","« Donne-le-moi » =|Give it to me|Give me it to him","« tout droit » =|straight on|on the right","Ne vous approchez pas ___ rochers.|des|les"],
 culture:["Les gorges du Verdon","The Verdon river has cut one of the deepest canyons in Europe, with cliffs up to 700 metres high. At its end lies the turquoise Lake of Sainte-Croix. The colour comes from fine minerals and algae in the water."]});

G({id:"F62",num:62,unit:209,level:"A2",type:"g",title:"Écrire un e-mail formel",en:"Writing a formal e-mail",min:25,
 goal:"I can write a short professional e-mail with the right opening, useful phrases and the right closing.",
 cando:["Open a formal e-mail","Use standard phrases for requests and attachments","Close politely and choose the right register"],
 words:[["l'e-mail (m.), le courriel","e-mail","lee-MEL, luh koo-RYEL"],["la pièce jointe (PJ)","attachment","la pyes ZHWANT"],["ci-joint","attached","see-ZHWAN"],["suite à","following","SWEET a"],["la demande","request","la duh-MAHND"],["confirmer","to confirm","kon-feer-MAY"],["la disposition","disposal","la dees-po-zee-SYON"],["cordialement","kind regards","kor-dyal-MAHN"],["le programme","programme","luh pro-GRAM"],["complémentaire","further, additional","kon-play-mahn-TEHR"]],
 steps:[
  {t:"Ouvrir un e-mail formel",en:"Opening a formal e-mail",
   rule:"To someone you don't know: <b>Madame,</b> or <b>Monsieur,</b> alone (no « cher », no name). <b>Bonjour Madame Dupuis,</b> is accepted in modern e-mails. Then thank or explain why you are writing: <b>Je vous remercie pour votre message du 3 septembre.</b> <b>Je vous écris au sujet de…</b>",
   table:[["Situation","Formule"],["personne inconnue","Madame, / Monsieur,"],["e-mail moderne","Bonjour Madame Dupuis,"],["remercier","Je vous remercie pour votre message."],["expliquer","Je vous écris au sujet de votre réservation."]],
   ex:["Ouvrir","Choose.",[
    "À une cliente inconnue :|Madame,|Chère Madame Dupuis,|Salut Madame,","Pour remercier :|Je vous remercie pour votre message.|Merci pour ton message !|Je te remercie pour ton mail.","Pour dire pourquoi on écrit :|Je vous écris au sujet de…|Je t'écris pour…|Voilà, je vous dis…"]]},
  {t:"Les formules utiles",en:"Useful phrases",
   rule:"<b>Suite à votre demande,…</b> (following your request), <b>Vous trouverez ci-joint…</b> / <b>… en pièce jointe</b> (attached), <b>Pourriez-vous me confirmer… ?</b>, <b>Je vous prie de bien vouloir…</b> (very formal). Use vous all the way through.",
   table:[["Formule","English"],["Suite à votre demande, je vous envoie notre programme.","Following your request, I'm sending you our programme."],["Vous trouverez les prix en pièce jointe.","You will find the prices attached."],["Pourriez-vous me confirmer vos dates ?","Could you confirm your dates?"],["Je vous envoie le devis ci-joint.","I'm sending you the quote attached."]],
   ex:["Formules","Choose.",[
    "___ votre demande, je vous envoie le devis.|Suite à|Après de|Pour suite","Vous trouverez le programme en pièce ___.|jointe|joint|jointée","___ me confirmer vos dates ?|Pourriez-vous|Pouvez-tu|Tu pourrais"]]},
  {t:"Fermer l'e-mail et choisir le registre",en:"Closing and choosing the register",
   rule:"End with <b>Je reste à votre disposition pour toute information complémentaire.</b> Then <b>Cordialement,</b> or <b>Bien cordialement,</b> (standard), <b>Bien à vous,</b>. Very formal letters: <b>Veuillez agréer, Madame, l'expression de mes salutations distinguées.</b> With friends: <b>Bises</b>, <b>À plus</b>.",
   table:[["Registre","Ouverture","Fin"],["amis","Salut Léa ! / Coucou !","Bises / À plus !"],["collègues connus","Bonjour Paul,","Bonne journée / Cordialement"],["clients","Madame, / Monsieur,","Cordialement / Bien à vous"],["lettre très formelle","Madame, Monsieur,","Veuillez agréer… salutations distinguées."]],
   ex:["Le bon registre","Choose.",[
    "Fin d'un e-mail à une cliente :|Cordialement,|Bises !|À plus !","Fin d'un message à une amie :|Bises !|Veuillez agréer…|Cordialement,","Pour proposer son aide :|Je reste à votre disposition.|Je suis là si tu veux.|Demande-moi !"]]}],
 story:{t:"La relecture",sit:"À l'agence, lundi. Mme Girard relit à l'écran le brouillon de {N}.",lines:[
  ["Mme Girard","Lisez-moi votre réponse à Mme Dupuis, s'il vous plaît.","Read me your reply to Mme Dupuis, please."],
  ["@","« Madame, je vous remercie pour votre message du 3 septembre. »","« Dear Madam, thank you for your message of 3 September. »"],
  ["@","« Suite à votre demande, je vous envoie notre programme pour la Provence. Vous trouverez les prix en pièce jointe. »","« Following your request, I am sending you our programme for Provence. You will find the prices attached. »"],
  ["Mme Girard","Très bien. Et pour la fin ?","Very good. And for the ending?"],
  ["@","« Je reste à votre disposition pour toute information complémentaire. Cordialement. »","« I remain at your disposal for any further information. Kind regards. »"],
  ["Mme Girard","Parfait. Une petite chose : avec une cliente qu'on ne connaît pas, on écrit « Madame, » seul, jamais « Chère Madame ».","Perfect. One small thing: to a customer you don't know, you write « Madame, » alone, never « Chère Madame »."],
  ["@","Merci, je le note. Je l'envoie maintenant ?","Thank you, I'll note it. Shall I send it now?"]]},
 comp:["Mme Dupuis a écrit le…|3 septembre|13 septembre|3 octobre","Les prix sont…|en pièce jointe|dans le texte|sur le site","Avec une cliente inconnue, on écrit…|« Madame, »|« Chère Madame, »|« Salut, »"],
 bilan:["À un client inconnu :|Monsieur,|Cher Monsieur,","Je vous ___ pour votre message.|remercie|remercier","___ votre demande,…|Suite à|Après","Vous trouverez le devis ___.|ci-joint|ci-joindre","Pourriez-vous me ___ vos dates ?|confirmer|confirmez","Je reste à votre ___.|disposition|disponible","Fin standard :|Cordialement|Bisous","À une amie :|Bises !|Salutations distinguées.","PJ =|pièce jointe|pour joindre","Dans un e-mail formel, on utilise…|vous|tu"],
 culture:["Le courriel","In France, the official French word for e-mail is « courriel », recommended since 2003, but everyday French mostly says « mail » or « e-mail ». In professional messages, « Cordialement » is by far the most common closing."]});

G({id:"F63",num:63,unit:209,level:"A2",type:"m",review:true,title:"Révision de l'unité 9",en:"Unit 9 review: a letter to the family",min:30,
 goal:"I can write a personal letter about my news, with time expressions, pronouns and feelings. And I check the whole unit.",
 cando:["Write a personal letter about my news","Use time expressions correctly","Use the pronouns and feelings of the unit"],
 words:[["chers, chères","dear","SHEHR"],["les nouvelles (f.)","news","lay noo-VEL"],["embrasser","to hug, to kiss","ahn-bra-SAY"],["la suite","what comes next","la SWEET"],["le stage","internship","luh STAZH"],["fort","tight, strongly","FOR"]],
 steps:[
  {t:"Ce qu'il faut retenir",en:"What to remember",
   rule:"In this unit: <b>il y a, depuis, pendant, dans, en</b>; <b>celui, celle, ceux, celles</b> and <b>le mien, la tienne…</b>; <b>structuring a story</b>; <b>feelings and wishes</b> (être content de, avoir envie de, espérer que, me manquer, me plaire); the <b>imperative with pronouns</b>; and the <b>formal e-mail</b>.",
   table:[["Point","Exemple"],["temps","Je suis en France depuis neuf mois."],["démonstratif","Celui à la lavande est pour toi."],["récit","D'abord…, ensuite…, finalement…"],["sentiments","Vous me manquez beaucoup."],["impératif","Ne vous inquiétez pas pour moi !"],["registre","Chers Papa et Maman… Je vous embrasse fort."]],
   ex:["Révision","Choose.",[
    "Je suis rentré ___ deux jours.|il y a|depuis|dans","J'habite ici ___ neuf mois.|depuis|pendant|il y a","Ce savon ? ___ à la lavande est pour toi.|Celui|Celle|Ceux","Mes parents ___.|me manquent|me manque|je manque","Ne vous ___ pas !|inquiétez|inquiétez-vous|inquiéter","J'ai ___ de vous voir !|hâte|vite|envie à"]]}],
 story:{t:"Une lettre à Yogyakarta",sit:"Dimanche soir, dans le studio. {N} lit sa lettre à voix haute, pour s'entraîner, avant de l'envoyer à ses parents.",lines:[
  ["@","« Chers Papa et Maman, je suis en France depuis neuf mois. Je suis {rentré|rentrée} de Provence il y a deux jours. »","« Dear Dad and Mum, I've been in France for nine months. I came back from Provence two days ago. »"],
  ["@","« D'abord, j'ai vu Léa à Avignon. Ensuite, nous sommes {allés|allées} au marché d'Aix. Je vous ai acheté du savon : celui à la lavande est pour toi, Maman. »","« First, I saw Léa in Avignon. Then we went to the market in Aix. I bought you some soap: the lavender one is for you, Mum. »"],
  ["@","« Pendant le voyage, Paul nous a {emmenés|emmenées} en canoë. L'eau était turquoise, comme à Raja Ampat. »","« During the trip, Paul took us canoeing. The water was turquoise, like in Raja Ampat. »"],
  ["@","« Vous me manquez beaucoup, mais j'ai envie de rester ici encore un peu. Ne vous inquiétez pas pour moi ! »","« I miss you a lot, but I want to stay here a little longer. Don't worry about me! »"],
  ["@","« Dans un mois, mon stage sera fini. J'ai hâte de connaître la suite. Je vous embrasse fort. »","« In a month, my internship will be over. I can't wait to find out what's next. Big hugs. »"]]},
 comp:["Le personnage est en France depuis…|neuf mois|un an|deux mois","Le savon à la lavande est pour…|sa mère|son père|Léa","Le stage sera fini…|dans un mois|dans un an|demain"],
 bilan:["Il est parti ___ une heure.|il y a|depuis","Je t'attends ___ midi !|depuis|pendant","On part ___ trois jours.|dans|il y a","Ces livres ? Je prends ___.|ceux-ci|celles-ci","C'est ton stylo ? Oui, c'est ___.|le mien|la mienne","Je suis content ___ venir.|de|à","Tu ___ manques.|me|m'en","Donne-___ ! (à moi)|moi|me","Ne ___ inquiète pas !|t'|toi","Fin d'une lettre à la famille :|Je vous embrasse fort.|Cordialement."],
 culture:["Écrire à la main","Even in the age of e-mail, many French people still send handwritten postcards from their holidays, and cards for the New Year: in France you can send your « meilleurs vœux » until the end of January."]});
