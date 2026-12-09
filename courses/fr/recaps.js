/* Mid-unit reviews. Each one sums up two lessons: key phrases (with audio), key rules, a mixed quiz, a speaking challenge.
   Question format: [question, [options], index of right answer, explanation] */
(function(){
function R(o){o.kind="recap";o.emoji="🔁";o.listenQ=[];o.readQ=[];o.ruleQ=[];LESSONS[o.id]=o;}

R({id:"1.2r",title:"Récap : leçons 1.1 et 1.2",short:"Récap 1.1 + 1.2",parts:[
 {lesson:"1.1",title:"Bonjour !",phrases:[["Bonjour ! · Bonsoir !","Hello! · Good evening!"],["Salut ! Ça va ?","Hi! How are you?"],["Ça va bien, et toi ?","I'm fine, and you?"],["Je m'appelle Ayu. Enchantée !","My name is Ayu. Nice to meet you!"],["Merci beaucoup. Au revoir !","Thank you very much. Goodbye!"]],
  rule:"<b>tu</b> = friends, family, children · <b>vous</b> = strangers, shops, older people, and more than one person. Not sure? → vous."},
 {lesson:"1.2",title:"L'alphabet et les sons",phrases:[["Ça s'écrit comment ?","How do you spell it?"],["le nom · le prénom","last name · first name"],["arobase · point","@ · dot"],["G = zhay · J = zhee","the letters G and J"],["Pardon ?","Sorry? / Pardon?"]],
  rule:"Accents change the sound: <b>é</b> café · <b>è</b> très · <b>ç</b> français (c = s). And the meaning: <b>ou</b> = or · <b>où</b> = where."}],
 quiz:[
  ["Morning. You meet your boss. You say…",["Salut, ça va ?","Bonjour Madame.","Coucou !"],1,"A boss → polite → Bonjour + vous."],
  ["How do you ask someone to spell a word?",["Ça s'écrit comment ?","Ça va ?","Tu t'appelles comment ?"],0,"Ça s'écrit comment ? = How do you spell it?"],
  ["ayu@mail.com: how do you say « @ »?",["point","arobase","tiret"],1,"@ = arobase · . = point."],
  ["Which one is informal?",["Et vous ?","Et toi ?"],1,"toi / tu = informal."],
  ["« Le prénom » is…",["the first name","the last name"],0,"prénom = first name · nom = last name."],
  ["The French letter G sounds like…",["zhay","zhee","gee"],0,"G = zhay · J = zhee."],
  ["You leave a shop. You say…",["Bonsoir.","Au revoir, bonne journée !","Enchanté."],1,"Au revoir = goodbye · Bonne journée = have a nice day."],
  ["Which word has a cédille?",["français","très","café"],0,"ç in français sounds like s."]],
 challenge:"Send Antoine a 1-minute voice message: say hello, say your name, spell it, give your e-mail address (with arobase and point), and say goodbye.",
 after:["1.1","1.2"]});

R({id:"1.4r",title:"Récap : leçons 1.3 et 1.4",short:"Récap 1.3 + 1.4",parts:[
 {lesson:"1.3",title:"Je suis indonésienne",phrases:[["Je suis indonésienne.","I'm Indonesian."],["Je viens de Bandung.","I come from Bandung."],["J'habite à Bordeaux.","I live in Bordeaux."],["Tu viens d'où ?","Where are you from?"],["Moi aussi !","Me too!"]],
  rule:"<b>être</b>: je suis · tu es · il / elle est · nous sommes · vous êtes · ils / elles sont.<br>For a woman, the nationality takes an <b>-e</b>: français → française."},
 {lesson:"1.4",title:"Les nombres de 0 à 20",phrases:[["un, deux, trois, quatre, cinq","1, 2, 3, 4, 5"],["onze, douze, treize, quatorze, quinze, seize","11 to 16"],["dix-sept, dix-huit, dix-neuf, vingt","17 to 20"],["Quel est ton numéro ?","What's your number?"],["C'est noté. D'accord !","Got it. OK!"]],
  rule:"11 to 16 end in <b>-ze</b>. 17, 18, 19 = dix + 7, 8, 9.<br>Phone numbers are said <b>two digits at a time</b>: 06 12 15 = zéro six, douze, quinze."}],
 quiz:[
  ["Nous ___ français.",["sommes","êtes","sont"],0,"Nous sommes = we are."],
  ["A woman from France is…",["français","française"],1,"Feminine: + e."],
  ["« I come from Bali »:",["J'habite à Bali.","Je viens de Bali.","Je suis Bali."],1,"venir de = to come from."],
  ["14 =",["quatre","quatorze","quarante"],1,"quatorze = 14 · quatre = 4."],
  ["« seize » =",["6","16","7"],1,"seize = 16 · six = 6."],
  ["___ est ton numéro ?",["Quel","Quelle"],0,"le numéro is masculine → quel."],
  ["Vous ___ indonésienne ?",["es","êtes","est"],1,"Vous êtes."],
  ["06 18 is said…",["zéro six, dix-huit","zéro six, un huit"],0,"Two digits at a time."]],
 challenge:"Voice message to Antoine: « Je m'appelle… Je suis… Je viens de… J'habite à… Mon numéro, c'est… » Then ask him: « Et toi, tu viens d'où ? »",
 after:["1.3","1.4"]});

R({id:"2.2r",title:"Récap : leçons 2.1 et 2.2",short:"Récap 2.1 + 2.2",parts:[
 {lesson:"2.1",title:"J'ai 27 ans",phrases:[["Tu as quel âge ?","How old are you?"],["J'ai vingt-sept ans.","I'm 27."],["J'ai un frère et une sœur.","I have a brother and a sister."],["Joyeux anniversaire !","Happy birthday!"],["trente, quarante, cinquante, soixante","30, 40, 50, 60"]],
  rule:"<b>avoir</b>: j'ai · tu as · il / elle a · nous avons · vous avez · ils / elles ont.<br>Age = avoir + <b>ans</b>: « J'ai 27 ans », never « je suis 27 »."},
 {lesson:"2.2",title:"Les métiers",phrases:[["Qu'est-ce que tu fais dans la vie ?","What do you do for a living?"],["Je suis graphiste.","I'm a graphic designer."],["Je ne suis pas médecin.","I'm not a doctor."],["Je travaille dans un restaurant.","I work in a restaurant."],["un serveur · une serveuse","a waiter · a waitress"]],
  rule:"Negation = a sandwich: <b>ne</b> + verb + <b>pas</b>. Before a vowel: <b>n'</b>est pas.<br>No « un / une » before a job: « Je suis graphiste »."}],
 quiz:[
  ["« I am 30 »:",["Je suis 30 ans.","J'ai 30 ans."],1,"Age uses avoir + ans."],
  ["Ils ___ un chat.",["sont","ont"],1,"Ils ont = they have."],
  ["31 =",["trente et un","treize et un","trente-un"],0,"21, 31, 41… take « et un »."],
  ["« Je travaille » in the negative:",["Je ne travaille pas.","Je travaille ne pas.","Je pas travaille."],0,"ne + verb + pas."],
  ["Il ___ pas professeur.",["ne est","n'est"],1,"ne → n' before a vowel."],
  ["A woman who serves in a café is…",["un serveur","une serveuse"],1,"-eur → -euse."],
  ["« Je suis une graphiste » is…",["correct","wrong: no « une »"],1,"No article before a job."],
  ["« Qu'est-ce que tu fais dans la vie ? » asks about…",["your job","your age","your family"],0,"dans la vie = for a living."]],
 challenge:"Call Antoine and tell him: your age, your job, and one job you are NOT. Then ask him the same two questions: « Tu as quel âge ? » « Qu'est-ce que tu fais dans la vie ? »",
 after:["2.1","2.2"]});

R({id:"2.4r",title:"Récap : leçons 2.3 et 2.4",short:"Récap 2.3 + 2.4",parts:[
 {lesson:"2.3",title:"Poser des questions",phrases:[["Tu t'appelles comment ?","What's your name?"],["Tu habites où ?","Where do you live?"],["Est-ce que tu es étudiante ?","Are you a student?"],["Pourquoi ? Parce que…","Why? Because…"],["Qui est-ce ?","Who is it?"]],
  rule:"Three ways to ask: voice up ↗ · <b>Est-ce que</b>… (yes / no) · a question word (où, qui, comment, quand, pourquoi).<br><b>Qu'est-ce que</b> = what."},
 {lesson:"2.4",title:"La famille",phrases:[["Voilà mon père et ma mère.","Here are my father and my mother."],["Mes parents habitent à Bandung.","My parents live in Bandung."],["C'est ta sœur ?","Is that your sister?"],["Son mari est anglais.","Her husband is English."],["mon amie Léa","my friend Léa"]],
  rule:"<b>mon / ma / mes</b> · <b>ton / ta / tes</b> · <b>son / sa / ses</b>. The word follows the thing, not the owner: son père = his OR her father.<br>Before a vowel: <b>mon</b> amie."}],
 quiz:[
  ["___ est le professeur ? — Monsieur Petit.",["Qui","Où","Quand"],0,"qui = who."],
  ["« pourquoi » means…",["why","because","where"],0,"pourquoi = why · parce que = because."],
  ["Which is a yes / no question?",["Est-ce que tu viens ?","Qu'est-ce que tu fais ?"],0,"Est-ce que → yes or no."],
  ["___ parents (my)",["mon","ma","mes"],2,"Plural → mes."],
  ["Antoine's sister = ___ sœur",["son","sa","ses"],1,"la sœur → sa sœur."],
  ["___ amie (my)",["ma","mon"],1,"Before a vowel: mon amie."],
  ["« le fils » means…",["the son","the daughter","the father"],0,"le fils = son · la fille = daughter."],
  ["Tu habites ___ ? — À Lyon.",["où","qui","comment"],0,"où = where."]],
 challenge:"Video call with Antoine: show him a family photo. He asks you 5 questions about it, you answer in full sentences. Then you ask him 3 questions about his family.",
 after:["2.3","2.4"]});
})();
