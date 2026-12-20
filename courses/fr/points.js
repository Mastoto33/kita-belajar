/* Français · référentiel des points de langue A1-A2 (format : docs/format-lecon.md §6).
   P(identifiant stable, niveau, catégorie gram|conj|lex|com, [titre fr, en, id], [leçons, la principale d'abord]). */
(function(){
const R=(window.POINTS=window.POINTS||{}).fr=[];
const P=(id,lv,cat,t,by)=>R.push({id,lv,cat,t,by});
// A1 · unité 201
P("fr.saluer","A1","com",["Saluer et prendre congé","Greeting and saying goodbye","Menyapa dan berpamitan"],["FA1"]);
P("fr.tu-vous","A1","com",["Tu ou vous","Tu or vous","Tu atau vous"],["FA1","FA2"]);
P("fr.pronoms-sujets","A1","gram",["Les pronoms sujets","Subject pronouns","Kata ganti subjek"],["FA2"]);
P("fr.etre-present","A1","conj",["Être au présent","Être in the present","Kata kerja être (kala kini)"],["FA2"]);
P("fr.genre-nom","A1","gram",["Masculin ou féminin","Masculine or feminine nouns","Kata benda maskulin dan feminin"],["FA3"]);
P("fr.articles","A1","gram",["Les articles : un, une, des, le, la, les","Articles: un, une, des, le, la, les","Artikel: un, une, des, le, la, les"],["FA3"]);
P("fr.avoir-present","A1","conj",["Avoir au présent","Avoir in the present","Kata kerja avoir (kala kini)"],["FA4"]);
P("fr.negation","A1","gram",["La négation ne… pas","Negation: ne… pas","Kalimat negatif ne… pas"],["FA4","FA21"]);
P("fr.alphabet-nombres","A1","lex",["L'alphabet et les nombres","The alphabet and numbers","Alfabet dan angka"],["FA5","FA6"]);
P("fr.pays-nationalites","A1","lex",["Pays et nationalités","Countries and nationalities","Negara dan kebangsaan"],["FA5","FA2"]);
// A1 · unité 202
P("fr.verbes-er","A1","conj",["Les verbes en -er au présent","-er verbs in the present","Kata kerja berakhiran -er (kala kini)"],["FA7"]);
P("fr.adjectifs","A1","gram",["L'adjectif : accord et place","Adjectives: agreement and position","Kata sifat: penyesuaian dan posisi"],["FA8"]);
P("fr.cest-il-est","A1","gram",["C'est ou il est","C'est or il est","C'est atau il est"],["FA9"]);
P("fr.questions","A1","gram",["Poser une question","Asking questions","Membuat kalimat tanya"],["FA10","F67"]);
P("fr.famille-maison","A1","lex",["La famille et la maison","Family and home","Keluarga dan rumah"],["FA11","FA12"]);
// A1 · unité 203
P("fr.aller-futur-proche","A1","conj",["Aller et le futur proche","Aller and the near future","Kata kerja aller dan futur proche"],["FA13"]);
P("fr.a-contracte","A1","gram",["À + article : au, à la, aux","À + article: au, à la, aux","Preposisi à + artikel: au, à la, aux"],["FA13","FA15"]);
P("fr.faire-present","A1","conj",["Faire au présent","Faire in the present","Kata kerja faire (kala kini)"],["FA14"]);
P("fr.partitifs","A1","gram",["Les articles partitifs et pas de","Partitive articles and pas de","Artikel partitif dan pas de"],["FA14"]);
P("fr.lieu","A1","gram",["Situer : prépositions de lieu, à et chez","Location: prepositions, à and chez","Preposisi tempat, à dan chez"],["FA15","FA18"]);
P("fr.possessifs-demonstratifs","A1","gram",["Possessifs et démonstratifs","Possessive and demonstrative adjectives","Kata sifat posesif dan demonstratif"],["FA16"]);
P("fr.ville-nourriture","A1","lex",["La ville, la nourriture et les quantités","Town, food and quantities","Kota, makanan, dan jumlah"],["FA17","FA18"]);
P("fr.heure-date","A1","lex",["L'heure et la date","Time and date","Jam dan tanggal"],["FA17"]);
// A1 · unité 204
P("fr.verbes-ir-re","A1","conj",["Les verbes en -ir et en -re au présent","-ir and -re verbs in the present","Kata kerja berakhiran -ir dan -re (kala kini)"],["FA19"]);
P("fr.modaux","A1","conj",["Pouvoir, vouloir, devoir","Pouvoir, vouloir, devoir","Pouvoir, vouloir, devoir (bisa, mau, harus)"],["FA20"]);
P("fr.pronominaux","A1","conj",["Les verbes pronominaux","Reflexive verbs","Kata kerja refleksif"],["FA21","F38"]);
P("fr.toniques-comparaison","A1","gram",["Pronoms toniques et comparaison","Stressed pronouns and comparison","Kata ganti penekanan dan perbandingan"],["FA22","F41"]);
P("fr.routine-loisirs-meteo","A1","lex",["La routine, les loisirs et la météo","Routine, hobbies and weather","Rutinitas, hobi, dan cuaca"],["FA23"]);
P("fr.proposer","A1","com",["Proposer, accepter, refuser","Suggesting, accepting, declining","Mengajak, menerima, menolak"],["FA24"]);
// A1 · unité 205
P("fr.passe-compose","A1","conj",["Le passé composé avec avoir","Passé composé with avoir","Passé composé dengan avoir"],["FA25","F42"]);
P("fr.passe-compose-etre","A1","conj",["Le passé composé avec être","Passé composé with être","Passé composé dengan être"],["FA26","F38","F42","F59"]);
P("fr.venir-de-en-train-de","A1","conj",["Venir de, être en train de","Recent past and actions in progress","Venir de (baru saja) dan être en train de (sedang)"],["FA27"]);
P("fr.raconter","A1","com",["Raconter dans l'ordre : d'abord, ensuite, enfin","Telling events in order: d'abord, ensuite, enfin","Bercerita berurutan: d'abord, ensuite, enfin"],["FA28"]);
// A2 · unités 206 à 210
P("fr.on","A2","gram",["Le pronom on","The pronoun on","Pronomina on"],["F37","F42"]);
P("fr.pronominaux-passe","A2","conj",["Les pronominaux au passé composé","Reflexive verbs in the passé composé","Verba refleksif dalam passé composé"],["F38","F42"]);
P("fr.comparer-quantites","A2","gram",["Comparer : plus de, autant, meilleur, mieux","Comparing: plus de, autant, meilleur, mieux","Membandingkan: plus de, autant, meilleur, mieux"],["F41","F42"]);
P("fr.pronoms-complements","A2","gram",["Les pronoms le, la, les, lui, leur","Object pronouns le, la, les, lui, leur","Kata ganti objek le, la, les, lui, leur"],["F39","F40","F42","F63"]);
P("fr.exclamation","A2","gram",["L'exclamation : quel, que, comme","Exclamations: quel, que, comme","Kalimat seru: quel, que, comme"],["F43","F49"]);
P("fr.tout","A2","gram",["Tout, toute, tous, toutes","Tout, toute, tous, toutes","Tout, toute, tous, toutes"],["F44","F49"]);
P("fr.imparfait","A2","conj",["L'imparfait","The imparfait","Imparfait"],["F43","F44"]);
P("fr.imparfait-passe-compose","A2","conj",["Imparfait ou passé composé","Imparfait or passé composé","Imparfait atau passé composé"],["F45","F49","F59"]);
P("fr.conditionnel","A2","conj",["Le conditionnel : politesse, conseil, souhait","The conditional: politeness, advice, wishes","Kondisional: sopan santun, saran, harapan"],["F46","F66"]);
P("fr.y-en","A2","gram",["Les pronoms y et en","The pronouns y and en","Kata ganti y dan en"],["F47","F48","F49"]);
P("fr.futur-simple","A2","conj",["Le futur simple","The futur simple","Futur simple"],["F50","F56"]);
P("fr.superlatif","A2","gram",["Le superlatif","The superlative","Superlatif"],["F51","F56"]);
P("fr.relatifs","A2","gram",["Les relatifs qui, que, où","Relative pronouns qui, que, où","Kata ganti relatif qui, que, où"],["F52","F54","F56"]);
P("fr.negations","A2","gram",["Ne… plus, jamais, rien, personne, que","Ne… plus, jamais, rien, personne, que","Negasi ne… plus, jamais, rien, personne, que"],["F36","F55","F56"]);
P("fr.opinion","A2","com",["Donner son opinion","Giving your opinion","Menyampaikan pendapat"],["F53"]);
P("fr.cause-consequence","A2","gram",["Cause et conséquence : parce que, comme, donc","Cause and consequence: parce que, comme, donc","Sebab dan akibat: parce que, comme, donc"],["F53","F56"]);
P("fr.mise-en-relief","A2","gram",["C'est… qui, c'est… que","Highlighting: c'est… qui, c'est… que","Penegasan: c'est… qui, c'est… que"],["F52"]);
P("fr.verbes-prepositions","A2","gram",["Verbes + à / de + infinitif","Verbs + à / de + infinitive","Verba + à / de + infinitif"],["F54","F56"]);
P("fr.reclamer-ecrire","A2","com",["Écrire un message formel, faire une réclamation","Formal writing and complaints","Menulis pesan resmi dan menyampaikan keluhan"],["F62","F55","F63"]);
P("fr.temps-duree","A2","gram",["Il y a, depuis, pendant, dans","Il y a, depuis, pendant, dans","Il y a, depuis, pendant, dans (penanda waktu)"],["F57","F59","F63"]);
P("fr.pronoms-demonstratifs-possessifs","A2","gram",["Celui, celle et le mien","Celui, celle and le mien","Celui, celle, dan le mien"],["F58","F63"]);
P("fr.recit","A2","com",["Raconter au passé","Telling a story in the past","Bercerita tentang masa lalu"],["F59","F63"]);
P("fr.sentiments","A2","com",["Exprimer ses sentiments","Expressing feelings","Mengungkapkan perasaan"],["F60","F63"]);
P("fr.imperatif","A2","gram",["L'impératif et les pronoms","The imperative with pronouns","Kalimat perintah dan kata ganti"],["FA15","F61","F63"]);
P("fr.hypothese","A2","gram",["Si + présent, futur","Si + present, future","Si + kala kini, kala akan datang"],["F64"]);
P("fr.adverbes","A2","gram",["Les adverbes en -ment","Adverbs in -ment","Kata keterangan berakhiran -ment"],["F65","F70"]);
P("fr.sante","A2","lex",["La santé et la pharmacie","Health and the pharmacy","Kesehatan dan apotek"],["F46"]);
P("fr.travail","A2","lex",["Le travail et l'entretien","Work and job interviews","Pekerjaan dan wawancara kerja"],["F67","F37"]);
P("fr.discours-indirect","A2","gram",["Rapporter des paroles","Reported speech","Kalimat tidak langsung"],["F68","F70"]);
P("fr.delf-a2","A2","com",["Préparer le DELF A2","Preparing the DELF A2","Persiapan DELF A2"],["F69","F70"]);
})();
