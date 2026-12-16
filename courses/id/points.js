/* Indonésien · référentiel des points de langue A1-A2 (format : docs/format-lecon.md §6).
   P(identifiant stable, niveau, catégorie gram|conj|lex|com, [titre fr, en, id], [leçons, la principale d'abord]).
   En indonésien, « conj » désigne la formation des verbes (affixes). */
(function(){
const R=(window.POINTS=window.POINTS||{}).id=[];
const P=(id,lv,cat,t,by)=>R.push({id,lv,cat,t,by});
// A1 · unité 101
P("id.saluer","A1","com",["Saluer et se présenter","Greeting and introducing yourself","Salam dan perkenalan"],["J1","J2"]);
P("id.formes-adresse","A1","com",["S'adresser à quelqu'un : Bapak, Ibu, Mas, Mbak","Addressing people: Bapak, Ibu, Mas, Mbak","Kata sapaan: Bapak, Ibu, Mas, Mbak"],["J1","J3","J13","J8"]);
P("id.phrase-nominale","A1","gram",["La phrase sans verbe « être »","Sentences without 'to be'","Kalimat tanpa kata kerja"],["J1","J7"]);
P("id.ini-itu","A1","gram",["Ini et itu","Ini and itu","Ini dan itu"],["J3"]);
P("id.ordre-mots","A1","gram",["Nom + adjectif : le principal d'abord","Noun + adjective: head first","Urutan kata: diterangkan-menerangkan"],["J4","J7"]);
P("id.questions","A1","gram",["Les mots interrogatifs","Question words","Kata tanya"],["J3","J4","J7","J11"]);
P("id.tidak-bukan","A1","gram",["La négation : tidak ou bukan","Negation: tidak or bukan","Kalimat negatif: tidak atau bukan"],["J6","J4","J7"]);
P("id.nombres-prix","A1","lex",["Les nombres et les prix","Numbers and prices","Angka dan harga"],["J5","J11","J14","J25"]);
P("id.pays-nationalites","A1","lex",["Pays et nationalités","Countries and nationalities","Negara dan kebangsaan"],["J6","J1"]);
// A1 · unité 102
P("id.pronoms","A1","gram",["Les pronoms personnels","Personal pronouns","Kata ganti orang"],["J8","J2","J14"]);
P("id.possession","A1","gram",["La possession : nama saya, -ku, -mu, -nya","Possession: nama saya, -ku, -mu, -nya","Kepemilikan: nama saya, -ku, -mu, -nya"],["J9","J14"]);
P("id.pluriel","A1","gram",["Le pluriel : redoublement et contexte","Plurals: reduplication and context","Bentuk jamak: kata ulang dan konteks"],["J9","J14"]);
P("id.famille-metiers","A1","lex",["La famille et les métiers","Family and jobs","Keluarga dan pekerjaan"],["J9","J10"]);
P("id.ada-punya","A1","gram",["Ada et punya","Ada and punya","Ada dan punya"],["J12","J3"]);
P("id.modaux","A1","gram",["Mau, bisa, boleh, harus","Mau, bisa, boleh, harus","Mau, bisa, boleh, harus"],["J12","J5","J14"]);
P("id.nya-defini","A1","gram",["-nya : « le, la »","-nya as 'the'","-nya sebagai penentu"],["J13","J36"]);
// A1 · unité 103
P("id.commander","A1","com",["Commander et payer","Ordering and paying","Memesan dan membayar"],["J15","J13","J20"]);
P("id.classificateurs","A1","gram",["Les classificateurs","Classifiers","Kata penggolong"],["J16","J21"]);
P("id.yang","A1","gram",["Yang","Yang","Kata yang"],["J17","J21","J42"]);
P("id.couleurs-saveurs","A1","lex",["Couleurs et saveurs","Colours and tastes","Warna dan rasa"],["J17","J19"]);
P("id.registres","A1","com",["Indonésien standard et familier","Standard and colloquial Indonesian","Bahasa baku dan bahasa gaul"],["J18","J21","J26","J41","J42"]);
// A1 · unité 104
P("id.heure","A1","lex",["L'heure","Telling the time","Jam"],["J22","J28"]);
P("id.date","A1","lex",["Jours, mois et dates","Days, months and dates","Hari, bulan, dan tanggal"],["J23","J28"]);
P("id.temps-aspect","A1","gram",["Le temps sans conjugaison : sudah, belum, sedang, akan","Time without conjugation: sudah, belum, sedang, akan","Penanda waktu: sudah, belum, sedang, akan"],["J24","J28"]);
P("id.kalau","A1","gram",["Kalau : la condition","Kalau: conditions","Kalau: pengandaian"],["J27","J28"]);
P("id.meteo","A1","lex",["La météo","The weather","Cuaca"],["J27"]);
// A1 · unité 105
P("id.directions","A1","com",["Demander et indiquer le chemin","Asking for and giving directions","Bertanya dan menunjukkan arah"],["J29","J33","J35"]);
P("id.imperatif","A1","gram",["Demander poliment : tolong, silakan, jangan, -lah","Polite requests: tolong, silakan, jangan, -lah","Kalimat perintah: tolong, silakan, jangan, -lah"],["J30","J32","J35","J57"]);
P("id.ber","A1","conj",["Le préfixe ber-","The prefix ber-","Awalan ber-"],["J31"]);
P("id.comparaison","A1","gram",["Comparer : lebih, paling, se-","Comparing: lebih, paling, se-","Perbandingan: lebih, paling, se-"],["J34","J46","J49"]);
P("id.sebelum-setelah","A1","gram",["Enchaîner : sebelum, setelah, lalu","Sequencing: sebelum, setelah, lalu","Urutan waktu: sebelum, setelah, lalu"],["J34","J35"]);
// A2 · unités 106 à 110
P("id.men","A2","conj",["Le préfixe meN-","The prefix meN-","Awalan meN-"],["J36","J37","J38","J43","J44","J45","J49"]);
P("id.men-usage","A2","conj",["Avec ou sans meN- : écrit et oral","With or without meN-: written and spoken","Dengan atau tanpa meN-: lisan dan tulisan"],["J40","J41","J42"]);
P("id.sentiments","A2","com",["Dire ce qu'on ressent : merasa, capek, puas","Saying how you feel: merasa, capek, puas","Mengungkapkan perasaan: merasa, capek, puas"],["J48","J60"]);
P("id.frequence","A2","lex",["La fréquence","Frequency","Frekuensi"],["J39","J42"]);
P("id.redoublement","A2","gram",["Le redoublement des adjectifs et des verbes","Reduplicating adjectives and verbs","Kata ulang kata sifat dan kata kerja"],["J47","J49"]);
P("id.sante","A2","lex",["La santé et le corps","Health and the body","Kesehatan dan anggota tubuh"],["J50","J51","J52","J56"]);
P("id.ke-an","A2","conj",["Le circonfixe ke-…-an","The circumfix ke-…-an","Konfiks ke-…-an"],["J53","J54","J56"]);
P("id.cause-consequence","A2","gram",["Cause, conséquence, concession","Cause, consequence, concession","Sebab, akibat, dan pertentangan"],["J55","J52","J56"]);
P("id.lettre-formelle","A2","com",["Écrire un message formel","Writing a formal message","Menulis pesan resmi"],["J55","J61"]);
P("id.kan","A2","conj",["Le suffixe -kan","The suffix -kan","Akhiran -kan"],["J58","J57","J63"]);
P("id.i","A2","conj",["Le suffixe -i","The suffix -i","Akhiran -i"],["J59","J63"]);
P("id.men-kan-sentiments","A2","conj",["meN-…-kan : ce qui provoque un sentiment","meN-…-kan: what causes a feeling","meN-…-kan untuk perasaan"],["J60","J63"]);
P("id.permission","A2","com",["Demander la permission, prendre congé","Asking permission, taking leave","Meminta izin dan berpamitan"],["J61","J32","J63"]);
P("id.questions-precises","A2","gram",["Questions précises : siapa yang, bagaimana caranya","Precise questions: siapa yang, bagaimana caranya","Pertanyaan khusus: siapa yang, bagaimana caranya"],["J62"]);
P("id.passif-di","A2","conj",["Le passif en di-","The di- passive","Kalimat pasif di-"],["J64","J70"]);
P("id.passif-2","A2","conj",["Le passif de type 2 : sudah saya pesan","Type-2 passive: sudah saya pesan","Pasif persona: sudah saya pesan"],["J65","J70"]);
P("id.ter","A2","conj",["Le préfixe ter-","The prefix ter-","Awalan ter-"],["J66","J67","J70"]);
P("id.voeux","A2","com",["Les vœux : selamat, semoga","Wishes: selamat, semoga","Ucapan: selamat, semoga"],["J68","J70"]);
P("id.recit","A2","com",["Raconter une histoire","Telling a story","Bercerita"],["J69"]);
})();
