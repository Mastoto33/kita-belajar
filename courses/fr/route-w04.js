/* En route · Semaine 4 (leçons 22 à 28) · A1 · Le métro et la ville. Contenu original. */
(function(){
const F=o=>{o.kind="jalan";o.id="F"+o.num;LESSONS[o.id]=o;};

F({num:22,unit:204,level:"A1",title:"Je suis perdue !",emoji:"🧭",
 goal:"Ayu's phone battery is dead, somewhere in the Marais. She has to ask the way, the old-fashioned way.",
 dialogues:[{ico:"🧭",title:"Dans le Marais",sit:"Rue des Rosiers, 4 p.m. No battery, no map.",lines:[
  ["Ayu","ayu","Pardon, madame, excusez-moi. Je cherche la place des Vosges.","Sorry, madam, excuse me. I'm looking for the Place des Vosges."],
  ["La passante","other","La place des Vosges ? Ce n'est pas loin. Vous allez tout droit…","The Place des Vosges? It's not far. You go straight on…"],
  ["Ayu","ayu","Tout droit, d'accord.","Straight on, OK."],
  ["La passante","other","…puis vous prenez la deuxième rue à droite, la rue de Turenne.","…then you take the second street on the right, rue de Turenne."],
  ["Ayu","ayu","La deuxième à droite…","The second on the right…"],
  ["La passante","other","Au feu, vous tournez à gauche. La place est au bout de la rue.","At the traffic lights, you turn left. The square is at the end of the street."],
  ["Ayu","ayu","C'est à combien de minutes à pied ?","How many minutes on foot is it?"],
  ["La passante","other","Dix minutes, à peu près. Vous ne pouvez pas la rater !","About ten minutes. You can't miss it!"],
  ["Ayu","ayu","Merci beaucoup, vous êtes très gentille.","Thank you so much, you're very kind."]]}],
 comp:[
  ["What is Ayu's problem?",["She's late","Her phone is dead","She lost her bag"],1,"No battery."],
  ["What does she do at the traffic lights?",["Turn right","Turn left","Go straight"],1,"vous tournez à gauche."],
  ["How far is it?",["Two minutes","About ten minutes on foot","Thirty minutes"],1,"dix minutes à pied."]],
 notes:[
  {l:0,t:"Je cherche…",h:"<p><b>Je cherche</b> + place = I'm looking for… The polite opener: <b>Pardon / Excusez-moi, je cherche la gare.</b></p>"},
  {l:1,t:"Directions",h:"<div class='tbl'><b>tout droit</b><span>straight on</span><b>à droite / à gauche</b><span>on the right / left</span><b>tourner</b><span>to turn</span><b>au feu</b><span>at the lights</span><b>au coin de</b><span>at the corner of</span><b>au bout de</b><span>at the end of</span></div>"},
  {l:3,t:"Premier, deuxième…",h:"<p>Ordinals: add <b>-ième</b>: <i>deux → deuxième, trois → troisième, quatre → quatrième</i>. Exception: <b>premier / première</b> (first).</p>"},
  {l:7,t:"Pouvoir",h:"<p><b>pouvoir</b> = can: <i>je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent</i>. + infinitive: <i>Vous ne pouvez pas la rater.</i></p>"},
  {l:0,t:"Perdu, perdue",h:"<p><i>Je suis perdue</i> = I'm lost (woman). A man says <i>je suis perdu</i>. Same sound!</p>"}],
 pron:{html:"<p>The French <b>r</b> again: <i>droite, rue, rater, Turenne</i>. Keep the tip of your tongue down behind your bottom teeth and let the air rub at the back of the throat.</p>",say:["tout droit","la deuxième rue à droite","Je suis perdue"]},
 culture:{title:"The Marais",text:"The Marais, in the 3rd and 4th arrondissements, kept its 17th-century mansions. The Place des Vosges, finished in 1612, is the oldest planned square in Paris. Rue des Rosiers is the heart of the historic Jewish quarter, famous for its falafel."},
 ex1:[["Je cherche la place des Vosges.","I'm looking for the Place des Vosges."],["Allez tout droit.","Go straight on."],["Tournez à gauche au feu.","Turn left at the lights."],["C'est la deuxième rue à droite.","It's the second street on the right."],["C'est à dix minutes à pied.","It's ten minutes on foot."]],
 quiz:[
  ["« straight on » :",["tout droit","à droite","tout de suite"],0,"tout droit."],
  ["« the third street » :",["la trois rue","la troisième rue","la tiers rue"],1,"-ième."],
  ["« first » (f.) :",["unième","première","premier"],1,"première."],
  ["« we can » :",["nous pouvons","nous peuvons","nous pouvez"],0,"pouvoir: nous pouvons."],
  ["« at the end of the street » :",["au bout de la rue","au coin de la rue","à la fin rue"],0,"au bout de."]],
 words:[["🔎","chercher","to look for","shair-SHAY"],["⬆️","tout droit","straight on","too DRWAH"],["↩️","tourner","to turn","toor-NAY"],["🚦","le feu","traffic light","luh FUH"],["🛣️","la rue","street","lah RÜ"],["⛲","la place","square","lah PLASS"],["🤷","perdu(e)","lost","pair-DÜ"],["💪","pouvoir","can, to be able to","poo-VWAHR"]],
 cando:["Ask the way","Understand directions","Use ordinal numbers"]});

F({num:23,unit:204,level:"A1",title:"Au Louvre",emoji:"🖼️",
 goal:"Ayu visits the Louvre with Antoine, who was a history teacher for forty years. Best guide ever.",
 dialogues:[{ico:"🎫",title:"À la caisse",sit:"Under the glass pyramid, Tuesday morning… closed!",lines:[
  ["Antoine","antoine","Oh non… Le Louvre est fermé le mardi ! Quel idiot je suis.","Oh no… The Louvre is closed on Tuesdays! What an idiot I am."],
  ["Ayu","ayu","Ce n'est pas grave. On revient demain ?","It doesn't matter. Shall we come back tomorrow?"],
  ["Antoine","antoine","Mercredi, c'est ouvert jusqu'à vingt et une heures. Parfait !","Wednesday it's open until 9 p.m. Perfect!"]]},
 {ico:"🖼️",title:"Devant la Joconde",sit:"Wednesday evening, a crowd in front of a small painting.",lines:[
  ["Ayu","ayu","Elle est petite, la Joconde ! Et il y a beaucoup de monde.","The Mona Lisa is small! And there are so many people."],
  ["Antoine","antoine","Soixante-dix-sept centimètres. Léonard de Vinci l'a apportée d'Italie.","Seventy-seven centimetres. Leonardo da Vinci brought it from Italy."],
  ["Ayu","ayu","Je préfère la grande peinture, là. Qui est-ce ?","I prefer the big painting, there. Who is it?"],
  ["Antoine","antoine","C'est Les Noces de Cana. C'est le plus grand tableau du musée.","It's The Wedding Feast at Cana. It's the biggest painting in the museum."]]}],
 comp:[
  ["Why can't they visit on Tuesday?",["It's too crowded","The Louvre is closed on Tuesdays","Antoine is ill"],1,"fermé le mardi."],
  ["Until what time is it open on Wednesday?",["6 p.m.","9 p.m.","Midnight"],1,"vingt et une heures."],
  ["What surprises Ayu about the Mona Lisa?",["It's small","It's dark","It's outside"],0,"Elle est petite !"]],
 notes:[
  {l:0,t:"Days of the week",h:"<p><b>lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche</b>. No capital letter. <b>le mardi</b> = on Tuesdays (every Tuesday); <b>mardi</b> = this Tuesday.</p>"},
  {l:1,t:"Ce n'est pas grave",h:"<p><b>Ce n'est pas grave</b> (often <i>c'est pas grave</i>) = it doesn't matter, no problem. Use it when someone apologises.</p>"},
  {l:2,t:"Ouvert, fermé",h:"<p><b>ouvert</b> = open, <b>fermé</b> = closed. <i>C'est ouvert de 9 h à 18 h, jusqu'à 21 h le mercredi.</i> <b>jusqu'à</b> = until.</p>"},
  {t:"Beaucoup de monde",h:"<p><b>Il y a beaucoup de monde</b> = there are lots of people, it's crowded. <i>Le monde</i> here = people, not the world!</p>"},
  {t:"Qui est-ce ?",h:"<p><b>Qui est-ce ?</b> = Who is it? <b>Qu'est-ce que c'est ?</b> = What is it? Answer with <b>C'est</b>…</p>"}],
 pron:{html:"<p>Days: <i>mercredi</i> = « mair-kruh-DEE », <i>jeudi</i> = « zhuh-DEE », <i>vendredi</i> = « vahn-druh-DEE ». The <b>j</b> is like the s in « pleasure ».</p>",say:["lundi, mardi, mercredi","Ce n'est pas grave","C'est ouvert jusqu'à vingt et une heures"]},
 culture:{title:"The Louvre",text:"The world's most visited museum (about 9 million visitors a year) was a royal palace before the Revolution. It's closed on Tuesdays and open late on Wednesdays and Fridays. Book a time slot online, and try the quieter wings: Islamic art, French paintings, Napoleon III's apartments."},
 ex1:[["Le musée est fermé le mardi.","The museum is closed on Tuesdays."],["C'est ouvert jusqu'à dix-huit heures.","It's open until 6 p.m."],["Ce n'est pas grave.","It doesn't matter."],["Il y a beaucoup de monde.","It's very crowded."],["Qui est-ce ?","Who is it?"]],
 quiz:[
  ["The day after mercredi:",["mardi","jeudi","vendredi"],1,"jeudi."],
  ["« on Sundays » (every Sunday) :",["dimanche","le dimanche","au dimanche"],1,"le + day = every."],
  ["« It doesn't matter » :",["Ce n'est pas grave.","Ce n'est pas grand.","C'est pas grand-chose ?"],0,"pas grave."],
  ["« until » :",["jusqu'à","depuis","pendant"],0,"jusqu'à."],
  ["« Il y a du monde » means:",["It's crowded","It's international","It's the world"],0,"monde = people."]],
 words:[["📅","lundi","Monday","luhn-DEE"],["🔓","ouvert(e)","open","oo-VAIR(T)"],["🔒","fermé(e)","closed","fair-MAY"],["🖼️","un tableau","painting","uhn tah-BLOH"],["🎨","la peinture","painting, paint","lah pan-TÜR"],["👥","du monde","people, a crowd","dü MOHND"],["🔙","revenir","to come back","ruh-vuh-NEER"],["👌","pas grave","no big deal","pah GRAHV"]],
 cando:["Use the days of the week","Understand opening hours","React politely to a small problem"]});

F({num:24,unit:204,level:"A1",title:"Les soldes",emoji:"🛍️",
 goal:"January sales! Léa takes Ayu shopping: she needs a real winter coat.",
 dialogues:[{ico:"🧥",title:"Dans la boutique",sit:"A shop on rue de Rivoli, the first day of the sales.",lines:[
  ["La vendeuse","other","Bonjour ! Je peux vous aider ?","Hello! Can I help you?"],
  ["Ayu","ayu","Je cherche un manteau chaud. J'ai toujours froid !","I'm looking for a warm coat. I'm always cold!"],
  ["La vendeuse","other","Vous faites quelle taille ?","What size are you?"],
  ["Ayu","ayu","Je fais du trente-six, je crois.","I'm a 36, I think."],
  ["La vendeuse","other","Ce manteau bleu marine est à moins cinquante pour cent. Vous voulez l'essayer ?","This navy blue coat is fifty percent off. Do you want to try it on?"],
  ["Ayu","ayu","Oui. Où sont les cabines ?","Yes. Where are the fitting rooms?"],
  ["Léa","lea","Alors ? Il te va très bien ! Le bleu, ça te va.","So? It really suits you! Blue suits you."],
  ["Ayu","ayu","Il est un peu grand, non ? Vous l'avez en trente-quatre ?","It's a bit big, isn't it? Do you have it in a 34?"],
  ["La vendeuse","other","Je regarde… Oui, il reste un trente-quatre, en noir.","Let me check… Yes, there's one 34 left, in black."],
  ["Ayu","ayu","En noir, c'est parfait. Je le prends !","In black, that's perfect. I'll take it!"]]}],
 comp:[
  ["What is Ayu looking for?",["A dress","A warm coat","Shoes"],1,"un manteau chaud."],
  ["What's the discount?",["30%","50%","70%"],1,"moins cinquante pour cent."],
  ["What colour does she finally buy?",["Navy blue","Black","Red"],1,"en noir."]],
 notes:[
  {l:2,t:"La taille",h:"<p><b>Vous faites quelle taille ?</b> = What size are you? <b>Je fais du 38</b> = I'm a 38. For shoes: <b>la pointure</b> (<i>je fais du 37</i>).</p>"},
  {l:4,t:"Le, la, les : it, them",h:"<p>Object pronouns go <b>before</b> the verb: <i>Vous voulez <b>l'</b>essayer ? Je <b>le</b> prends. Je <b>la</b> regarde. Je <b>les</b> achète.</i> <b>le</b> = it (m.), <b>la</b> = it (f.), <b>les</b> = them.</p>"},
  {l:4,t:"Colours",h:"<p>Colours go after the noun and agree: <i>un manteau noir, une robe noire</i>. <b>bleu marine</b>, <b>orange</b>, <b>marron</b> (brown) never change. <i>blanc → blanche</i> (white).</p>"},
  {l:6,t:"Ça te va",h:"<p><b>Ça te va bien</b> = it suits you. Formal: <i>ça vous va bien</i>. Also <b>Ça me va</b> = that works for me.</p>"},
  {l:8,t:"Il reste…",h:"<p><b>il reste</b> = there is … left. <i>Il reste un trente-quatre. Il ne reste plus de pain.</i></p>"}],
 pron:{html:"<p>Feminine endings make the consonant heard: <i>noir/noire</i> sound the same, but <i>blanc</i> = « BLAHN » / <i>blanche</i> = « BLAHNSH », <i>vert</i> = « VAIR » / <i>verte</i> = « VAIRT ».</p>",say:["un manteau noir","Ça te va très bien","Je le prends"]},
 culture:{title:"Les soldes",text:"In France, sales are regulated: two national periods a year, in winter (from early January) and in summer (from late June), each lasting four weeks. Shops can also hold promotions the rest of the year."},
 ex1:[["Je cherche un manteau.","I'm looking for a coat."],["Je fais du trente-six.","I'm a size 36."],["Je peux l'essayer ?","Can I try it on?"],["Ça te va très bien !","It really suits you!"],["Je le prends.","I'll take it."]],
 quiz:[
  ["« I'll take it » (le pull, m.) :",["Je prends le.","Je le prends.","Je prends lui."],1,"pronoun before the verb."],
  ["« a white shirt (une chemise) » :",["une chemise blanc","une chemise blanche","une blanche chemise"],1,"blanche, after the noun."],
  ["« shoe size » :",["la taille","la pointure","le numéro"],1,"la pointure."],
  ["« It suits you » (tu) :",["Ça te va bien.","Ça va toi bien.","Tu vas bien."],0,"ça te va."],
  ["« There's no bread left » :",["Il ne reste plus de pain.","Il reste pas pain.","Il ne reste plus du pain."],0,"ne… plus de."]],
 words:[["🧥","un manteau","coat","uhn mahn-TOH"],["👗","une robe","dress","ün ROB"],["👕","un pull","jumper, sweater","uhn PÜL"],["📏","la taille","size","lah TYE"],["🪞","essayer","to try (on)","eh-say-YAY"],["⚫","noir(e)","black","NWAHR"],["⚪","blanc, blanche","white","BLAHN, BLAHNSH"],["🏷️","les soldes","the sales","lay SOLD"]],
 cando:["Buy clothes","Use le, la, les as pronouns","Describe colours"]});

F({num:25,unit:204,level:"A1",title:"Il fait froid !",emoji:"❄️",
 goal:"The first winter of Ayu's life. Hugo and Ayu talk about the seasons on a grey morning.",
 dialogues:[{ico:"❄️",title:"Au bord du canal",sit:"Canal Saint-Martin, December, 2°C.",lines:[
  ["Ayu","ayu","Il fait deux degrés ! Je ne sens plus mes doigts.","It's two degrees! I can't feel my fingers any more."],
  ["Hugo","hugo","Ha ha, et ce n'est rien ! En janvier, il gèle.","Ha ha, and this is nothing! In January, it freezes."],
  ["Ayu","ayu","Il neige, à Paris ?","Does it snow in Paris?"],
  ["Hugo","hugo","Pas souvent. Un ou deux jours par an. Mais il pleut beaucoup en automne.","Not often. One or two days a year. But it rains a lot in autumn."],
  ["Ayu","ayu","Quelle est ta saison préférée ?","What's your favourite season?"],
  ["Hugo","hugo","Le printemps, en avril et en mai. Il fait doux, les arbres sont en fleurs.","Spring, in April and May. It's mild, the trees are in bloom."],
  ["Ayu","ayu","Moi, j'attends l'été. Il fait chaud en juillet ?","Me, I'm waiting for summer. Is it hot in July?"],
  ["Hugo","hugo","Oui, parfois trop chaud : trente-cinq degrés et pas de clim !","Yes, sometimes too hot: thirty-five degrees and no air conditioning!"],
  ["Ayu","ayu","Trente-cinq degrés ? Ah, là, je me sens chez moi !","Thirty-five degrees? Ah, then I'll feel at home!"]]}],
 comp:[
  ["What's the temperature?",["2°C","12°C","20°C"],0,"deux degrés."],
  ["How often does it snow in Paris?",["Every week","One or two days a year","Never"],1,"un ou deux jours par an."],
  ["What is Hugo's favourite season?",["Winter","Spring","Summer"],1,"le printemps."]],
 notes:[
  {l:1,t:"Weather verbs",h:"<div class='tbl'><b>il fait beau / chaud / froid / doux</b><span>it's nice / hot / cold / mild</span><b>il pleut</b><span>it's raining</span><b>il neige</b><span>it's snowing</span><b>il gèle</b><span>it's freezing</span><b>il y a du vent / du soleil</b><span>it's windy / sunny</span></div>"},
  {l:3,t:"Seasons",h:"<p><b>le printemps</b> (spring), <b>l'été</b> (summer), <b>l'automne</b> (autumn), <b>l'hiver</b> (winter). <b>en</b> été, <b>en</b> automne, <b>en</b> hiver, but <b>au</b> printemps.</p>"},
  {l:1,t:"Months",h:"<p><i>janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre</i>. No capitals. <b>en</b> janvier = in January.</p>"},
  {l:0,t:"Ne… plus",h:"<p><b>ne… plus</b> = not any more: <i>Je ne sens plus mes doigts.</i> Compare <i>ne… pas</i> (not) and <i>ne… jamais</i> (never).</p>"},
  {l:4,t:"Préféré(e)",h:"<p><b>ma saison préférée</b> = my favourite season. <i>Mon plat préféré, ma chanson préférée.</i></p>"}],
 pron:{html:"<p><i>août</i> (August) is just « oot ». <i>automne</i> = « oh-TON » (the m is silent). <i>hiver</i> = « ee-VAIR » (silent h).</p>",say:["Il fait froid","au printemps","en hiver"]},
 culture:{title:"Four seasons",text:"Paris has a mild oceanic climate: rarely below −5°C or above 35°C, but grey skies are common from November to February. Heatwaves (canicules) are now frequent in summer, and many flats have no air conditioning."},
 ex1:[["Il fait froid aujourd'hui.","It's cold today."],["Il neige en hiver.","It snows in winter."],["Ma saison préférée, c'est l'été.","My favourite season is summer."],["Il pleut beaucoup en automne.","It rains a lot in autumn."],["Je ne sens plus mes pieds.","I can't feel my feet any more."]],
 quiz:[
  ["« in spring » :",["en printemps","au printemps","à printemps"],1,"au printemps."],
  ["« It's snowing » :",["Il fait neige.","Il neige.","Il est neige."],1,"il neige."],
  ["The month after juillet:",["juin","août","septembre"],1,"août."],
  ["« I never eat pork » :",["Je ne mange jamais de porc.","Je mange jamais porc.","Je ne mange pas jamais de porc."],0,"ne… jamais."],
  ["« It's sunny » :",["Il y a du soleil.","Il fait soleil.","Il est soleil."],0,"il y a du soleil."]],
 words:[["🌸","le printemps","spring","luh pran-TAHN"],["☀️","l'été (m.)","summer","lay-TAY"],["🍂","l'automne (m.)","autumn","loh-TON"],["❄️","l'hiver (m.)","winter","lee-VAIR"],["🌨️","il neige","it's snowing","eel NEZH"],["🌬️","le vent","wind","luh VAHN"],["🧤","un doigt","finger","uhn DWAH"],["🔁","ne… plus","not any more","nuh … PLÜ"]],
 cando:["Talk about the weather","Name seasons and months","Use ne… plus and ne… jamais"]});

F({num:26,unit:204,level:"A1",title:"La paperasse",emoji:"📄",
 goal:"French bureaucracy: Ayu needs a Navigo pass and a bank account. Léa comes along for moral support.",
 dialogues:[{ico:"🏦",title:"À la banque",sit:"A bank branch, appointment at 10 a.m.",lines:[
  ["Le conseiller","other","Bonjour, mademoiselle. Vous voulez ouvrir un compte ?","Hello, miss. You'd like to open an account?"],
  ["Ayu","ayu","Oui. Je suis étudiante, je reste un an en France.","Yes. I'm a student, I'm staying a year in France."],
  ["Le conseiller","other","Très bien. Vous avez votre passeport, votre titre de séjour et un justificatif de domicile ?","Very good. Do you have your passport, your residence permit and proof of address?"],
  ["Ayu","ayu","J'ai mon passeport et mon visa. Pour le domicile… j'ai une attestation de Léa.","I have my passport and my visa. For the address… I have a letter from Léa."],
  ["Le conseiller","other","Il faut aussi une facture d'électricité à son nom et sa pièce d'identité.","You also need an electricity bill in her name and her ID."],
  ["Léa","lea","Je les ai, sur mon téléphone !","I have them, on my phone!"],
  ["Le conseiller","other","Parfait. Vous devez signer ici, ici et là. Vous allez recevoir la carte dans une semaine.","Perfect. You must sign here, here and there. You'll receive the card in a week."],
  ["Ayu","ayu","Une semaine ? Il y a beaucoup de papiers en France !","A week? There's a lot of paperwork in France!"],
  ["Léa","lea","Bienvenue en France ! Même les Français détestent la paperasse.","Welcome to France! Even French people hate paperwork."]]}],
 comp:[
  ["Why is Ayu at the bank?",["To change money","To open an account","To get a loan"],1,"ouvrir un compte."],
  ["What does Léa provide?",["Money","An electricity bill and her ID","A job contract"],1,"facture + pièce d'identité."],
  ["When will Ayu get her card?",["Today","In a week","In a month"],1,"dans une semaine."]],
 notes:[
  {l:6,t:"Devoir",h:"<p><b>devoir</b> = must, to have to: <i>je dois, tu dois, il doit, nous devons, vous devez, ils doivent</i>. <i>Vous devez signer ici.</i></p>"},
  {l:0,t:"Vouloir, pouvoir, devoir + infinitive",h:"<p>These three verbs are followed by an infinitive: <i>je veux partir, je peux venir, je dois travailler</i>. Learn them as a team.</p>"},
  {l:2,t:"Votre, vos",h:"<p>Polite « your »: <b>votre</b> (singular), <b>vos</b> (plural). <i>votre passeport, vos papiers</i>. With tu: <i>ton passeport, tes papiers</i>.</p>"},
  {l:6,t:"Dans + time",h:"<p><b>dans une semaine</b> = in a week (from now). <b>en une semaine</b> = within a week (duration). <i>Le train part dans dix minutes.</i></p>"},
  {l:8,t:"La paperasse",h:"<p><b>la paperasse</b> = paperwork, red tape (familiar). The French love to complain about it, and about <i>l'administration</i>.</p>"}],
 pron:{html:"<p>Final <b>-tion</b> sounds « syohn »: <i>attestation, électricité</i>… careful: <i>électricité</i> = « ay-lek-tree-see-TAY ». Say every syllable evenly.</p>",say:["un justificatif de domicile","Vous devez signer ici","la paperasse"]},
 culture:{title:"Paperwork survival kit",text:"For almost everything in France (bank, phone, flat, Navigo pass), you'll need: ID, proof of address (justificatif de domicile, under 3 months old) and sometimes a French bank account number (RIB). Keep digital copies of everything. Online banks are often faster for students."},
 ex1:[["Je voudrais ouvrir un compte.","I'd like to open an account."],["Vous devez signer ici.","You must sign here."],["J'ai mon passeport et mon visa.","I have my passport and my visa."],["Vous allez recevoir la carte dans une semaine.","You'll receive the card in a week."],["Il faut un justificatif de domicile.","You need proof of address."]],
 quiz:[
  ["« you (vous) must » :",["vous devez","vous doivez","vous devoir"],0,"devoir: vous devez."],
  ["« your papers » (vous) :",["votre papiers","vos papiers","ton papiers"],1,"plural: vos."],
  ["« in ten minutes » (from now) :",["en dix minutes","dans dix minutes","pour dix minutes"],1,"dans = from now."],
  ["« I can't come » :",["Je ne peux pas venir.","Je ne peux venir pas.","Je peux ne venir."],0,"ne… pas around peux."],
  ["« they must » :",["ils doivent","ils devent","ils doit"],0,"ils doivent."]],
 words:[["🏦","la banque","bank","lah BAHNK"],["💳","un compte","account","uhn KOHNT"],["📄","un papier","paper, document","uhn pah-PYAY"],["✍️","signer","to sign","see-NYAY"],["🏠","le domicile","home address","luh doh-mee-SEEL"],["⚡","une facture","bill, invoice","ün fak-TÜR"],["📬","recevoir","to receive","ruh-suh-VWAHR"],["☝️","devoir","must","duh-VWAHR"]],
 cando:["Deal with basic paperwork","Use devoir, pouvoir, vouloir","Say when something will happen"]});

F({num:27,unit:204,level:"A1",title:"Au téléphone",emoji:"📞",
 goal:"Ayu has a toothache. She has to call a dentist… in French, on the phone. The final boss of A1.",
 dialogues:[{ico:"📞",title:"Prendre rendez-vous",sit:"Ayu calls a dental practice. Her heart beats fast.",lines:[
  ["La secrétaire","other","Cabinet dentaire du docteur Benali, bonjour.","Dr Benali's dental practice, hello."],
  ["Ayu","ayu","Bonjour, madame. Je voudrais prendre rendez-vous, s'il vous plaît. J'ai mal aux dents.","Hello, madam. I'd like to make an appointment, please. I have a toothache."],
  ["La secrétaire","other","C'est urgent ?","Is it urgent?"],
  ["Ayu","ayu","Assez, oui. J'ai très mal depuis hier.","Quite, yes. It's been really hurting since yesterday."],
  ["La secrétaire","other","Je peux vous proposer jeudi à quatorze heures trente.","I can offer you Thursday at 2:30 p.m."],
  ["Ayu","ayu","Pardon, vous pouvez répéter plus lentement ?","Sorry, can you repeat more slowly?"],
  ["La secrétaire","other","Jeudi… quatorze heures… trente.","Thursday… two… thirty."],
  ["Ayu","ayu","Jeudi à quatorze heures trente, c'est parfait.","Thursday at 2:30, that's perfect."],
  ["La secrétaire","other","C'est à quel nom ? Vous pouvez épeler ?","Under what name? Can you spell it?"],
  ["Ayu","ayu","Lestari : L, E, S, T, A, R, I. Merci, au revoir !","Lestari: L, E, S, T, A, R, I. Thank you, goodbye!"]]}],
 comp:[
  ["What's Ayu's problem?",["Headache","Toothache","Stomach ache"],1,"mal aux dents."],
  ["When is the appointment?",["Tuesday 4:30","Thursday 2:30 p.m.","Thursday 4:30 p.m."],1,"jeudi, 14 h 30."],
  ["What does Ayu ask the secretary to do?",["Speak English","Repeat more slowly","Call back"],1,"répéter plus lentement."]],
 notes:[
  {l:1,t:"Avoir mal à…",h:"<p><b>avoir mal à</b> + body part = to have a pain in: <i>j'ai mal <b>à la</b> tête, j'ai mal <b>au</b> ventre, j'ai mal <b>aux</b> dents, j'ai mal <b>à l'</b>oreille</i>.</p>"},
  {l:1,t:"Prendre rendez-vous",h:"<p><b>prendre rendez-vous</b> = to make an appointment (doctor, bank, hairdresser). <i>J'ai rendez-vous jeudi.</i> Many people now book online on Doctolib.</p>"},
  {l:5,t:"Survival phrases",h:"<p><b>Vous pouvez répéter ?</b> (Can you repeat?) · <b>Plus lentement, s'il vous plaît</b> · <b>Je ne comprends pas</b> · <b>Comment ça s'écrit ?</b> (How is it spelt?). Use them without shame!</p>"},
  {l:3,t:"Depuis hier",h:"<p><b>depuis</b> + present: <i>J'ai mal depuis hier</i> = it has hurt since yesterday. <b>hier</b> = yesterday, <b>demain</b> = tomorrow.</p>"},
  {l:0,t:"On the phone",h:"<p>Answer with <b>Allô ?</b> Say who you are: <i>C'est Ayu.</i> End with <b>Au revoir</b> or <b>Bonne journée</b>. In a company: <i>Ne quittez pas</i> = hold the line.</p>"}],
 pron:{html:"<p><i>rendez-vous</i> = « rahn-day-VOO ». <i>dents</i> = « DAHN ». <i>hier</i> = « ee-YAIR ». <i>Au revoir</i> = « oh ruh-VWAHR »: don't skip the middle!</p>",say:["Je voudrais prendre rendez-vous","J'ai mal aux dents","Vous pouvez répéter ?"]},
 culture:{title:"Health care",text:"France has a good public health system. A GP visit costs about €30, mostly reimbursed with the « carte Vitale » for residents. Visitors pay and claim from their insurance. In an emergency, call 15 (SAMU) or 112. Pharmacies (green cross) give advice for small problems."},
 ex1:[["J'ai mal à la tête.","I have a headache."],["Je voudrais prendre rendez-vous.","I'd like to make an appointment."],["Vous pouvez répéter plus lentement ?","Can you repeat more slowly?"],["Je ne comprends pas.","I don't understand."],["Comment ça s'écrit ?","How is it spelt?"]],
 quiz:[
  ["« I have a stomach ache (le ventre) » :",["J'ai mal à le ventre.","J'ai mal au ventre.","J'ai mal du ventre."],1,"à + le = au."],
  ["« Can you repeat? » :",["Vous pouvez répéter ?","Vous répétez pouvoir ?","Pouvez répéter ?"],0,"pouvoir + infinitive."],
  ["« since yesterday » :",["depuis hier","pendant hier","dans hier"],0,"depuis."],
  ["14:30 is:",["2:30 p.m.","4:30 p.m.","2:30 a.m."],0,"24-hour clock."],
  ["Emergency number in Europe:",["911","112","110"],1,"112 (and 15 for SAMU)."]],
 words:[["🦷","une dent","tooth","ün DAHN"],["🤕","la tête","head","lah TET"],["🤢","le ventre","stomach, belly","luh VAHN-truh"],["😣","avoir mal à","to hurt (somewhere)","ah-VWAHR MAL ah"],["📅","un rendez-vous","appointment","uhn rahn-day-VOO"],["🔁","répéter","to repeat","ray-pay-TAY"],["⏪","hier","yesterday","ee-YAIR"],["⏩","demain","tomorrow","duh-MAN"]],
 cando:["Make an appointment by phone","Say where it hurts","Ask someone to repeat"]});

F({num:28,unit:204,level:"A1",review:true,title:"Révision 4",emoji:"🔁",
 goal:"Fourth review: the city, time and days, shopping, weather and paperwork.",
 dialogues:[{ico:"🗺️",title:"Une journée chargée",sit:"Ayu tells Léa about her day, in the evening.",lines:[
  ["Léa","lea","Alors, ta journée ?","So, how was your day?"],
  ["Ayu","ayu","Chargée ! Ce matin, je suis allée chez le dentiste. Ça va mieux.","Busy! This morning I went to the dentist. It's better."],
  ["Léa","lea","Tant mieux ! Et après ?","Good! And after?"],
  ["Ayu","ayu","Après, je me suis perdue dans le Marais, sans batterie !","Afterwards, I got lost in the Marais, with no battery!"],
  ["Léa","lea","Encore ? Il faut acheter une batterie externe !","Again? You need to buy a power bank!"],
  ["Ayu","ayu","Je vais en acheter une demain. Il fait trop froid pour se perdre !","I'll buy one tomorrow. It's too cold to get lost!"]]}],
 comp:[
  ["Where did Ayu go this morning?",["To the bank","To the dentist","To the Louvre"],1,"chez le dentiste."],
  ["What happened next?",["She got lost","She lost her coat","She met Hugo"],0,"je me suis perdue."],
  ["What will she buy tomorrow?",["A coat","A power bank","A map"],1,"une batterie externe."]],
 notes:[
  {t:"Modal verbs",h:"<div class='tbl'><b>vouloir</b><span>je veux, vous voulez, ils veulent</span><b>pouvoir</b><span>je peux, vous pouvez, ils peuvent</span><b>devoir</b><span>je dois, vous devez, ils doivent</span></div><p>+ infinitive: <i>je dois partir</i>.</p>"},
  {t:"Object pronouns",h:"<p><b>le, la, l', les</b> before the verb: <i>je le prends, je les ai</i>. <b>me, te, nous, vous</b> too: <i>tu me donnes, je vous aide</i>.</p>"},
  {t:"Time words",h:"<p><b>hier, aujourd'hui, demain</b> · days: <i>lundi… dimanche</i> (<i>le lundi</i> = every Monday) · months <i>en janvier</i> · seasons <i>en été, au printemps</i> · <i>dans une semaine</i>, <i>depuis hier</i>.</p>"},
  {t:"A sneak peek",h:"<p>Ayu said <i>je suis allée, je me suis perdue</i>: that's the <b>passé composé</b>, the past tense. You'll study it properly in A2. For now, just recognise it!</p>"}],
 ex1:[["Tournez à droite au feu.","Turn right at the lights."],["Le musée est fermé le lundi.","The museum is closed on Mondays."],["Je fais du trente-huit.","I'm a size 38."],["Il fait froid en hiver.","It's cold in winter."],["Je dois prendre rendez-vous.","I have to make an appointment."]],
 quiz:[
  ["« I'm looking for the station » :",["Je cherche la gare.","Je cherche pour la gare.","Je regarde la gare."],0,"chercher + noun."],
  ["« every Saturday » :",["samedi","le samedi","les samedi"],1,"le samedi."],
  ["« I'll take them » :",["Je les prends.","Je prends les.","Je leur prends."],0,"les before the verb."],
  ["« in summer » :",["au été","en été","à l'été"],1,"en été."],
  ["« I have a headache » :",["J'ai mal à la tête.","J'ai mal au tête.","Je suis mal à la tête."],0,"la tête: à la."],
  ["« we must » :",["nous devons","nous doivons","nous devez"],0,"nous devons."],
  ["« not any more » :",["ne… plus","ne… jamais","ne… pas"],0,"ne… plus."],
  ["« Can you repeat more slowly? » :",["Vous pouvez répéter plus lentement ?","Vous répétez lent ?","Pouvez lentement ?"],0,"pouvoir + infinitive."]],
 words:[["🔋","une batterie","battery","ün bat-REE"],["😅","tant mieux","good, so much the better","tahn MYUH"],["📈","mieux","better","MYUH"],["🗓️","chargé(e)","busy, loaded","shar-ZHAY"]],
 cando:["Get around a city","Handle shops, appointments and paperwork","Talk about time and weather"]});

})();
