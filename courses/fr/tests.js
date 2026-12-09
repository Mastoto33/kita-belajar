/* End-of-unit mini-tests. 20 points: 5 listening, 5 reading, 10 language. Pass = 12/20.
   Question format: [question, [options], right index, explanation, lesson to review, (listening only) French text to play] */
(function(){
const VF=["Vrai","Faux"];
function T(o){o.kind="test";o.emoji="🏅";o.listenQ=[];o.readQ=[];o.ruleQ=[];o.quiz=[];LESSONS[o.id]=o;}

T({id:"1.4t",unit:1,title:"Mini-test : Unité 1",short:"Mini-test Unité 1",
 listen:[
  ["When do you hear this greeting?",["In the morning","In the evening"],1,"Bonsoir = good evening.","1.1","Bonsoir Madame !"],
  ["The person wants to…",["know how you spell a word","know how you are","know your age"],0,"Ça s'écrit comment ? = How do you spell it?","1.2","Ça s'écrit comment ?"],
  ["Where does the person live?",["Jakarta","Bordeaux","Bandung"],1,"Je viens de Jakarta (origin), mais j'habite à Bordeaux (home).","1.3","Je viens de Jakarta, mais j'habite à Bordeaux."],
  ["Which phone number do you hear?",["06 15 12 17 20","06 05 12 07 20","06 15 02 17 10"],0,"quinze = 15 · douze = 12 · dix-sept = 17 · vingt = 20.","1.4","Mon numéro, c'est le zéro six, quinze, douze, dix-sept, vingt."],
  ["The person is…",["a French man","a French woman"],1,"française (you hear the « z » sound at the end) = a woman.","1.3","Elle est française."]],
 read:{kind:"msg",from:"Marco",text:"Bonjour ! Je m'appelle Marco. Je suis italien, je viens de Rome. J'habite à Bordeaux. Mon numéro : 07 11 14 16 18. Mon e-mail : marco.rossi@mail.it. À bientôt !",gloss:"italien = Italian"},
 readT:[
  ["Marco is French.",VF,1,"« Je suis italien » = Italian.","1.3"],
  ["Marco lives in Bordeaux.",VF,0,"« J'habite à Bordeaux. »","1.3"],
  ["His phone number starts with 07.",VF,0,"07 = zéro sept.","1.4"],
  ["« À bientôt » means « hello ».",VF,1,"À bientôt = see you soon.","1.1"],
  ["In his e-mail, you say « arobase » before « mail ».",VF,0,"marco point rossi arobase mail point i t.","1.2"]],
 lang:[
  ["It's 7 p.m. You enter a restaurant. You say…",["Bonjour","Bonsoir","Salut"],1,"Evening → Bonsoir.","1.1"],
  ["Your partner's mother, first meeting:",["tu","vous"],1,"Older person you just met → vous.","1.1"],
  ["Ayu (a woman) writes…",["Enchanté","Enchantée"],1,"+ e for a woman.","1.1"],
  ["« le nom » is…",["the first name","the last name"],1,"nom = last name · prénom = first name.","1.2"],
  ["Which word means « where »?",["ou","où"],1,"où = where · ou = or.","1.2"],
  ["Tu ___ indonésienne ?",["suis","es","est"],1,"tu es.","1.3"],
  ["Ils ___ français.",["sont","sommes","êtes"],0,"ils sont.","1.3"],
  ["J'habite ___ Bordeaux.",["à","de"],0,"habiter à + city · venir de + place.","1.3"],
  ["15 =",["cinq","quinze","quatorze"],1,"quinze = 15.","1.4"],
  ["19 =",["dix-neuf","neuf-dix","dix-sept"],0,"dix + neuf.","1.4"]]});

T({id:"2.4t",unit:2,title:"Mini-test : Unité 2",short:"Mini-test Unité 2",
 listen:[
  ["How old is the person?",["25","35","45"],1,"trente-cinq = 35.","2.1","J'ai trente-cinq ans."],
  ["What is her job?",["Doctor","Nurse","Teacher"],1,"Je ne suis pas médecin, je suis infirmière = nurse.","2.2","Je ne suis pas médecin, je suis infirmière."],
  ["The person asks…",["where you live","who you are","why you are here"],0,"où = where.","2.3","Tu habites où ?"],
  ["In the photo, you see…",["my brother and his wife","my sister and her husband"],1,"ma sœur = my sister · son mari = her husband.","2.4","Voilà ma sœur et son mari."],
  ["The best answer is…",["Oui, j'ai un frère.","Je suis un frère.","À Lyon."],0,"« Est-ce que tu as un frère ? » → yes / no question with avoir.","2.1","Est-ce que tu as un frère ?"]],
 read:{kind:"msg",from:"Nina",text:"Salut ! Je m'appelle Nina, j'ai vingt-quatre ans. Je suis étudiante, je ne travaille pas. Ma mère est professeure et mon père est cuisinier. J'ai deux frères. Et toi, qu'est-ce que tu fais dans la vie ?",gloss:"étudiante = student"},
 readT:[
  ["Nina is 24.",VF,0,"vingt-quatre = 24.","2.1"],
  ["Nina works.",VF,1,"« je ne travaille pas » = I don't work.","2.2"],
  ["Her father is a cook.",VF,0,"« mon père est cuisinier ».","2.4"],
  ["Nina has two sisters.",VF,1,"« deux frères » = two brothers.","2.4"],
  ["At the end, Nina asks about your job.",VF,0,"« Qu'est-ce que tu fais dans la vie ? »","2.3"]],
 lang:[
  ["Tu ___ quel âge ?",["es","as","a"],1,"tu as.","2.1"],
  ["Nous ___ une voiture.",["avons","sommes","avez"],0,"nous avons.","2.1"],
  ["42 =",["quarante-deux","quatorze-deux","quarante et deux"],0,"quarante + deux.","2.1"],
  ["Je ___ suis ___ professeur.",["ne … pas","pas … ne"],0,"ne + verb + pas.","2.2"],
  ["The feminine of « vendeur » is…",["vendeuse","vendeure"],0,"-eur → -euse.","2.2"],
  ["___ tu fais ? — Je travaille.",["Est-ce que","Qu'est-ce que"],1,"What → Qu'est-ce que.","2.3"],
  ["« parce que » means…",["why","because"],1,"parce que = because · pourquoi = why.","2.3"],
  ["___ parents (my)",["mon","ma","mes"],2,"plural → mes.","2.4"],
  ["Ayu's father = ___ père",["son","sa"],0,"le père → son père.","2.4"],
  ["___ amie Léa (my)",["ma","mon"],1,"before a vowel → mon.","2.4"]]});
})();
