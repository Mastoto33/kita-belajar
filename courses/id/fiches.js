/* Indonésien A1 · fiches visuelles du Mémo (rendues par engine/memo.js), résumées d'après les notes des leçons.
   Une fiche = { k: l'essentiel en une phrase [fr, en], b: [blocs] }. Blocs :
   ["g", [[mot, fr, en, visuel?]…], [titre fr, en]?]   tuiles à écouter ; visuel = emoji, "#couleur" ou "h7:30" (horloge)
   ["l", [[mot, fr, en, visuel?]…], titre?]            la même chose, dans un ordre : ligne du temps, échelle
   ["f", [[morceau fr, en]…], phrase, fr, en]          formule ; un morceau d'un seul élément est un mot indonésien
   ["d", [[mot, fr, en, phrase, fr, en] ×2]]           deux mots à ne pas confondre
   ["p", [[standard, familier, fr, en]…]]              correspondance entre les deux registres
   ["e", [[phrase, fr, en]…]]                          exemples
   ["t", fr, en]                                       piège à éviter */
(window.FICHES=window.FICHES||{}).id={
"saluer":{k:["On salue selon le moment de la journée.","The greeting depends on the time of day."],b:[
 ["l",[["Selamat pagi","jusqu'à 11 h environ","until about 11 am","🌅"],["Selamat siang","jusqu'à 15 h","until 3 pm","☀️"],["Selamat sore","jusqu'à la tombée de la nuit","until nightfall","🌇"],["Selamat malam","le soir et la nuit","evening and night","🌙"]]],
 ["g",[["Apa kabar?","Comment ça va ?","How are you?"],["Baik","Ça va bien","I'm fine"],["Terima kasih","Merci","Thank you"],["Sama-sama","De rien","You're welcome"]]],
 ["d",[["Selamat jalan!","tu restes, l'autre part","you stay, the other person leaves","","Bonne route !","Have a good trip!"],["Selamat tinggal!","tu pars, l'autre reste","you leave, the other person stays","","Au revoir !","Goodbye!"]]]]},
"formes-adresse":{k:["Au lieu de « vous », on appelle souvent les gens par un titre.","Instead of 'you', people are often addressed by a title."],b:[
 ["g",[["Pak","monsieur","sir, Mr","👨"],["Bu","madame","madam, Mrs","👩"],["Mas","jeune homme (Java)","young man (Java)","👨‍🦱"],["Mbak","jeune femme (Java)","young woman (Java)","👩‍🦱"],["Bang","jeune homme (Jakarta, Sumatra)","young man (Jakarta, Sumatra)","👨‍🦱"],["Kak","jeune homme ou femme, partout","young man or woman, anywhere","🙂"]]],
 ["e",[["Ibu tidak sarapan?","Vous ne prenez pas de petit déjeuner, madame ?","Aren't you having breakfast, madam?"]]],
 ["t","Dans le doute avec quelqu'un de jeune, dis Kak.","Not sure with a young person? Say Kak."]]},
"phrase-nominale":{k:["Pas de verbe « être », pas d'article : deux morceaux suffisent.","No verb 'to be', no article: two pieces are enough."],b:[
 ["f",[["sujet","subject"],["information","information"]],"Kamar ini kecil.","Cette chambre est petite.","This room is small."],
 ["e",[["Nama saya Lucas.","Je m'appelle Lucas.","My name is Lucas."],["Saya orang Prancis.","Je suis français(e).","I'm French."]]]]},
"tidak-bukan":{k:["Deux façons de dire « ne… pas », selon le mot qui suit.","Two ways to say 'not', depending on the word that follows."],b:[
 ["d",[["bukan","devant un nom","before a noun","Saya bukan orang Belanda.","Je ne suis pas néerlandais.","I'm not Dutch."],["tidak","devant un verbe ou un adjectif","before a verb or an adjective","Dia tidak tinggal di Jakarta.","Il / elle n'habite pas à Jakarta.","He / she doesn't live in Jakarta."]]],
 ["e",[["Tidak ada.","Il n'y en a pas.","There isn't any."]]],
 ["t","À l'oral, tu entendras nggak ou gak : c'est tidak en familier.","In speech you'll hear nggak or gak: that's informal tidak."]]},
"questions":{k:["Le mot interrogatif prend la place de la réponse.","The question word sits where the answer goes."],b:[
 ["g",[["apa","quoi","what"],["siapa","qui","who"],["di mana","où (on est)","where (at)"],["ke mana","où (on va)","where (to)"],["dari mana","d'où","where from"],["berapa","combien","how much, how many"],["bagaimana","comment","how"],["kenapa","pourquoi","why"]]],
 ["e",[["Kamu tinggal di mana?","Tu habites où ?","Where do you live?"],["Saya tinggal di Lyon.","J'habite à Lyon.","I live in Lyon."]]],
 ["t","Question oui / non : garde la phrase, monte la voix. Jakarta selalu macet?","Yes / no question: keep the sentence, raise your voice. Jakarta selalu macet?"]]},
"ada-punya":{k:["Ada = il y a. Punya = posséder.","Ada = there is. Punya = to own."],b:[
 ["d",[["ada","une chose existe, est là","something exists, is there","Ada mobil di depan.","Il y a une voiture devant.","There's a car in front."],["punya","une personne possède","a person owns","Saya punya mobil.","J'ai une voiture.","I have a car."]]],
 ["g",[["Ada kartu SIM?","Vous avez des cartes SIM ?","Do you have SIM cards?"],["Ada.","Oui, il y en a.","Yes, there are."],["Tidak ada.","Non, il n'y en a pas.","No, there aren't."]],["Dans une boutique","In a shop"]]]},
"modaux":{k:["Quatre petits mots devant le verbe, qui ne changent jamais.","Four little words before the verb; they never change."],b:[
 ["g",[["mau","vouloir","to want","💭"],["bisa","pouvoir, savoir faire","can, to be able to","💪"],["boleh","avoir le droit","may, to be allowed to","👍"],["harus","devoir","must","❗"]]],
 ["f",[["sujet","subject"],["mau"],["verbe","verb"]],"Saya mau pesan.","Je voudrais commander.","I'd like to order."],
 ["d",[["Tidak bisa","ce n'est pas possible","it isn't possible","","",""],["Tidak boleh","c'est interdit","it isn't allowed","","",""]]]]},
"imperatif":{k:["Le verbe seul donne un ordre. Un petit mot devant change le ton.","The verb alone gives an order. A little word before it sets the tone."],b:[
 ["l",[["Silakan duduk.","je t'invite à… : asseyez-vous","please do: have a seat","🙂"],["Tolong tutup pintunya.","rends-moi service : fermez la porte","do me a favour: close the door","🙏"],["Mohon tenang.","veuillez, formel : du calme","formal: please be quiet","📢"],["Jangan merokok.","ne… pas : ne fumez pas","don't: don't smoke","✋"],["Dilarang merokok.","interdit, règlement : défense de fumer","forbidden, official: no smoking","🚫"]],["Du plus doux au plus strict","From gentle to strict"]],
 ["e",[["Jangan lupa!","N'oublie pas !","Don't forget!"]]],
 ["t","-lah collé au verbe adoucit ou appuie l'ordre : Pakailah helm, « mettez donc le casque ». Plutôt à l'écrit.","-lah attached to the verb softens or stresses the order: Pakailah helm, 'do wear a helmet'. Mostly in writing."]]},
"kalau":{k:["Kalau = si, quand. La condition d'abord, la suite après.","Kalau = if, when. Condition first, then the result."],b:[
 ["f",[["kalau"],["condition","condition"],["conséquence","result"]],"Kalau hujan, kita ke museum.","S'il pleut, on va au musée.","If it rains, we'll go to the museum."],
 ["t","À l'écrit, tu verras plutôt jika.","In writing you'll more often see jika."]]},
"pronoms":{k:["Un seul mot pour il et elle, mais deux mots pour « nous ».","One word for he and she, but two words for 'we'."],b:[
 ["g",[["saya","je (poli, neutre)","I (polite, neutral)"],["aku","je (entre amis)","I (with friends)"],["Anda","vous (inconnu, écrit)","you (stranger, writing)"],["kamu","tu (entre amis)","you (with friends)"],["dia","il, elle","he, she"],["mereka","ils, elles","they"],["kalian","vous (plusieurs)","you (plural)"]]],
 ["d",[["kami","nous, sans toi","we, not you","Nanti malam kami mau ke Kota Tua.","Ce soir, on va à Kota Tua (pas toi).","Tonight we're going to Kota Tua (not you)."],["kita","nous, avec toi","we, and you","Jadi kita pergi bersama.","Alors, on y va tous ensemble.","So we're all going together."]]]]},
"ini-itu":{k:["Ini montre ce qui est proche, itu ce qui est loin.","Ini points to what is near, itu to what is far."],b:[
 ["d",[["ini","proche : ceci","near: this","Ini apa?","C'est quoi, ça (ici) ?","What's this?"],["itu","loin : cela","far: that","Itu apa?","C'est quoi, ça (là-bas) ?","What's that?"]]],
 ["f",[["nom","noun"],["ini"]],"mobil ini","cette voiture","this car"],
 ["e",[["hari ini","aujourd'hui (« ce jour »)","today ('this day')"]]],
 ["t","Pour dire « cette voiture », ini se place après le nom.","To say 'this car', ini goes after the noun."]]},
"ordre-mots":{k:["Le mot principal d'abord, ce qui le précise ensuite.","The main word first, the detail after."],b:[
 ["f",[["nom","noun"],["adjectif","adjective"]],"kamar kecil","une petite chambre","a small room"],
 ["f",[["nom","noun"],["possesseur","owner"]],"nama saya","mon nom","my name"],
 ["f",[["nom","noun"],["ini / itu"]],"mobil ini","cette voiture","this car"],
 ["d",[["Saya guru.","l'ordre fait la phrase","word order makes the sentence","","Je suis professeur.","I'm a teacher."],["guru saya","l'ordre fait le possesseur","word order makes the owner","","mon professeur","my teacher"]]],
 ["t","Kamar kecil tout court veut souvent dire « les toilettes ».","On its own, kamar kecil often means 'the toilet'."]]},
"possession":{k:["Le possesseur vient après la chose.","The owner comes after the thing."],b:[
 ["f",[["nom","noun"],["personne","person"]],"rumah saya","ma maison","my house"],
 ["g",[["rumahku","ma maison","my house"],["rumahmu","ta maison","your house"],["rumahnya","sa maison","his / her house"]],["Entre amis, on colle -ku, -mu, -nya","With friends, attach -ku, -mu, -nya"]],
 ["e",[["foto keluarga saya","une photo de ma famille","a photo of my family"]]]]},
"pluriel":{k:["Pas de « s » : on répète le nom si le pluriel compte.","No '-s': repeat the noun when the plural matters."],b:[
 ["d",[["anak-anak","sans nombre : on répète","no number: repeat","","les enfants","the children"],["tiga anak","avec un nombre : on ne répète pas","with a number: don't repeat","","trois enfants","three children"]]],
 ["e",[["teman-teman","des amis","friends"]]]]},
"nya-defini":{k:["-nya collé au nom : « le, la », celui dont on parle.","-nya attached to a noun: 'the', the one we mean."],b:[
 ["f",[["kopi"],["-nya"]],"Kopinya enak!","Le café est bon !","The coffee is good!"],
 ["e",[["Berapa harganya?","C'est combien ? (le prix)","How much is it? (the price)"]]],
 ["t","-nya veut aussi dire « son, sa » : rumahnya, sa maison. Le contexte décide.","-nya also means 'his, her': rumahnya, his / her house. Context decides."]]},
"classificateurs":{k:["Entre le nombre et le nom, un petit mot dit ce qu'on compte.","Between the number and the noun, a little word says what you're counting."],b:[
 ["f",[["nombre","number"],["compteur","counter"],["nom","noun"]],"lima ekor ikan","cinq poissons","five fish"],
 ["g",[["orang","personnes : dua orang guru","people: dua orang guru","🧑"],["ekor","animaux : lima ekor ikan","animals: lima ekor ikan","🐟"],["buah","objets, fruits : tiga buah tomat","objects, fruit: tiga buah tomat","🍅"],["butir","œufs, grains : delapan butir telur","eggs, grains: delapan butir telur","🥚"],["lembar","feuilles, billets : dua lembar tiket","sheets, tickets: dua lembar tiket","🎫"]]],
 ["t","Pour « un », on colle se- : seekor, sebuah, sekilo.","For 'one', attach se-: seekor, sebuah, sekilo."]]},
"yang":{k:["Yang = celui qui est, celle qui est.","Yang = the one that is."],b:[
 ["f",[["yang"],["adjectif","adjective"]],"yang besar","le grand, la grande","the big one"],
 ["f",[["nom","noun"],["yang"],["description","description"]],"teman yang baik","un ami qui est bon","a friend who is good"],
 ["g",[["yang ini","celui-ci","this one"],["yang murah","celui qui n'est pas cher","the cheap one"],["yang merah","le rouge","the red one"],["yang pedas","celui qui est épicé","the spicy one"]]]]},
"comparaison":{k:["Un mot devant l'adjectif suffit pour comparer.","One word before the adjective is enough to compare."],b:[
 ["l",[["kurang … daripada","moins … que","less … than","−"],["se- …","aussi … que","as … as","="],["lebih … daripada","plus … que","more … than","+"],["paling …","le plus …","the most …","★"]]],
 ["e",[["Semeru lebih tinggi daripada Bromo.","Le Semeru est plus haut que le Bromo.","Semeru is higher than Bromo."],["setinggi Mont Blanc","aussi haut que le mont Blanc","as high as Mont Blanc"],["gunung yang paling tinggi","la montagne la plus haute","the highest mountain"]]]]},
"temps-aspect":{k:["Le verbe ne change jamais : un petit mot dit où en est l'action.","The verb never changes: a little word says where the action stands."],b:[
 ["l",[["sudah","c'est fait","already, done","✓"],["baru","ça vient d'arriver","just happened","•"],["sedang","c'est en cours","in progress","▶"],["akan","c'est à venir","still to come","→"]]],
 ["g",[["belum","pas encore","not yet"],["masih","encore, toujours","still"]]],
 ["e",[["Maya sedang bekerja.","Maya est en train de travailler.","Maya is working."]]],
 ["t","À une question avec sudah, réponds sudah ou belum, jamais tidak.","Answer a sudah question with sudah or belum, never tidak."]]},
"heure":{k:["Jam + le nombre. Pour la demie, on regarde l'heure suivante.","Jam + the number. For half past, look to the next hour."],b:[
 ["g",[["jam tujuh","7 h 00","7:00","h7:00"],["jam tujuh lewat sepuluh","7 h 10","7:10","h7:10"],["jam setengah delapan","7 h 30","7:30","h7:30"],["jam delapan kurang seperempat","7 h 45","7:45","h7:45"]]],
 ["d",[["Jam berapa?","l'heure","clock time","","Quelle heure est-il ?","What time is it?"],["Berapa jam?","la durée","duration","","Combien d'heures ?","How many hours?"]]],
 ["t","Setengah delapan = 7 h 30, pas 8 h 30 : on est à mi-chemin de huit heures.","Setengah delapan = 7:30, not 8:30: halfway to eight."]]},
"date":{k:["Le jour, puis la date, puis le mois.","The day, then the date, then the month."],b:[
 ["f",[["hari + jour","hari + day"],["tanggal + nombre","tanggal + number"],["mois","month"]],"hari Sabtu, tanggal empat belas Desember","samedi 14 décembre","Saturday 14 December"],
 ["g",[["Senin","lundi","Monday"],["Selasa","mardi","Tuesday"],["Rabu","mercredi","Wednesday"],["Kamis","jeudi","Thursday"],["Jumat","vendredi","Friday"],["Sabtu","samedi","Saturday"],["Minggu","dimanche","Sunday"]]],
 ["d",[["minggu depan","depan : prochain","depan: next","","la semaine prochaine","next week"],["minggu lalu","lalu : dernier","lalu: last","","la semaine dernière","last week"]]],
 ["t","Minggu avec majuscule = dimanche ; minggu = semaine.","Minggu with a capital = Sunday; minggu = week."]]},
"sebelum-setelah":{k:["Trois mots pour raconter dans l'ordre.","Three words to tell things in order."],b:[
 ["g",[["sebelum","avant (de)","before"],["setelah","après","after"],["lalu","puis","then"]]],
 ["e",[["sebelum berangkat","avant de partir","before leaving"],["setelah itu","après ça","after that"]]],
 ["t","Dulu à la fin = d'abord : makan dulu (on mange d'abord). Au début, dulu = autrefois.","Dulu at the end = first: makan dulu (let's eat first). At the start, dulu = in the past."]]},
"meteo":{k:["Pas de « il » : le mot du temps suffit. Hujan = il pleut.","No 'it is': the weather word is enough. Hujan = it's raining."],b:[
 ["g",[["cerah","beau, dégagé","clear, sunny","☀️"],["mendung","couvert","cloudy","☁️"],["hujan","pluie, il pleut","rain, it's raining","🌧️"],["angin","vent","wind","💨"],["panas","chaud","hot","🥵"],["dingin","froid","cold","🥶"],["sejuk","frais, agréable","cool, pleasant","🍃"]]]]},
"ber":{k:["Ber- fait surtout des verbes sans complément direct.","Ber- mostly makes verbs that take no direct object."],b:[
 ["f",[["ber-"],["jalan"]],"berjalan","marcher","to walk"],
 ["g",[["berjalan","ber- le plus souvent","ber- most of the time"],["bekerja","be- devant r, ou syllabe en -er","be- before r, or a syllable with -er"],["belajar","bel- : un cas à part","bel-: a special case"]],["Trois formes","Three forms"]],
 ["f",[["ber-"],["nom","noun"]],"bersepeda","faire du vélo (utiliser, avoir)","to cycle (to use, to have)"],
 ["d",[["Saya belajar.","ber- : sans complément","ber-: no object","","J'étudie.","I'm studying."],["Saya mengajar bahasa.","meN- : avec complément","meN-: with an object","","J'enseigne la langue.","I teach the language."]]]]},
"commander":{k:["La quantité, le plat, et un mot gentil pour le vendeur.","The quantity, the dish, and a friendly title for the seller."],b:[
 ["f",[["nombre","number"],["unité","unit"],["plat","dish"]],"dua porsi nasi goreng","deux portions de nasi goreng","two portions of nasi goreng"],
 ["g",[["porsi","portion","portion","🍛"],["gelas","verre","glass","🥛"],["piring","assiette","plate","🍽️"],["mangkuk","bol","bowl","🥣"]]],
 ["d",[["pakai telur","pakai : avec","pakai: with","","avec un œuf","with an egg"],["tanpa telur","tanpa : sans","tanpa: without","","sans œuf","without egg"]]],
 ["e",[["Es kopi susu satu, Mbak.","Un café au lait glacé, s'il vous plaît.","One iced milk coffee, please."],["Makan di sini atau dibungkus?","Sur place ou à emporter ?","Eat in or take away?"]]]]},
"directions":{k:["On aborde poliment, puis on écoute les mots clés.","Ask politely, then listen for the key words."],b:[
 ["e",[["Permisi, numpang tanya.","Excusez-moi, une petite question.","Excuse me, may I ask something?"]]],
 ["g",[["lurus terus","tout droit","straight on","↑"],["belok kiri","tourner à gauche","turn left","←"],["belok kanan","tourner à droite","turn right","→"],["di sebelah","à côté de","next to","▫▪"],["lampu merah","feu rouge","traffic light","🚦"],["perempatan","carrefour","crossroads","✚"]]],
 ["g",[["di mana?","où ? (sur place)","where? (at)"],["ke mana?","vers où ?","where to?"],["dari mana?","d'où ?","where from?"]],["Di, ke, dari","Di, ke, dari"]],
 ["g",[["di depan","devant","in front"],["di belakang","derrière","behind"],["di atas","sur, au-dessus","on, above"],["di bawah","sous","under"],["di dalam","dedans","inside"],["di luar","dehors","outside"]],["Se situer","Saying where"]]]},
"registres":{k:["Parle le standard, comprends le familier.","Speak standard, understand informal."],b:[
 ["p",[["tidak","nggak","ne… pas","not"],["sudah","udah","déjà","already"],["sekali","banget","très","very"],["bagaimana","gimana","comment","how"],["seperti","kayak","comme","like"]]],
 ["e",[["Enak banget!","Trop bon !","So good!"]]],
 ["t","Gue (je) et lo (tu) : seulement entre amis à Jakarta. Ailleurs, reste sur aku et kamu.","Gue (I) and lo (you): only among friends in Jakarta. Elsewhere use aku and kamu."]]},
"nombres-prix":{k:["Apprends 0 à 10, puis cinq mots pour tout construire.","Learn 0 to 10, then five words to build everything."],b:[
 ["g",[["nol","0","0"],["satu","1","1"],["dua","2","2"],["tiga","3","3"],["empat","4","4"],["lima","5","5"],["enam","6","6"],["tujuh","7","7"],["delapan","8","8"],["sembilan","9","9"],["sepuluh","10","10"]]],
 ["l",[["dua belas","12","12"],["dua puluh","20","20"],["dua ratus","200","200"],["dua ribu","2 000","2,000"],["dua juta","2 000 000","2,000,000"]],["Avec dua (2)","With dua (2)"]],
 ["e",[["Berapa harganya?","C'est combien ?","How much is it?"]]],
 ["t","« Un » devient se- : sebelas (11), sepuluh (10), seratus (100), seribu (1 000).","'One' becomes se-: sebelas (11), sepuluh (10), seratus (100), seribu (1,000)."]]},
"pays-nationalites":{k:["Un seul nom de pays, deux mots devant.","One country name, two words before it."],b:[
 ["f",[["orang"],["pays","country"]],"orang Prancis","un Français, une Française","a French person"],
 ["f",[["bahasa"],["pays","country"]],"bahasa Prancis","le français, la langue","French, the language"],
 ["e",[["Saya orang Prancis.","Je suis français(e).","I'm French."]]],
 ["t","Bule = Occidental. C'est familier, rarement méchant.","Bule = Westerner. It's informal, rarely unkind."]]},
"famille-metiers":{k:["On distingue l'âge, pas frère ou sœur.","What matters is age, not brother or sister."],b:[
 ["d",[["kakak","plus âgé que toi","older than you","","grand frère, grande sœur","older brother or sister"],["adik","plus jeune que toi","younger than you","","petit frère, petite sœur","younger brother or sister"]]],
 ["g",[["orang tua","parents","parents"],["anak","enfant","child"],["kakek","grand-père","grandfather"],["nenek","grand-mère","grandmother"],["paman","oncle","uncle"],["bibi","tante","aunt"]]],
 ["e",[["Kerja apa?","Tu fais quoi dans la vie ?","What do you do?"],["Saya guru.","Je suis professeur.","I'm a teacher."]]],
 ["t","Pour préciser : laki-laki (garçon), perempuan (fille). Adik perempuan = petite sœur.","To be precise: laki-laki (male), perempuan (female). Adik perempuan = younger sister."]]},
"couleurs-saveurs":{k:["La couleur se met après le nom : kemeja biru, une chemise bleue.","The colour goes after the noun: kemeja biru, a blue shirt."],b:[
 ["g",[["merah","rouge","red","#C8323B"],["biru","bleu","blue","#2F6DB5"],["hijau","vert","green","#3E8E5A"],["kuning","jaune","yellow","#F0C93A"],["putih","blanc","white","#FFFFFF"],["hitam","noir","black","#1C1B19"],["cokelat","marron","brown","#7A4E2D"],["abu-abu","gris","grey","#9A9A9A"]]],
 ["d",[["biru muda","muda : clair","muda: light","","bleu clair","light blue"],["biru tua","tua : foncé","tua: dark","","bleu foncé","dark blue"]]],
 ["g",[["manis","sucré","sweet","🍯"],["asin","salé","salty","🧂"],["asam","acide","sour","🍋"],["pahit","amer","bitter","☕"],["pedas","épicé","spicy","🌶️"],["gurih","savoureux","savoury","🍲"]],["Les saveurs","Tastes"]]]}
};
