/* Curriculum presentation — no changes to lesson IDs, order, profile or assessment.
   Titles describe the existing units; target syllabus is separate and not presented as published lessons. */
(function(){
"use strict";
const units={
  201:["Faire connaissance","Getting to know people","Berkenalan"],
  202:["Décrire son entourage","Describing people and home","Mendeskripsikan keluarga dan rumah"],
  203:["Se déplacer et faire ses courses","Getting around and shopping","Bepergian dan berbelanja"],
  204:["Parler de sa routine et de ses projets","Talking about routines and plans","Menceritakan rutinitas dan rencana"],
  205:["Raconter ce qu’on a fait","Talking about what you did","Menceritakan apa yang sudah dilakukan"],
  206:["S’installer et parler de son quotidien","Settling in and talking about daily life","Menetap dan membicarakan keseharian"],
  207:["Raconter au passé et demander de l’aide","Telling stories and asking for help","Bercerita tentang masa lalu dan meminta bantuan"],
  208:["Exprimer ses projets et ses opinions","Expressing plans and opinions","Mengungkapkan rencana dan pendapat"],
  209:["Organiser un récit et communiquer","Organising a story and communicating","Menyusun cerita dan berkomunikasi"],
  210:["Se préparer au monde professionnel","Preparing for professional situations","Mempersiapkan situasi profesional"],
  101:["Saluer, se présenter et décrire","Greeting, introducing and describing","Menyapa, berkenalan, dan mendeskripsikan"],
  102:["Parler de soi et de son entourage","Talking about yourself and others","Menceritakan diri sendiri dan orang lain"],
  103:["Commander, compter et acheter","Ordering, counting and shopping","Memesan, menghitung, dan berbelanja"],
  104:["Se repérer dans le temps","Telling the time and making plans","Menyatakan waktu dan membuat rencana"],
  105:["Se déplacer et comprendre des consignes","Getting around and understanding instructions","Bepergian dan memahami petunjuk"],
  106:["Décrire ses activités avec meN-","Describing activities with meN-","Mendeskripsikan kegiatan dengan meN-"],
  107:["Préciser, comparer et exprimer un ressenti","Describing, comparing and expressing feelings","Menjelaskan, membandingkan, dan mengungkapkan perasaan"],
  108:["Parler de sa santé et des causes","Talking about health and causes","Membicarakan kesehatan dan sebab"],
  109:["Donner des consignes et demander poliment","Giving instructions and asking politely","Memberi petunjuk dan meminta dengan sopan"],
  110:["Utiliser le passif et raconter","Using the passive and telling stories","Menggunakan kalimat pasif dan bercerita"],
  111:["Gérer les imprévus","Handling unexpected situations","Menghadapi situasi tak terduga"],
  112:["Expliquer des traditions et des processus","Explaining traditions and processes","Menjelaskan tradisi dan proses"],
  113:["Comprendre les registres familiers","Understanding informal language","Memahami ragam informal"],
  114:["Débattre et rapporter des propos","Debating and reporting speech","Berdebat dan melaporkan perkataan"],
  115:["Formuler des hypothèses et des projets","Expressing hypotheses and plans","Menyatakan hipotesis dan rencana"],
  116:["Communiquer au travail","Communicating at work","Berkomunikasi di tempat kerja"],
  117:["Présenter des faits et des données","Presenting facts and data","Menyajikan fakta dan data"],
  118:["Comprendre et produire des textes de presse","Understanding and producing media texts","Memahami dan menulis teks media"],
  119:["Développer une réflexion et un essai","Developing ideas and essays","Mengembangkan gagasan dan esai"],
  120:["Argumenter et proposer des solutions","Arguing and proposing solutions","Berargumentasi dan mengusulkan solusi"],
  121:["Comprendre les expressions et la littérature","Understanding idioms and literature","Memahami ungkapan dan sastra"],
  122:["Présenter et convaincre au travail","Presenting and persuading at work","Mempresentasikan dan meyakinkan di tempat kerja"]
};
const levels={
  "pre":["Premiers repères","First steps","Dasar awal"],
  A1:["Communiquer au quotidien","Communicate in everyday life","Berkomunikasi sehari-hari"],
  A2:["Devenir plus autonome","Become more independent","Menjadi lebih mandiri"],
  B1:["Raconter, expliquer, argumenter","Narrate, explain and argue","Bercerita, menjelaskan, berargumentasi"],
  B2:["Nuancer, analyser et convaincre","Express nuance, analyse and persuade","Mengungkapkan nuansa, menganalisis, meyakinkan"]
};
const planned={
  fr:{
    pre:[["Alphabet et sons du français","Alphabet and French sounds","Alfabet dan bunyi bahasa Prancis"],["Accents, lettres muettes et liaisons","Accents, silent letters and liaison","Aksen, huruf senyap, dan liaison"],["Voyelles nasales, u/ou et r","Nasal vowels, u/ou and r","Vokal nasal, u/ou dan r"],["Formules de politesse","Polite expressions","Ungkapan sopan"],["Nombres de 0 à 20","Numbers 0 to 20","Angka 0–20"],["Épeler et comprendre une consigne","Spelling and understanding instructions","Mengeja dan memahami petunjuk"]],
    B1:[["Récits et plus-que-parfait","Narratives and pluperfect","Cerita dan plus-que-parfait"],["Souhaits et hypothèses","Wishes and hypotheses","Harapan dan hipotesis"],["Émotions et subjonctif","Emotions and subjunctive","Emosi dan subjonctif"],["Relatives, pronoms et gérondif","Relative clauses, pronouns and gerund","Klausa relatif, pronomina dan gérondif"],["Argumenter et relier ses idées","Arguing and connecting ideas","Berargumentasi dan menghubungkan gagasan"],["Médias, passif et discours rapporté","Media, passive and reported speech","Media, pasif dan ujaran tak langsung"],["Travail et registres","Work and registers","Pekerjaan dan ragam bahasa"],["Bilan B1","B1 assessment","Evaluasi B1"]],
    B2:[["Nuances et modalisation","Nuance and modality","Nuansa dan modalitas"],["Hypothèses complexes et concordance","Complex hypotheses and sequence of tenses","Hipotesis kompleks dan keselarasan kala"],["Relatives complexes et nominalisation","Complex relatives and nominalisation","Klausa relatif kompleks dan nominalisasi"],["Médias, implicite et ironie","Media, implication and irony","Media, makna tersirat dan ironi"],["Synthèses et projets professionnels","Summaries and professional projects","Sintesis dan proyek profesional"],["Bilan B2","B2 assessment","Evaluasi B2"]]
  },
  id:{
    pre:[["Alphabet et sons","Alphabet and sounds","Alfabet dan bunyi"],["Les deux sons de e","The two e sounds","Dua bunyi e"],["Ng, ny et la prononciation","Ng, ny and pronunciation","Ng, ny dan pelafalan"],["Salutations et politesse","Greetings and politeness","Salam dan kesopanan"],["Premiers nombres","First numbers","Angka dasar"],["Phrases simples et questions","Simple sentences and questions","Kalimat sederhana dan pertanyaan"]]
  }
};
/* French A1 labels describe the point or mission in the learner’s interface. */
const frA1=[
["Saluer et se présenter","Greeting and introducing yourself","Menyapa dan memperkenalkan diri"],
["Pronoms sujets et verbe être","Subject pronouns and être","Pronomina subjek dan verba être"],
["Noms, genres et articles","Nouns, gender and articles","Kata benda, gender, dan artikel"],
["Avoir et la négation","Avoir and negation","Verba avoir dan negasi"],
["Alphabet, nombres et pays","Alphabet, numbers and countries","Alfabet, angka, dan negara"],
["Mission : remplir une fiche à l’hôtel","Mission: filling in a hotel form","Misi: mengisi formulir hotel"],
["Verbes en -er au présent","Present tense of -er verbs","Verba -er dalam kala kini"],
["Adjectifs et accords","Adjectives and agreement","Kata sifat dan penyesuaian"],
["C’est ou il est ?","C’est or il est?","C’est atau il est?"],
["Poser des questions","Asking questions","Mengajukan pertanyaan"],
["Famille et maison","Family and home","Keluarga dan rumah"],
["Mission : présenter sa famille","Mission: introducing your family","Misi: memperkenalkan keluarga"],
["Aller et le futur proche","Aller and near future","Aller dan futur proche"],
["Faire et les articles partitifs","Faire and partitive articles","Faire dan artikel partitif"],
["Prépositions de lieu, à et chez","Prepositions of place, à and chez","Preposisi tempat, à dan chez"],
["Possessifs et démonstratifs","Possessives and demonstratives","Kata posesif dan penunjuk"],
["Ville, nourriture, heure et date","Town, food, time and date","Kota, makanan, waktu, dan tanggal"],
["Mission : marché et itinéraire","Mission: shopping and directions","Misi: belanja dan menanyakan arah"],
["Verbes en -ir et -re","-ir and -re verbs","Verba -ir dan -re"],
["Pouvoir, vouloir, devoir","Pouvoir, vouloir, devoir","Pouvoir, vouloir, devoir"],
["Verbes pronominaux au présent","Reflexive verbs in the present","Verba refleksif dalam kala kini"],
["Pronoms toniques et comparaison","Stressed pronouns and comparison","Pronomina tonik dan perbandingan"],
["Routine, loisirs et météo","Routine, leisure and weather","Rutinitas, hobi, dan cuaca"],
["Mission : organiser un week-end","Mission: planning a weekend","Misi: merencanakan akhir pekan"],
["Passé composé avec avoir","Passé composé with avoir","Passé composé dengan avoir"],
["Passé composé avec être","Passé composé with être","Passé composé dengan être"],
["Venir de, être en train de","Just done, doing right now","Baru saja dan sedang"],
["Mission : raconter son week-end, et bilan A1","Mission: telling about your weekend + A1 review","Misi: menceritakan akhir pekan dan evaluasi A1"]
];
/* French A2: primary label communicates the skill; scene title remains visible. */
const frA2=[
["Les négations : plus, jamais, rien, personne","Negatives: no longer, never, nothing, nobody","Negasi: plus, jamais, rien, personne"],
["Le pronom on, présenter quelqu’un","The pronoun on, introducing people","Pronomina on, memperkenalkan orang"],
["Pronominaux au passé composé","Reflexive verbs in the past","Verba refleksif dalam passé composé"],
["Les pronoms le, la, les","Direct object pronouns","Pronomina objek langsung le, la, les"],
["Les pronoms lui et leur","Indirect object pronouns","Pronomina objek tak langsung lui dan leur"],
["Comparer quantités et actions","Comparing quantities and actions","Membandingkan jumlah dan tindakan"],
["Révision : ma première semaine","Review: my first week","Ulangan: minggu pertamaku"],
["Décrire au passé, s’exclamer","Describing the past, exclaiming","Mendeskripsikan masa lalu, kalimat seru"],
["Habitudes passées ; tout, tous","Past habits; tout, tous","Kebiasaan masa lalu; tout, tous"],
["Imparfait ou passé composé","Imparfait or passé composé","Imparfait atau passé composé"],
["Conditionnel : politesse et conseils","Conditional: politeness and advice","Kondisional: sopan santun dan saran"],
["Employer le pronom y","Using the pronoun y","Menggunakan pronomina y"],
["Employer le pronom en","Using the pronoun en","Menggunakan pronomina en"],
["Révision : présenter un séjour","Review: presenting a trip","Ulangan: mempresentasikan perjalanan"],
["Parler du futur : futur simple","Talking about the future","Membicarakan masa depan"],
["Employer le superlatif","Using the superlative","Menggunakan superlatif"],
["Relier avec qui et que","Linking with qui and que","Menghubungkan dengan qui dan que"],
["Donner son avis et justifier","Giving and justifying an opinion","Memberikan dan menjelaskan pendapat"],
["Où ; verbes + à / de","Où; verbs + à / de","Où; verba + à / de"],
["Faire une réclamation ; ne… que","Making a complaint; ne… que","Menyampaikan keluhan; ne… que"],
["Révision : un message vocal","Review: a voice message","Ulangan: pesan suara"],
["Situer des actions dans le temps","Placing actions in time","Menempatkan tindakan dalam waktu"],
["Pronoms démonstratifs et possessifs","Demonstrative and possessive pronouns","Kata ganti penunjuk dan kepemilikan"],
["Structurer un récit","Structuring a story","Menyusun cerita"],
["Exprimer des sentiments et des souhaits","Expressing feelings and wishes","Mengungkapkan perasaan dan harapan"],
["Donner des consignes avec des pronoms","Giving instructions with pronouns","Memberi petunjuk dengan pronomina"],
["Écrire un e-mail formel","Writing a formal email","Menulis surel formal"],
["Révision : une lettre à la famille","Review: a letter to the family","Ulangan: surat untuk keluarga"],
["Faire des projets avec si","Making plans with si","Membuat rencana dengan si"],
["Former les adverbes en -ment","Forming -ment adverbs","Membentuk adverbia -ment"],
["Rêver et proposer au conditionnel","Dreams and suggestions with the conditional","Impian dan usulan dengan conditionnel"],
["Parler de son expérience en entretien","Talking about your experience in an interview","Membicarakan pengalaman dalam wawancara"],
["Rapporter des paroles","Reporting speech","Melaporkan perkataan"],
["Mission : l’oral du DELF A2","Mission: the DELF A2 speaking test","Misi: ujian lisan DELF A2"],
["Révision de l’unité 10 et bilan A2","Unit 10 review and A2 check","Ulangan unit 10 dan evaluasi A2"]
];
/* Two ungraded pilot production activities. Never mutate the quiz, SRS or XP. */
const missions={
 FA1:{
  task:["Tu rencontres une nouvelle personne à 9 h. Salue-la, présente-toi, demande son nom et prends congé. Fais les deux rôles à voix haute, puis écris quatre phrases.","You meet someone new at 9 am. Greet them, introduce yourself, ask their name and say goodbye. Play both roles aloud, then write four sentences.","Kamu bertemu orang baru pukul 9 pagi. Sapa, perkenalkan diri, tanyakan namanya, lalu berpamitan. Ucapkan kedua peran, kemudian tulis empat kalimat."],
  check:["Une salutation adaptée, je m’appelle, une question avec vous, une formule pour partir.","A suitable greeting, je m’appelle, a question with vous, and a goodbye.","Salam yang sesuai, je m’appelle, pertanyaan dengan vous, dan ungkapan pamit."],
  model:"Bonjour ! Je m’appelle Alex. Vous vous appelez comment ? Au revoir et bonne journée !"
 },
 J1:{
  task:["Tu arrives à Jakarta le matin. Salue une personne avec respect, dis ton nom et d’où tu viens, puis remercie-la. Dis les phrases à voix haute sans lire le dialogue.","You arrive in Jakarta in the morning. Greet someone respectfully, say your name and where you are from, then thank them. Say the sentences aloud without reading the dialogue.","Kamu tiba di Jakarta pada pagi hari. Sapa dengan sopan, sebutkan nama dan asalmu, lalu ucapkan terima kasih. Ucapkan tanpa membaca dialog."],
  check:["Utilise selamat pagi, nama saya, saya dari et terima kasih. Pas besoin du verbe « être ».","Use selamat pagi, nama saya, saya dari and terima kasih. No verb 'to be' is needed.","Gunakan selamat pagi, nama saya, saya dari, dan terima kasih. Tidak perlu kata kerja 'to be'."],
  model:"Selamat pagi, Bu. Nama saya Alex. Saya dari Prancis. Terima kasih, Bu."
 }
};
window.KBPATH={units,levels,planned,frA1,frA2,missions};
})();
