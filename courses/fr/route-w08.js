/* En route · Semaine 8 (leçons 50 à 56) · A2 · Marseille. Contenu original.
   Futur simple, superlatif, pronoms relatifs qui / que / où, donner son opinion, ne… rien / personne, réclamation polie.
   Paul fait découvrir sa ville natale à Ayu. */
(function(){
const F=o=>{o.kind="jalan";o.id="F"+o.num;LESSONS[o.id]=o;};

F({num:50,unit:208,level:"A2",title:"Le Vieux-Port",emoji:"⛵",
 goal:"Ayu and Paul arrive in Marseille, Paul's hometown. Planning the next days with the futur simple.",
 dialogues:[{ico:"⛵",title:"Le programme",sit:"A café terrace on the Old Port, fishing boats, the smell of the sea.",lines:[
  ["M. Moreau","moreau","Bienvenue chez moi ! Demain, on visitera le Panier, le plus vieux quartier.","Welcome to my home town! Tomorrow, we'll visit the Panier, the oldest district."],
  ["Ayu","ayu","Et après-demain ?","And the day after tomorrow?"],
  ["M. Moreau","moreau","Après-demain, nous prendrons le bateau pour les calanques. S'il fait beau, bien sûr.","The day after, we'll take the boat to the calanques. If the weather's good, of course."],
  ["Ayu","ayu","La météo dit qu'il fera beau, mais qu'il y aura du vent.","The forecast says it will be nice, but there will be wind."],
  ["M. Moreau","moreau","Le mistral ! Tu verras, il est très fort ici. Et samedi, tu viendras manger chez ma mère.","The mistral! You'll see, it's very strong here. And on Saturday you'll come and eat at my mother's."],
  ["Ayu","ayu","Avec plaisir ! Qu'est-ce qu'elle préparera ?","With pleasure! What will she make?"],
  ["M. Moreau","moreau","Une bouillabaisse, évidemment. Tu ne l'oublieras jamais !","A bouillabaisse, obviously. You'll never forget it!"]]}],
 comp:[
  ["What will they visit tomorrow?",["The calanques","The Panier","The museum"],1,"le Panier."],
  ["What does the forecast say?",["Rain","Nice but windy","Snow"],1,"beau, mais du vent."],
  ["Where will Ayu eat on Saturday?",["At a restaurant","At Paul's mother's","At the hotel"],1,"chez ma mère."]],
 notes:[
  {l:0,t:"The futur simple",h:"<p>For plans and predictions: <b>infinitive + endings of avoir</b>.</p><div class='tbl'><b>je</b><span>visiter<b>ai</b></span><b>tu</b><span>visiter<b>as</b></span><b>il / elle / on</b><span>visiter<b>a</b></span><b>nous</b><span>visiter<b>ons</b></span><b>vous</b><span>visiter<b>ez</b></span><b>ils / elles</b><span>visiter<b>ont</b></span></div><p>-re verbs drop the e: <i>prendre → je prendrai</i>.</p>"},
  {l:3,t:"Irregular futures",h:"<div class='tbl'><b>être</b><span>je serai</span><b>avoir</b><span>j'aurai</span><b>aller</b><span>j'irai</span><b>faire</b><span>je ferai</span><b>venir</b><span>je viendrai</span><b>voir</b><span>je verrai</span><b>pouvoir</b><span>je pourrai</span><b>il y a</b><span>il y aura</span></div>"},
  {l:2,t:"Near future or futur simple?",h:"<p><i>Je vais partir</i> (near future) is for soon and sure, very common in speech. <i>Je partirai</i> (futur simple) is for plans, forecasts, promises, writing. Both are correct!</p>"},
  {l:1,t:"Après-demain",h:"<p><b>avant-hier</b> (day before yesterday), <b>hier</b>, <b>aujourd'hui</b>, <b>demain</b>, <b>après-demain</b> (day after tomorrow).</p>"},
  {l:6,t:"Évidemment",h:"<p><b>évidemment</b> / <b>bien sûr</b> = obviously, of course. Very Marseille when said with a big smile!</p>"}],
 pron:{html:"<p>Don't confuse <i>je visiterai</i> (future, « ray ») with <i>je visiterais</i> (conditional, « ray » too!). In speech they're almost the same; context tells you. Marseille accent tip: locals pronounce final e's: « bien sûr-e », « demain-e ».</p>",say:["Demain, on visitera le Panier","Il fera beau","Tu ne l'oublieras jamais"]},
 culture:{title:"Marseille",text:"Founded by Greek sailors around 600 BC as Massalia, Marseille is France's oldest city and second largest. The Vieux-Port has been its heart for 2,600 years; fishermen still sell their catch there every morning. The city is proud, multicultural, sunny and a bit chaotic: Marseillais love it fiercely."},
 ex1:[["Demain, il fera beau.","Tomorrow it will be nice."],["Nous prendrons le bateau.","We'll take the boat."],["Tu verras, c'est magnifique.","You'll see, it's magnificent."],["J'irai à Marseille l'année prochaine.","I'll go to Marseille next year."],["Il y aura du vent.","There will be wind."]],
 quiz:[
  ["« I'll go » :",["j'allerai","j'irai","je vais"],1,"aller → ir-."],
  ["« We'll be » :",["nous serons","nous êterons","nous aurons"],0,"être → ser-."],
  ["« You'll see » (tu):",["tu voiras","tu verras","tu vois"],1,"voir → verr-."],
  ["« There will be » :",["il y sera","il y aura","il y va"],1,"il y aura."],
  ["« the day after tomorrow » :",["après-demain","avant-hier","demain matin"],0,"après-demain."]],
 words:[["⚓","le port","port, harbour","luh POR"],["⛵","un bateau","boat","uhn bah-TOH"],["🌬️","le vent","wind","luh VAHN"],["📺","la météo","weather forecast","lah may-tay-OH"],["📅","après-demain","day after tomorrow","ah-pray duh-MAN"],["🤦","oublier","to forget","oo-blee-AY"],["👀","voir (je verrai)","to see (I'll see)","VWAR (zhuh vay-RAY)"],["✔️","évidemment","obviously","ay-vee-dah-MAHN"]],
 cando:["Talk about plans with the futur simple","Use the main irregular futures","Understand a weather forecast"]});

F({num:51,unit:208,level:"A2",title:"Notre-Dame de la Garde",emoji:"⛪",
 goal:"The best view in Marseille. Saying the most, the best, the least: the superlative.",
 dialogues:[{ico:"⛪",title:"La Bonne Mère",sit:"The basilica's terrace, the whole city and the sea below.",lines:[
  ["M. Moreau","moreau","Voilà la Bonne Mère ! C'est le monument le plus visité de Marseille.","Here's the Good Mother! It's the most visited monument in Marseille."],
  ["Ayu","ayu","Quelle vue ! C'est la plus belle vue de France !","What a view! It's the most beautiful view in France!"],
  ["M. Moreau","moreau","Pour moi, oui. Tu vois l'île, là-bas ? C'est le château d'If, la prison la plus célèbre de France.","For me, yes. Do you see the island over there? That's the Château d'If, the most famous prison in France."],
  ["Ayu","ayu","Celle du Comte de Monte-Cristo ? J'ai lu le livre en indonésien !","The Count of Monte Cristo's? I read the book in Indonesian!"],
  ["M. Moreau","moreau","Exactement. Et le meilleur moment pour venir ici, c'est le soir, au coucher du soleil.","Exactly. And the best time to come here is the evening, at sunset."],
  ["Ayu","ayu","Je le noterai pour les clients. Quel est le quartier le moins cher pour dormir ?","I'll note it for the customers. Which is the cheapest area to sleep in?"],
  ["M. Moreau","moreau","Près de la gare. Mais le plus agréable, c'est le Vieux-Port.","Near the station. But the nicest is the Old Port."]]}],
 comp:[
  ["What is Notre-Dame de la Garde?",["The most visited monument in Marseille","The oldest church in France","A prison"],0,"le monument le plus visité."],
  ["What is the Château d'If?",["A museum","A famous prison","A hotel"],1,"la prison la plus célèbre."],
  ["When is the best time to come?",["In the morning","At sunset","At noon"],1,"au coucher du soleil."]],
 notes:[
  {l:0,t:"The superlative",h:"<p><b>le / la / les + plus / moins + adjective</b>. <i>la ville la plus grande, le quartier le moins cher</i>. « in » = <b>de</b>: <i>le plus beau <b>de</b> France</i>.</p>"},
  {l:1,t:"Before or after the noun",h:"<p>Short adjectives that go before (beau, grand, petit, bon…) can stay before: <i>la plus belle vue</i>. Others go after: <i>le monument le plus visité</i> (the article appears twice!).</p>"},
  {l:4,t:"Le meilleur, le mieux",h:"<p><b>le meilleur / la meilleure</b> (adjective): <i>le meilleur moment</i>. <b>le mieux</b> (adverb): <i>C'est lui qui chante le mieux.</i> Never « le plus bon ».</p>"},
  {l:1,t:"Quel(le) + noun !",h:"<p>Exclamation reminder: <b>Quelle vue ! Quel beau temps ! Quelle chance !</b></p>"},
  {l:5,t:"Quel est…?",h:"<p><b>Quel est / Quelle est</b> + noun = What / Which is…? <i>Quelle est la meilleure saison ?</i></p>"}],
 pron:{html:"<p><b>plus</b> in the superlative: « plü », never « plüss ». <i>le plus beau</i> « luh plü BOH », <i>la plus_intéressante</i> « plü-zan-tay-ray-SAHNT » with liaison.</p>",say:["la plus belle vue","le monument le plus visité","le meilleur moment"]},
 culture:{title:"La Bonne Mère",text:"Notre-Dame de la Garde stands on the highest hill of Marseille (149 m). Locals call it « la Bonne Mère » (the Good Mother), protector of sailors and fishermen. Inside, model boats hang from the ceiling as thanks for rescues at sea. Nearby, the Château d'If made famous by Alexandre Dumas can be visited by boat."},
 ex1:[["C'est la plus belle ville du monde.","It's the most beautiful city in the world."],["C'est le restaurant le moins cher.","It's the cheapest restaurant."],["C'est le meilleur moment.","It's the best moment."],["Quelle est la meilleure saison ?","What's the best season?"],["Quelle vue !","What a view!"]],
 quiz:[
  ["« the most beautiful view » :",["la plus belle vue","la vue plus belle","la plus vue belle"],0,"belle before the noun."],
  ["« the cheapest hotel » :",["l'hôtel le moins cher","l'hôtel moins cher le","le moins hôtel cher"],0,"le moins cher after."],
  ["« the best season » :",["la plus bonne saison","la meilleure saison","la mieux saison"],1,"meilleure."],
  ["« in France » after a superlative:",["en France","de France","à France"],1,"de."],
  ["« What a view! » :",["Quelle vue !","Quoi une vue !","Comme vue !"],0,"quelle."]],
 words:[["⛪","une basilique","basilica","ün bah-zee-LEEK"],["🏝️","une île","island","ün EEL"],["⛓️","une prison","prison","ün pree-ZOHN"],["🌇","le coucher du soleil","sunset","luh koo-SHAY dü soh-LAY"],["⭐","célèbre","famous","say-LEBR"],["👁️","une vue","view","ün VÜ"],["🙂","agréable","pleasant","ah-gray-AHBL"],["🏛️","un monument","monument","uhn moh-nü-MAHN"]],
 cando:["Use the superlative","Say the best with meilleur and mieux","Recommend the best places in a city"]});

F({num:52,unit:208,level:"A2",title:"La bouillabaisse",emoji:"🐟",
 goal:"Lunch at Paul's mother's. Linking sentences with qui and que.",
 dialogues:[{ico:"🐟",title:"Chez Mme Moreau",sit:"A sunny kitchen in the Estaque district. Paul's mother lifts the lid of a big pot.",lines:[
  ["Mère de Paul","other","Voilà la bouillabaisse que je prépare depuis ce matin !","Here's the bouillabaisse I've been making since this morning!"],
  ["Ayu","ayu","Ça sent tellement bon ! C'est une soupe de poisson ?","It smells so good! Is it a fish soup?"],
  ["Mère de Paul","other","Plus qu'une soupe ! Ce sont des poissons de roche qui viennent du port, ce matin.","More than a soup! They're rockfish that came from the port this morning."],
  ["M. Moreau","moreau","Ma mère les achète à un pêcheur qu'elle connaît depuis trente ans.","My mother buys them from a fisherman she's known for thirty years."],
  ["Ayu","ayu","Et la sauce orange, qu'est-ce que c'est ?","And the orange sauce, what's that?"],
  ["Mère de Paul","other","C'est la rouille, une sauce à l'ail que tu mets sur le pain grillé.","It's rouille, a garlic sauce that you put on toasted bread."],
  ["Ayu","ayu","C'est le meilleur plat que j'ai mangé en France !","It's the best dish I've eaten in France!"]]}],
 comp:[
  ["How long has the mother been cooking?",["Since this morning","For an hour","Since yesterday"],0,"depuis ce matin."],
  ["Where do the fish come from?",["The supermarket","The port","Italy"],1,"du port."],
  ["What is rouille?",["A wine","A garlic sauce","A bread"],1,"une sauce à l'ail."]],
 notes:[
  {l:2,t:"Qui = subject",h:"<p><b>qui</b> links two sentences when the second noun is the <b>subject</b> (followed by a verb): <i>des poissons <b>qui</b> viennent du port</i> (the fish come from the port).</p>"},
  {l:0,t:"Que = object",h:"<p><b>que</b> is used when the noun is the <b>object</b> (followed by a subject + verb): <i>la bouillabaisse <b>que</b> je prépare</i> (I prepare the bouillabaisse). Before a vowel: <b>qu'</b> (<i>qu'elle connaît</i>).</p>"},
  {l:3,t:"The trick",h:"<p>After the gap, is there a verb right away? → <b>qui</b>. Is there a person (je, tu, elle, Paul…)? → <b>que</b>.</p>"},
  {l:1,t:"Tellement",h:"<p><b>tellement</b> = so (much). <i>C'est tellement bon ! Je suis tellement fatiguée !</i></p>"},
  {l:3,t:"Depuis + present",h:"<p>Reminder: <i>qu'elle connaît <b>depuis</b> trente ans</i> = she's known for thirty years. French uses the <b>present</b>.</p>"}],
 pron:{html:"<p><b>Bouillabaisse</b> = « boo-yah-BESS ». <b>Rouille</b> « ROO-y » (like « rust »). The <b>ill</b> in French often sounds like an English y: <i>fille, famille, bouillon</i>.</p>",say:["la bouillabaisse que je prépare","des poissons qui viennent du port","le meilleur plat que j'ai mangé"]},
 culture:{title:"Bouillabaisse",text:"Bouillabaisse was once a fishermen's dish, made with the rockfish they couldn't sell. Today a real one is a feast: served in two steps, first the saffron broth with toasted bread and rouille, then the fish. In 1980 Marseille chefs signed a charter fixing the true recipe. In a restaurant, expect €60 or more per person."},
 ex1:[["C'est un plat qui vient de Marseille.","It's a dish that comes from Marseille."],["Le livre que je lis est génial.","The book I'm reading is great."],["C'est une amie qu'on aime beaucoup.","She's a friend we like a lot."],["Ça sent tellement bon !","It smells so good!"],["Je le connais depuis dix ans.","I've known him for ten years."]],
 quiz:[
  ["« the man ___ lives here » :",["qui","que","où"],0,"followed by a verb."],
  ["« the film ___ I saw » :",["qui","que","dont"],1,"followed by je."],
  ["« a friend ___ she knows » :",["qui elle","qu'elle","que elle"],1,"qu' before a vowel."],
  ["« so good » :",["tellement bon","si beaucoup bon","très tellement bon"],0,"tellement."],
  ["« I've known her for 30 years » :",["Je la connais depuis trente ans.","Je l'ai connue pour trente ans.","Je la connais pendant trente ans."],0,"depuis + present."]],
 words:[["🐟","un poisson","fish","uhn pwah-SOHN"],["🎣","un pêcheur","fisherman","uhn pay-SHUR"],["🍲","une soupe","soup","ün SOOP"],["🧄","l'ail","garlic","LAÏ"],["🍞","grillé(e)","toasted, grilled","gree-YAY"],["🍽️","un plat","dish","uhn PLAH"],["🤝","connaître","to know (someone, a place)","koh-NETR"],["👃","sentir","to smell","sahn-TEER"]],
 cando:["Link sentences with qui and que","Describe a dish","Say how long I've known someone"]});

F({num:53,unit:208,level:"A2",title:"Un match au Vélodrome",emoji:"⚽",
 goal:"Paul takes Ayu to a football match. Giving your opinion, agreeing and disagreeing.",
 dialogues:[{ico:"⚽",title:"Allez l'OM !",sit:"The Vélodrome stadium, 65,000 fans in blue and white.",lines:[
  ["M. Moreau","moreau","Alors, qu'est-ce que tu en penses ? L'ambiance est incroyable, non ?","So, what do you think? The atmosphere is incredible, isn't it?"],
  ["Ayu","ayu","Je trouve que c'est génial ! Mais c'est un peu trop bruyant pour moi.","I think it's great! But it's a bit too noisy for me."],
  ["M. Moreau","moreau","À mon avis, c'est le meilleur stade de France.","In my opinion, it's the best stadium in France."],
  ["Ayu","ayu","Je ne suis pas d'accord. Le meilleur, c'est le stade de Jakarta, pendant un match de l'Indonésie !","I don't agree. The best is Jakarta's stadium, during an Indonesia match!"],
  ["M. Moreau","moreau","Ah bon ? Tu crois qu'il y a plus de bruit ?","Really? You think it's louder?"],
  ["Ayu","ayu","J'en suis sûre ! Mais je dois dire que le football français est plus rapide.","I'm sure of it! But I have to say French football is faster."],
  ["M. Moreau","moreau","Là, tu as raison. Bon, on est d'accord sur une chose : allez l'OM !","There, you're right. Well, we agree on one thing: come on OM!"]]}],
 comp:[
  ["What does Ayu think of the atmosphere?",["Boring","Great but a bit noisy","Dangerous"],1,"génial, un peu trop bruyant."],
  ["Which stadium does Ayu think is the best?",["The Vélodrome","Jakarta's stadium","Paris's stadium"],1,"le stade de Jakarta."],
  ["What do they agree on?",["The food","Supporting OM","The weather"],1,"allez l'OM !"]],
 notes:[
  {l:0,t:"Asking an opinion",h:"<p><b>Qu'est-ce que tu en penses ?</b> = What do you think (of it)? Also: <b>Tu trouves ça comment ? Ça te plaît ?</b></p>"},
  {l:1,t:"Giving your opinion",h:"<p><b>Je trouve que…</b>, <b>Je pense que…</b>, <b>Je crois que…</b>, <b>À mon avis,…</b>, <b>Pour moi,…</b> All followed by a normal sentence.</p>"},
  {l:3,t:"Agreeing, disagreeing",h:"<p><b>Je suis d'accord (avec toi).</b> <b>Je ne suis pas d'accord.</b> <b>Tu as raison / tort.</b> <b>Pas du tout !</b> (not at all). <b>Peut-être</b> (maybe).</p>"},
  {l:4,t:"Ah bon ?",h:"<p><b>Ah bon ?</b> = Really? Shows surprise. Very common in conversation.</p>"},
  {l:5,t:"Je dois dire que…",h:"<p><b>Je dois dire que…</b> = I have to say… A nice way to admit something.</p>"}],
 pron:{html:"<p><b>Je ne suis pas</b> is often said « shwee pah » in fast speech: <i>je ne suis pas d'accord</i> → « shwee pah dah-KOR ». Understand it, but say it clearly yourself.</p>",say:["Qu'est-ce que tu en penses ?","Je ne suis pas d'accord","À mon avis, c'est génial"]},
 culture:{title:"Football and the OM",text:"Football is France's most popular sport. Olympique de Marseille (OM), founded in 1899, is the only French club to have won the Champions League (1993). Its rivalry with Paris Saint-Germain, « le Classique », divides the country. In Marseille, the OM is almost a religion."},
 ex1:[["Qu'est-ce que tu en penses ?","What do you think about it?"],["Je trouve que c'est trop cher.","I think it's too expensive."],["À mon avis, il a raison.","In my opinion, he's right."],["Je ne suis pas du tout d'accord.","I don't agree at all."],["Ah bon ? Tu es sûr ?","Really? Are you sure?"]],
 quiz:[
  ["« In my opinion » :",["À mon avis","Dans mon avis","Pour mon avis"],0,"à mon avis."],
  ["« I agree » :",["Je suis d'accord.","J'ai d'accord.","Je suis accord."],0,"être d'accord."],
  ["« You're wrong » :",["Tu es tort.","Tu as tort.","Tu fais tort."],1,"avoir tort."],
  ["« Really? » (surprise):",["Ah bon ?","Ah bien ?","Très bon ?"],0,"ah bon."],
  ["« What do you think about it? » :",["Qu'est-ce que tu en penses ?","Qu'est-ce que tu y penses ?","Quoi tu penses ?"],0,"penser de → en."]],
 words:[["🏟️","un stade","stadium","uhn STAD"],["⚽","un match","match","uhn MATCH"],["🎉","l'ambiance","atmosphere","lahn-BYAHNSS"],["🔊","bruyant(e)","noisy","brwee-YAHN"],["💭","un avis","opinion","uhn ah-VEE"],["🤝","être d'accord","to agree","etr dah-KOR"],["✅","avoir raison","to be right","ah-vwar ray-ZOHN"],["❌","avoir tort","to be wrong","ah-vwar TOR"]],
 cando:["Ask for and give an opinion","Agree and disagree politely","React with surprise"]});

F({num:54,unit:208,level:"A2",title:"Les calanques",emoji:"🚤",
 goal:"A boat trip to the calanques. Places with où, and the negatives rien and personne.",
 dialogues:[{ico:"🚤",title:"En bateau",sit:"A small tourist boat between white cliffs and turquoise water.",lines:[
  ["Capitaine","other","À droite, c'est la calanque d'En-Vau, l'endroit où l'eau est la plus belle.","On the right is the En-Vau calanque, the place where the water is most beautiful."],
  ["Ayu","ayu","On peut y aller en voiture ?","Can you get there by car?"],
  ["Capitaine","other","Non, il n'y a pas de route. On y va à pied ou en bateau. Il n'y a rien : pas de magasin, pas de café.","No, there's no road. You go on foot or by boat. There's nothing: no shop, no café."],
  ["M. Moreau","moreau","En hiver, il n'y a personne. En été, il faut réserver pour entrer dans le parc.","In winter there's nobody. In summer, you have to book to enter the park."],
  ["Ayu","ayu","C'est comme Raja Ampat, en Indonésie, un endroit où on se sent au bout du monde.","It's like Raja Ampat, in Indonesia, a place where you feel at the end of the world."],
  ["Capitaine","other","Et attention : ici, on ne jette rien dans l'eau !","And careful: here, you throw nothing in the water!"],
  ["Ayu","ayu","Bien sûr. Je ne laisse jamais rien derrière moi.","Of course. I never leave anything behind."]]}],
 comp:[
  ["How can you get to En-Vau?",["By car","On foot or by boat","By train"],1,"à pied ou en bateau."],
  ["What's there in En-Vau?",["Shops and cafés","Nothing","A hotel"],1,"il n'y a rien."],
  ["What do you need in summer?",["A permit for fishing","To book to enter the park","A guide"],1,"il faut réserver."]],
 notes:[
  {l:0,t:"Où = where, when",h:"<p><b>où</b> links a sentence to a <b>place</b> (or a time): <i>l'endroit <b>où</b> l'eau est belle, la ville <b>où</b> j'habite, le jour <b>où</b> je suis arrivée</i>.</p>"},
  {l:2,t:"Ne… rien",h:"<p><b>ne… rien</b> = nothing. <i>Il n'y a rien. Je ne vois rien.</i> In the past: <i>je n'ai rien vu</i> (rien before the participle).</p>"},
  {l:3,t:"Ne… personne",h:"<p><b>ne… personne</b> = nobody. In the past, personne goes after the participle: <i>je n'ai vu personne</i>. As a subject: <i>Personne ne vient.</i></p>"},
  {l:6,t:"Ne… jamais rien",h:"<p>You can combine: <i>Je ne laisse <b>jamais rien</b></i> = I never leave anything. French doesn't mind double negatives!</p>"},
  {l:4,t:"Se sentir",h:"<p><b>se sentir</b> + adjective / adverb = to feel. <i>Je me sens bien. Elle se sent fatiguée.</i></p>"}],
 pron:{html:"<p><b>Calanque</b> « kah-LAHNK ». In casual speech, the ne disappears: <i>Y a rien</i> « yah RYAN », <i>J'vois personne</i>. Write the full form, but understand the short one.</p>",say:["l'endroit où l'eau est la plus belle","Il n'y a rien","Il n'y a personne"]},
 culture:{title:"The Calanques National Park",text:"Between Marseille and Cassis, 20 km of white limestone cliffs plunge into turquoise coves called calanques. It's Europe's only national park that's both on land, at sea and next to a big city. To protect it, the most popular calanque (Sugiton) requires a free online booking in summer, and fire risk can close trails."},
 ex1:[["C'est la ville où je suis née.","It's the town where I was born."],["Il n'y a rien à manger.","There's nothing to eat."],["Je n'ai vu personne.","I didn't see anybody."],["Personne ne parle.","Nobody's talking."],["Je me sens bien ici.","I feel good here."]],
 quiz:[
  ["« the café ___ we met » :",["qui","que","où"],2,"place → où."],
  ["« I see nothing » :",["Je ne vois rien.","Je vois ne rien.","Je ne rien vois."],0,"ne… rien."],
  ["« I didn't see anyone » :",["Je n'ai personne vu.","Je n'ai vu personne.","Je n'ai pas vu personne."],1,"personne after the participle."],
  ["« Nobody came » :",["Personne n'est venu.","Personne est venu ne.","Ne personne est venu."],0,"personne ne…"],
  ["« I feel tired » :",["Je sens fatigué.","Je me sens fatigué.","Je suis sens fatigué."],1,"se sentir."]],
 words:[["🏞️","une calanque","rocky cove","ün kah-LAHNK"],["🪨","une falaise","cliff","ün fah-LEZ"],["📍","un endroit","place, spot","uhn ahn-DRWAH"],["🛣️","une route","road","ün ROOT"],["0️⃣","rien","nothing","RYAN"],["🗑️","jeter","to throw","zhuh-TAY"],["🎒","laisser","to leave (something)","lay-SAY"],["🌍","le bout du monde","the end of the world","luh boo dü MOHND"]],
 cando:["Describe places with où","Use ne… rien and ne… personne","Talk about protecting nature"]});

F({num:55,unit:208,level:"A2",title:"Une réclamation",emoji:"🛎️",
 goal:"The hotel room has a problem. Complaining politely and finding a solution.",
 dialogues:[{ico:"🛎️",title:"À la réception",sit:"The hotel reception, 11 p.m.",lines:[
  ["Ayu","ayu","Bonsoir. Excusez-moi de vous déranger, mais il y a un problème dans ma chambre.","Good evening. Sorry to bother you, but there's a problem in my room."],
  ["Réceptionniste","other","Je suis désolé. Qu'est-ce qui ne va pas ?","I'm sorry. What's wrong?"],
  ["Ayu","ayu","La climatisation ne marche pas et il fait trente degrés. En plus, la douche fuit.","The air conditioning doesn't work and it's thirty degrees. On top of that, the shower is leaking."],
  ["Réceptionniste","other","Je vais envoyer quelqu'un, mais le technicien ne viendra que demain matin.","I'll send someone, but the technician won't come until tomorrow morning."],
  ["Ayu","ayu","Ce n'est pas possible de dormir comme ça. Pourriez-vous me donner une autre chambre ?","It's not possible to sleep like this. Could you give me another room?"],
  ["Réceptionniste","other","Il me reste une chambre avec vue sur la mer. Je vous la donne, sans supplément.","I have one room left with a sea view. I'll give it to you, at no extra charge."],
  ["Ayu","ayu","C'est parfait, merci beaucoup ! Vous êtes très gentil.","That's perfect, thank you very much! You're very kind."]]}],
 comp:[
  ["What are the two problems?",["Noise and light","Air conditioning and a leaking shower","No towels and no Wi-Fi"],1,"la climatisation, la douche fuit."],
  ["When can the technician come?",["Now","Tomorrow morning","Next week"],1,"demain matin."],
  ["What does Ayu get?",["A refund","A room with a sea view","A free dinner"],1,"vue sur la mer."]],
 notes:[
  {l:0,t:"Starting politely",h:"<p><b>Excusez-moi de vous déranger</b> = Sorry to bother you. <b>Il y a un problème avec…</b> / <b>…ne marche pas</b> (doesn't work). Stay calm and polite: it works better in France!</p>"},
  {l:4,t:"Asking for a solution",h:"<p><b>Pourriez-vous…?</b> / <b>Serait-il possible de…?</b> (Would it be possible to…?) / <b>Je voudrais être remboursé(e)</b> (I'd like a refund) / <b>J'aimerais changer de chambre.</b></p>"},
  {l:3,t:"Ne… que = only",h:"<p><b>ne… que</b> = only: <i>il ne viendra que demain</i> = he'll only come tomorrow. Same meaning as <i>seulement</i>.</p>"},
  {l:2,t:"En plus",h:"<p><b>en plus</b> = on top of that, what's more. Useful to add a second complaint!</p>"},
  {l:3,t:"Quelqu'un, quelque chose",h:"<p><b>quelqu'un</b> = someone, <b>quelque chose</b> = something. Opposites: <i>personne, rien</i>.</p>"}],
 pron:{html:"<p><b>Excusez-moi de vous déranger</b>: « eks-kü-zay MWAH duh voo day-rahn-ZHAY ». Say it slowly with a smile: tone matters as much as words.</p>",say:["Excusez-moi de vous déranger","La climatisation ne marche pas","Pourriez-vous me donner une autre chambre ?"]},
 culture:{title:"Complaining the French way",text:"The French are famous for complaining (« râler »), but politely! Always start with « Bonjour » and « Excusez-moi », explain calmly, and ask for a concrete solution. For a serious problem, write a formal letter or e-mail (« réclamation ») and keep receipts. Online, the official site « SignalConso » helps consumers."},
 ex1:[["Excusez-moi de vous déranger.","Sorry to bother you."],["Le chauffage ne marche pas.","The heating doesn't work."],["Serait-il possible de changer de chambre ?","Would it be possible to change rooms?"],["Il ne reste qu'une chambre.","There's only one room left."],["Vous êtes très gentil.","You're very kind."]],
 quiz:[
  ["« doesn't work » :",["ne marche pas","ne va pas","ne fait pas"],0,"marcher = to work."],
  ["« Could you…? » :",["Pourriez-vous… ?","Pouvez-vous pas… ?","Pourrez-vous… ?"],0,"conditional."],
  ["« He'll only come tomorrow » :",["Il ne viendra que demain.","Il viendra que ne demain.","Il ne viendra pas que demain."],0,"ne… que."],
  ["« someone » :",["quelqu'un","quelque chose","personne"],0,"quelqu'un."],
  ["« on top of that » :",["en plus","de plus en plus","au plus"],0,"en plus."]],
 words:[["🛎️","une réclamation","complaint","ün ray-klah-mah-SYOHN"],["❄️","la climatisation","air conditioning","lah klee-mah-tee-zah-SYOHN"],["🔥","le chauffage","heating","luh shoh-FAHZH"],["💧","fuir","to leak","FWEER"],["⚙️","marcher","to work (machine)","mar-SHAY"],["🧑‍🔧","un technicien","technician","uhn tek-nee-SYAN"],["💶","rembourser","to refund","rahn-boor-SAY"],["➕","un supplément","extra charge","uhn sü-play-MAHN"]],
 cando:["Explain a problem politely","Ask for a solution or a refund","Use ne… que"]});

F({num:56,unit:208,level:"A2",review:true,title:"Révision de l'unité 8",emoji:"🔁",
 goal:"Unit 8 review. On the train back to Lyon, Ayu records a voice message for Léa.",
 dialogues:[{ico:"🎙️",title:"Message vocal",sit:"The TGV, Ayu whispers into her phone.",lines:[
  ["Ayu","ayu","Coucou Léa ! Je rentre de Marseille. C'est la ville la plus vivante que j'ai vue en France !","Hi Léa! I'm coming back from Marseille. It's the liveliest city I've seen in France!"],
  ["Ayu","ayu","J'ai mangé une bouillabaisse que la mère de Paul a préparée. Incroyable.","I ate a bouillabaisse that Paul's mother made. Incredible."],
  ["Ayu","ayu","On est allés dans les calanques, un endroit où il n'y a rien, juste la mer et les falaises.","We went to the calanques, a place where there's nothing, just the sea and the cliffs."],
  ["Ayu","ayu","Paul pense que le Vélodrome est le meilleur stade du monde. Je ne suis pas d'accord, évidemment !","Paul thinks the Vélodrome is the best stadium in the world. I don't agree, obviously!"],
  ["Ayu","ayu","Le mois prochain, on ira en Provence. Tu viendras avec nous au Festival d'Avignon ?","Next month, we'll go to Provence. Will you come with us to the Avignon Festival?"],
  ["Léa","lea","(message reçu) Évidemment ! J'arriverai le 10 juillet. Je réserverai les places de théâtre !","(message received) Of course! I'll arrive on 10 July. I'll book the theatre seats!"]]}],
 comp:[
  ["What does Ayu say about Marseille?",["The liveliest city she's seen","The quietest city","Too expensive"],0,"la plus vivante."],
  ["Who made the bouillabaisse?",["A restaurant chef","Paul's mother","Paul"],1,"la mère de Paul."],
  ["When will Léa arrive in Avignon?",["10 June","10 July","10 August"],1,"le 10 juillet."]],
 notes:[
  {t:"Futur simple",h:"<p>Infinitive + <i>-ai, -as, -a, -ons, -ez, -ont</i>. Irregulars: <i>serai, aurai, irai, ferai, viendrai, verrai, pourrai</i>.</p>"},
  {t:"Superlative",h:"<p><b>le / la / les plus (moins) + adjective + de</b>. <i>la ville la plus vivante de France</i>. <i>le meilleur, la meilleure</i>.</p>"},
  {t:"Qui, que, où",h:"<p><b>qui</b> + verb, <b>que</b> + subject + verb, <b>où</b> for places and times.</p>"},
  {t:"Negatives",h:"<p><b>ne… pas / jamais / plus / rien / personne / que</b>. In the past: <i>je n'ai rien vu, je n'ai vu personne</i>.</p>"}],
 ex1:[["Demain, on ira à la plage.","Tomorrow we'll go to the beach."],["C'est le plus beau jour de ma vie.","It's the most beautiful day of my life."],["Le gâteau que j'ai fait est raté.","The cake I made is a failure."],["Je n'ai rien compris.","I didn't understand anything."],["À mon avis, tu as raison.","In my opinion, you're right."]],
 quiz:[
  ["« We'll come » :",["nous viendrons","nous venirons","nous viendons"],0,"viendr-."],
  ["« the most expensive restaurant » :",["le restaurant le plus cher","le plus cher restaurant le","le restaurant plus cher le"],0,"after the noun."],
  ["« the girl ___ sings » :",["qui","que","où"],0,"verb right after."],
  ["« the town ___ I live » :",["qui","que","où"],2,"place."],
  ["« the dish ___ I prefer » :",["qui","que","où"],1,"subject after."],
  ["« I didn't eat anything » :",["Je n'ai rien mangé.","Je n'ai mangé rien.","Je ne rien ai mangé."],0,"rien before the participle."],
  ["« I don't agree » :",["Je ne suis pas d'accord.","Je n'ai pas d'accord.","Je ne fais pas d'accord."],0,"être d'accord."],
  ["« Sorry to bother you » :",["Excusez-moi de vous déranger.","Pardon pour déranger.","Désolé vous déranger."],0,"excusez-moi de."]],
 words:[["🎙️","un message vocal","voice message","uhn may-SAHZH voh-KAL"],["🏠","rentrer","to go / come back home","rahn-TRAY"],["🎭","le théâtre","theatre","luh tay-AHTR"],["🎫","une place","seat (theatre, train)","ün PLASS"]],
 cando:["Tell about a trip using past and future","Use qui, que, où","Use superlatives and negatives"]});

})();
