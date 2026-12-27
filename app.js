/* Kita Belajar — moteur de l'application.
   Deux parcours (indonésien pour francophones, français pour anglophones) qui partagent le même moteur :
   leçons en 8 étapes, récaps et tests, révision espacée du vocabulaire, carnet d'erreurs, suivi quotidien,
   statistiques, badges, profils multiples, sauvegarde locale et synchronisation optionnelle (Supabase). */
(function(){
"use strict";

/* =====================================================================
   1. Parcours
   ===================================================================== */

const COURSES={
  id:{code:"id",flag:"🇮🇩",name:"Bahasa Indonesia",ui:"fr",lang:"id-ID",voiceRe:/^(id|in)([-_]|$)/i,bank:true,theme:"#B8262B",
    pitch:{dewi:1.2,sari:1.08,ratna:1.12,lucas:0.85,raka:0.95,made:0.9,other:1},
    files:["courses/id/dist/index.js","courses/id/placement.js","courses/id/points.js"],lazy:"courses/id/dist/u",
    levels:[
      {key:"ja1",name:"Jalan Bahasa · A1",sub:"Pemula · Débutant · BIPA 1",units:[101,102,103,104,105],jalan:true,desc:"Une leçon courte par jour, une révision tous les 7 jours. De zéro à tes premières vraies conversations, de l'aéroport de Jakarta jusqu'à Yogyakarta."},
      {key:"ja2",name:"Jalan Bahasa · A2",sub:"Dasar · Élémentaire · BIPA 2",units:[106,107,108,109,110],jalan:true,desc:"Les affixes au cœur de la langue (meN-, -kan, -i, ke-an, ter-, le passif), la santé, les sentiments, les vœux et le récit. De Yogyakarta au Bromo, à Surabaya et à Bali."},
      {key:"ja3",name:"Jalan Bahasa · B1",sub:"Madya · Intermédiaire · BIPA 3",units:[111,112,113,114,115,116],jalan:true,desc:"Raconter, argumenter, faire des hypothèses et passer du registre familier au formel. De Lombok à Kalimantan, jusqu'à l'ouverture de l'agence de Lucas à Jakarta, avec un examen blanc final."},
      {key:"ja4",name:"Jalan Bahasa · B2",sub:"Lanjut · Avancé · BIPA 4",units:[117,118,119,120,121,122],jalan:true,desc:"Observer, analyser et rendre compte : rapports, données, presse, idées abstraites et débat argumenté. L'agence Teman Jalan grandit, de l'Aceh à la Papouasie, jusqu'à l'examen blanc B2."}],
    units:[
      {n:101,label:"Minggu 1",name:"Tiba di Jakarta",sub:"Leçons 1 à 7 · saluer, se présenter, ini et itu",color:"#B8262B"},
      {n:102,label:"Minggu 2",name:"Di kos Bu Sari",sub:"Leçons 8 à 14 · pronoms, famille, métier, nombres",color:"#2F6B4F"},
      {n:103,label:"Minggu 3",name:"Pasar dan warung",sub:"Leçons 15 à 21 · compter, commander, marchander",color:"#9A3A12"},
      {n:104,label:"Minggu 4",name:"Bandung",sub:"Leçons 22 à 28 · l'heure, les dates, le train",color:"#1F3A5F"},
      {n:105,label:"Minggu 5",name:"Yogyakarta",sub:"Leçons 29 à 35 · chemin, consignes, maison",color:"#7B4FA6"},
      {n:106,label:"Minggu 6",name:"Kembali ke Jogja",sub:"Leçons 25 à 31 · le préfixe meN-, la fréquence",color:"#8C5A2B"},
      {n:107,label:"Minggu 7",name:"Bromo dan Ijen",sub:"Leçons 32 à 38 · meN- (suite), comparer, redoubler",color:"#4A5A6A"},
      {n:108,label:"Minggu 8",name:"Surabaya dan Madura",sub:"Leçons 39 à 45 · santé, ke-an, e-mail formel",color:"#1E6E6E"},
      {n:109,label:"Minggu 9",name:"Ubud",sub:"Leçons 46 à 52 · consignes, -kan et -i, ressentis",color:"#5E7D2F"},
      {n:110,label:"Minggu 10",name:"Pantai dan upacara",sub:"Leçons 53 à 59 · passif, ter-, vœux, récit",color:"#B5651D"},
      {n:111,label:"Minggu 11",name:"Lombok dan Flores",sub:"Leçons 71 à 77 · imprévus, memper-, -kan et -i",color:"#0E7C86"},
      {n:112,label:"Minggu 12",name:"Sulawesi Selatan",sub:"Leçons 78 à 84 · traditions, relatives, agar, meskipun",color:"#7A4E2D"},
      {n:113,label:"Minggu 13",name:"Jakarta, bahasa gaul",sub:"Leçons 85 à 91 · langue des jeunes, particules, registres",color:"#B8262B"},
      {n:114,label:"Minggu 14",name:"Sumatra",sub:"Leçons 92 à 98 · avis, débat, discours rapporté",color:"#2F6B4F"},
      {n:115,label:"Minggu 15",name:"Kalimantan",sub:"Leçons 99 à 105 · hypothèses, regrets, pe-/per-, saling",color:"#3D5A2A"},
      {n:116,label:"Minggu 16",name:"Kantor baru",sub:"Leçons 106 à 112 · registre formel, discours, examen B1",color:"#1F3A5F"},
      {n:117,label:"Minggu 17",name:"Aceh",sub:"Leçons 113 à 119 · rapport, processus, données, entretien",color:"#2F6B4F"},
      {n:118,label:"Minggu 18",name:"Palembang dan Belitung",sub:"Leçons 120 à 126 · presse, citations, rumeurs, communiqué",color:"#9A3A12"},
      {n:119,label:"Minggu 19",name:"Maluku",sub:"Leçons 127 à 133 · histoire, idées abstraites, cohésion, essai",color:"#7A4E2D"},
      {n:120,label:"Minggu 20",name:"Papua",sub:"Leçons 134 à 140 · environnement, causes, débat, requête",color:"#0E7C86"},
      {n:121,label:"Minggu 21",name:"Tanah Pasundan",sub:"Leçons 141 à 147 · proverbes, expressions, pantun, littérature",color:"#5E7D2F"},
      {n:122,label:"Minggu 22",name:"Jakarta, agen berkembang",sub:"Leçons 148 à 154 · monde professionnel, tribune, examen B2",color:"#1F3A5F"}]},
  fr:{code:"fr",flag:"🇫🇷",name:"Français",ui:"en",lang:"fr-FR",voiceRe:/^fr([-_]|$)/i,bank:false,jalan:true,theme:"#2B4A9B",
    pitch:{ayu:1.2,lea:1.1,antoine:0.85,hugo:0.92,girard:1.0,moreau:0.88,other:1},
    /* « En route » : leçons courtes façon Assimil (courses/fr/route-wNN.js -> courses/fr/dist, scripts/build-lessons.mjs).
       Un seul parcours A1 → A2 (unités 201 à 210). L'ancien « Atelier » (leçons 1.1 à 2.4) est retiré : son contenu est repris dans les leçons (route-extra.js). */
    files:["courses/fr/dist/index.js","courses/fr/points.js"],lazy:"courses/fr/dist/u",
    /* V2 : ce que l'élève va apprendre, affiché en tête de « Mon parcours » (niveau A1 au format « par point de langue ») */
    goals:{A1:{t:"A1 · Les bases du français",tL:["A1 · Les bases du français","A1 · French basics","A1 · Dasar-dasar bahasa Prancis"],goals:[["Saluer, me présenter et présenter quelqu'un (tu ou vous)","Greet people, introduce myself and others (tu or vous)","Menyapa, memperkenalkan diri, dan memperkenalkan orang lain (tu atau vous)"],["Parler de ma famille, de mon logement et de mes goûts","Talk about my family, my home and what I like","Bercerita tentang keluarga, tempat tinggal, dan kesukaan saya"],["Compter, donner l'heure et la date","Count, tell the time and the date","Menghitung, menyebutkan jam, dan menyebutkan tanggal"],["Acheter à manger et demander mon chemin","Buy food and ask for directions","Membeli makanan dan menanyakan arah"],["Raconter ma journée et proposer une sortie","Describe my day and suggest an outing","Menceritakan hari saya dan mengajak orang pergi"],["Raconter ce que j'ai fait et ce que je viens de faire","Say what I did and what I have just done","Menceritakan apa yang sudah dan baru saja saya lakukan"],["Comprendre un message simple et remplir une fiche","Understand a simple message and fill in a form","Memahami pesan sederhana dan mengisi formulir"]]}},
    levels:[
      {key:"fa",name:"En route · A1",sub:"Beginner",frSub:"Débutant",idSub:"Pemula",units:[201,202,203,204,205],jalan:true,desc:"One language point per lesson, like a school textbook: the goal, the rule with a table and examples, guided exercises, a short story, a mission, then a check. From your first « Bonjour » to telling the story of your weekend.",idDesc:"Satu pokok bahasa per pelajaran, seperti buku pelajaran: tujuan, aturan dengan tabel dan contoh, latihan terbimbing, cerita singkat, misi, lalu evaluasi. Dari « Bonjour » pertama sampai menceritakan akhir pekan.",frDesc:"Un point de langue par leçon, comme dans un manuel : l'objectif, la règle avec un tableau et des exemples, des exercices guidés, une petite histoire, une mission, puis un bilan. Du premier « Bonjour » au récit de son week-end."},
      {key:"fa2",name:"En route · A2",sub:"Elementary",frSub:"Élémentaire",idSub:"Dasar",units:[206,207,208,209,210],jalan:true,desc:"Talk about the past, compare, give your opinion and handle everyday situations, from Lyon to Bordeaux. Each lesson: the rule first, then a dialogue that uses it, exercises and a challenge.",idDesc:"Bercerita tentang masa lalu, membandingkan, menyampaikan pendapat, dan menghadapi situasi sehari-hari, dari Lyon sampai Bordeaux. Setiap pelajaran: aturan dulu, lalu dialog yang memakainya, latihan, dan tantangan.",frDesc:"Raconter au passé, comparer, donner son avis et se débrouiller au quotidien, de Lyon à Bordeaux. Chaque leçon : d'abord la règle, puis un dialogue qui l'utilise, des exercices et un défi."}],
    units:[
      {n:201,label:"A1 · Unité 1",name:"Paris, l'arrivée",sub:"Greetings, subject pronouns and être, nouns and articles, avoir and negation, numbers",frSub:"Saluer, pronoms et être, noms et articles, avoir et négation, nombres",idSub:"Salam, kata ganti subjek dan être, kata benda dan artikel, avoir dan kalimat negatif, angka",color:"#2B4A9B"},
      {n:202,label:"A1 · Unité 2",name:"Paris, la colocation",sub:"-er verbs, adjectives, c'est / il est, questions, family and home",frSub:"Verbes en -er, adjectifs, c'est / il est, questions, famille et maison",idSub:"Kata kerja -er, kata sifat, c'est / il est, kalimat tanya, keluarga dan rumah",color:"#1F6E5A"},
      {n:203,label:"A1 · Unité 3",name:"Paris, le quartier",sub:"Aller and the near future, faire and partitives, places, possessives, the city and food",frSub:"Aller et futur proche, faire et partitifs, lieux, possessifs, la ville et la nourriture",idSub:"Aller dan futur proche, faire dan partitif, tempat, kata ganti milik dan penunjuk, kota dan makanan",color:"#B5651D"},
      {n:204,label:"A1 · Unité 4",name:"Normandie",sub:"-ir and -re verbs, pouvoir / vouloir / devoir, reflexive verbs, comparing, daily routine",frSub:"Verbes en -ir et -re, pouvoir, vouloir, devoir, pronominaux, comparer, la routine",idSub:"Kata kerja -ir dan -re, pouvoir / vouloir / devoir, kata kerja refleksif, perbandingan, rutinitas",color:"#3E6E8E"},
      {n:205,label:"A1 · Unité 5",name:"Paris, le retour",sub:"Passé composé with avoir and être, venir de, être en train de, telling your weekend",frSub:"Passé composé avec avoir et être, venir de, être en train de, raconter son week-end",idSub:"Passé composé dengan avoir dan être, venir de, être en train de, menceritakan akhir pekan",color:"#5A4E8C"},
      {n:206,label:"A2 · Unité 6",name:"Lyon",sub:"Lessons 29 to 35 · negatives, on, reflexive verbs in the past, le / la / les, lui / leur, comparing",frSub:"Leçons 29 à 35 · négations, on, pronominaux au passé, le / la / les, lui / leur, comparer",idSub:"Pelajaran 29–35 · negasi, on, verba refleksif di masa lampau, le / la / les, lui / leur, perbandingan",color:"#9B2B3A"},
      {n:207,label:"A2 · Unité 7",name:"Les Alpes",sub:"Lessons 36 to 42 · imparfait, exclamations, tout, imparfait or passé composé, conditional, y and en",frSub:"Leçons 36 à 42 · imparfait, exclamation, tout, imparfait ou passé composé, conditionnel, y et en",idSub:"Pelajaran 36–42 · imparfait, kalimat seru, tout, imparfait atau passé composé, kondisional, y dan en",color:"#2F6F8F"},
      {n:208,label:"A2 · Unité 8",name:"Marseille",sub:"Lessons 43 to 49 · future, superlative, qui / que / où, opinions and causes, verbs + à / de, complaints",frSub:"Leçons 43 à 49 · futur, superlatif, qui / que / où, avis et cause, verbes + à / de, réclamation",idSub:"Pelajaran 43–49 · futur, superlatif, qui / que / où, pendapat dan sebab, verba + à / de, keluhan",color:"#1F7A8C"},
      {n:209,label:"A2 · Unité 9",name:"La Provence",sub:"Lessons 50 to 56 · time words, celui / le mien, telling a story, feelings, instructions, formal e-mail",frSub:"Leçons 50 à 56 · repères de temps, celui / le mien, récit, sentiments, consignes, e-mail formel",idSub:"Pelajaran 50–56 · keterangan waktu, celui / le mien, bercerita, perasaan, petunjuk, e-mail resmi",color:"#7A5AA6"},
      {n:210,label:"A2 · Unité 10",name:"Bordeaux",sub:"Lessons 57 to 63 · si + future, -ment adverbs, conditional, job interview, reported speech, DELF A2 speaking",frSub:"Leçons 57 à 63 · si + futur, adverbes en -ment, conditionnel, entretien, discours rapporté, oral du DELF A2",idSub:"Pelajaran 57–63 · si + futur, adverbia, kondisional, wawancara kerja, kalimat tidak langsung, DELF A2",color:"#7B2D45"}]}
};

/* =====================================================================
   2. Textes de l'interface (FR pour le parcours indonésien, EN pour le parcours français)
   Les boutons restent dans la langue apprise : c'est du vocabulaire en plus.
   ===================================================================== */
const I18N={
 fr:{
  tabs:[["🏠","Beranda"],["📖","Belajar"],["🗺️","Jelajah"],["","Budaya"],["👤","Saya"]],
  tabsBase:[["🏠","Beranda"],["🗺️","Jalur"],["🔁","Ulang"],["📈","Kemajuan"],["👤","Saya"]],
  steps:[["🎯","Mulai"],["🎧","Dengar"],["📖","Baca"],["🧺","Kosakata"],["🧠","Aturan"],["✏️","Latihan"],["🎮","Kuis"],["🏁","Selesai"]],
  prev:"← Kembali",next:"Lanjut →",finish:"Selesai ✓",backPath:"← Jalur",
  hi:n=>"Halo, "+n+" !",hiSub:"Selamat belajar 🌺",
  lessonWord:"Pelajaran",today:"Hari ini, saya belajar… · Aujourd'hui, tu apprends à…",warm:"🔥 Pemanasan · Échauffement",
  listenEb:"🎧 Dengar · Écouter",listenH:"Écoute d'abord, lis ensuite",
  listenHelp:"Appuie sur <b>▶ Dengar</b> et écoute <b>deux fois</b>. Le texte est caché pour faire travailler l'oreille. Réponds ensuite aux questions.",
  slow:on=>"🐢 Audio lent : "+(on?"OUI":"non"),play:"▶ Dengar",show:"👀 Voir le texte",hide:"🙈 Cacher le texte",transl:"🇫🇷 Français",questions:"❓ Pertanyaan",
  readEb:"📖 Baca · Lire",readHelp:"Lis seul. Ne traduis pas chaque mot : devine avec le contexte !",hearText:"Dengar teksnya",tf:"Benar atau salah? · Vrai ou faux ?",
  wordsEb:"🧺 Kosakata · Vocabulaire",wordsH:n=>n+" mots à connaître",tapListen:"Touche pour écouter.",flashH:"Kartu · Flashcards",
  flashHelp:"Touche la carte pour voir le sens. Coche les mots que tu connais : ils partent dans tes révisions.",tapFlip:"touche pour retourner",w3:"",
  know:"✓ Sudah hafal",again:"↺ À revoir",known:"connus",hear:"Dengar",
  ruleEb:"🧠 Aturan · Grammaire",yourTurn:"🎯 Giliranmu · À toi",pron:"👄 Pelafalan · Prononciation",
  practEb:"✏️ Latihan · Pratique",fillH:"Lengkapi kalimat",fillHelp:"Touche un mot pour le placer. Touche un trou pour le vider.",check:"Periksa",restart:"Recommencer",
  perfect:"✅ Sempurna!",misplaced:"❌ Les mots en rouge sont mal placés. Touche-les et réessaie.",speakH:"🗣️ Berbicara · Parler",writeH:"✍️ Menulis · Écrire",
  quizEb:"🎮 Kuis kecil",nq:n=>n+" pertanyaan",firstTry:"Score du premier coup",quizTop:"🏆 Sempurna!",quizGood:"👏 Bagus sekali!",quizLow:"💪 Revois les mots et reviens demain.",cultIco:"🌺",
  endEb:"🏁 Selesai · Bravo",lessonDone:id=>"Pelajaran "+id+" selesai!",rightFirst:"justes du premier coup",cando:"✅ Saya bisa… · Je sais…",hw:"🏠 PR · Devoirs",
  nextItem:"Suite : ",redo:"↺ Refaire cette leçon",right:"✅ Betul! ",wrong:"❌ Belum tepat. Essaie encore !",lessonDoneToast:"🎉 Pelajaran selesai! +30 XP",
  noAudio:"Pas de voix indonésienne sur cet appareil. Lis à voix haute 😉",
  /* tableau de bord */
  dayGoal:"Objectif du jour",xpToday:(x,g)=>x+" / "+g+" XP aujourd'hui",goalDone:"Objectif atteint, bravo ! 🎉",goalLeft:n=>"Encore "+n+" XP pour l'atteindre.",
  streak:"jours de suite",streak1:"jour de suite",level:"Niveau",words:"mots appris",
  todo:"À faire aujourd'hui",cont:"Continuer",start:"Commencer",startFirst:"Commence par la première leçon",
  revDue:n=>n+" mot"+(n>1?"s":"")+" à réviser",revNone:"Aucun mot à réviser",revNoneSub:"Reviens demain, ou entraîne-toi librement.",
  mistN:n=>n+" erreur"+(n>1?"s":"")+" à corriger",mistSub:"Les questions ratées reviennent ici jusqu'à ce que tu les réussisses.",
  revSub:"Révision espacée : chaque mot revient juste avant que tu l'oublies.",
  week:"Ta semaine",allDone:"Tout est fait pour aujourd'hui. Sampai besok ! 👋",
  install:"📲 Installer l'appli sur ce téléphone",installSub:"Elle s'ouvrira en plein écran et marchera sans réseau.",
  iosInstall:"Sur iPhone : touche <b>Partager</b> puis <b>Sur l'écran d'accueil</b>.",
  /* parcours */
  pathTitle:"Ton parcours",pathIntro:"Tout est ouvert : commence où tu veux. Compte environ 30 minutes par leçon.",
  lessonsDone:"leçons",doneLbl:"✓ Selesai",masterLbl:"★ Dikuasai",goLbl:"Mulai →",contLbl:"Lanjut →",soon:"bientôt",
  /* révision */
  revTitle:"Révision du vocabulaire",revIntro:"Les mots de tes leçons reviennent à intervalles de plus en plus longs : 1 jour, 2, 4, 8, 16, 32 jours… Un mot raté repart au début.",
  revStart:n=>"▶ Réviser "+n+" mot"+(n>1?"s":""),freeStart:"🎲 Entraînement libre (10 mots)",revEmpty:"Ouvre une leçon et passe par l'étape 🧺 Kosakata : ses mots arriveront ici.",
  qMeaning:"Que veut dire ce mot ?",qWord:"Comment dit-on en indonésien ?",qEar:"Écoute. Que veut dire ce mot ?",
  revDoneH:"Selesai! Révision terminée",revDoneP:(a,b)=>a+" / "+b+" bonnes réponses",backHome:"← Beranda",nextQ:"Lanjut →",
  mistTitle:"Carnet d'erreurs",mistIntro:"Chaque question ratée dans une leçon ou un test arrive ici. Réussis-la une fois pour la retirer du carnet.",
  mistStart:n=>"▶ Corriger "+Math.min(n,10)+" erreur"+(n>1?"s":""),mistEmpty:"Aucune erreur en attente. Sempurna! 🏆",answer:"Réponse : ",reviewLesson:"↻ Revoir la leçon ",
  boxes:["Nouveaux","En cours","Bien ancrés","Maîtrisés"],
  /* stats */
  statsTitle:"Ta progression",total:"XP au total",best:"Meilleure série",time:"Temps d'étude",acc:"Réussite",
  heat:"Ton mois",last7:"Les 7 derniers jours",vocab:"Ton vocabulaire",unitsProg:"Unités",tests:"Tests",badges:"Badges",
  min:"min",h:"h",none:"Pas encore passé",days:["L","M","M","J","V","S","D"],
  /* réglages */
  meTitle:"Mon profil",name:"Prénom",goal:"Objectif quotidien",goals:[["🌱 Tranquille",20],["🙂 Régulier",40],["💪 Sérieux",70],["🔥 Intense",100]],
  audio:"Audio",slowLbl:"Audio lent",voiceOk:v=>"Voix trouvée : "+v,voiceKo:"Aucune voix indonésienne installée. Sur Android : Paramètres › Synthèse vocale › ajouter l'indonésien. Sur iPhone : Réglages › Accessibilité › Contenu énoncé › Voix.",test:"🔊 Tester",
  theme:"Apparence",themes:[["auto","Auto"],["light","Clair"],["dark","Sombre"]],
  profiles:"Profils sur cet appareil",addProf:"+ Ajouter un profil",switchTo:"Utiliser",current:"actif",del:"Supprimer",delConfirm:"Touche encore pour supprimer",
  account:"Compte et synchronisation",accountOff:"La synchronisation n'est pas encore configurée (voir SETUP.md). Ta progression est gardée sur cet appareil : pense à l'exporter de temps en temps.",
  email:"Ton e-mail",sendLink:"Recevoir le lien de connexion",linkSent:"Lien envoyé ! Ouvre-le sur cet appareil.",logged:e=>"Connecté : "+e,logout:"Se déconnecter",synced:"☁ Synchronisé",syncErr:"⚠ Synchro impossible pour l'instant",
  backup:"Sauvegarde",exp:"⬇ Exporter ma progression",imp:"⬆ Importer une sauvegarde",impOk:"Sauvegarde importée ✓",impKo:"Fichier non reconnu.",
  reset:"Réinitialiser la progression de ce profil",resetConfirm:"Touche encore pour tout effacer",resetDone:"Progression effacée.",
  about:"Kita Belajar · appli libre, sans publicité. Leçons tirées des cours BIPA A1 et A2.",
  chH:"💪 Tantangan · Défi",chHelp:"Plus exigeant : reconstruis la phrase en indonésien, puis écris les mots de mémoire.",buildQ:"Traduis en remettant les mots dans l'ordre :",typeQ:"Écris en indonésien :",
  chOk:"✓ Betul!",chKo:"Pas encore. La bonne réponse : ",chDone:n=>"Défi : "+n+" réussi(s)",clear:"Effacer",
  question:"Question",cont2:"Lanjut",okShort:"Betul!",tryAgain:"Pas tout à fait : essaie une autre réponse.",accent:"Attention à l'accent : ",pairs:"Touche un élément à gauche, puis son partenaire à droite.",listenQ:"Écoute, puis réponds.",bilanFinish:"Réponds à toutes les questions pour terminer le bilan.",bilanRetry:"Il faut 70 % de bonnes réponses : refais le bilan.",bilanByComp:"Par compétence",bilanByPt:"Par point de langue",bilanWeak:"Les points sous 70 % reviennent dans Réviser > Mes erreurs.",bilanIntro:"Présentation",bilanQs:"Questions",bilanLevel:"Bilan de niveau",bilanUnit:"Bilan d'unité",bilanHelp:"{n} questions, sans aide. Il faut {k} bonnes réponses du premier coup (70 %).",bilanOk:"Bilan réussi. Appuie sur Terminer.",bilanKo:"Pas encore : revois les points en rouge, puis refais le bilan.",bilanAgain:"Refaire le bilan",firstTryShort:"juste(s) du premier coup",seeAnswers:"Revoir les réponses",hideAnswers:"Masquer les réponses",
  sumXp:"XP gagnés",sumAcc:"du premier coup",sumTime:"de travail",sumWords:"mots en révision",step:"Étape",
  here:"Tu es ici",fx:"Sons et vibrations",typeIt:"Écris le mot en indonésien",typeHint:"Les accents et majuscules ne comptent pas.",checkIt:"Periksa",almost:"Presque ! Attention à l'orthographe : ",countOk:"J'avais juste",
  keys:"Astuce clavier : 1 à 4 pour répondre, Entrée pour continuer."
 },
 en:{
  tabs:[["🏠","Home"],["🗺️","Path"],["🔁","Review"],["📈","Progress"],["👤","Me"]],
  steps:[["🎯","Start"],["🎧","Listen"],["📖","Read"],["🧺","Words"],["🧠","Grammar"],["✏️","Practice"],["🎮","Quiz"],["🏁","Finish"]],
  prev:"← Back",next:"Next →",finish:"Finish ✓",backPath:"← Path",
  hi:n=>"Bonjour "+n+" !",hiSub:"Bon courage 🥐",
  lessonWord:"Lesson",today:"Today, you learn to…",warm:"🔥 Warm-up",
  listenEb:"🎧 Écouter · Listen",listenH:"Listen first, read after",
  listenHelp:"Press <b>▶ Écouter</b> and listen <b>twice</b>. The text is hidden so your ears do the work. Then answer the questions.",
  slow:on=>"🐢 Slow audio: "+(on?"ON":"off"),play:"▶ Écouter",show:"👀 Show text",hide:"🙈 Hide text",transl:"🇬🇧 English",questions:"❓ Questions",
  readEb:"📖 Lire · Read",readHelp:"Read alone. Don't translate every word: guess from the context!",hearText:"Écouter le texte",tf:"Vrai ou faux ? · True or false?",
  wordsEb:"🧺 Mots · Words",wordsH:n=>n+" words to know",tapListen:"Tap to listen.",flashH:"Flashcards",
  flashHelp:"Tap the card to see the meaning. Mark the words you know: they go into your reviews.",tapFlip:"tap to flip",w3:"sounds like ",
  know:"✓ I know it",again:"↺ Review again",known:"known",hear:"Écouter",
  ruleEb:"🧠 Règle · Grammar",yourTurn:"🎯 Your turn",pron:"👄 Pronunciation",
  practEb:"✏️ Pratique · Practice",fillH:"Fill the gaps",fillHelp:"Tap a word to place it. Tap a gap to empty it.",check:"Check",restart:"Start again",
  perfect:"✅ Parfait !",misplaced:"❌ The red words are in the wrong place. Tap them and try again.",speakH:"🗣️ Speak",writeH:"✍️ Write",
  quizEb:"🎮 Mini-quiz",nq:n=>n+" questions",firstTry:"First-try score",quizTop:"🏆 Parfait !",quizGood:"👏 Très bien !",quizLow:"💪 Review the words and come back tomorrow.",cultIco:"🥐",
  endEb:"🏁 Well done",lessonDone:id=>"Lesson "+id+" complete!",rightFirst:"right on the first try",cando:"✅ Je sais… · I can…",hw:"🏠 Homework",
  nextItem:"Next: ",redo:"↺ Redo this lesson",right:"✅ Bravo ! ",wrong:"❌ Not quite. Try again!",lessonDoneToast:"🎉 Lesson complete! +30 XP",
  noAudio:"No French voice on this device. Read it out loud 😉",
  dayGoal:"Today's goal",xpToday:(x,g)=>x+" / "+g+" XP today",goalDone:"Goal reached, bravo ! 🎉",goalLeft:n=>n+" XP to go.",
  streak:"days in a row",streak1:"day in a row",level:"Level",words:"words learned",
  todo:"For today",cont:"Continue",start:"Start",startFirst:"Start with the first lesson",
  revDue:n=>n+" word"+(n>1?"s":"")+" to review",revNone:"No words to review",revNoneSub:"Come back tomorrow, or practise freely.",
  mistN:n=>n+" mistake"+(n>1?"s":"")+" to fix",mistSub:"Questions you missed come back here until you get them right.",
  revSub:"Spaced review: each word comes back just before you forget it.",
  week:"Your week",allDone:"All done for today. À demain ! 👋",
  install:"📲 Install the app on this phone",installSub:"It opens full screen and works offline.",
  iosInstall:"On iPhone/iPad: tap <b>Share</b>, then <b>Add to Home Screen</b>.",
  pathTitle:"Your path",pathIntro:"Everything is open, nothing is locked. One lesson takes 20 to 30 minutes.",
  lessonsDone:"lessons",doneLbl:"✓ Done",masterLbl:"★ Mastered",goLbl:"Start →",contLbl:"Continue →",soon:"coming soon",
  revTitle:"Vocabulary review",revIntro:"Words from your lessons come back at longer and longer intervals: 1 day, 2, 4, 8, 16, 32 days… A missed word starts again.",
  revStart:n=>"▶ Review "+n+" word"+(n>1?"s":""),freeStart:"🎲 Free practice (10 words)",revEmpty:"Open a lesson: its words will arrive here as you go through it.",
  qMeaning:"What does this word mean?",qWord:"How do you say it in French?",qEar:"Listen. What does it mean?",
  revDoneH:"Done! Review complete",revDoneP:(a,b)=>a+" / "+b+" right answers",backHome:"← Home",nextQ:"Next →",
  mistTitle:"Mistake notebook",mistIntro:"Every question you miss in a lesson or a test lands here. Get it right once to remove it.",
  mistStart:n=>"▶ Fix "+Math.min(n,10)+" mistake"+(n>1?"s":""),mistEmpty:"No mistakes waiting. Parfait ! 🏆",answer:"Answer: ",reviewLesson:"↻ Review lesson ",
  boxes:["New","Learning","Solid","Mastered"],
  statsTitle:"Your progress",total:"total XP",best:"Best streak",time:"Study time",acc:"Accuracy",
  heat:"Your month",last7:"Last 7 days",vocab:"Your vocabulary",unitsProg:"Units",tests:"Tests",badges:"Badges",
  min:"min",h:"h",none:"Not taken yet",days:["M","T","W","T","F","S","S"],
  meTitle:"My profile",name:"First name",goal:"Daily goal",goals:[["🌱 Easy",20],["🙂 Regular",40],["💪 Serious",70],["🔥 Intense",100]],
  audio:"Audio",slowLbl:"Slow audio",voiceOk:v=>"Voice found: "+v,voiceKo:"No French voice installed. Android: Settings › Text-to-speech › add French. iPhone/iPad: Settings › Accessibility › Spoken Content › Voices.",test:"🔊 Test",
  theme:"Appearance",themes:[["auto","Auto"],["light","Light"],["dark","Dark"]],
  profiles:"Profiles on this device",addProf:"+ Add a profile",switchTo:"Use",current:"active",del:"Delete",delConfirm:"Tap again to delete",
  account:"Account and sync",accountOff:"Sync is not set up yet (see SETUP.md). Your progress is kept on this device: export it from time to time.",
  email:"Your e-mail",sendLink:"Get a sign-in link",linkSent:"Link sent! Open it on this device.",logged:e=>"Signed in: "+e,logout:"Sign out",synced:"☁ Synced",syncErr:"⚠ Sync not possible right now",
  backup:"Backup",exp:"⬇ Export my progress",imp:"⬆ Import a backup",impOk:"Backup imported ✓",impKo:"File not recognised.",
  reset:"Reset this profile's progress",resetConfirm:"Tap again to erase everything",resetDone:"Progress erased.",
  about:"Kita Belajar · free app, no ads. French A1 course made with love.",
  chH:"💪 Challenge",chHelp:"Harder: rebuild the sentence in French, then type the words from memory.",buildQ:"Translate by putting the words in order:",typeQ:"Write in French:",
  chOk:"✓ Bravo !",chKo:"Not yet. The right answer: ",chDone:n=>"Challenge: "+n+" right",clear:"Clear",
  question:"Question",cont2:"Continue",okShort:"Bravo !",tryAgain:"Not quite: try another answer.",accent:"Watch the accent: ",pairs:"Tap an item on the left, then its match on the right.",listenQ:"Listen, then answer.",bilanFinish:"Answer every question to finish the test.",bilanRetry:"You need 70% right answers: take the test again.",bilanByComp:"By skill",bilanByPt:"By language point",bilanWeak:"Points under 70% come back in Review > My mistakes.",bilanIntro:"Overview",bilanQs:"Questions",bilanLevel:"Level test",bilanUnit:"Unit test",bilanHelp:"{n} questions, no help. You need {k} right first time (70%).",bilanOk:"Test passed. Tap Finish.",bilanKo:"Not yet: go over the points in red, then take the test again.",bilanAgain:"Take the test again",firstTryShort:"right on the first try",seeAnswers:"See the answers",hideAnswers:"Hide the answers",
  sumXp:"XP earned",sumAcc:"first try",sumTime:"of study",sumWords:"words to review",step:"Step",
  here:"You are here",fx:"Sounds and vibration",typeIt:"Type the word in French",typeHint:"Accents and capitals don't count.",checkIt:"Check",almost:"Almost! Watch the spelling: ",countOk:"I was right",
  keys:"Keyboard tip: 1 to 4 to answer, Enter to continue."
 }
};

/* =====================================================================
   3. Outils
   ===================================================================== */
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
function toast(m){const t=$("#toast");t.textContent=String(m).replace(/(\p{Extended_Pictographic})(\uFE0F)?\s?/gu,"");t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2800);}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function perm(n,seed){const a=[...Array(n).keys()];let h=hash(String(seed));for(let i=n-1;i>0;i--){h=(Math.imul(h^(h>>>15),2246822507)+i)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=()=>rej(new Error(src));document.head.appendChild(s);});}
const pad=n=>String(n).padStart(2,"0");
function dkey(d){d=d||new Date();return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());}
function addDays(k,n){const p=k.split("-").map(Number);const d=new Date(p[0],p[1]-1,p[2]);d.setDate(d.getDate()+n);return dkey(d);}
function daysBetween(a,b){const pa=a.split("-").map(Number),pb=b.split("-").map(Number);return Math.round((new Date(pb[0],pb[1]-1,pb[2])-new Date(pa[0],pa[1]-1,pa[2]))/864e5);}
const uid=()=>Math.random().toString(36).slice(2,10);
const unitOf=id=>+String(id).split(".")[0];

/* =====================================================================
   4. Stockage : plusieurs profils, chacun avec sa progression
   ===================================================================== */
const KEY="kita-belajar-v1";
let DB={v:1,profiles:{},cur:null,theme:"auto",updated:0};
try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s&&s.profiles)DB=Object.assign(DB,s);}catch(e){}
function newProfile(name,course){
  return {id:uid(),name:name,course:course,created:Date.now(),updated:Date.now(),goal:40,slow:false,
    xp:0,L:{},T:{},srs:{},days:{},badges:{},mist:[],last:null,stat:{rev:0,perfect:0}};
}
/* Fusion de deux copies d'un même profil (cet appareil et le compte) : on ne perd jamais une leçon faite,
   un badge, un favori ni une journée d'étude, quel que soit l'appareil qui a écrit en dernier. */
function mergeProfile(x,y){
  const nw=(y.updated||0)>(x.updated||0)?y:x,od=nw===x?y:x,m=JSON.parse(JSON.stringify(nw)),o=od;
  const mx=(p,q)=>p==null?q:q==null?p:Math.max(p,q);
  const prog=(A,B)=>{const r=A||{};Object.keys(B||{}).forEach(k=>{const b=B[k],c=r[k];if(!c){r[k]=b;return;}if(typeof c!=="object"||typeof b!=="object")return;
    if(b.done)c.done=true;if(b.passed)c.passed=true;if(b.best!=null)c.best=mx(c.best,b.best);if(b.pct!=null)c.pct=mx(c.pct,b.pct);if(Array.isArray(b.xq))c.xq=[...new Set([...(c.xq||[]),...b.xq])];
    if(Array.isArray(b.seen)){c.seen=[...new Set([...(c.seen||[]),...b.seen])];}});return r;};
  m.L=prog(m.L,o.L);m.T=prog(m.T,o.T);
  m.srs=m.srs||{};Object.keys(o.srs||{}).forEach(k=>{const b=o.srs[k],c=m.srs[k];if(!c||(b.n||0)>(c.n||0)||((b.n||0)===(c.n||0)&&String(b.d||"")>String(c.d||"")))m.srs[k]=b;});
  m.days=m.days||{};Object.keys(o.days||{}).forEach(k=>{const b=o.days[k],c=m.days[k];if(!c){m.days[k]=b;return;}Object.keys(b).forEach(f=>{if(typeof b[f]==="number")c[f]=mx(c[f],b[f]);});});
  m.badges=Object.assign({},o.badges||{},m.badges||{});
  ["favs","fav","prep","been","memo"].forEach(f=>{if(o[f]&&typeof o[f]==="object")m[f]=Object.assign({},o[f],m[f]||{});});
  if(!m.place&&o.place)m.place=o.place;else if(m.place&&o.place&&!m.place.res&&o.place.res)m.place.res=o.place.res;
  m.xp=mx(m.xp,o.xp)||0;m.stat=m.stat||{};Object.keys(o.stat||{}).forEach(k=>{if(typeof o.stat[k]==="number")m.stat[k]=mx(m.stat[k],o.stat[k]);});
  ["onbDone","seenProv"].forEach(f=>{if(o[f])m[f]=o[f];});
  if(window.advMerge)advMerge(m,o);
  Object.keys(o).forEach(k=>{if(m[k]===undefined)m[k]=o[k];});
  return fixProfile(m);}
function fixProfile(p){
  ["L","T","srs","days","badges"].forEach(k=>{if(!p[k]||typeof p[k]!=="object")p[k]={};});
  if(!p.ui)p.ui=p.course==="fr"?"en":"fr";
  if(!Array.isArray(p.mist))p.mist=[];if(!p.stat)p.stat={rev:0,perfect:0};if(!p.goal)p.goal=40;if(!p.xp)p.xp=0;
  return p;
}
Object.values(DB.profiles).forEach(fixProfile);
let P=DB.cur&&DB.profiles[DB.cur]||null;
if(!DB.ui&&P)DB.ui=P.ui;
let saveT=null;
function save(){
  if(P)P.updated=Date.now();DB.updated=Date.now();
  try{localStorage.setItem(KEY,JSON.stringify(DB));}catch(e){}
  clearTimeout(saveT);saveT=setTimeout(syncPush,2500);
}

/* =====================================================================
   5. Parcours chargé, textes, audio
   ===================================================================== */
let C=null,t=I18N.fr,LESSONS={},TESTS={};
/* textes d'interface : I18N.en = cours de français en anglais. Interface en français (ou en indonésien, traduite depuis le français)
   pour le cours de français : I18N.fr, dont on corrige les phrases propres à l'indonésien. */
const I18N_FRFR={hiSub:"Bon courage 🥐",noAudio:"Pas de voix française sur cet appareil. Lis à voix haute 😉",qWord:"Comment dit-on en français ?",
  voiceKo:"Aucune voix française installée. Sur Android : Paramètres › Synthèse vocale › ajouter le français. Sur iPhone : Réglages › Accessibilité › Contenu énoncé › Voix.",
  about:"Kita Belajar · appli libre, sans publicité. Cours de français fait avec amour.",chHelp:"Plus exigeant : reconstruis la phrase en français, puis écris les mots de mémoire.",
  typeQ:"Écris en français :",typeIt:"Écris le mot en français",
  prev:"← Retour",next:"Suivant →",finish:"Terminer ✓",backPath:"← Parcours",hear:"Écouter",doneLbl:"✓ Faite",masterLbl:"★ Maîtrisée",goLbl:"Commencer →",contLbl:"Continuer →",nextQ:"Suivant →",lessonDoneToast:"🎉 Leçon terminée ! +30 XP",quizGood:"👏 Très bien !",endEb:"🏁 Terminé · Bravo",
  revEmpty:"Ouvre une leçon : ses mots arriveront ici au fil de la leçon.",mistEmpty:"Aucune erreur en attente. Parfait ! 🏆",perfect:"✅ Parfait !",quizTop:"🏆 Parfait !",
  pathIntro:"Tout est ouvert : commence où tu veux. Compte 20 à 30 minutes par leçon."};
/* niveaux et unités du cours de français : textes anglais (desc, sub) et français (frDesc, frSub), selon l'interface */
function locCourse(c){const en=UIL==="en";[].concat(c.levels||[],c.units||[]).forEach(x=>{if(!x.frDesc&&!x.frSub&&!x.idDesc&&!x.idSub)return;
  if(!x._en)x._en={desc:x.desc,sub:x.sub,label:x.label};
  if(x._en.label)x.label=UIL==="fr"?x._en.label:x._en.label.replace("Unité",UIL==="id"?"Unit":"Unit").replace("Semaine",UIL==="id"?"Minggu":"Week");x.desc=UIL==="id"&&x.idDesc||!en&&x.frDesc||x._en.desc;x.sub=UIL==="id"&&x.idSub||!en&&x.frSub||x._en.sub;});}
const I18N_FRID={check:"Periksa",clear:"Hapus",play:"Dengarkan",answer:"Jawaban: ",accent:"Perhatikan aksen: ",pairs:"Pilih pasangan yang sesuai.",prev:"← Kembali",next:"Lanjut →",finish:"Selesai ✓",backPath:"← Jalur belajar",hear:"Dengarkan",
  step:"Tahap",question:"Pertanyaan",firstTryShort:"benar pada percobaan pertama",seeAnswers:"Lihat jawaban",hideAnswers:"Sembunyikan jawaban",
  okShort:"Benar!",cont2:"Lanjut",right:"✅ Benar! ",wrong:"❌ Belum tepat. Coba lagi!",tryAgain:"Coba lagi.",
  slow:on=>"🐢 Audio lambat: "+(on?"aktif":"nonaktif"),noAudio:"Tidak ada suara bahasa Prancis di perangkat ini.",lessonDoneToast:"🎉 Pelajaran selesai! +30 XP"};
/* interface française : tout en français (les mots indonésiens d'ambiance des boutons et titres sont remplacés) */
const I18N_FRCLEAN={tabs:[["🏠","Accueil"],["📖","Apprendre"],["🗺️","Découvrir"],["","Culture"],["👤","Moi"]],tabsBase:[["🏠","Accueil"],["🗺️","Parcours"],["🔁","Réviser"],["📈","Progrès"],["👤","Moi"]],
  steps:[["🎯","Objectif"],["🎧","Écoute"],["📖","Lecture"],["🧺","Vocabulaire"],["🧠","Grammaire"],["✏️","Pratique"],["🎮","Quiz"],["🏁","Bilan"]],
  prev:"← Retour",next:"Suivant →",finish:"Terminer ✓",backPath:"← Parcours",listenEb:"🎧 Écouter",
  listenHelp:"Appuie sur <b>▶ Écouter</b> et écoute <b>deux fois</b>. Le texte est caché pour faire travailler l'oreille. Réponds ensuite aux questions.",
  play:"▶ Écouter",questions:"❓ Questions",readEb:"📖 Lire",hearText:"Écouter le texte",tf:"Vrai ou faux ?",wordsEb:"🧺 Vocabulaire",flashH:"Cartes mémoire",
  know:"✓ Je le sais",hear:"Écouter",ruleEb:"🧠 Grammaire",yourTurn:"🎯 À toi",pron:"👄 Prononciation",practEb:"✏️ Pratique",fillH:"Complète la phrase",check:"Vérifier",
  perfect:"✅ Parfait !",speakH:"🗣️ Parler",writeH:"✍️ Écrire",quizEb:"🎮 Petit quiz",nq:n=>n+" question"+(n>1?"s":""),quizTop:"🏆 Parfait !",quizGood:"👏 Très bien !",
  endEb:"🏁 Bravo",lessonDone:id=>"Leçon "+id+" terminée !",cando:"✅ Je sais…",hw:"🏠 Devoirs",right:"✅ Bravo ! ",wrong:"❌ Pas encore. Essaie encore !",
  lessonDoneToast:"🎉 Leçon terminée ! +30 XP",allDone:"Tout est fait pour aujourd'hui. À demain ! 👋",doneLbl:"✓ Faite",masterLbl:"★ Maîtrisée",goLbl:"Commencer →",contLbl:"Continuer →",
  revEmpty:"Ouvre une leçon et passe par l'étape 🧺 Vocabulaire : ses mots arriveront ici.",revDoneH:"Bravo ! Révision terminée",backHome:"← Accueil",nextQ:"Suivant →",
  mistEmpty:"Aucune erreur en attente. Parfait ! 🏆",chOk:"✓ Bravo !",cont2:"Continuer",okShort:"Bravo !"};
function uiTexts(c){if(c.code==="fr"&&UIL!=="en")return Object.assign({},I18N.en,I18N.fr,UIL==="fr"?I18N_FRCLEAN:{},I18N_FRFR,UIL==="id"?I18N_FRID:{});return UIL==="fr"&&c.ui==="fr"?Object.assign({},I18N.fr,I18N_FRCLEAN):I18N[c.ui];}
/* Leçons remplacées : ancien identifiant → nouveau, par cours. Quand une leçon est réécrite sous un autre
   identifiant (ex. A2 de français, A1-A2 d'indonésien), on l'ajoute ici : la leçon faite, le meilleur score et
   la validation passent sur la nouvelle. L'ancienne entrée reste dans le profil (rien n'est effacé).
   Les mots à réviser et les erreurs d'une leçon disparue sont simplement ignorés (srsWord, qResolve). */
const MIGR={id:{},fr:{}};
function migrateProfile(p,code,map){
  map=map||MIGR[code]||{};const ks=Object.keys(map);if(!p||!p.L||!ks.length)return false;
  p.mig=p.mig||{};let ch=false;
  for(const o of ks){if(p.mig[o])continue;const n=map[o],a=p.L[o];
    if(a&&typeof a==="object"){const b=p.L[n]||(p.L[n]={});if(a.done)b.done=true;if(a.passed)b.passed=true;if(a.best!=null&&(b.best==null||a.best>b.best))b.best=a.best;ch=true;}
    if(p.last===o){p.last=n;ch=true;}
    p.mig[o]=n;}
  return ch;
}
async function loadCourse(code){
  const c=COURSES[code];
  /* leçons Jalan en anglais quand l'interface est en anglais (courses/id/dist/en/, générées depuis courses/id/en/*.json) */
  const ll=code==="id"&&UIL==="en"?"en":code==="fr"&&UIL==="id"?"id":code==="fr"&&UIL==="fr"?"ff":"fr";
  if(c.L&&c.LL&&c.LL!==ll){location.reload();return;}
  if(!c.L){
    window.LESSONS={};window.TESTS={};c.LL=ll;
    if(c.lazy0==null)c.lazy0=c.lazy||"";
    if(c.lazy0)c.lazy=ll==="en"?c.lazy0.replace("/dist/","/dist/en/"):c.lazy0;
    for(const f of c.files)await loadScript(ll==="en"?f.replace("courses/id/dist/","courses/id/dist/en/").replace("courses/id/placement.js","courses/id/dist/en/placement.js"):f);
    c.L=window.LESSONS;c.T=window.TESTS||{};
    if(code==="fr"&&ll==="id")applyFrIdUnit(c.L);
    if(code==="fr"&&ll==="ff")applyFrFr(c.L);
    installPreCourse(c);
    buildCourse(c);
  }
  // Certaines langues d'interface partagent la même source de cours : actualiser
  // aussi la pratique pilotée sans recharger ni toucher aux réponses du profil.
  applyPedagogy(c.L);
  const K_=CTRY[code];
  /* une seule plateforme pays en mémoire : changer de pays recharge la page (les données pays sont des variables globales) */
  if(K_&&window.CTRYL&&window.CTRYL!==code){try{localStorage.setItem(KEY,JSON.stringify(DB));}catch(e){}location.reload();return new Promise(()=>{});}
  if(K_&&!window.GEO){window.CTRYL=code;try{for(const f of K_.files)await loadScript(K_.dir+f);}catch(e){}}
  if(K_&&K_.ctx&&window.GEO&&window.CTXL!==UIL)await applyCtx(UIL,K_);
  {const tc=K_&&K_.uitc&&window.UITC&&window.UITC[UIL];UIDC=tc?{s:tc.s||{},re:tc.re||[]}:null;}
  C=c;LESSONS=c.L;TESTS=c.T;t=trTexts(uiTexts(c));locCourse(c);
  if(P&&P.course===code&&migrateProfile(P,code))save();
  if(c.lazy&&P)await warmUnits();
  document.documentElement.dataset.course=c.code;
  document.documentElement.lang=UIL;
}
/* ---------- leçons chargées au fil de l'avancée : un résumé de toutes au départ (courses/id/dist/index.js),
   le contenu complet d'une unité seulement quand on en a besoin (courses/id/dist/uNNN.js) ---------- */
function applyFrIdUnit(lessons){
  /* unité 201 : local-id-u201.js (pilote) ; unités suivantes : local-id-uNNN.js (window.KB_FR_ID) */
  const patches=Object.assign({},window.KB_FR_ID_U201||{},window.KB_FR_ID||{});
  for(const [id,entries] of Object.entries(patches)){
    const L=lessons[id];if(!L||L.kbId)continue;
    const edits=[];let valid=true;
    for(const [path,source,target] of entries){
      const obj=path.slice(0,-1).reduce((x,k)=>x?.[k],L),key=path[path.length-1];
      if(L.stub&&obj?.[key]===undefined)continue;
      if(!obj||obj[key]!==source){valid=false;break;}
      edits.push([obj,key,target]);
    }
    if(valid&&edits.length){for(const [obj,key,target] of edits)obj[key]=target;L.kbId=true;}
  }
}
/* cours de français en interface française : explications en français (courses/fr/local-fr-uNNN.js, window.KB_FR_FR,
   même format que KB_FR_ID). Une leçon traduite perd aussi ce qui ne sert qu'aux anglophones : colonne « English » des
   tableaux, traduction anglaise des répliques, guide de prononciation à l'anglaise. */
const FRTY={Grammar:"Grammaire",Vocabulary:"Vocabulaire",Mission:"Mission"};
function applyFrFr(lessons){
  for(const [id,entries] of Object.entries(window.KB_FR_FR||{})){
    const L=lessons[id];if(!L||L.kbFr||L.stub)continue;
    const edits=[];let valid=true;
    for(const [path,source,target] of entries){
      const obj=path.slice(0,-1).reduce((x,k)=>x?.[k],L),key=path[path.length-1];
      if(!obj||obj[key]!==source){valid=false;break;}
      edits.push([obj,key,target]);
    }
    if(!valid||!edits.length)continue;
    for(const [obj,key,target] of edits)obj[key]=target;
    (L.words||[]).forEach(w=>{w[3]="";});
    if(L.story)(L.story.lines||[]).forEach(l=>{l[2]="";});
    (L.steps||[]).forEach(st=>{if(!st.table)return;const h=st.table[0],ks=h.map((x,j)=>x==="English"||x==="On prononce"?j:-1).filter(j=>j>=0);if(ks.length)st.table=st.table.map(r=>r.filter((_,j)=>!ks.includes(j)));});
    if(L.sub)L.sub=L.sub.replace(/^(Grammar|Vocabulary|Mission) · .*? · (\d+) min$/,(m,ty,mn)=>FRTY[ty]+" · "+L.en+" · "+mn+" min");
    L.kbFr=true;
  }
}
const UNITLOAD={};
function installPreCourse(c){
  const ids=window.KBPED.pre[c.code]||[],n=c.code==="fr"?2001:1001;
  if(!ids.length||c.units.some(u=>u.n===n))return;
  c.units.push({n,optional:true,name:"Pré-A1",label:"Pré-A1",title:["Préparer le voyage","Prepare for the journey","Persiapan perjalanan"]});
  ids.forEach((id,i)=>{const p=window.KBPED.lessons[id];c.L[id]={id,kind:"pre",unit:n,num:i+1,level:"pre",title:p.title[0],emoji:"🌱",min:10,words:[],cando:[pLoc(p.goal)]};});
}
function applyPedagogy(lessons){
  for(const id of Object.keys(window.KBPED.lessons)){
    const L=lessons[id];if(L&&!L.stub&&L.pactLocale!==UIL){L.pact=window.KBPED.questions(id,UIL);L.pactLocale=UIL;if(L.kind==="pre")L.cando=[pLoc(window.KBPED.lessons[id].goal)];}
  }
}
function loadUnit(u){if(!C||!C.lazy)return Promise.resolve();const course=C;
  return UNITLOAD[u]||(UNITLOAD[u]=loadScript(course.lazy+u+".js").then(()=>{
    if(course.code==="fr"&&course.LL==="id")applyFrIdUnit(course.L);
    if(course.code==="fr"&&course.LL==="ff")applyFrFr(course.L);
    applyPedagogy(course.L);
  }).catch(e=>{delete UNITLOAD[u];throw e;}));
}
function ensureLesson(id){const L=LESSONS[id];return L&&L.stub?loadUnit(L.unit):Promise.resolve();}
async function warmUnits(){
  const us=new Set();Object.keys(P.L||{}).forEach(id=>{const L=LESSONS[id];if(L&&L.stub)us.add(L.unit);});
  const nx=typeof nextItem==="function"?nextItem():null;if(nx&&LESSONS[nx.id]&&LESSONS[nx.id].stub)us.add(LESSONS[nx.id].unit);
  await Promise.all([...us].map(u=>loadUnit(u).catch(()=>{})));
}
/* ---------- Plateformes pays : ce qui change d'un pays à l'autre (le reste de l'interface est commun).
   files : données chargées depuis dir ; ctx : contenus écrits en français et traduits par countries/<pays>/i18n ;
   uitc : dictionnaire d'interface propre au pays (countries/fr/ui.js : textes « Indonésie, provinces… » -> « France, régions… »),
   consulté avant i18n/en.js. Les données de la France sont écrites directement en anglais (public : interface EN). ---------- */
const CTRY={
 id:{dir:"countries/id/",ctx:1,n:38,nRegs:"38 provinces",nFiches:"38 fiches",
  files:["geo.js","provinces.js","provinces2.js","provinces3.js","pcities.js","history.js","figures.js","facts.js","media.js","catalog.js","catalog2.js","itins.js","credits.js","pop.js","spots.js","cities.js","cities2.js","cityx.js","mymap.js","tops.js","scenes.js"],
  islw:{sumatra:"Lake Toba",jawa:"Borobudur",kalimantan:"Bornean orangutan",sulawesi:"Tana Toraja Regency",nusa:"Pura Ulun Danu Bratan",maluku:"Banda Islands",papua:"Raja Ampat Islands"},
  credit:"Fond de carte : geoBoundaries (CC BY 4.0), simplifié.",offLang:"indonésien",statSrc:"Estimations BPS 2023, arrondies.",
  factsImg:"Subak (irrigation)",idSrc:"Sources : BPS, gouvernement indonésien, 2024.",factsSrc:"Sources : BPS (Badan Pusat Statistik), Badan Bahasa, Badan Informasi Geospasial, PVMBG, UNESCO. Chiffres arrondis.",
  spot:"37i9dQZEVXbObFQZ3JLcXt",pathName:"Jalan Bahasa · BIPA",hints:["Bali","rendang","volcan","Soekarno","batik","Toraja","merci"],
  vil:"kampung",hero:"Lucas",big:"jawa"},
 fr:{dir:"countries/fr/",uitc:1,ctx:1,cbase:"en",ctxL:["CITIES","SPOTS","TIPS","TOPS","PCITIES","POP"],cl:["fr"],n:18,nRegs:"18 regions",nFiches:"18 region cards",
  files:["geo.js","regions.js","pcities.js","cities.js","cityx.js","history.js","figures.js","facts.js","media.js","catalog.js","itins.js","credits.js","pop.js","spots.js","ui.js","tops.js","scenes.js"],
  islw:{idf:"Eiffel Tower",nordest:"Strasbourg Cathedral",ouest:"Mont-Saint-Michel",sudouest:"Carcassonne",sudest:"Gorges du Verdon",dom:"Piton de la Fournaise"},
  credit:"Base map: Admin Express (IGN), Etalab open licence, via france-geojson. Overseas regions in insets, not to scale.",offLang:"French",statSrc:"INSEE estimates, 1 January 2024, rounded.",
  factsImg:"Fête de la Fédération",idSrc:"Sources: INSEE, French government, 2024-2025.",factsSrc:"Sources: INSEE, IGN, Organisation internationale de la Francophonie, UN Tourism, UNESCO, Ministry of Culture. Rounded figures.",
  spot:"37i9dQZEVXbIPWwFssbupI",pathName:"En route · A1 → A2",hints:["Paris","croissant","Bretagne","Napoléon","fromage","Mont-Saint-Michel","merci"],
  vil:"village",hero:"Ayu",big:"idf"}};
const K=()=>CTRY[C&&C.code]||CTRY.id;
let UIDC=null;
/* ---------- contenus traduits (countries/id/i18n/<l>.js : texte français -> traduction) ---------- */
const CTXSKIP=new Set(["k","w","c","g","tg","ic","e","p","cap","vig","id","f","src","units","pop","area","d","fk","n0"]);
async function applyCtx(l,KC){KC=KC||K();
  (window.CATALOG||[]).forEach(x=>{if(!x.fk)x.fk=x.n;});
  if(window.CTXL&&window.CTXL!==(KC.cbase||"fr")&&window.CTXL!==l){location.reload();return;}
  const base=KC.cbase||"fr";
  window.CTXL=l;if(l===base||!(KC.cl||[base==="fr"?"en":"fr","id"]).includes(l))return;
  if(!(window.CTX&&window.CTX[l])){try{await loadScript(KC.dir+"i18n/"+l+".js");}catch(e){return;}}
  const D=(window.CTX||{})[l];if(!D)return;Object.assign(D,(window.CTX_EXTRA||{})[l]||{});
  const tr=(o,seen)=>{if(!o||typeof o!=="object"||seen.has(o))return;seen.add(o);
    for(const k of Object.keys(o)){const v=o[k];if(typeof v==="string"){if(!CTXSKIP.has(k)&&D[v]!=null)o[k]=D[v];}else if(v&&typeof v==="object"){if(!CTXSKIP.has(k))tr(v,seen);}}};
  const seen=new Set();["ISLANDS","PROV","ERAS","HISTORY","FIGURES","FACTS","SYMBOLS","HERITAGE","IDCARD","CATTAGS","CATALOG","CATGROUPS","ITINS"].concat(KC.ctxL||[]).forEach(K=>tr(window[K],seen));
  const post=(window.CTXPOST||{})[l];if(post)post();
}
/* ---------- langue de l'interface : traduction du rendu (dictionnaires i18n/en.js, i18n/id.js) ---------- */
let UIL="fr",UID=null;
const UILANGS=[["fr","Français","Interface en français"],["en","English","Interface in English"],["id","Bahasa Indonesia","Antarmuka dalam bahasa Indonesia"]];
/* toutes les langues s'apprennent avec toutes les interfaces (même sa propre langue : utile pour visiter la plateforme du pays) */
const LEARNS={fr:["id","fr"],en:["id","fr"],id:["id","fr"]};
async function uiSet(l){l=l||"fr";if(l!=="fr"&&!(window.UIT&&window.UIT[l])){try{await loadScript("i18n/"+l+".js");}catch(e){}}
  UIL=l;const d=(window.UIT||{})[l];UID=l==="fr"||!d?null:{s:d.s||{},re:d.re||[]};document.documentElement.lang=l;}
function trStr(v){if(!UID&&!UIDC)return null;const k=v.trim();if(!k||k.length>400)return null;let r=null;
  if(UIDC){r=UIDC.s[k];if(r==null){for(const x of UIDC.re){if(x[0].test(k)){r=k.replace(x[0],x[1]);break;}}}if(r!=null)return v.replace(k,r);}
  if(!UID)return null;r=UID.s[k];
  if(r==null){for(const x of UID.re){if(x[0].test(k)){r=k.replace(x[0],x[1]);break;}}}
  return r==null?null:v.replace(k,r);}
/* libellés du cours (t) traduits d'avance : ils servent aussi dans les zones .notr (exercices, séances) que le dictionnaire ne parcourt pas */
function trTexts(o){if(!UID||!o)return o;const r={};for(const k of Object.keys(o)){const v=o[k];r[k]=typeof v==="string"?(trStr(v)??v):Array.isArray(v)?v.map(x=>typeof x==="string"?(trStr(x)??x):Array.isArray(x)?x.map(y=>typeof y==="string"?(trStr(y)??y):y):x):v;}return r;}
const TRATTR=["placeholder","aria-label","title"];
function trNode(root){if((!UID&&!UIDC)||!root)return;
  if(root.nodeType===3){const r=trStr(root.nodeValue);if(r!=null)root.nodeValue=r;return;}
  if(root.nodeType!==1||root.closest&&root.closest(".notr"))return;
  const w=document.createTreeWalker(root,5,{acceptNode:n=>n.nodeType===1&&(n.classList.contains("notr")||n.tagName==="SCRIPT"||n.tagName==="STYLE")?2:1});
  for(let n=root;n;n=w.nextNode()){
    if(n.nodeType===3){const r=trStr(n.nodeValue);if(r!=null)n.nodeValue=r;}
    else TRATTR.forEach(a=>{const v=n.getAttribute(a);if(v){const r=trStr(v);if(r!=null)n.setAttribute(a,r);}});}}
new MutationObserver(ms=>{if(!UID&&!UIDC)return;ms.forEach(m=>m.addedNodes.forEach(trNode));}).observe(document.documentElement,{childList:true,subtree:true});
function langView(){
  $("#tabs").hidden=true;$("#nav").hidden=true;$("#bar").hidden=true;document.documentElement.dataset.course="id";document.documentElement.dataset.brand="neutre";
  $("#app").innerHTML='<div class="notr onb">'+brandHero("Learn a language, understand a country.")+
   '<p class="small muted onb-sub">Apprendre une langue, comprendre un pays · Belajar bahasa, mengenal negeri</p>'+
   '<span class="eyebrow">App language · Langue de l\'appli · Bahasa aplikasi</span><div class="stack langs">'+
   UILANGS.map(x=>'<button class="pickc lang" data-act="uilang" data-l="'+x[0]+'">'+FLAG(x[0])+'<span><b>'+x[1]+'</b><span class="muted small">'+x[2]+'</span></span><span class="go" aria-hidden="true">→</span></button>').join("")+'</div></div>';}
function FLAG(c,cls){const s='<svg class="fl '+(cls||"")+'" viewBox="0 0 60 40" aria-hidden="true">';
  if(c==="fr")return s+'<rect width="20" height="40" fill="#2B4A9B"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#C8323B"/></svg>';
  if(c==="en")return s+'<rect width="60" height="40" fill="#24418F"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8323B" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="12"/><path d="M30 0V40M0 20H60" stroke="#C8323B" stroke-width="7"/></svg>';
  return s+'<rect width="60" height="20" fill="#C8323B"/><rect y="20" width="60" height="20" fill="#fff"/></svg>';}
function archSvg(c){
  if(c==="id")return '<svg class="arch" viewBox="-53 -63 106 126" aria-hidden="true"><g clip-path="url(#kbarch)"><rect class="ki-sky" x="-60" y="-70" width="120" height="140"/><circle class="ki-sun" cx="22" cy="-22" r="11"/><path class="ki-mnt" d="M-60 40L-14 -2Q-6 -9 2 -2L60 44Z"/><path class="ki-rice" d="M-60 44Q0 30 60 46V70H-60Z"/><path class="ki-lin" d="M-60 54Q0 42 60 56"/></g><path class="ki-frm" d="M-50 60V-10A50 50 0 0 1 50 -10V60Z"/></svg>';
  if(c==="fr")return '<svg class="arch" viewBox="-53 -63 106 126" aria-hidden="true"><g clip-path="url(#kbarch)"><rect class="kf-sky" x="-60" y="-70" width="120" height="140"/><circle class="kf-sun" cx="-20" cy="-22" r="10"/><path class="kf-city" d="M-60 22L-36 6-24 14V0L-4 -18 16 0V-10H24V6L36 0 60 18V70H-60Z"/><rect class="kf-win" x="-38" y="30" width="7" height="10"/><rect class="kf-win" x="0" y="14" width="7" height="10"/><rect class="kf-win" x="36" y="30" width="7" height="10"/></g><path class="kf-frm" d="M-50 60V-10A50 50 0 0 1 50 -10V60Z"/></svg>';
  return '<svg class="arch" viewBox="-53 -63 106 126" aria-hidden="true"><path d="M-50 60V-10A50 50 0 0 1 50 -10V60Z" fill="none" stroke="#8A8378" stroke-width="3" stroke-dasharray="8 7"/><path d="M0 6V26M-10 16H10" stroke="#8A8378" stroke-width="3"/></svg>';}
const HUB={
  id:{country:"Indonésie",lang:"Indonésien",sub:"Bahasa Indonesia · Indonésie",cta:"Commencer l'indonésien",figs:[["A1 → B2","niveaux"],["154","leçons"],["8 min","test de niveau"]],
    offer:[["book","Des leçons courtes : dialogues, règles de grammaire et exercices corrigés"],["target","Un test de niveau pour commencer au bon endroit, ou la leçon 1 si tu débutes"],["review","Des révisions espacées pour retenir les mots"],["pin","En plus : la carte et la culture des 38 provinces"]]},
  fr:{country:"France",lang:"Français",sub:"Le français · France",cta:"Commencer le français",figs:[["A1 → A2","niveaux"],["63","leçons"],["20 à 30 min","par leçon"]],
    offer:[["book","Une leçon = un point de grammaire : la règle, un tableau, des exercices corrigés"],["chat","Une histoire de la vie en France, avec ton propre personnage"],["review","Des révisions espacées pour retenir les mots"],["pin","En plus : la carte et la culture des 18 régions"]]}};
/* langue des explications : celle de l'interface pour l'indonésien (français ou anglais), l'anglais pour le français */
function explLang(c){return c==="fr"?(UIL==="id"?"A1: penjelasan dalam bahasa Indonesia. A2: bahasa Inggris (segera diterjemahkan).":"Explications en anglais"):UIL==="en"?"Explications en anglais":"Explications en français";}
function buildCourse(c){
  c.units.forEach(u=>{
    u.items=[];
    if(u.optional){Object.keys(c.L).filter(id=>c.L[id].kind==="pre"&&c.L[id].unit===u.n).sort((a,b)=>c.L[a].num-c.L[b].num).forEach(id=>u.items.push({type:"lesson",id}));}
    else if(u.n>100){
      Object.keys(c.L).filter(id=>(c.L[id].kind==="jalan"||c.L[id].kind==="gram")&&c.L[id].unit===u.n).sort((a,b)=>c.L[a].num-c.L[b].num).forEach(id=>u.items.push({type:"lesson",id}));
    }else if(c.bank){
      Object.keys(c.L).filter(id=>!c.L[id].kind&&unitOf(id)===u.n).sort((a,b)=>+a.split(".")[1]-+b.split(".")[1]).forEach(id=>u.items.push({type:"lesson",id}));
      if((c.T[u.n]||[]).length)u.items.push({type:"bank",id:"test-"+u.n});
    }else{
      (u.lessons||[]).forEach((title,i)=>{const id=u.n+"."+(i+1);
        u.items.push(c.L[id]?{type:"lesson",id}:{type:"soon",id,title});
        if(c.L[id+"r"])u.items.push({type:"recap",id:id+"r"});
        if(c.L[id+"t"])u.items.push({type:"exam",id:id+"t"});});
    }
  });
  if(c.bank)c.levels.filter(lv=>!lv.jalan).forEach(lv=>lv.units.forEach((n,ui)=>{const u=c.units.find(x=>x.n===n);
    u.items.push(ui===lv.units.length-1?{type:"ujian",id:"ujian-"+lv.key}:{type:"kilat",id:"kilat-"+n});}));
  c.order=[];c.units.forEach(u=>u.items.forEach(it=>{if(it.type!=="soon")c.order.push(it);}));
  c.lessonIds=c.order.filter(it=>it.type==="lesson").map(it=>it.id);
  c.allWords=[];c.lessonIds.forEach(id=>(c.L[id].words||[]).forEach((w,i)=>c.allWords.push({k:id+"#"+i,w})));
}
function hush(){try{speechSynthesis.cancel();}catch(e){}}
function voice(){try{return speechSynthesis.getVoices().filter(v=>v.lang&&C.voiceRe.test(v.lang))[0]||null;}catch(e){return null;}}
function clean(s){return String(s).replace(/[«»—…]/g," ").replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,"").replace(/ · /g,", ").replace(/ → /g,", ");}
function speak(s,who,on,off){
  try{
    if(!("speechSynthesis" in window)){toast(t.noAudio);return;}
    const u=new SpeechSynthesisUtterance(clean(s));u.lang=C.lang;const v=voice();if(v)u.voice=v;
    u.rate=P&&P.slow?0.6:0.9;u.pitch=C.pitch[who]||1;if(on)u.onstart=on;if(off)u.onend=off;speechSynthesis.speak(u);
  }catch(e){toast(t.noAudio);}
}

/* =====================================================================
   6. Suivi : XP, journées, série, niveau, temps
   ===================================================================== */
function day(k){k=k||dkey();return P.days[k]||(P.days[k]={xp:0,sec:0,q:0,ok:0,goal:false});}
/* XP d'une question ou d'un défi : une seule fois par leçon, même après « Refaire » (st.xq, gardé par redo/gretry). */
function qGain(key,n){const st=ROUTE&&ROUTE.v==="lesson"&&P.L[ROUTE.id];if(!st){gain(n);return;}st.xq=st.xq||[];if(st.xq.includes(key))return;st.xq.push(key);gain(n);}
function gain(n){
  if(!P||!n)return;P.xp+=n;const d=day();d.xp+=n;
  if(ROUTE&&ROUTE.v==="lesson"&&LESSONS[ROUTE.id]){const st=P.L[ROUTE.id];if(st)st.xpg=(st.xpg||0)+n;}
  if(!d.goal&&d.xp>=P.goal){d.goal=true;setTimeout(()=>{toast("🎯 "+t.goalDone);burst(18);},900);}
}
let AC=null;
function fx(ok){
  if(!P||P.fx===false)return;
  try{if(navigator.vibrate)navigator.vibrate(ok?12:[30,40,30]);}catch(e){}
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime;
    (ok?[[660,0],[880,.09]]:[[220,0],[196,.12]]).forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ok?"sine":"triangle";o.frequency.value=f;
      g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(.08,t0+d+.015);g.gain.exponentialRampToValueAtTime(.0001,t0+d+.18);o.connect(g);g.connect(AC.destination);o.start(t0+d);o.stop(t0+d+.2);});}catch(e){}
}
function rec(ok){if(!P)return;const d=day();d.q++;if(ok)d.ok++;}
function streakInfo(){
  const ks=Object.keys(P.days).filter(k=>P.days[k].xp>0).sort();
  let best=0,run=0,prev=null;
  ks.forEach(k=>{run=prev&&daysBetween(prev,k)===1?run+1:1;best=Math.max(best,run);prev=k;});
  const today=dkey();let cur=0,k=P.days[today]&&P.days[today].xp>0?today:addDays(today,-1);
  while(P.days[k]&&P.days[k].xp>0){cur++;k=addDays(k,-1);}
  return {cur,best};
}
function levelOf(xp){let n=1;while(50*(n+1)*n<=xp)n++;const lo=50*n*(n-1),hi=50*(n+1)*n;return {n,lo,hi,pct:(xp-lo)/(hi-lo)};}
let lastAct=Date.now();
["click","keydown","touchstart","scroll"].forEach(ev=>addEventListener(ev,()=>{lastAct=Date.now();},{passive:true}));
setInterval(()=>{if(!P||document.visibilityState!=="visible"||Date.now()-lastAct>120000)return;day().sec+=20;
  if(ROUTE.v==="lesson"&&P.L[ROUTE.id])P.L[ROUTE.id].sec=(P.L[ROUTE.id].sec||0)+20;
  try{localStorage.setItem(KEY,JSON.stringify(DB));}catch(e){}},20000);

/* =====================================================================
   7. Révision espacée (boîtes de Leitner) et carnet d'erreurs
   ===================================================================== */
const INTERVALS=[0,1,2,4,8,16,32,64];
function srsAddLesson(id){
  const L=LESSONS[id];if(!L||!L.words)return;const today=dkey();
  L.words.forEach((_,i)=>{const k=id+"#"+i;if(!P.srs[k])P.srs[k]={b:0,d:today,n:0,x:0};});
}
function srsKnow(id,i,known){
  const k=id+"#"+i,today=dkey(),c=P.srs[k]||(P.srs[k]={b:0,d:today,n:0,x:0});
  if(known&&c.b<2){c.b=2;c.d=addDays(today,INTERVALS[2]);}
  if(!known&&c.b>=2){c.b=1;c.d=today;}
}
function srsWord(k){const p=k.split("#"),L=LESSONS[p[0]];return L&&L.words&&L.words[+p[1]]?{k,id:p[0],w:L.words[+p[1]]}:null;}
function srsDue(){const today=dkey();return Object.keys(P.srs).filter(k=>P.srs[k].d<=today&&srsWord(k)).sort((a,b)=>P.srs[a].d<P.srs[b].d?-1:P.srs[a].d>P.srs[b].d?1:P.srs[a].b-P.srs[b].b);}
function srsCounts(){const c=[0,0,0,0];Object.keys(P.srs).forEach(k=>{if(!srsWord(k))return;const b=P.srs[k].b;c[b===0?0:b<=2?1:b<=4?2:3]++;});return c;}
function wordsLearned(){return Object.keys(P.srs).filter(k=>P.srs[k].b>=2&&srsWord(k)).length;}
function addMist(ref){if(!P.mist.includes(ref)){P.mist.push(ref);if(P.mist.length>150)P.mist.shift();}}
function qResolve(ref){
  const p=ref.split("|");
  if(p[0]==="A"||p[0]==="S")return window.advResolve?advResolve(p):null;
  if(p[0]==="T"){const q=(TESTS[p[1]]||[])[+p[2]];return q?{q,lesson:q[4]}:null;}
  if(p[0]==="E"){const L=LESSONS[p[1]],q=L&&L[p[2]]&&L[p[2]][+p[3]];return q?{q,lesson:q[4],audio:p[2]==="listen"?q[5]:null}:null;}
  const L=LESSONS[p[1]],q=L&&L[p[2]]&&L[p[2]][+p[3]];return q?{q,lesson:p[1].replace(/[rt]$/,"")}:null;
}
function mistValid(){return P.mist.filter(r=>qResolve(r));}

/* =====================================================================
   8. Badges
   ===================================================================== */
function lessonsDone(){return C.lessonIds.filter(id=>P.L[id]&&P.L[id].done).length;}
function testsPassed(){return C.order.filter(it=>(it.type==="bank"||it.type==="ujian")&&P.T[it.id]&&P.T[it.id].passed||it.type==="exam"&&P.L[it.id]&&P.L[it.id].passed).length;}
/* badges : [clé, icône au trait (IK), titre FR/EN, condition FR/EN, test, cours concernés (vide = tous)] */
function ulanganDone(){return C.lessonIds.filter(id=>{const L=LESSONS[id];return L&&L.kind==="jalan"&&(L.review||/^Ulangan/i.test(L.title||""))&&P.L[id]&&P.L[id].done;}).length;}
function levelDone(lv){const ids=C.lessonIds.filter(id=>LESSONS[id]&&LESSONS[id].level===lv);return ids.length>0&&ids.every(id=>P.L[id]&&P.L[id].done);}
const BADGES=[
  ["first","seed",["Premier pas","First step"],["1 leçon terminée","1 lesson done"],()=>lessonsDone()>=1],
  ["five","book",["Lecteur assidu","Bookworm"],["5 leçons terminées","5 lessons done"],()=>lessonsDone()>=5],
  ["unit","flag",["Unité complète","Unit complete"],["Toutes les leçons d'une unité","All lessons of a unit"],()=>C.units.some(u=>{const ls=u.items.filter(i=>i.type==="lesson");return ls.length&&ls.every(i=>P.L[i.id]&&P.L[i.id].done);})],
  ["ulangan","review",["Semaine bouclée","Week wrapped up"],["1 Ulangan terminée","1 Ulangan done"],()=>ulanganDone()>=1,"id"],
  ["test","flask",["Validé !","Passed!"],["1 test réussi","1 test passed"],()=>testsPassed()>=1,"fr"],
  ["place","target",["Point de départ","Starting point"],["Test de placement passé","Placement test taken"],()=>!!(P.place&&P.place.res),"id"],
  ["revue","review",["Semaine bouclée","Week wrapped up"],["1 révision de semaine terminée","1 weekly review done"],()=>ulanganDone()>=1,"fr"],
  ["a1","medal",["Niveau A1","Level A1"],["Toutes les leçons A1 terminées","All A1 lessons done"],()=>levelDone("A1")],
  ["a2","medal",["Niveau A2","Level A2"],["Toutes les leçons A2 terminées","All A2 lessons done"],()=>levelDone("A2")],
  ["b1","medal",["Niveau B1","Level B1"],["Toutes les leçons B1 terminées","All B1 lessons done"],()=>levelDone("B1")],
  ["b2","cap",["Niveau B2","Level B2"],["Tout le parcours terminé","The whole path done"],()=>levelDone("B2")],
  ["perfect","star",["Sans faute","Flawless"],["Un quiz parfait du premier coup","A perfect first-try quiz"],()=>P.stat.perfect>=1],
  ["s3","flame",["Ça chauffe","Warming up"],["3 jours de suite","3 days in a row"],()=>streakInfo().best>=3],
  ["s7","flame",["Une semaine","One week"],["7 jours de suite","7 days in a row"],()=>streakInfo().best>=7],
  ["s30","peak",["Volcan","Volcano"],["30 jours de suite","30 days in a row"],()=>streakInfo().best>=30],
  ["w50","cards",["Panier plein","Full basket"],["50 mots appris","50 words learned"],()=>wordsLearned()>=50],
  ["w150","cards",["Trésor de mots","Word hoard"],["150 mots appris","150 words learned"],()=>wordsLearned()>=150],
  ["m25","bulb",["Mémoire d'éléphant","Elephant memory"],["25 mots maîtrisés","25 words mastered"],()=>srsCounts()[3]>=25],
  ["r100","review",["Réviseur","Reviewer"],["100 cartes révisées","100 cards reviewed"],()=>P.stat.rev>=100],
  ["goal7","target",["Objectif x7","Goal x7"],["Objectif du jour atteint 7 fois","Daily goal reached 7 times"],()=>Object.values(P.days).filter(d=>d.goal).length>=7],
  ["xp1k","star",["1000 XP","1000 XP"],["1000 XP gagnés","1000 XP earned"],()=>P.xp>=1000],
  ["fix20","mend",["Plus d'erreurs","Fixer"],["20 erreurs corrigées","20 mistakes fixed"],()=>(P.stat.fixed||0)>=20],
  ["explo","map",["Explorateur","Explorer"],["5 régions en favoris","5 regions in favourites"],()=>Object.keys((P.favs)||{}).filter(k=>k.startsWith("p:")).length>=5,"plat"],
  ["stamp1","stamp",["Premier tampon","First stamp"],["1 lieu visité ou plat goûté","1 place visited or dish tasted"],()=>beenKeys().length>=1,"plat"],
  ["prov5","pin",["Globe-trotter","Globetrotter"],["5 provinces visitées","5 provinces visited"],()=>beenProv().length>=5,"id"],
  ["isl3","peak",["Trois îles","Three islands"],["3 grandes îles visitées","3 main islands visited"],()=>beenIsl().length>=3,"id"],
  ["java6","flag",["Java au complet","All of Java"],["Les 6 provinces de Java visitées","All 6 Java provinces visited"],()=>((ISLANDS.find(i=>i[0]==="jawa")||[])[2]||[]).every(k=>beenProv().includes(k)),"id"],
  ["reg5","pin",["Globe-trotter","Globetrotter"],["5 régions visitées","5 regions visited"],()=>beenProv().length>=5,"fr"],
  ["zone3","peak",["Trois horizons","Three horizons"],["3 grandes zones visitées","3 big areas visited"],()=>beenIsl().length>=3,"fr"],
  ["outremer","flag",["Outre-mer","Overseas"],["1 région d'outre-mer visitée","1 overseas region visited"],()=>beenProv().some(k=>["FR-GP","FR-MQ","FR-GF","FR-RE","FR-YT"].includes(k)),"fr"],
  ["food10","bowl",["Gourmet","Foodie"],["10 plats goûtés","10 dishes tasted"],()=>beenKeys().filter(k=>{const i=k[0]==="c"?catIdx(k.slice(2)):-1;return i>=0&&CATALOG[i].c==="food";}).length>=10,"plat"]
];
const BLVL={a1:"A1",a2:"A2",b1:"B1",b2:"B2"};
function levelExists(lv){return C.lessonIds.some(id=>LESSONS[id]&&LESSONS[id].level===lv);}
function badgesFor(){return BADGES.filter(b=>(!b[5]||b[5]===C.code||b[5]==="plat"&&!!CTRY[C.code])&&(!BLVL[b[0]]||levelExists(BLVL[b[0]])||P.badges[b[0]]));}
function checkBadges(){
  if(!P||!C)return;const li=UIL!=="en"?0:1;
  badgesFor().forEach(b=>{let ok=false;try{ok=b[4]();}catch(e){}if(!P.badges[b[0]]&&ok){P.badges[b[0]]=dkey();setTimeout(()=>toast("Badge : "+b[2][li]),1400);}});
}

/* =====================================================================
   9. Navigation
   ===================================================================== */
let ROUTE={v:"home"},flipped=false,confirm_=null,RS=null,installEvt=null;
function parseHash(){
  const h=decodeURIComponent((location.hash||"").slice(1));
  let m;
  if((m=/^u\/([A-Za-z0-9_-]+)$/.exec(h)))return {v:"u",id:m[1]};
  if(!P)return {v:"welcome"};
  if((m=/^l\/(.+)$/.exec(h))&&LESSONS[m[1]])return {v:"lesson",id:m[1]};
  if((m=/^memo\/([a-z]+)$/.exec(h)))return {v:"memo",id:m[1]};
  if((m=/^a\/([a-z0-9-]+)$/.exec(h))&&window.advScene&&advScene(m[1]))return {v:"adv",id:m[1]};
  if((m=/^t\/((test|kilat)-\d+|ujian-a[12])$/.exec(h))&&C.bank)return {v:"bank",id:m[1]};
  if((m=/^p\/([A-Z]{2}-[A-Z0-9]{2,3})$/.exec(h))&&window.PROV&&PROV[m[1]])return {v:"prov",id:m[1]};
  if((m=/^c\/(\d+)$/.exec(h))&&window.CATALOG&&CATALOG[+m[1]])return {v:"cat",id:m[1]};
  if((m=/^v\/([a-z0-9-]+)$/.exec(h))&&window.CITIES&&CITIES.some(x=>x.id===m[1]))return {v:"ville",id:m[1]};
  if((m=/^it\/([a-z0-9-]+)$/.exec(h))&&window.ITINS&&ITINS.some(x=>x.id===m[1]))return {v:"it",id:m[1]};
  if(["path","review","stats","me","welcome","newprofile","map","provinces","facts","history","figures","game","quiz","classes","catalog","search","itins","favs","placement","start","culture","music","trends","spots","carte","prep","been","settings","memo","friends","journal","dico","trip"].includes(h))return {v:h};
  return {v:"home"};
}
function routeHash(r){return r.v==="prov"?"#p/"+r.id:r.v==="cat"?"#c/"+r.id:r.v==="it"?"#it/"+r.id:r.v==="ville"?"#v/"+r.id:r.v==="u"?"#u/"+r.id:r.v==="lesson"?"#l/"+r.id:r.v==="adv"?"#a/"+r.id:r.v==="memo"&&r.id?"#memo/"+r.id:r.v==="bank"?"#t/"+r.id:"#"+r.v;}
let NAVD=0;
function go(r){hush();if(typeof r==="string")r={v:r};ROUTE=r;flipped=false;confirm_=null;
  if(r.v!=="review")RS=null;
  if(r.v==="lesson"||r.v==="bank"){P.last=r.id;}
  try{const h=routeHash(r);if(location.hash!==h){history.pushState(null,"",h);NAVD++;}}catch(e){}
  window.scrollTo(0,0);render();}
function openItem(id){if(LESSONS[id]){pathSelect(id);go({v:"lesson",id});}else go({v:"bank",id});}
addEventListener("popstate",()=>{hush();NAVD=Math.max(0,NAVD-1);ROUTE=parseHash();RS=null;flipped=false;render();});

const ICONS={
 home:'<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>',
 path:'<svg viewBox="0 0 24 24"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/></svg>',
 learn:'<svg viewBox="0 0 24 24"><path d="M12 6.5C10 5 7 4.5 3 5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5z"/><path d="M12 6.5V20"/></svg>',
 review:'<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.6-4.5L3 9"/><path d="M3 4v5h5"/><path d="M4 13a8 8 0 0 0 14.6 4.5L21 15"/><path d="M21 20v-5h-5"/></svg>',
 stats:'<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 map:'<svg viewBox="0 0 24 24"><path d="M2 15q3-2 5 0t5 0"/><path d="M12 17q3-2.5 5-.5t5-.5"/><path d="M6 12c1.5-3 4-4 7-3.5 2 .3 3-1 5-.5"/><circle cx="16" cy="5" r="1.6"/></svg>',
 history:'<svg viewBox="0 0 24 24"><path d="M4 20h16M5 17h14M6 17V9M10 17V9M14 17V9M18 17V9M4 9h16L12 4z"/></svg>',
 culture:'<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
 classes:'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>',
 me:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
 adv:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>'};
/* ---------- Appareil : PC (souris + grand écran), tablette (doigt, écran moyen), téléphone (pouce) ----------
   On ne regarde pas que la largeur : une tablette en paysage est aussi large qu'un petit PC mais se pilote au doigt.
   DB.dev force un affichage (Profil > Affichage) ; sinon détection automatique. */
function devAuto(){const w=innerWidth,h=innerHeight,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  if(w<600||(!fine&&Math.min(w,h)<500))return "tel";if(fine&&w>=1024)return "pc";return "tab";}
function DEV(){const f=DB.dev;return f==="pc"||f==="tab"||f==="tel"?f:devAuto();}
function applyDev(){const d=DEV(),r=document.documentElement;if(r.dataset.dev!==d){r.dataset.dev=d;return true;}return false;}
applyDev();
let DEVT=0;addEventListener("resize",()=>{clearTimeout(DEVT);DEVT=setTimeout(()=>{if(applyDev()&&P&&C&&ROUTE.v!=="lesson")render();},150);});
try{matchMedia("(pointer:fine)").addEventListener("change",()=>{if(applyDev()&&P&&C)render();});}catch(e){}
/* Grandes entrées. Téléphone : 5 onglets, Ma prof rangée dans Apprendre. PC et tablette : Ma prof a sa propre entrée. */
const NAVL={home:["Mon voyage","Mon voyage"],review:["Réviser","Réviser"],memo:["Mémo","Mémo"],map:["Découvrir","Découvrir"],me:["Mon carnet","Carnet"]};
/* V2 : 4 onglets identiques sur tous les appareils et pour tous les pays. Ce qui sort de la V1 (voyage pratique, actus, musique) est masqué, pas supprimé. */
const HIDDEN=["culture","music","trends","spots","prep","itins","it"];
/* 2026-12 : Mon voyage (Aventure + Programme), Réviser, Mémo, Mon carnet. Découvrir passe en second plan (lien sous le menu). */
function tabRoutes(){return PLAT()?["home","review","memo","me"]:["home","path","review","stats","me"];}
function tabOf(v){if(PLAT()){if(["path","lesson","bank","placement","start","classes","adv","trip"].includes(v))return "home";if(["provinces","facts","prov","game","catalog","cat","carte","ville","history","figures","quiz","favs"].includes(v))return "map";if(["stats","been","settings","friends","journal","dico"].includes(v))return "me";return v;}if(v==="lesson"||v==="bank"||v==="placement")return "path";if(PLAT()){if(v==="review"||(v==="classes"&&DEV()==="tel"))return "path";if(v==="provinces"||v==="facts"||v==="prov"||v==="game"||v==="catalog"||v==="cat"||v==="itins"||v==="it"||v==="spots"||v==="carte"||v==="prep"||v==="ville")return "map";if(v==="favs"||v==="stats"||v==="been")return "me";if(["history","figures","quiz","music","trends"].includes(v))return "culture";}return v;}
/* Sous-rubriques regroupées : 4 au plus par section (Voyage 9 → 4, Culture 6 → 4). */
const SUBS={home:[["home","Mon voyage"],["trip","Mon trajet"],["path","Programme"],["classes","Cours avec un prof"]],map:[["map","Carte"],["catalog","À goûter, à voir"],["history","Histoire"],["favs","Mes favoris"]],me:[["me","Mon carnet"],["journal","Mon histoire"],["stats","Statistiques"],["settings","Réglages"]]};
function homeSubs(){const a=SUBS.home.slice();if(C&&C.code==="id"&&window.placementView)a.splice(2,0,["placement","Test de niveau"]);return a;}
/* sous-rubrique active pour chaque écran (les adresses des écrans ne changent pas) */
function subOf(v){return ({friends:"journal",dico:"journal",been:"me",adv:"home",carte:"map",provinces:"map",prov:"map",facts:"map",game:"map",ville:"map",cat:"catalog",figures:"history",quiz:"history",lesson:"path",bank:"path",start:"home"})[v]||v;}
const LABEL={start:"Par où commencer ?",placement:"Test de niveau",home:"Mon voyage",trip:"Mon trajet",adv:"Aventure",friends:"Amis",journal:"Journal de voyage",dico:"Dictionnaire",path:"Programme",review:"Réviser",stats:"Statistiques",classes:"Cours avec un prof",map:"Découvrir",settings:"Réglages",memo:"Mémo",culture:"Pop-culture & actualités",music:"Musique",trends:"Tendances",spots:"Bonnes adresses",carte:"Carte",prep:"Avant de partir",catalog:"À goûter, à voir",itins:"Itinéraires",favs:"Mes favoris",been:"Carnet de voyage",provinces:"Régions",facts:"Chiffres",game:"Jeu",history:"Histoire",figures:"Figures",quiz:"Quiz",me:"Mon carnet",search:"Recherche"};
function tabs(){
  const map=tabRoutes(),cur=tabOf(ROUTE.v),plat=PLAT(),dev=DEV(),sv=subOf(ROUTE.v),base=t.tabsBase||t.tabs;
  const due=P?srsDue().length+mistValid().length:0,badge="review",dot=due?'<span class="dotn">'+(due>99?"99+":due)+'</span>':"";
  const lab=(r,i)=>plat?NAVL[r][dev==="pc"?0:1]:base[i][1];
  let h='<button class="side-brand" data-act="tab" data-v="home" aria-label="Accueil">'+logo()+'<span class="wm">kita<span>belajar</span></span></button>';
  /* Découvrir : en second plan, sous les 4 entrées (ordinateur et tablette ; sur téléphone, carte depuis Mon voyage) */
  const don=cur==="map",disc=plat&&dev!=="tel"?'<div class="tab-sep" aria-hidden="true"></div><button class="tab tab2'+(don?" on":"")+'" data-act="tab" data-v="map"'+(don?' aria-current="page"':"")+'><span class="ico">'+ICONS.map+'</span><span class="tlab">'+esc(NAVL.map[dev==="pc"?0:1])+'</span></button>'+(don&&dev==="pc"?'<div class="subs">'+SUBS.map.map(y=>'<button class="sub'+(y[0]===sv?" on":"")+'" data-act="tab" data-v="'+y[0]+'"'+(y[0]===sv?' aria-current="page"':"")+'>'+esc(y[1])+'</button>').join("")+'</div>':""):"";
  map.forEach((r,i)=>{const on=r===cur,me=r==="me"&&plat&&dev==="tab";if(r==="me")h+=disc;
    h+='<button class="tab'+(on?" on":"")+(me?" tme":"")+'" data-act="tab" data-v="'+r+'"'+(on?' aria-current="page"':"")+'><span class="ico">'+(me?avatarHtml():ICONS[plat&&r==="home"?"path":plat&&r==="memo"?"learn":r])+'</span><span class="tlab">'+esc(lab(r,i))+'</span>'+(r===badge?dot:"")+'</button>';
    const SB=r==="home"?homeSubs():SUBS[r];if(plat&&dev==="pc"&&on&&SB)h+='<div class="subs">'+SB.map(y=>'<button class="sub'+(y[0]===sv?" on":"")+'" data-act="tab" data-v="'+y[0]+'"'+(y[0]===sv?' aria-current="page"':"")+'>'+esc(y[1])+'</button>').join("")+'</div>';});
  $("#tabs-in").innerHTML=h;
  $("#tabs-in").style.setProperty("--ntabs",map.length);
}
/* téléphone : la barre d'onglets s'efface en descendant et revient dès qu'on remonte (plus de place pour le contenu) */
let SCY=0;addEventListener("scroll",()=>{const y=scrollY,b=document.body;if(DEV()!=="tel"){b.classList.remove("tabs-away");SCY=y;return;}
  if(y>SCY+8&&y>120)b.classList.add("tabs-away");else if(y<SCY-8||y<60)b.classList.remove("tabs-away");if(Math.abs(y-SCY)>8)SCY=y;},{passive:true});
function crumbs(){const v=ROUTE.v,top=tabOf(v),c=[];if(!PLAT())return c;
  if(top!=="home"&&top!==v||["prov","cat","it","ville"].includes(v))c.push([top,LABEL[top]]);
  if(v==="prov"){c.push(["provinces","Provinces"]);c.push([null,PROV[ROUTE.id]?PROV[ROUTE.id].n:""]);}
  else if(v==="cat"){c.push(["catalog","À goûter, à voir"]);c.push([null,CATALOG[+ROUTE.id]?CATALOG[+ROUTE.id].n:""]);}
  else if(v==="it"){const it=(window.ITINS||[]).find(x=>x.id===ROUTE.id);c.push(["itins","Itinéraires"]);c.push([null,it?it.t:""]);}
  else if(v==="ville"){const ci=(window.CITIES||[]).find(x=>x.id===ROUTE.id);c.push([null,ci?ci.n:""]);}
  else if(v!=="home")c.push([null,LABEL[v]||""]);
  return c;}
function barNav(){const root=["home","review","memo","map","me"].includes(ROUTE.v),b=$("#bback");if(b)b.hidden=root&&!NAVD||ROUTE.v==="home";
  const cr=$("#crumb");if(cr)cr.innerHTML=crumbs().map((x,i,a)=>x[0]&&i<a.length-1?'<button data-act="tab" data-v="'+x[0]+'">'+esc(x[1])+'</button><span class="sep">›</span>':'<b>'+esc(x[1])+'</b>').join("");}
/* pastilles défilantes : la sous-rubrique active reste visible */
function pillsInView(){document.querySelectorAll(".app .subnav").forEach(n=>{const o=n.querySelector(".on");if(o&&n.scrollWidth>n.clientWidth)n.scrollLeft=Math.max(0,o.offsetLeft-n.offsetLeft-16);});}
function render(){mSheetOff();document.body.classList.remove("tabs-away");document.documentElement.dataset.brand=P&&C?C.code:"neutre";applyDev();render0();afterRender();if(UID){const bb=$("#bback");if(bb)trNode(bb);}pillsInView();if(P&&C&&ROUTE.v!=="lesson")try{checkBadges();}catch(e){}if(ROUTE.v==="carte"||ROUTE.v==="map"&&PLAT())mapInit();if(window.MEDIA)hydrateWp();lswRender();}
function render0(){
  if(RECOVER)return recoverView();
  if(ROUTE.v==="u")return pubView();
  if(!P&&ROUTE.v!=="welcome")ROUTE={v:"welcome"};
  const v=ROUTE.v,inLesson=v==="lesson"||v==="adv";
  $("#tabs").hidden=inLesson||v==="welcome"||v==="newprofile";$("#nav").hidden=v!=="lesson";$("#bar").hidden=inLesson||v==="welcome"||v==="newprofile";
  document.body.classList.toggle("has-tabs",!$("#tabs").hidden);document.body.classList.toggle("in-lesson",inLesson);document.body.classList.toggle("in-adv",v==="adv");
  if(P){save();checkBadges();}
  if(!DB.ui&&(!P||v==="welcome"||v==="newprofile")){$("#bar").hidden=true;return langView();}
  if(v==="welcome"||v==="newprofile")return welcome();
  document.documentElement.dataset.course=C.code;
  tabs();barStats();barNav();
  $("#app").classList.remove("ldw");$("#app").classList.toggle("read",["prov","cat","lesson","bank"].includes(v));
  if(v==="home")return window.advOn&&advOn()?advHome():home();
  if(v==="adv")return window.advOn&&advOn()?advPlay():home();
  if(v==="friends"&&window.advOn&&advOn())return advFriends();
  if(v==="journal"&&window.advOn&&advOn())return advJournal();
  if(v==="dico"&&window.advOn&&advOn())return advDico();
  if(v==="path")return path();
  if(v==="review")return review();
  if(v==="stats")return stats();
  if(v==="me")return PLAT()?carnet():me();
  if(v==="settings")return me();
  if(v==="search")return searchView();
  if(PLAT()){if(HIDDEN.includes(v)){ROUTE={v:"map"};try{history.replaceState(null,"","#map");}catch(e){}return jelajah();}if(v==="map")return jelajah();if(v==="carte")return jelajah();if(v==="prep")return prepView();if(v==="ville")return cityView();if(v==="provinces")return provinces();if(v==="facts")return facts();if(v==="prov"){provView();return listDetail();}if(v==="history")return history_();if(v==="figures")return figures();if(v==="culture")return newsView();if(v==="music")return musicView();if(v==="trends")return trendsView();if(v==="spots")return spotsView();if(v==="game")return gameWhere();if(v==="quiz")return gameOrder();if(v==="classes")return classes();if(v==="catalog")return catalog();if(v==="cat")return catView();if(v==="itins")return itins();if(v==="it")return itinView();if(v==="favs")return favsView();if(v==="been")return beenView();}
  else if(["map","carte","prep","spots","ville","provinces","facts","prov","history","figures","game","quiz","classes","catalog","cat"].includes(v)){ROUTE={v:"home"};return home();}
  if(v==="placement"&&C.code==="id"&&window.placementView)return placementView();
  if(v==="placement"){ROUTE={v:"path"};try{history.replaceState(null,"","#path");}catch(e){}return path();} /* pas de test de niveau pour ce cours : on montre le parcours */
  if(v==="start")return startView();
  if(v==="bank")return bankView();
  if(v==="lesson"&&LESSONS[ROUTE.id].stub){const id=ROUTE.id;ensureLesson(id).then(()=>{if(ROUTE.v==="lesson"&&ROUTE.id===id)render();}).catch(()=>toast("Leçon indisponible hors connexion pour l'instant."));
    $("#app").innerHTML='<div class="card plain"><p class="muted">Chargement de la leçon…</p></div>';return;}
  if(v==="lesson"){pathSelect(ROUTE.id);const k=LESSONS[ROUTE.id].kind;return k==="pre"?preLesson():k==="recap"?recap():k==="test"?exam():sxOn(LESSONS[ROUTE.id])?seance():k==="jalan"?jalan():k==="gram"?gram():k==="bilan"?bilanView():lesson();}
  if(v==="memo")return memoView();
  if(v==="trip")return tripView();
  ROUTE={v:"home"};try{history.replaceState(null,"","#home");}catch(e){}return home(); /* écran inconnu ou indisponible : retour à l'accueil plutôt qu'un écran figé */
}

/* =====================================================================
   Plateforme pays : Jelajah (carte, provinces, chiffres), Sejarah, Mon Indonésie
   ===================================================================== */
const MED=()=>(window.MEDIA||{prov:{},item:{},hist:[],fig:[]});
const PLAT=()=>C&&!!CTRY[C.code]&&!!window.PROV&&!!window.GEO;
let MAPZ="all",MAPSEL=null,MAPVB=null;
const ISLOF=k=>{const x=(window.ISLANDS||[]).find(i=>i[2].includes(k));return x||["","",[]];};
let BB=null;
function geoBoxes(){if(BB)return BB;BB={};GEO.p.forEach(p=>{const n=p.d.match(/-?\d+(\.\d+)?/g).map(Number);let a=1e9,b=1e9,c=-1e9,d=-1e9;
  for(let i=0;i+1<n.length;i+=2){a=Math.min(a,n[i]);c=Math.max(c,n[i]);b=Math.min(b,n[i+1]);d=Math.max(d,n[i+1]);}BB[p.k]=[a,b,c,d];});return BB;}
function vbFor(keys,pad){const bb=geoBoxes();let a=1e9,b=1e9,c=-1e9,d=-1e9;keys.forEach(k=>{const x=bb[k];if(!x)return;a=Math.min(a,x[0]);b=Math.min(b,x[1]);c=Math.max(c,x[2]);d=Math.max(d,x[3]);});
  pad=pad==null?.12:pad;let w=c-a,h=d-b;const r=GEO.w/GEO.h;
  if(w/h<r*.75){const nw=h*r*.75;a-=(nw-w)/2;w=nw;}else if(w/h>r){const nh=w/r;b-=(nh-h)/2;h=nh;}
  return [a-w*pad,b-h*pad,w*(1+2*pad),h*(1+2*pad)].map(v=>+v.toFixed(1));}
function provUnitsDone(k){const p=PROV[k];if(!p||!p.units)return false;
  return p.units.some(n=>{const u=C.units.find(x=>x.n===n);return u&&u.items.some(i=>i.type==="lesson"&&itemDone(i));});}
function provSeen(k){return isFav("p:"+k);}
function seenCount(){return GEO.p.filter(p=>provSeen(p.k)).length;}
function mapSvg(o){o=o||{};const vb=o.vb||[0,0,GEO.w,GEO.h],c=GEO.p.reduce((m,p)=>(m[p.k]=p.c,m),{});
  let s='<svg class="jmap'+(o.cls?" "+o.cls:"")+'" id="'+(o.id||"")+'" viewBox="'+vb.join(" ")+'" role="img" aria-label="Carte des provinces d\'Indonésie">';
  s+='<g class="sea" aria-hidden="true"><path d="M-200 '+(GEO.h*.2)+'q60-8 120 0t120 0" /></g><g class="pvs">';
  if(o.isl)s+=mapZones(o);
  else GEO.p.forEach((p,i)=>{const pr=PROV[p.k]||{},cl="pv"+(pr.lead?" full":"")+(o.seen!==false&&provSeen(p.k)?" seen":"")+(o.sel===p.k?" sel":"")+(o.hl&&o.hl.includes(p.k)?" hl":"")+(o.been&&o.been.includes(p.k)?" been":"")+(o.earned&&o.earned.includes(p.k)?" earned":"")+(o.good===p.k?" good":"")+(o.bad===p.k?" bad":"");
    s+='<path class="'+cl+'" d="'+p.d+'" pathLength="1" style="--i:'+i+'"'+(o.inert?"":' data-act="'+(o.act||"prov")+'" data-k="'+p.k+'" tabindex="0"')+'><title>'+esc(pr.n||p.k)+'</title></path>';});
  s+='</g>';
  if(o.path){const pts=o.pts;let d=o.path;
    s+='<path class="route" d="'+d+'"/>'+pts.map(p=>'<circle class="stop" cx="'+p[0]+'" cy="'+p[1]+'" r="1.6"/>').join("");}
  if(o.sel&&c[o.sel])s+='<circle class="pin" cx="'+c[o.sel][0]+'" cy="'+c[o.sel][1]+'" r="2.2"/>';
  return s+'</svg>';}
/* carte de Découvrir : une zone (île ou groupe de régions) par groupe et par couleur ; survolée ou ouverte, elle ressort, les autres pâlissent (index.html, .ig) */
function mapZones(o){const g=GEO.p.reduce((m,p)=>(m[p.k]=p,m),{});
  return ((window.SCENES||{}).deco||"")+'<path class="mshade" aria-hidden="true" transform="translate(0 2.4)" d="'+GEO.p.map(p=>p.d).join("")+'"/>'+ISLANDS.map(i=>'<g class="ig'+(MAPZ===i[0]?" on":"")+'" data-z="'+i[0]+'" style="--c:'+zoneCol(i[0])+'">'+i[2].filter(k=>g[k]).map((k,j)=>{const n=(PROV[k]||{}).n||k;
    return '<path class="pv'+(o.sel===k?" sel":"")+(o.been.includes(k)?" been":"")+(o.earned.includes(k)?" earned":"")+'" d="'+g[k].d+'" style="--t:'+[0,16,30][j%3]+'%" data-act="prov" data-k="'+k+'" tabindex="0" role="button" aria-label="'+esc(n)+'"></path>';}).join("")+'</g>').join("");}
/* région précédente et suivante, dans l'ordre des zones */
function regNav(k){const L=ISLANDS.flatMap(i=>i[2]).filter(x=>PROV[x]),n=L.indexOf(k),b=(x,d)=>'<button class="rnb'+(d>0?" nx":"")+'" data-act="openprov" data-k="'+x+'" style="--c:'+zoneCol(ISLOF(x)[0])+'">'+regScene(x)+'<span><small>'+esc(d>0?pTxt("Région suivante","Next region","Daerah berikutnya"):pTxt("Région précédente","Previous region","Daerah sebelumnya"))+'</small><b>'+esc(PROV[x].n)+'</b></span></button>';
  return '<nav class="rnav notr" aria-label="'+esc(pTxt("Autres régions","Other regions","Daerah lain"))+'">'+b(L[(n-1+L.length)%L.length],-1)+b(L[(n+1)%L.length],1)+'</nav>';}
const zoneCol=z=>((window.SCENES||{}).col||{})[z]||"var(--accent)";
/* scène vectorielle d'une région ou d'une zone (countries/<pays>/scenes.js) ; fb = repli si le pays n'en a pas */
function regScene(k,cls,fb){const S=window.SCENES,a=S&&S.art[S.of[k]||S.isl[k]];return a?KBSCN.svg(a,cls):(fb||"");}
/* en-tête illustré des fiches région et ville : texte, scène et place sur la carte */
function sheetHero(k,o){const isl=ISLOF(k);
  return '<section class="rhero" style="--c:'+zoneCol(isl[0])+'"><div class="rht"><span class="eyebrow">'+esc(o.eye)+'</span><h1'+(o.notr?' class="notr"':"")+'>'+esc(o.t)+'</h1>'+(o.sub?'<p>'+esc(o.sub)+'</p>':"")+(o.btn||"")+'</div><div class="rhs">'+regScene(k)+'<span class="rhm">'+mapSvg({vb:vbFor(isl[2],.08),sel:k,inert:true,seen:false,cls:"mini"})+'</span></div></section>';}
function subnav(items,cur){return '<nav class="subnav" aria-label="Sous-sections">'+items.map(x=>'<button class="'+(x[0]===cur?"on":"")+'" data-act="tab" data-v="'+x[0]+'"'+(x[0]===cur?' aria-current="page"':"")+'>'+esc(x[1])+(x[2]?'<span class="dotn">'+x[2]+'</span>':"")+'</button>').join("")+'</nav>';}
function seg2(items,cur){return '<nav class="subnav sub2" aria-label="Rubriques">'+items.map(x=>'<button class="'+(x[0]===cur?"on":"")+'" data-act="tab" data-v="'+x[0]+'"'+(x[0]===cur?' aria-current="page"':"")+'>'+esc(x[1])+'</button>').join("")+'</nav>';}
function belajarNav(cur){if(!PLAT()||cur==="review")return "";return subnav(homeSubs(),cur==="lesson"||cur==="bank"?"path":cur);}
/* Carnet en 4 entrées : Mon carnet (dont Lieux visités), Mon histoire (journal, amis, dictionnaire de l'Aventure), Statistiques, Réglages */
function sayaNav(cur){if(!PLAT())return "";const story=["journal","friends","dico"].includes(cur),g=story?"journal":cur==="been"?"me":cur;
  return subnav(SUBS.me,g).replace('class="subnav"','class="subnav keep"')+(story?seg2([["journal","Journal"],["friends","Amis"],["dico","Dictionnaire"]],cur):"");}
function jelajahNav(cur){const g=subOf(cur);let h=subnav(SUBS.map,g);
  if(["carte","map","provinces","facts","game"].includes(cur))h+=seg2([["map","Carte"],["provinces","Régions"],["facts","Chiffres"],["game","Jeu"]],cur==="carte"?"map":cur);
  else if(cur==="prep"||cur==="itins")h+=seg2([["prep","Avant de partir"],["itins","Itinéraires"]],cur);
  return h;}
function sejarahNav(cur){const g=subOf(cur);let h=subnav(SUBS.map,g);
  if(["history","figures","quiz"].includes(cur))h+=seg2([["history","Histoire"],["figures","Figures"],["quiz","Avant ou après ?"]],cur);
  return h;}
function provCard(k,big){const p=PROV[k],isl=ISLOF(k);
  return '<button class="pcard'+(big?" big":"")+'" data-act="openprov" data-k="'+k+'">'+(window.SCENES?'<span class="pcs">'+regScene(k)+'</span>':wimg(MED().prov[k],"pc"+(big?" big":""),p.vig?vig(p.vig,"pv-vig"):(big?'<span class="cat-ph">'+mapSvg({vb:vbFor([k],.6),sel:k,inert:true,seen:false,cls:"mini"})+'</span>':'<span class="pmono">'+esc(p.n.replace(/^(DKI|DI) /,"").slice(0,2))+'</span>')))+
    '<span class="t"><span class="eyebrow">'+esc(isl[1])+'</span><b>'+esc(p.n)+'</b><span class="small muted">'+esc("Capitale : "+p.cap)+'</span></span>'+(provSeen(k)?'<span class="seen-dot fav" title="Dans mes favoris">'+HEART+'</span>':'<span class="go">→</span>')+'</button>';}

/* Nouvelle version publiée : si rien n'a encore été touché, la page se recharge seule ; sinon un bouton le propose (jamais en pleine leçon sans accord). */
let SWACT=false;["pointerdown","keydown"].forEach(e=>addEventListener(e,()=>{SWACT=true;},{once:true,capture:true}));
function swUpdate(reg){const had=!!navigator.serviceWorker.controller;let done=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!had||done)return;done=true;if(SWACT)swBar();else location.reload();});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)reg.update().catch(()=>{});});}
function swBar(){if($("#upd"))return;const d=document.createElement("div");d.id="upd";d.className="updbar notr";d.setAttribute("role","status");
  d.innerHTML='<span>'+esc(pTxt("Une nouvelle version est prête.","A new version is ready.","Versi baru sudah siap."))+'</span><button class="btn sm primary" type="button">'+esc(pTxt("Mettre à jour","Update","Perbarui"))+'</button>';
  d.querySelector("button").addEventListener("click",()=>location.reload());document.body.appendChild(d);}
/* ---------- La carte : on se déplace librement (glisser, molette, pincer). Une zone touchée s'ouvre en grand,
   une région touchée ouvre sa fenêtre : à droite de la carte sur ordinateur, feuille en bas d'écran sur téléphone. ---------- */
function jelajah(){
  const earned=[...new Set(travelStages().filter(x=>x.done&&x.k).map(x=>x.k))],been=beenProv();
  let h=hero(K().nRegs,"Découvrir","Carte du pays","h1")+jelajahNav("carte")+
   '<div class="mapstage'+(MAPZ==="all"?"":" foc")+'" id="mstage">'+mapSvg({id:"imap",vb:MAPVB||[0,0,GEO.w,GEO.h],isl:true,sel:MAPSEL,been,earned}).replace(/<\/svg>$/,'<g class="mlabels notr"></g></svg>')+
   '<div class="mtop"><div class="mchips" role="group" aria-label="Îles">'+[["all","Tout l'archipel"]].concat(ISLANDS.map(i=>[i[0],i[1]])).map(x=>'<button class="mchip'+(x[0]===MAPZ?" on":"")+'" data-act="isl" data-z="'+x[0]+'" aria-pressed="'+(x[0]===MAPZ)+'">'+(x[0]==="all"?"":'<i style="background:'+zoneCol(x[0])+'"></i>')+'<span>'+esc(x[1])+'</span></button>').join("")+'</div></div>'+
   '<div class="mctl" role="group" aria-label="Zoom"><button data-act="mzoom" data-d="1" aria-label="Zoomer">'+ik("plus")+'</button><button data-act="mzoom" data-d="-1" aria-label="Dézoomer">'+ik("minus")+'</button><button data-act="isl" data-z="all" aria-label="Voir tout l\'archipel">'+ik("fit")+'</button></div>'+
   '<div class="mtip notr" id="mtip" aria-hidden="true" hidden></div>'+
   '<div class="mhint small notr" aria-hidden="true">'+esc(DEV()==="pc"?pTxt("Clique sur une région pour la découvrir","Click a region to discover it","Klik satu wilayah untuk menjelajahinya"):pTxt("Touche une zone, puis une région","Tap an area, then a region","Sentuh satu area, lalu satu wilayah"))+'</div>'+
   '<div class="mpop" id="mpop" hidden></div></div>'+
   '<div id="mlist" class="mlist">'+mapList()+'</div>'+
   '<section class="kb-map-pass notr"><div><b>'+esc(pTxt("Ton voyage d’apprentissage","Your learning journey","Perjalanan belajarmu"))+'</b><p class="small muted">'+esc(pTxt("Les contours verts signalent les régions associées à des unités terminées. Toutes les régions restent à découvrir librement.","Green outlines mark regions linked to completed units. Explore all regions freely.","Garis hijau menandai wilayah terkait unit selesai. Semua wilayah bebas dijelajahi."))+'</p></div><button class="btn sm" data-act="tab" data-v="me">'+esc(pTxt("Mon passeport","My passport","Paspor saya"))+' →</button></section>'+
   '<p class="small muted credit">'+esc(K().credit)+'</p>';
  $("#app").innerHTML=h;}
/* sous la carte : les zones, ou les régions de la zone ouverte */
function mapList(){const bp=beenProv(),isl=ISLANDS.find(i=>i[0]===MAPZ);
  if(isl)return '<h2>'+esc(isl[1])+'</h2><div class="stack">'+isl[2].map(k=>provCard(k)).join("")+'</div>';
  return '<h2>Les grandes îles</h2><div class="islgrid">'+ISLANDS.map(i=>{const n=i[2].filter(k=>bp.includes(k)).length;return '<button class="islc" data-act="isl" data-z="'+i[0]+'" style="--c:'+zoneCol(i[0])+'">'+regScene(i[0],"isl")+'<span class="ccat-t"><b>'+esc(i[1])+'</b><span class="small muted">'+i[2].length+' province'+(i[2].length>1?"s":"")+' · '+n+' visitée'+(n>1?"s":"")+'</span></span></button>';}).join("")+'</div>';}
let MDRAG=0,MRO=null;
function pinXY(p){const g=window.GEO&&GEO.proj;if(g)return [g.x0+(p.lon-g.lon0)*g.kx*g.k,g.y0+(g.lat1-p.lat)*g.k];return [4.5+(p.lon-95.01)*21.552,6.3+(5.835-p.lat)*21.552];}
/* vue courante : le viewBox suit toujours les proportions de la scène (1 unité = même taille en x et en y) */
function mStage(){const st=$("#mstage"),m=$("#imap");if(!st||!m)return null;const r=m.getBoundingClientRect();return {st,m,r,ar:r.height/Math.max(1,r.width)};}
function mFit(box,pad){const S=mStage();if(!S)return box;pad=pad==null?.06:pad;let [x,y,w,h]=box;x-=w*pad;y-=h*pad;w*=1+2*pad;h*=1+2*pad;
  const need=w*S.ar;if(need>=h){y-=(need-h)/2;h=need;}else{const nw=h/S.ar;x-=(nw-w)/2;w=nw;h=nw*S.ar;}return [x,y,w,h];}
/* même calcul en gardant une bande libre à droite (px) pour la fenêtre de région */
function mFitL(box,right){const S=mStage();if(!S)return box;const W=S.r.width,H=S.r.height,[x,y,w,h]=box,u=Math.max(w/(W-right),h/H)*1.14;
  return [x+w/2-u*(W-right)/2,y+h/2-u*H/2,u*W,u*H];}
function mClamp(v){const S=mStage();if(!S)return v;let [x,y,w,h]=v;const maxW=GEO.w*1.6,minW=GEO.w/14;
  if(w>maxW){const k=maxW/w;x+=(w-maxW)/2;y+=(h-h*k)/2;w=maxW;h*=k;}if(w<minW){const k=minW/w;x-=(minW-w)/2;y-=(h*k-h)/2;w=minW;h*=k;}
  const mx=w*.35,my=h*.35;x=Math.min(Math.max(x,-mx),GEO.w-w+mx);y=Math.min(Math.max(y,-my),GEO.h-h+my);if(w>GEO.w+2*mx)x=(GEO.w-w)/2;if(h>GEO.h+2*my)y=(GEO.h-h)/2;return [x,y,w,h];}
function mSet(v,anim){const S=mStage();if(!S)return;v=mClamp(v);
  const done=()=>{MAPVB=v;mDecor();};
  if(!anim||!MAPVB||(matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)){S.m.setAttribute("viewBox",v.map(n=>n.toFixed(2)).join(" "));done();return;}
  const from=MAPVB.slice(),t0=performance.now(),D=600;MAPVB=v;
  (function step(now){const q=Math.min(1,(now-t0)/D),e=1-Math.pow(1-q,3),c=from.map((a,i)=>a+(v[i]-a)*e);S.m.setAttribute("viewBox",c.map(n=>n.toFixed(2)).join(" "));MAPVB=c;mDecor();if(q<1)requestAnimationFrame(step);else done();})(t0);}
function mZoomAt(f,px,py){const S=mStage();if(!S||!MAPVB)return;const [x,y,w,h]=MAPVB,ux=x+px/S.r.width*w,uy=y+py/S.r.height*h,nw=w/f,nh=h/f;
  mSet([ux-(ux-x)/f,uy-(uy-y)/f,nw,nh]);}
/* noms des régions, dès que la vue est assez proche */
function mDecor(){const S=mStage();if(!S||!MAPVB)return;const [x,y,w,h]=MAPVB,u=w/S.r.width,lab=S.m.querySelector(".mlabels");if(!lab)return;
  let t="";if(w<GEO.w/(MAPZ==="all"?3.2:1.7)){const fs=(DEV()==="tel"?10.5:12)*u,put=[];GEO.p.forEach(p=>{const q=p.c,n=PROV[p.k]&&PROV[p.k].n.replace(/^(DKI|DI) /,"");if(!q||!n||(MAPZ!=="all"&&ISLOF(p.k)[0]!==MAPZ)||q[0]<x||q[0]>x+w||q[1]<y||q[1]>y+h)return;
    const W=n.length*fs*.56,b=[q[0]-W/2,q[1]-fs*.6,q[0]+W/2,q[1]+fs*.6];if(put.some(c=>b[0]<c[2]&&b[2]>c[0]&&b[1]<c[3]&&b[3]>c[1]))return;put.push(b);
    t+='<text x="'+q[0]+'" y="'+q[1]+'" font-size="'+fs.toFixed(2)+'" style="stroke-width:'+(3*u).toFixed(2)+'">'+esc(n)+'</text>';});}lab.innerHTML=t;}
const mPhone=()=>{const S=mStage();return DEV()==="tel"||!!S&&S.r.width<700;};
function mSheetOff(){const e=$("#msheet");if(e)e.remove();}
/* vue de la zone ouverte ; la région choisie laisse la place de sa fenêtre à droite */
function mTarget(){const isl=ISLANDS.find(i=>i[0]===MAPZ);
  if(!isl)return mFit(DEV()==="tel"?(GEO.tel||[0,0,GEO.w,GEO.h]):[0,0,GEO.w,GEO.h],.02);
  if(MAPSEL&&!mPhone())return mFitL(vbFor(isl[2],0),400);return mFit(vbFor(isl[2],0),.08);}
/* change de zone sans redessiner l'écran : la carte glisse, la liste du dessous suit */
function mZone(z){const st=$("#mstage"),old=MAPZ;MAPZ=z;if(!st)return;st.querySelector(".mhint").classList.add("out");st.classList.toggle("foc",z!=="all");
  st.querySelectorAll(".ig").forEach(g=>g.classList.toggle("on",g.dataset.z===z));
  st.querySelectorAll(".mchip").forEach(b=>{const on=b.dataset.z===z;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);if(on){const c=b.parentNode;c.scrollTo({left:b.offsetLeft-c.clientWidth/2+b.offsetWidth/2,behavior:"smooth"});}});
  if(old!==z){const l=$("#mlist");if(l)l.innerHTML=mapList();}
  mapInit.z=z;mSet(mTarget(),true);}
function mPick(k){const z=ISLOF(k)[0];
  /* téléphone, vue d'ensemble : les régions sont trop petites, le premier toucher ouvre la zone */
  if(k!==MAPSEL&&mPhone()&&MAPZ!==z&&ISLOF(k)[2].length>1&&MAPVB&&MAPVB[2]>GEO.w/3){MAPSEL=null;mZone(z);mapPop();return;}
  MAPSEL=MAPSEL===k?null:k;mZone(z);mapPop();}
/* fenêtre de région : scène, mot d'ici, puis la fiche de la région et celle de sa capitale */
function mapPop(){const m=$("#imap");if(!m)return;const k=MAPSEL,p=k&&PROV[k];
  m.querySelectorAll(".pv.sel").forEach(e=>e.classList.remove("sel"));mSheetOff();let pp=$("#mpop");pp.hidden=true;pp.innerHTML="";if(!p)return;
  const el=m.querySelector('.pv[data-k="'+k+'"]'),i=ISLOF(k),gc=gateCities(k).find(c=>c.n===p.cap),w=(p.phrases||[])[0];if(el)el.classList.add("sel");
  if(mPhone()){pp=document.createElement("div");pp.id="msheet";pp.className="mpop msheet";document.body.appendChild(pp);}
  pp.style.setProperty("--c",zoneCol(i[0]));pp.setAttribute("role","dialog");pp.setAttribute("aria-label",p.n);
  pp.innerHTML='<div class="mps">'+regScene(k)+'<button class="mpx" data-act="mpclose" aria-label="Fermer">'+ik("cross")+'</button></div><div class="mpb"><span class="eyebrow">'+esc(i[1])+(isBeen("p:"+k)?' · visitée':"")+'</span><div class="mph"><h3>'+esc(p.n)+'</h3>'+(p.pop?'<span class="small muted">'+esc(p.pop)+' hab.</span>':"")+'</div>'+
   (p.lead?'<p class="small clamp3">'+esc(p.lead)+'</p>':"")+
   (w?'<p class="mpw"><b class="notr" lang="'+C.lang+'">'+esc(w[0])+'</b>'+(w[1]!==w[0]?'<span class="small">'+esc(w[1])+'</span>':"")+'</p>':"")+
   (p.places&&p.places.length?'<p class="small mpl notr"><b>'+esc(pTxt("À voir","To see","Dikunjungi"))+'</b> '+esc(p.places.slice(0,3).map(x=>x[0]).join(" · "))+'</p>':"")+
   '<button class="btn primary" data-act="openprov" data-k="'+k+'">'+esc(pTxt("Découvrir ","Discover ","Jelajahi "))+'<span class="notr">'+esc(p.n)+'</span> →</button>'+
   (gc?'<button class="btn" data-act="city" data-id="'+gc.id+'">'+ik("flag")+' <span>Capitale : '+esc(p.cap)+'</span></button>':'<p class="small muted">Capitale : '+esc(p.cap)+'</p>')+
   '<div class="mpbtns">'+beenBtn("p:"+k,"sm")+favBtn("p:"+k)+'</div></div>';
  pp.hidden=false;pp.classList.add("in");}
function mapInit(){const S=mStage();if(!S)return;const {st,m}=S,target=mTarget();
  if(!MAPVB){m.setAttribute("viewBox",target.join(" "));MAPVB=target;mDecor();}else{m.setAttribute("viewBox",MAPVB.join(" "));mDecor();if(MAPVB.join()!==target.join()&&mapInit.z!==MAPZ)mSet(target,true);}
  mapInit.z=MAPZ;if(MAPSEL)mapPop();
  const tip=$("#mtip");
  m.addEventListener("pointerover",e=>{const v=e.pointerType==="mouse"&&e.target.closest(".pv");tip.hidden=!v;if(!v)return;const k=v.dataset.k;tip.style.setProperty("--c",zoneCol(ISLOF(k)[0]));tip.textContent=PROV[k].n;});
  m.addEventListener("pointermove",e=>{if(tip.hidden)return;const r=st.getBoundingClientRect(),W=tip.offsetWidth;tip.style.left=Math.max(8,Math.min(e.clientX-r.left-W/2,r.width-W-8))+"px";tip.style.top=Math.max(8,e.clientY-r.top-44)+"px";});
  m.addEventListener("pointerleave",()=>{tip.hidden=true;});
  /* téléphone : un toucher dans la mer, tout près d'une petite île, compte pour elle */
  m.addEventListener("click",e=>{if(!mPhone()||e.target.closest(".pv")||Date.now()-MDRAG<350||!MAPVB)return;const r=m.getBoundingClientRect(),k=r.width/MAPVB[2];let b=null,d=34;
    GEO.p.forEach(p=>{const q=Math.hypot((p.c[0]-MAPVB[0])*k-(e.clientX-r.left),(p.c[1]-MAPVB[1])*k-(e.clientY-r.top));if(q<d){d=q;b=p.k;}});if(b&&b!==MAPSEL)mPick(b);});
  m.addEventListener("keydown",e=>{const v=(e.key==="Enter"||e.key===" ")&&e.target.closest(".pv");if(v){e.preventDefault();mPick(v.dataset.k);}});
  const P_=new Map();let start=null,moved=0;
  m.addEventListener("pointerdown",e=>{if(e.button>0)return;P_.set(e.pointerId,[e.clientX,e.clientY]);start={vb:MAPVB.slice(),pts:new Map(P_)};moved=0;st.classList.add("grab");},{passive:true});
  const up=e=>{if(!P_.has(e.pointerId))return;P_.delete(e.pointerId);if(P_.size){start={vb:MAPVB.slice(),pts:new Map(P_)};}else{st.classList.remove("grab","drag");if(moved>6)MDRAG=Date.now();}};
  addEventListener("pointerup",up);addEventListener("pointercancel",up);
  m.addEventListener("pointermove",e=>{if(!P_.has(e.pointerId)||!start)return;P_.set(e.pointerId,[e.clientX,e.clientY]);const r=m.getBoundingClientRect(),[x,y,w,h]=start.vb;
    const a=[...P_.values()],b=[...start.pts.values()];if(a.length!==b.length)return;
    if(a.length===1){const dx=a[0][0]-b[0][0],dy=a[0][1]-b[0][1];moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));if(moved<=6)return;st.classList.add("drag");
      const v=mClamp([x-dx/r.width*w,y-dy/r.height*h,w,h]);m.setAttribute("viewBox",v.join(" "));MAPVB=v;mDecor();}
    else{const d0=Math.hypot(b[0][0]-b[1][0],b[0][1]-b[1][1]),d1=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);if(!d0)return;moved=99;
      const f=d1/d0,cx0=(b[0][0]+b[1][0])/2-r.left,cy0=(b[0][1]+b[1][1])/2-r.top,cx1=(a[0][0]+a[1][0])/2-r.left,cy1=(a[0][1]+a[1][1])/2-r.top,
        ux=x+cx0/r.width*w,uy=y+cy0/r.height*h,nw=w/f,nh=h/f;
      const v=mClamp([ux-cx1/r.width*nw,uy-cy1/r.height*nh,nw,nh]);m.setAttribute("viewBox",v.join(" "));MAPVB=v;mDecor();}});
  m.addEventListener("wheel",e=>{e.preventDefault();const r=m.getBoundingClientRect();mZoomAt(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),e.clientX-r.left,e.clientY-r.top);},{passive:false});
  m.addEventListener("dblclick",e=>{const r=m.getBoundingClientRect();mZoomAt(2,e.clientX-r.left,e.clientY-r.top);});
  if(MRO)MRO.disconnect();if("ResizeObserver" in window){MRO=new ResizeObserver(()=>{const S2=mStage();if(!S2||!MAPVB)return;const [x,y,w,h]=MAPVB,nh=w*S2.ar;if(Math.abs(nh-h)>.5){MAPVB=[x,y-(nh-h)/2,w,nh];m.setAttribute("viewBox",MAPVB.join(" "));}mDecor();});MRO.observe(m);}
  setTimeout(()=>{const hn=st.querySelector(".mhint");if(hn)hn.classList.add("out");},3200);}
function provinces(){
  let h=hero(K().nRegs,"Découvrir","Les provinces","h1")+jelajahNav("provinces");
  ISLANDS.forEach(i=>{h+='<h2 class="islh">'+esc(i[1])+' <span class="small muted">'+i[2].length+'</span></h2><div class="stack">'+i[2].map(k=>provCard(k)).join("")+'</div>';});
  $("#app").innerHTML=h;}
/* Lieux de la carte Google « Nos lieux » (mymap.js) qui n'ont pas de fiche : rangés dans leur région */
function pinBlock(k){const L=((window.MYMAP||{}).pins||[]).filter(x=>x.k===k&&!x.cat);if(!L.length)return "";
  return '<h2 class="notr">'+esc(pTxt("Autres lieux à repérer","More places to spot","Tempat lain yang menarik"))+'</h2><div class="stack">'+L.map(x=>'<a class="card plain rlink pinl" href="https://www.google.com/maps/search/?api=1&query='+x.lat+','+x.lon+'" target="_blank" rel="noopener"><b class="notr">'+esc(x.n)+'</b><span class="small muted notr">'+esc(MYMAP.layers[x.l][ENX()?1:0])+' · Google Maps ↗</span></a>').join("")+'</div>';}
/* Grandes villes d'une province : la capitale d'abord ; une ville qui a sa fiche y renvoie, sinon recherche du catalogue. */
function pcityBlock(k){const L=(window.PCITIES||{})[k];if(!L||!L.length)return "";const en=ENX(),p=PROV[k]||{};
  return '<h2 id="s-vil">Grandes villes</h2><div class="pcities">'+L.map(c=>{const ci=(window.CITIES||[]).find(x=>x.n===c[0]),cap=c[0]===p.cap||c[0].startsWith(p.cap+" "),
    cat=CATALOG.findIndex(x=>x.n===c[0]),act=ci?'data-act="city" data-id="'+ci.id+'"':cat>=0?'data-act="opencat" data-i="'+cat+'"':"";
    const inner='<span class="pci">'+ik(cap?"flag":"pin")+'</span><span class="t"><b class="notr">'+esc(c[0])+'</b><span class="small muted">'+esc(en?c[2]:c[1])+'</span></span>'+(cap?'<span class="tag">capitale</span>':"")+(act?'<span class="go">›</span>':"");
    return act?'<button class="pcity" '+act+'>'+inner+'</button>':'<div class="pcity">'+inner+'</div>';}).join("")+'</div>';}
function gateCities(k){const p=PROV[k]||{};return (window.CITIES||[]).filter(c=>c.k===k).sort((a,b)=>(b.n===p.cap)-(a.n===p.cap));}
function gateBlock(k){const L=gateCities(k),p=PROV[k]||{},en=ENX();if(!L.length)return "";
  return '<div class="gates'+(L.length>1?" two":"")+'">'+L.map(c=>{const cap=c.n===p.cap;return '<button class="gate" data-act="city" data-id="'+c.id+'">'+wimg(c.w,"gimg",'<span class="cat-ph">'+vig("bromo")+'</span>')+
   '<span class="gt"><span class="eyebrow">'+(cap?"La capitale":"Ville-porte")+(isBeen("v:"+c.id)?' · '+ik("stamp")+' visitée':"")+'</span><b class="notr">'+esc(c.n)+'</b><span class="small muted">'+esc(en?c.en:c.fr)+'</span><span class="gmeta small">'+(c.air&&c.air!=="—"?ik("plane")+' '+esc(c.air)+' · ':"")+esc(en?c.daysE:c.days)+(en?' recommended':' conseillés')+'</span></span><span class="go">→</span></button>';}).join("")+'</div>';}
/* Tablette (et PC) : écran « liste + fiche » côte à côte ; on change de province sans revenir en arrière. */
function listDetail(){const dev=DEV();if(dev==="tel"||innerWidth<900||ROUTE.v!=="prov"||!PROV[ROUTE.id])return;
  const app=$("#app"),cur=ROUTE.id,body=app.innerHTML;
  const list=(window.ISLANDS||[]).map(i=>'<h3 class="ldh">'+esc(i[1])+' · '+i[2].length+'</h3>'+i[2].filter(k=>PROV[k]).map(k=>'<button class="ldi'+(k===cur?" on":"")+'" data-act="openprov" data-k="'+k+'"'+(k===cur?' aria-current="true"':"")+'><span>'+esc(PROV[k].n)+'</span><span class="small muted">'+esc(PROV[k].cap||"")+'</span></button>').join("")).join("");
  app.classList.remove("read");app.classList.add("ldw");
  app.innerHTML='<div class="ld"><nav class="ldlist" aria-label="Provinces">'+list+'</nav><div class="lddet">'+body+'</div></div>';
  const on=app.querySelector(".ldi.on"),l=app.querySelector(".ldlist");if(on&&l)l.scrollTop=Math.max(0,on.offsetTop-l.clientHeight/2);}
function provView(){
  const k=ROUTE.id,p=PROV[k],isl=ISLOF(k);if(!p)return go("map");if(P&&!P.seenProv){P.seenProv=1;save();}
  const cc=gateCities(k).find(c=>c.n===p.cap);
  let h=sheetHero(k,{eye:isl[1]+(p.since?" · "+pTxt("depuis","since","sejak")+" "+p.since:""),t:p.n,sub:p.lead,
    btn:'<div class="row">'+(cc?'<button class="btn primary" data-act="city" data-id="'+cc.id+'">'+ik("flag")+' <span>Capitale : '+esc(p.cap)+'</span></button>':"")+'<button class="btn" data-act="onmap" data-k="'+k+'">'+ik("map")+' <span class="notr">'+esc(pTxt("Voir sur la carte","See on the map","Lihat di peta"))+'</span></button></div>'})+favBar("p:"+k)+regNav(k);
  const stages=travelStages().filter(x=>x.k===k);
  if(stages.length)h+='<section class="card plain notr kb-prov-steps"><h3>'+esc(pTxt("Étapes de ton parcours","Your course stops","Persinggahan belajarmu"))+'</h3>'+stages.map(x=>'<div class="kb-trip-row"><span class="kb-trip-dot'+(x.done?' current':'')+'">'+(x.done?'✓':'•')+'</span><div><b>'+esc(pathUnitTitle(x.u))+'</b><small>'+x.d+'/'+x.n+' · '+esc(x.done?pTxt("Tampon obtenu","Stamp earned","Cap diperoleh"):pTxt("En apprentissage","Learning stop","Tahap belajar"))+'</small></div><button class="btn sm" data-act="openunit" data-n="'+x.u.n+'">'+esc(pTxt("Voir les cours","View lessons","Lihat pelajaran"))+' →</button></div>').join("")+'</section>';
  if(!p.lead){h+=wimg(MED().prov[k],"hero big")+idCard([["Capitale",p.cap],["Île",isl[1]]].concat(p.since?[["Création",String(p.since)]]:[]),"")+gateBlock(k)+'<div class="box empty"><h3>Fiche en préparation</h3><p class="muted">On remplit d\'abord Java, province par province. Capitale : <b>'+esc(p.cap)+'</b>.</p><button class="btn" data-act="tab" data-v="carte">Retour à la carte</button></div>';
    const ev=HISTORY.filter(e=>e.p===k);if(ev.length)h+='<h2>Dans l\'histoire</h2>'+ev.map(evCard).join("");
    $("#app").innerHTML=h;return;}
  const ex=(window.CATALOG||[]).map((x,i)=>[x,i]).filter(([x])=>x.k===k&&x.c==="place"),gc=gateCities(k)[0],en=ENX();
  h+=wimg(MED().prov[k],"hero big",p.vig?vig(p.vig,"lhero"):"")+
   '<nav class="toc" aria-label="Sommaire">'+(ex.length?[["s-exp","Incontournables"]]:[]).concat([["s-id","Fiche"]]).concat((window.PCITIES||{})[k]?[["s-vil","Villes"]]:[]).concat([["s-sav","À savoir"],["s-cul","Culture"],["s-mot","Mots"],["s-place","Sur place"]]).concat((window.CATALOG||[]).some(x=>x.k===k)?[["s-cat","À goûter"]]:[]).concat(gc&&gc.get?[["s-faq","Questions"]]:[]).concat(p.units&&p.units.length?[["s-les","Leçons"]]:[]).map(x=>'<a href="javascript:void 0" data-act="toc" data-id="'+x[0]+'">'+x[1]+'</a>').join("")+'</nav>'+
   (ex.length?'<h2 id="s-exp">Que faire en '+esc(p.n)+' ? Nos '+ex.length+' incontournable'+(ex.length>1?"s":"")+'</h2><ol class="vexp">'+ex.map(([x,i],j)=>'<li><button class="vexi" data-act="opencat" data-i="'+i+'">'+wimg(x.w,"veximg",'<span class="cat-ph">'+vig("bromo")+'</span>')+'<span class="vexn">'+(j+1)+'</span></button><div class="vext"><h3><button class="linkbtn" data-act="opencat" data-i="'+i+'">'+(j+1)+'. '+esc(x.n)+'</button></h3><p>'+esc(x.h)+'</p>'+(x.tip?'<p class="vtip"><b>Notre conseil :</b> '+esc(x.tip)+'</p>':"")+(x.src?'<p class="small muted">Source : <a href="'+esc(x.src)+'" target="_blank" rel="noopener" class="notr">'+esc(srcName(x.src))+'</a></p>':"")+'</div></li>').join("")+'</ol>':"")+
   gateBlock(k)+
   '<h2 id="s-id">Fiche d\'identité</h2>'+idCard([["Capitale",p.cap],["Île",isl[1]],["Population",p.pop+" hab."],["Superficie",p.area],["Langue régionale",p.lang],["Langue officielle",K().offLang]],K().statSrc)+
   pcityBlock(k)+'<h2 id="s-sav">À savoir</h2><div class="stack">'+p.notes.map((n,i)=>'<div class="box note"><h3><span class="nn">'+(i+1)+'</span>'+esc(n.t)+'</h3><p>'+n.h+'</p></div>').join("")+'</div>'+
   '<h2 id="s-cul">Culture</h2><div class="cgrid">'+p.culture.map(c=>'<div class="ccard">'+wimg(MED().item[c[0]],"thumb")+'<b>'+esc(c[0])+'</b><p class="small">'+esc(c[1])+'</p></div>').join("")+'</div>'+
   '<h2 id="s-mot">Quelques mots d\'ici</h2><div class="card plain phr">'+p.phrases.map(x=>'<div class="row between"><b lang="'+(C.lang)+'">'+esc(x[0])+'</b><span class="small muted">'+esc(x[1])+'</span></div>').join("")+'</div>'+
   '<h2 id="s-place">Sur place</h2><div class="stack">'+p.places.map(x=>'<div class="place ph">'+wimg(MED().item[x[0]],"sq",'<span class="pdot"></span>')+'<div><b>'+esc(x[0])+'</b><p class="small muted">'+esc(x[1])+'</p></div></div>').join("")+'</div>';
  h+=pinBlock(k);
  if(p.units&&p.units.length){h+='<h2 id="s-les">Dans tes leçons</h2><div class="stack">'+p.units.map(n=>{const u=C.units.find(x=>x.n===n);if(!u)return "";const f=u.items.find(i=>i.type==="lesson");
    return '<button class="todo" data-act="openunit" data-n="'+n+'">'+unitVig(n,"uv")+'<span class="t"><b>Unité '+n+' · '+esc(u.title||u.name||"")+'</b><span class="small muted">'+u.items.filter(i=>i.type==="lesson"&&itemDone(i)).length+' / '+u.items.filter(i=>i.type==="lesson").length+' leçons faites</span></span><span class="go">→</span></button>';}).join("")+'</div>';}
  const cl=(window.CATALOG||[]).map((x,i)=>[x,i]).filter(([x])=>x.k===k&&x.c==="food");
  if(cl.length)h+='<h2 id="s-cat">À goûter</h2><div class="catgrid">'+cl.map(([x,i])=>catCard(x,i)).join("")+'</div>';
  if(gc&&gc.get){const qa=[["Combien de jours prévoir ?",(en?gc.daysE:gc.days)+" à "+gc.n+" (conseillé), plus le temps des excursions autour."],["Quand partir ?",en?gc.seasonE:gc.season],["Comment y aller ?",en?gc.getE:gc.get],["Comment se déplacer sur place ?",en?gc.moveE:gc.move]].filter(q=>q[1]);
    h+='<h2 id="s-faq">Vos questions sur '+esc(p.n)+'</h2><div class="faq">'+qa.map((q,j)=>'<details'+(j?"":" open")+'><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>').join("")+'</div>';}
  const ev=HISTORY.filter(e=>e.p===k),fg=FIGURES.filter(f=>f.p===k);
  if(ev.length||fg.length)h+='<h2>Dans l\'histoire</h2>'+ev.map(evCard).join("")+(fg.length?'<div class="fgrid">'+fg.map(figCard).join("")+'</div>':"");
  if(p.read&&p.read.length)h+='<h2 id="s-read">À lire avant de partir</h2><p class="small muted">Nos guides de référence, écrits par des voyageurs (en français).</p><div class="stack">'+p.read.map(r=>'<a class="card plain rlink" href="'+esc(r[1])+'" target="_blank" rel="noopener"><b class="notr">'+esc(r[0])+'</b><span class="small muted notr">'+esc(srcName(r[1]))+' ↗</span></a>').join("")+'</div>';
  $("#app").innerHTML=h;}
const FIC={isl:'<path d="M3 17q3-2 6 0t6 0t6 0"/><path d="M7 14c0-4 2-7 5-7s5 3 5 7"/><path d="M12 7V4"/>',ppl:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20a6 6 0 0 1 12 0M14.5 20a4.5 4.5 0 0 1 7 0"/>',
 lang:'<path d="M4 5h11v8H9l-4 3v-3H4z"/><path d="M15 9h5v8h-1v3l-3-3h-4v-3"/>',eth:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',
 map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/>',dist:'<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>',area:'<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16" opacity=".4"/>',
 vol:'<path d="M2 20l6-10h3l2 3 2-3h1l6 10z"/><path d="M10 6q1-3 3-2t2-2"/>',time:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',peak:'<path d="M2 20 9 8l4 6 3-4 6 10z"/><path d="M9 8V4l3 1-3 1"/>',
 java:'<path d="M3 13c3-2 6-2 9-1s6 1 9-1"/><circle cx="12" cy="12" r="1.5"/>',rel:'<path d="M12 3v4M6 21V11l6-4 6 4v10"/><path d="M10 21v-5h4v5"/>'};
/* Symboles dessinés au trait (le drapeau en couleurs) ; photos libres pour le patrimoine UNESCO. */
const HERIW={"Keris":"Kris","Saman":"Saman dance"};
const SYMIC={
 "Bhinneka Tunggal Ika":'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="24" cy="26" r="13"/><circle cx="40" cy="26" r="13"/><circle cx="32" cy="40" r="13"/></svg>',
 "Garuda Pancasila":'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 14c-3 0-5 2-5 5 0 2 1 3 2 4l-3 3"/><circle cx="31" cy="18" r=".8"/><path d="M27 26 6 18c3 7 8 12 15 14M37 26l21-8c-3 7-8 12-15 14"/><path d="M26 28h12v10c0 5-3 8-6 9-3-1-6-4-6-9z"/><path d="M32 28v19M26 36h12"/><path d="M28 47l-4 9M36 47l4 9M32 48v8"/></svg>',
 "Pancasila":'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 12h36v18c0 12-8 19-18 22-10-3-18-10-18-22z"/><path d="M32 12v40M14 26h36"/><path d="m32 31 1.6 3.4 3.7.4-2.8 2.5.8 3.7-3.3-1.9-3.3 1.9.8-3.7-2.8-2.5 3.7-.4z"/></svg>',
 "Sang Saka Merah Putih":'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 8v50"/><rect class="fr" x="12" y="12" width="40" height="13"/><rect class="fw" x="12" y="25" width="40" height="13"/></svg>',
 "Indonesia Raya":'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M24 44V14l26-6v30"/><circle cx="18" cy="44" r="6"/><circle cx="44" cy="38" r="6"/><path d="M24 22l26-6"/></svg>',
 "Rupiah":'<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="18" width="52" height="28" rx="3"/><circle cx="32" cy="32" r="7"/><path d="M12 24h6M46 40h6"/></svg>',
 "Le drapeau tricolore":'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 8v50"/><rect class="fb" x="12" y="12" width="13" height="26"/><rect class="fw" x="25" y="12" width="14" height="26"/><rect class="fr" x="39" y="12" width="13" height="26"/></svg>',
 "Marianne":'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 52c-2-8 0-14 6-18-4-2-6-6-5-11 2-8 12-12 20-8l6-3-2 7c3 4 3 9 0 13"/><path d="M28 34c4 2 9 2 12 0"/><path d="M20 22c6-8 18-12 28-8"/><path d="M24 58h22"/></svg>',
 "La Marseillaise":'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M24 44V14l26-6v30"/><circle cx="18" cy="44" r="6"/><circle cx="44" cy="38" r="6"/><path d="M24 22l26-6"/></svg>',
 "Liberté, égalité, fraternité":'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 54h48M12 54V28M24 54V28M40 54V28M52 54V28M8 28h48L32 12z"/><path d="M18 22h28" opacity=".5"/></svg>',
 "Le 14 juillet":'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 30V8M32 30l-16-12M32 30l16-12M32 30l-20 6M32 30l20 6"/><circle cx="32" cy="30" r="3"/><path d="M12 56l8-14M24 56l4-14M40 56l-4-14M52 56l-8-14"/></svg>',
 "Le coq gaulois":'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M26 18c0-4 2-8 6-8l2-4 2 4 3-3v6c3 2 3 6 2 9l5 2-5 3c2 6 0 12-4 16-6 6-16 6-22 0-4-4-4-10 0-14 4-3 8-2 11 0"/><path d="M30 14h.5"/><path d="M28 50l-4 8M36 50l2 8"/><path d="M44 30c6-6 12-6 14-2-4 0-6 2-8 6"/></svg>',
 "L'euro":'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22"/><path d="M42 22a12 12 0 1 0 0 20"/><path d="M18 28h18M18 36h18"/></svg>',
 _:'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="20"/></svg>'};
function facts(){
  let h=hero("","Découvrir","L'Indonésie en chiffres","h1")+jelajahNav("facts")+
   wimg(K().factsImg,"hero")+'<h2>Fiche d\'identité</h2>'+idCard(window.IDCARD||[],K().idSrc)+'<h2>Les grands chiffres</h2>'+
   '<div class="fgrid2">'+FACTS.map(f=>'<div class="fact"><svg class="fic" viewBox="0 0 24 24" aria-hidden="true">'+FIC[f.ic]+'</svg><b>'+esc(f.v)+'</b><span>'+esc(f.l)+'</span>'+(f.s?'<i>'+esc(f.s)+'</i>':"")+'</div>').join("")+'</div>'+
   '<h2>Symboles de la nation</h2><p class="small muted">Touche un symbole pour découvrir ce qu\'il raconte.</p><div class="symgrid">'+SYMBOLS.map((x,i)=>'<details class="symc"><summary><span class="symi">'+(SYMIC[x[0]]||SYMIC._)+'</span><b class="notr">'+esc(x[0])+'</b></summary><p class="small">'+esc(x[1])+'</p></details>').join("")+'</div>'+
   '<h2>Patrimoine immatériel UNESCO</h2><p class="small muted">'+HERITAGE.length+' traditions inscrites par l\'UNESCO. Touche une vignette.</p><div class="herigrid">'+HERITAGE.map(x=>'<details class="heric"><summary>'+wimg((window.HERIW2||{})[x[0]]||HERIW[x[0]]||x[0],"hti",'<span class="cat-ph">'+vig("pasar")+'</span>')+'<span class="hyr">'+x[2]+'</span><b class="notr">'+esc(x[0])+'</b></summary><p class="small">'+esc(x[1])+'. Inscrit au patrimoine culturel immatériel de l\'UNESCO en '+x[2]+'.</p></details>').join("")+'</div>'+
   '<p class="small muted credit">'+esc(K().factsSrc)+'</p>';
  $("#app").innerHTML=h;}
function idCard(rows,src){return '<dl class="idcard">'+rows.map(r=>'<div><dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd></div>').join("")+'</dl>'+(src?'<p class="small muted">'+esc(src)+'</p>':"");}
function evCard(e){const f=e.f!=null?FIGURES[e.f]:null,wt=MED().hist[HISTORY.indexOf(e)];
  return '<details class="ev'+(wt?" hasimg":"")+'"><summary>'+wimg(wt,"evt")+'<span class="evs"><span class="yr">'+esc(e.y)+'</span><b>'+esc(e.t)+'</b></span></summary><p>'+e.h+'</p>'+((e.p&&PROV[e.p])||f?'<div class="row">'+(e.p&&PROV[e.p]?'<button class="btn sm" data-act="openprov" data-k="'+e.p+'">'+ik("pin")+' '+esc(PROV[e.p].n)+'</button>':"")+(f?'<button class="btn sm" data-act="tab" data-v="figures">'+esc(f.n)+'</button>':"")+'</div>':"")+'</details>';}
/* Histoire : une frise horizontale, du passé (à gauche) à aujourd'hui (à droite). On déplie une période au clic. */
let HERA=null;
function history_(){const E=ERAS.filter(er=>HISTORY.some(e=>e.e===er[0])),ix=E.findIndex(er=>er[0]===HERA);
  let h=hero(HISTORY.length+" dates","Découvrir","L'histoire de l'Indonésie","h1")+sejarahNav("history")+
   '<p class="muted">Du plus ancien, à gauche, à aujourd\'hui, à droite. '+(DEV()==="pc"?"Clique une période pour la déplier ; les flèches du clavier passent à la suivante.":"Fais glisser la frise et touche une période pour la déplier.")+'</p>'+
   '<div class="frise" role="group" aria-label="Périodes"><span class="fline" aria-hidden="true"></span>'+E.map((er,i)=>{const ev=HISTORY.filter(e=>e.e===er[0]),on=er[0]===HERA;
     return '<button class="fera'+(on?" on":"")+'" data-act="hera" data-e="'+er[0]+'"'+(on?' aria-expanded="true"':' aria-expanded="false"')+'><span class="fdot" aria-hidden="true"></span><span class="fy">'+esc(ev[0].y)+'</span><b>'+esc(er[1])+'</b><span class="small muted">'+ev.length+' date'+(ev.length>1?"s":"")+'</span></button>';}).join("")+'</div>';
  if(ix>=0){const er=E[ix],ev=HISTORY.filter(e=>e.e===er[0]);
    h+='<section class="fpanel"><div class="row between"><h2>'+esc(er[1])+'</h2><span class="small muted">'+esc(ev[0].y)+(ev.length>1?' → '+esc(ev[ev.length-1].y):"")+'</span></div>'+(DEV()==="tel"?carou(ev.map(evCard).join(""),"evcar"):'<div class="evgrid">'+ev.map(evCard).join("")+'</div>')+
     '<div class="row between">'+(ix>0?'<button class="btn sm" data-act="hera" data-e="'+E[ix-1][0]+'">← '+esc(E[ix-1][1])+'</button>':'<span></span>')+(ix<E.length-1?'<button class="btn sm" data-act="hera" data-e="'+E[ix+1][0]+'">'+esc(E[ix+1][1])+' →</button>':"")+'</div></section>';}
  else h+='<div class="box empty fhint">'+ik("clock")+'<p class="muted">Choisis une période sur la frise pour voir ses grandes dates.</p></div>';
  $("#app").innerHTML=h;}
function initials(n){return n.split(/\s+/).filter(w=>/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join("");}
function figCard(f){return '<details class="fig"><summary>'+wimg(MED().fig[FIGURES.indexOf(f)],"face",'<span class="mono">'+esc(initials(f.n))+'</span>')+'<span class="t"><b>'+esc(f.n)+'</b><span class="small muted">'+esc(f.d)+' · '+esc(f.r)+'</span></span></summary><p>'+f.h+'</p>'+(PROV[f.p]?'<button class="btn sm" data-act="openprov" data-k="'+f.p+'">'+ik("pin")+' '+esc(PROV[f.p].n)+'</button>':"")+'</details>';}
function figures(){
  $("#app").innerHTML=hero(FIGURES.length+" portraits","Découvrir","Figures emblématiques","h1")+sejarahNav("figures")+'<div class="fgrid">'+FIGURES.map(figCard).join("")+'</div>';}
function myIndo(){const bp=beenProv(),n=bp.length,nb=beenKeys().length;
  return '<button class="card plain myindo" data-act="tab" data-v="been"><div class="row between"><h3>Mon carnet de voyage</h3><span class="tag">'+n+' / '+K().nRegs+'</span></div>'+mapSvg({inert:true,cls:"mini",been:bp,seen:false})+
   '<p class="small muted">'+(nb?nb+" tampon"+(nb>1?"s":"")+" : les provinces visitées sont en couleur.":"Sur une fiche (province, ville, lieu, plat), touche « J'y suis allé » : ton carnet se remplit ici.")+'</p><span class="linkbtn small">Ouvrir mon carnet →</span></button>';}
/* Carnet de voyage : ce qu'on a vu et goûté, ce qu'il reste à voir, et les badges du voyageur. */
const TRAVB=["stamp1","prov5","isl3","java6","reg5","zone3","outremer","food10","explo"];
function beenView(){const bp=beenProv(),bi=beenIsl(),BK=beenKeys().sort((a,b)=>been()[b]-been()[a]),li=UIL==="fr"?0:1;
  const isFood=k=>{const i=k[0]==="c"?catIdx(k.slice(2)):-1;return i>=0&&CATALOG[i].c==="food";};
  const nf=BK.filter(isFood).length,nl=BK.filter(k=>!isFood(k)&&k[0]!=="p").length;
  let h=hero(BK.length+" tampon"+(BK.length>1?"s":""),"Carnet","Mon carnet de voyage","h1")+sayaNav("been");
  h+='<div class="tiles sum"><div class="tile"><b>'+bp.length+'<small>/'+K().n+'</small></b><span>provinces</span></div><div class="tile"><b>'+bi.length+'<small>/'+ISLANDS.length+'</small></b><span>grandes îles</span></div><div class="tile"><b>'+nl+'</b><span>lieux et villes</span></div><div class="tile"><b>'+nf+'</b><span>plats goûtés</span></div></div>';
  h+='<div class="beenwrap"><div class="mapwrap beenmap">'+mapSvg({inert:true,been:bp,seen:false})+'<div class="legend small"><span><i class="lg been"></i>Visitée</span><span><i class="lg"></i>Encore à découvrir</span></div></div>'+
   '<div class="isl-prog">'+ISLANDS.map(i=>{const k=i[2].filter(x=>bp.includes(x)).length;return '<button class="ipr" data-act="isl" data-z="'+i[0]+'" data-go="carte"><span class="row between"><b>'+esc(i[1])+'</b><span class="small muted">'+k+' / '+i[2].length+'</span></span><span class="meter"><i style="width:'+Math.round(k/i[2].length*100)+'%"></i></span></button>';}).join("")+'</div></div>';
  h+='<h2>Badges du voyageur</h2><div class="badges">'+badgesFor().filter(b=>TRAVB.includes(b[0])).map(b=>'<div class="bdg'+(P.badges[b[0]]?"":" off")+'" title="'+esc(b[3][li])+'"><span class="e">'+ik(b[1])+'</span><b>'+esc(b[2][li])+'</b><span>'+esc(b[3][li])+'</span></div>').join("")+'</div>';
  h+='<div class="row between"><h2>Déjà visité, déjà goûté</h2><span class="small muted">'+BK.length+'</span></div>'+
   (BK.length?'<div class="minilist">'+BK.filter(k=>favInfo(k)).map(favRow).join("")+'</div>':'<div class="box empty">'+vig("rest")+'<p class="muted">Ton carnet est vide. Sur la fiche d\'une province, d\'une ville, d\'un lieu ou d\'un plat, touche « J\'y suis allé » ou « Je l\'ai goûté ».</p><button class="btn" data-act="tab" data-v="carte">Ouvrir la carte →</button></div>');
  /* il reste à voir : un incontournable par île, en commençant par les îles pas encore visitées */
  const todo=[];ISLANDS.slice().sort((a,b)=>bi.includes(a[0])-bi.includes(b[0])).forEach(i=>{const c=CATALOG.map((x,j)=>[x,j]).find(([x])=>x.c==="place"&&i[2].includes(x.k)&&!isBeen("c:"+x.fk)&&x.w);if(c)todo.push(c);});
  if(todo.length)h+='<h2>Il te reste à voir</h2><p class="small muted">'+(K().n-bp.length)+' provinces encore à découvrir. Une idée par île pour commencer :</p><div class="catgrid">'+todo.slice(0,6).map(([x,j])=>catCard(x,j)).join("")+'</div>';
  $("#app").innerHTML=h;}
function homeDiscover(){const full=Object.keys(PROV).filter(k=>PROV[k].lead),k=full[(new Date().getDate())%full.length],p=PROV[k];
  const dd=new Date().getDate(),F=CATALOG.map((x,i)=>[x,i]).filter(([x])=>x.c==="food"),Pl=CATALOG.map((x,i)=>[x,i]).filter(([x])=>x.c==="place"),f1=F[dd%F.length],p1=Pl[(dd*7)%Pl.length];
  return '<h2>À découvrir</h2>'+provCard(k,true)+'<div class="row between"><h2>À goûter, à voir</h2><button class="linkbtn" data-act="tab" data-v="catalog">Tout voir →</button></div><div class="catgrid">'+catCard(f1[0],f1[1])+catCard(p1[0],p1[1])+'</div>'+'<div class="gplay"><button class="todo" data-act="tab" data-v="game"><span class="ico">'+ik("pin")+'</span><span class="t"><b>Où est-ce ?</b><span class="small muted">Retrouve lieux et villes sur la carte</span></span><span class="go">→</span></button><button class="todo" data-act="tab" data-v="quiz"><span class="ico">'+ik("clock")+'</span><span class="t"><b>Avant ou après ?</b><span class="small muted">Remets l\'histoire dans l\'ordre</span></span><span class="go">→</span></button></div>';}

/* ---------- cours avec la prof : emplacement réservé (visio, agenda, résumés) ---------- */
function classes(){
  const F=[["clock","Agenda des cours","Tes prochains cours, rappelés la veille."],["phone","Rejoindre en visio","Un bouton pour entrer dans le Google Meet du cours, au bon moment."],["note","Résumé de chaque séance","Ce qu'on a vu, les mots nouveaux, ajoutés à tes révisions."],["pencil","Exercices de la prof","Des devoirs choisis pour toi, corrigés dans l'appli."]];
  $("#app").innerHTML=hero("À venir",PLAT()?"Mon voyage":"Apprendre","Cours avec un prof","h1")+belajarNav("classes")+
   '<div class="box empty">'+vig("duo")+'<h3>Des cours en direct, avec une vraie prof</h3><p class="muted">Bientôt, tu pourras suivre ici des cours particuliers d\'indonésien en visio, et retrouver tout ce qui va avec au même endroit que tes leçons.</p></div>'+
   '<div class="stack">'+F.map(f=>'<div class="todo soon"><span class="ico">'+ik(f[0])+'</span><span class="t"><b>'+esc(f[1])+'</b><span class="small muted">'+esc(f[2])+'</span></span><span class="tag">Bientôt</span></div>').join("")+'</div>'+
   '<p class="small muted">En attendant, continue ton parcours : les cours en direct s\'appuieront dessus.</p><button class="btn" data-act="tab" data-v="path">Reprendre le parcours →</button>';}
/* ---------- catalogue : plats et incontournables (façon catalogue d'artistes de ZCENE) ---------- */
let CATF={c:"all",tag:null,mine:false};
const GLAB={food:"À goûter",nature:"Nature",heritage:"Patrimoine",city:"Ville",arts:"Arts"};
function catLab(it){return GLAB[it.g]||(it.c==="food"?"À goûter":"À voir");}
function favOf(i){return isFav("c:"+CATALOG[i].fk)?1:0;}
function catCard(it,i){const p=PROV[it.k]||{},f=favOf(i);
  return '<div class="ccat" data-name="'+esc((it.n+" "+(p.n||"")+" "+it.h).toLowerCase())+'"><button class="ccat-b" data-act="opencat" data-i="'+i+'">'+wimg(it.w,"cat",'<span class="cat-ph">'+vig(it.c==="food"?"pasar":"bromo")+'</span>')+
   '<span class="ccat-t"><span class="eyebrow">'+catLab(it)+' · '+esc((p.n||"").replace(/^(DKI|DI) /,""))+'</span><b>'+esc(it.n)+'</b></span></button>'+
   favBtn("c:"+it.fk)+(isBeen("c:"+it.fk)?'<span class="beenmk" title="'+beenLab("c:"+it.fk,true)+'">'+ik("stamp")+'</span>':"")+'</div>';}
function catalog(){
  const G=window.CATGROUPS||[],home=CATF.c==="all"&&!CATF.mine,nm=CATALOG.filter((x,i)=>favOf(i)).length;
  const tags=home||CATF.mine?[]:CATF.c==="food"?CATTAGS.food:CATTAGS.place.filter(t_=>CATALOG.some(x=>x.g===CATF.c&&x.tg.includes(t_[0])));
  let list=CATALOG.map((x,i)=>[x,i]).filter(([x,i])=>(CATF.c==="all"||(x.g||x.c)===CATF.c)&&(!CATF.tag||x.tg.includes(CATF.tag))&&(!CATF.mine||favOf(i)));
  let h=hero(CATALOG.length+" fiches","Découvrir","À goûter, à voir","h1")+jelajahNav("catalog")+
   '<div class="catsearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input id="catq" class="input" type="search" placeholder="Chercher un plat, un lieu, une province…" autocomplete="off"></div>';
  if(home){
    /* entrée par grandes vignettes : on choisit un univers avant de voir les fiches */
    const pick=g=>{const it=CATALOG.find(x=>x.g===g&&x.w);return it?it.w:null;};
    h+='<div class="cathome">'+G.map(g=>{const n=CATALOG.filter(x=>x.g===g[0]).length;return '<button class="cattile" data-act="catc" data-c="'+g[0]+'">'+wimg(pick(g[0]),"cti",'<span class="cat-ph">'+vig(g[0]==="food"?"pasar":"bromo")+'</span>')+'<span class="ov"><b>'+esc(g[1])+'</b><span>'+n+' fiche'+(n>1?"s":"")+'</span></span></button>';}).join("")+
      '<button class="cattile mine" data-act="catmine"><span class="cti mineic">'+ik("star")+'</span><span class="ov"><b>'+esc(pTxt("Ma liste","My list","Daftarku"))+'</b><span>'+nm+esc(pTxt(" fiche"+(nm>1?"s":"")," card"+(nm>1?"s":"")," kartu"))+'</span></span></button></div>'+
      '<div class="catgrid catall" hidden>'+list.map(([x,i])=>catCard(x,i)).join("")+'</div>';}
  else{
    h+='<div class="chips isl"><button class="chip cback" data-act="catc" data-c="all">'+ik("back")+' Toutes les catégories</button>'+G.map(g=>'<button class="chip'+(CATF.c===g[0]&&!CATF.mine?" on":"")+'" data-act="catc" data-c="'+g[0]+'">'+esc(g[1])+'</button>').join("")+
      '<button class="chip'+(CATF.mine?" on":"")+'" data-act="catmine">Ma liste <span class="cnt">'+nm+'</span></button></div>'+
      (tags.length?'<div class="chips tags">'+tags.map(t_=>'<button class="chip sm'+(CATF.tag===t_[0]?" on":"")+'" data-act="cattag" data-g="'+t_[0]+'">'+esc(t_[1])+'</button>').join("")+'</div>':"")+
      '<div class="catgrid">'+list.map(([x,i])=>catCard(x,i)).join("")+'</div>'+
      (list.length?"":'<div class="box empty">'+vig("rest")+'<p class="muted">'+(CATF.mine?"Ta liste est vide : touche le cœur d'une fiche pour l'y ajouter.":"Rien ici pour ce filtre.")+'</p></div>');}
  h+='<p class="catnone small muted" hidden>Aucun résultat pour cette recherche.</p>';
  $("#app").innerHTML=h;}
function catView(){
  const i=+ROUTE.id,it=CATALOG[i];if(!it)return go("catalog");const p=PROV[it.k]||{},isl=ISLOF(it.k),f=favOf(i),food=it.c==="food";
  const tl=(CATTAGS[it.c]||[]).filter(t_=>it.tg.includes(t_[0]));
  let h=wimg(it.w,"hero big",'<div class="cat-ph big">'+vig(food?"pasar":"bromo","lhero")+'</div>')+
   '<header class="head"><div class="row between"><span class="eyebrow">'+catLab(it)+' · '+esc(p.n||"")+'</span></div><h1>'+esc(it.n)+'</h1></header>'+
   (tl.length?'<div class="chips">'+tl.map(t_=>'<span class="chip sm static">'+esc(t_[1])+'</span>').join("")+'</div>':"")+
   '<p class="lead">'+esc(it.h)+'</p>'+
   '<div class="box note"><h3><span class="nn">'+ik("bulb")+'</span>'+(food?"Le conseil":"Sur place")+'</h3><p>'+esc(it.tip)+'</p></div>';
  if(food&&C.code==="fr"){const say=it.say||("Je voudrais "+it.n+", s'il vous plaît.");
    h+='<div class="card plain say1"><span class="eyebrow">To order</span><b lang="fr" class="notr">'+esc(say)+'</b><span class="small muted">'+esc(it.sayE||"“I'd like this, please.” Start with « Bonjour » and end with « Merci » : in France, it matters.")+'</span>'+sayBtn(say,"Écouter")+'</div>';}
  else if(food){const say="Saya mau "+it.n.toLowerCase().replace(/ (semarang|madura|makassar|aceh)$/,"")+" satu, ya.";
    h+='<div class="card plain say1"><span class="eyebrow">Pour commander</span><b lang="id">'+esc(say)+'</b><span class="small muted">« J\'en voudrais une portion, s\'il vous plaît. » Et si ça pique trop : <b>tidak pedas</b>, sans piment.</span>'+sayBtn(say,"Écouter")+'</div>';}
  if(it.src)h+='<p class="small muted credit">Source : <a href="'+esc(it.src)+'" target="_blank" rel="noopener" class="notr">'+esc(srcName(it.src))+'</a></p>';
  h+=favBar("c:"+it.fk);
  h+='<h2>Où ?</h2><div class="pmap">'+mapSvg({vb:vbFor(isl[2],.08),sel:it.k,inert:true,seen:false,cls:"mini"})+'</div>'+(PROV[it.k]?provCard(it.k):"");
  const rel=CATALOG.map((x,j)=>[x,j]).filter(([x,j])=>j!==i&&(x.k===it.k||ISLOF(x.k)[0]===isl[0])).sort((a,b)=>(b[0].k===it.k)-(a[0].k===it.k)).slice(0,4);
  if(rel.length)h+='<h2>Dans les environs</h2><div class="catgrid">'+rel.map(([x,j])=>catCard(x,j)).join("")+'</div>';
  $("#app").innerHTML=h;}
/* sources de référence (blogs et guides de voyage) : nom lisible d'après l'adresse */
const SRCN={"votretourdumonde.com":"Votre Tour du Monde · Bruno Maltor","routard.com":"Le Routard","petitfute.com":"Petit Futé","france.fr":"France.fr"};
function srcName(u){const h=String(u).replace(/^https?:\/\/(www\.)?/,"").split("/")[0];return SRCN[h]||h;}
/* ---------- favoris et collections (régions, plats, lieux, itinéraires) ---------- */
const HEART='<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
function favs(){if(!P.favs)P.favs={};if(P.fav){const done=[];Object.keys(P.fav).forEach(n=>{P.favs["c:"+n]=Date.now();if(P.fav[n]===2)done.push("c:"+n);});if(done.length)cols().push({id:uid(),n:"Déjà goûté ou visité",items:done});delete P.fav;}return P.favs;}
function cols(){if(!P.cols)P.cols=[];return P.cols;}
function isFav(k){return !!favs()[k];}
/* « Déjà visité / déjà goûté » : un carnet de voyage à côté des favoris (P.been, fusionné entre appareils comme les favoris).
   Une ville ou un lieu visité compte aussi pour sa province. */
function been(){if(!P.been)P.been={};return P.been;}
function isBeen(k){return !!(P&&P.been&&P.been[k]);}
function beenKeys(){return P&&P.been?Object.keys(P.been):[];}
function provOfKey(k){const ty=k[0],id=k.slice(2);if(ty==="p")return id;if(ty==="v"){const c=(window.CITIES||[]).find(x=>x.id===id);return c&&c.k;}
  if(ty==="c"){const i=catIdx(id);return i>=0&&CATALOG[i].c!=="food"?CATALOG[i].k:null;}return null;}
function beenProv(){return [...new Set(beenKeys().map(provOfKey).filter(k=>k&&window.PROV&&PROV[k]))];}
function beenIsl(){const bp=beenProv();return (window.ISLANDS||[]).filter(i=>i[2].some(k=>bp.includes(k))).map(i=>i[0]);}
function beenLab(k,on){const food=k[0]==="c"&&(()=>{const i=catIdx(k.slice(2));return i>=0&&CATALOG[i].c==="food";})();
  return food?(on?"Déjà goûté":"Je l'ai goûté"):k[0]==="i"?(on?"Déjà fait":"Je l'ai fait"):(on?"Déjà visité":"J'y suis allé");}
function beenBtn(k,cls){const on=isBeen(k);return '<button class="btn bbtn'+(on?" on":"")+(cls?" "+cls:"")+'" data-act="been" data-k="'+esc(k)+'" aria-pressed="'+on+'">'+ik(on?"stamp":"check")+'<span>'+beenLab(k,on)+'</span></button>';}
function catIdx(n){return CATALOG.findIndex(x=>x.fk===n);}
function favInfo(k){const ty=k[0],id=k.slice(2);
  if(ty==="p"&&PROV[id])return {ty:"p",t:PROV[id].n,s:"Région · "+ISLOF(id)[1],w:MED().prov[id],act:'data-act="openprov" data-k="'+id+'"'};
  if(ty==="c"){const i=catIdx(id);if(i<0)return null;const x=CATALOG[i];return {ty:x.c==="food"?"f":"l",t:x.n,s:catLab(x)+" · "+((PROV[x.k]||{}).n||""),w:x.w,act:'data-act="opencat" data-i="'+i+'"'};}
  if(ty==="v"){const x=(window.CITIES||[]).find(z=>z.id===id);if(!x)return null;return {ty:"l",t:x.n,s:"Ville · "+((PROV[x.k]||{}).n||""),w:x.w,act:'data-act="city" data-id="'+id+'"'};}
  if(ty==="i"){const x=(window.ITINS||[]).find(z=>z.id===id);if(!x)return null;return {ty:"i",t:x.t,s:"Itinéraire · "+x.d,w:x.w,act:'data-act="openit" data-id="'+id+'"'};}
  return null;}
function favBtn(k,cls){const on=isFav(k);return '<button class="heart'+(on?" on":"")+(cls?" "+cls:"")+'" data-act="fv" data-k="'+esc(k)+'" aria-label="'+(on?"Retirer des favoris":"Ajouter aux favoris")+'" title="'+(on?"Retirer des favoris":"Ajouter aux favoris")+'">'+HEART+'</button>';}
let COLPICK=null;
function favBar(k){const on=isFav(k),inC=cols().filter(c=>c.items.includes(k));
  let h='<div class="favbar"><button class="btn'+(on?" on":"")+'" data-act="fv" data-k="'+esc(k)+'">'+HEART+(on?"Dans mes favoris":"Ajouter aux favoris")+'</button>'+beenBtn(k)+'<button class="btn" data-act="colpick" data-k="'+esc(k)+'">'+ik("plus")+(inC.length?"Collections · "+inC.length:"Ajouter à une collection")+'</button></div>';
  if(COLPICK===k)h+='<div class="card plain colpick"><span class="eyebrow">Mes collections</span><div class="chips">'+cols().map(c=>'<button class="chip'+(c.items.includes(k)?" on":"")+'" data-act="colt" data-c="'+c.id+'" data-k="'+esc(k)+'">'+esc(c.n)+' <span class="cnt">'+c.items.length+'</span></button>').join("")+'</div>'+
    '<div class="row"><input class="input" id="newcol" maxlength="40" placeholder="Nouvelle collection : Voyage 2027, Street food…"><button class="btn sm primary" data-act="colnew" data-k="'+esc(k)+'">Créer</button></div></div>';
  return h;}
function favRow(k){const f=favInfo(k);if(!f)return "";return '<button class="mini-it" '+f.act+'>'+wimg(f.w,"sq",'<span class="pdot"></span>')+'<span><b>'+esc(f.t)+'</b><span class="small muted">'+esc(f.s)+'</span></span></button>';}
let FAVF={ty:"all",col:null};
const FAVTY=[["all","Tout"],["p","Régions"],["f","Plats"],["l","Lieux"],["i","Itinéraires"]];
function favsView(){const all=Object.keys(favs()).filter(k=>favInfo(k)).sort((a,b)=>favs()[b]-favs()[a]);
  const col=FAVF.col&&cols().find(c=>c.id===FAVF.col);
  let h=hero(all.length+" favoris","Découvrir",col?col.n:"Mes favoris","h1")+(col?"":jelajahNav("favs")+'<button class="jprep" data-act="tab" data-v="been"><span class="di">'+ik("stamp")+'</span><span><b>Déjà visité, déjà goûté</b><span class="small muted">'+beenKeys().length+' tampon'+(beenKeys().length>1?"s":"")+' dans ton carnet de voyage · '+beenProv().length+' / '+K().nRegs+'</span></span><span class="go">→</span></button>');
  if(col){const L=col.items.filter(k=>favInfo(k));
    h+='<div class="row"><button class="btn sm" data-act="colback">'+ik("back")+' Tous mes favoris</button><button class="btn sm" data-act="colren" data-c="'+col.id+'">Renommer</button><button class="btn sm danger" data-act="coldel" data-c="'+col.id+'">'+(confirm_==="col"+col.id?"Touche encore pour supprimer":"Supprimer la collection")+'</button></div>'+
      (L.length?'<div class="minilist">'+L.map(favRow).join("")+'</div>':'<div class="box empty">'+vig("rest")+'<p class="muted">Collection vide : ajoute des régions, des plats, des lieux ou des itinéraires depuis leur fiche.</p></div>');
    $("#app").innerHTML=h;return;}
  const cnt=t_=>t_==="all"?all.length:all.filter(k=>favInfo(k).ty===t_).length;
  h+='<div class="chips isl">'+FAVTY.map(x=>'<button class="chip'+(FAVF.ty===x[0]?" on":"")+'" data-act="favty" data-t="'+x[0]+'">'+x[1]+' <span class="cnt">'+cnt(x[0])+'</span></button>').join("")+'</div>';
  const L=all.filter(k=>FAVF.ty==="all"||favInfo(k).ty===FAVF.ty);
  h+=L.length?'<div class="minilist">'+L.map(favRow).join("")+'</div>':'<div class="box empty">'+vig("rest")+'<p class="muted">Touche le cœur sur une région, un plat, un lieu ou un itinéraire pour le retrouver ici.</p><button class="btn" data-act="tab" data-v="catalog">Parcourir le catalogue →</button></div>';
  h+='<h2>Mes collections</h2><p class="small muted">Range tes favoris par projet ou par envie : un prochain voyage, une liste de plats à tester, des cadeaux d\'artisanat…</p><div class="colgrid">'+cols().map(c=>'<button class="colc" data-act="colopen" data-c="'+c.id+'"><b>'+esc(c.n)+'</b><span class="small muted">'+c.items.length+' élément'+(c.items.length>1?"s":"")+'</span></button>').join("")+'</div>'+
    '<div class="row"><input class="input" id="newcol" maxlength="40" placeholder="Nouvelle collection"><button class="btn sm primary" data-act="colnew">Créer</button></div>';
  $("#app").innerHTML=h;}
function favCard(){const all=Object.keys(favs()).filter(k=>favInfo(k)).sort((a,b)=>favs()[b]-favs()[a]);
  return '<div class="card plain"><div class="row between"><h3>Mes favoris</h3><span class="tag">'+all.length+'</span></div>'+
   (all.length?'<div class="minilist">'+all.slice(0,6).map(favRow).join("")+'</div>':'<p class="small muted">Les régions, plats, lieux et itinéraires que tu ajoutes avec le cœur apparaissent ici.</p>')+
   '<div class="row"><button class="btn sm" data-act="tab" data-v="favs">Mes favoris et collections →</button></div></div>';}
/* ---------- photo de profil et profil partageable ---------- */
function avatarHtml(p,cls){p=p||P;return p&&p.photo?'<img class="avatar ph'+(cls?" "+cls:"")+'" src="'+p.photo+'" alt="">':'<span class="avatar'+(cls?" "+cls:"")+'">'+esc(((p&&p.name)||"?").slice(0,1).toUpperCase())+'</span>';}
function pickPhoto(){const f=document.createElement("input");f.type="file";f.accept="image/*";
  f.onchange=()=>{const file=f.files&&f.files[0];if(!file)return;const rd=new FileReader();
    rd.onload=()=>{const im=new Image();im.onload=()=>{const S=200,cv=document.createElement("canvas");cv.width=cv.height=S;const x=cv.getContext("2d"),m=Math.min(im.width,im.height);
      x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,S,S);P.photo=cv.toDataURL("image/jpeg",.82);save();render();toast("Photo enregistrée");};im.src=rd.result;};rd.readAsDataURL(file);};
  f.click();}
function smallPhoto(){return new Promise(res=>{if(!P.photo)return res("");const im=new Image();im.onload=()=>{const cv=document.createElement("canvas");cv.width=cv.height=56;cv.getContext("2d").drawImage(im,0,0,56,56);res(cv.toDataURL("image/jpeg",.7));};im.onerror=()=>res("");im.src=P.photo;});}
function b64u(s){return btoa(unescape(encodeURIComponent(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
function unb64u(s){s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";return decodeURIComponent(escape(atob(s)));}
function shareCfg(){if(!P.pub)P.pub={badges:true,favs:true,prog:true,photo:true};return P.pub;}
async function shareLink(){const o=shareCfg(),d={v:1,n:P.name||"",c:C.code};
  if(o.prog){d.l=lessonsDone();d.t=C.units.reduce((a,u)=>a+u.items.filter(i=>i.type==="lesson").length,0);d.s=streakInfo().best;}
  if(o.badges)d.b=BADGES.filter(b=>P.badges[b[0]]).map(b=>b[0]);
  if(o.favs&&PLAT())d.f=Object.keys(favs()).map(k=>{const f=favInfo(k);return f?[f.ty,f.t]:null;}).filter(Boolean).slice(0,24);
  if(o.photo)d.p=await smallPhoto();
  return location.origin+location.pathname+"#u/"+b64u(JSON.stringify(d));}
function shareCard(){const o=shareCfg(),opt=[["photo","Ma photo"],["prog","Ma progression"],["badges","Mes badges"],["favs","Mes favoris (intérêts)"]];
  return '<div class="card plain"><div class="row between"><h3>Mon profil public</h3>'+ik("share")+'</div><p class="small muted">Partage un lien vers ta carte de profil : personne ne voit rien tant que tu n\'envoies pas le lien. Choisis ce qu\'elle montre :</p>'+
   '<div class="chips">'+opt.map(x=>'<button class="chip'+(o[x[0]]?" on":"")+'" data-act="pubopt" data-o="'+x[0]+'">'+(o[x[0]]?"✓ ":"")+esc(x[1])+'</button>').join("")+'</div>'+
   '<div class="row"><button class="btn primary" data-act="pubshare">'+ik("share")+' Partager mon profil</button><button class="btn" data-act="pubpreview">Aperçu</button></div></div>';}
const FTYL={p:"Région",f:"Plat",l:"Lieu",i:"Itinéraire"};
function pubView(){let d=null;try{d=JSON.parse(unb64u(ROUTE.id));}catch(e){}
  $("#tabs").hidden=!P;$("#bar").hidden=!P;
  if(!d){$("#app").innerHTML='<div class="box empty">'+vig("rest")+'<p class="muted">Ce lien de profil n\'est pas valide.</p></div>';return;}
  const cn=(COURSES[d.c]||{}).name||"";
  let h='<div class="pubcard"><div class="pubtop">'+(d.p?'<img class="avatar ph xl" src="'+esc(d.p)+'" alt="">':'<span class="avatar xl">'+esc((d.n||"?").slice(0,1).toUpperCase())+'</span>')+
   '<div><span class="eyebrow">Kita Belajar</span><h1>'+esc(d.n||"Pelajar")+'</h1><p class="small muted">Apprend : '+esc(cn)+'</p></div></div>';
  if(d.l!=null)h+='<div class="tiles"><div class="tile"><b>'+d.l+(d.t?" / "+d.t:"")+'</b><span>leçons terminées</span></div><div class="tile"><b>'+(d.s||0)+'</b><span>meilleure série (jours)</span></div><div class="tile"><b>'+((d.b||[]).length)+'</b><span>badges</span></div></div>';
  if(d.b&&d.b.length)h+='<h2>Badges</h2><div class="badges">'+BADGES.filter(b=>d.b.includes(b[0])).map(b=>'<div class="bdg"><span class="e">'+ik(b[1])+'</span><b>'+esc(b[2][0])+'</b><span>'+esc(b[3][0])+'</span></div>').join("")+'</div>';
  if(d.f&&d.f.length)h+='<h2>Centres d\'intérêt</h2><div class="chips">'+d.f.map(f=>'<span class="chip sm static">'+esc(f[1])+' <span class="cnt">'+esc(FTYL[f[0]]||"")+'</span></span>').join("")+'</div>';
  h+='</div>'+(P?'<p class="center"><button class="btn" data-act="tab" data-v="me">Retour à mon profil</button></p>':'<p class="center"><button class="btn primary" data-act="tab" data-v="home">Découvrir Kita Belajar →</button></p>');
  $("#app").innerHTML=h;}
/* ---------- itinéraires ---------- */
function itinPts(it){const c=GEO.p.reduce((m,p)=>(m[p.k]=p.c,m),{});const ks=[];it.s.forEach(s=>{if(ks[ks.length-1]!==s[1])ks.push(s[1]);});return ks.map(k=>c[k]).filter(Boolean);}
function routePath(pts){if(!pts.length)return "";let d="M"+pts[0].join(" ");for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-Math.abs(b[0]-a[0])*.18;d+=" Q"+mx.toFixed(1)+" "+my.toFixed(1)+" "+b.join(" ");}return d;}
function itinCard(it){return '<div class="ccat itc"><button class="ccat-b" data-act="openit" data-id="'+it.id+'">'+wimg(it.w,"cat",'<span class="cat-ph">'+vig("bromo")+'</span>')+'<span class="ccat-t"><span class="eyebrow">'+esc(it.d)+' · '+esc(it.lv)+'</span><b>'+esc(it.t)+'</b></span></button>'+favBtn("i:"+it.id)+'</div>';}
function itins(){const L=window.ITINS||[];
  $("#app").innerHTML=hero(L.length+" itinéraires","Découvrir","Itinéraires","h1")+jelajahNav("itins")+
   '<p class="muted">Des circuits éprouvés, tirés des guides de voyage de référence, avec le temps à prévoir à chaque étape. Mets-les en favoris, puis range-les dans tes collections.</p><div class="catgrid itgrid">'+L.map(itinCard).join("")+'</div>';}
function itinView(){const it=(window.ITINS||[]).find(x=>x.id===ROUTE.id);if(!it)return go("itins");
  const ks=[...new Set(it.s.map(s=>s[1]))],pts=itinPts(it);
  let h=wimg(it.w,"hero big",'<div class="cat-ph big">'+vig("bromo","lhero")+'</div>')+
   '<header class="head"><div class="row between"><span class="eyebrow">Itinéraire · '+esc(it.d)+'</span><span class="tag">'+esc(it.lv)+'</span></div><h1>'+esc(it.t)+'</h1></header>'+
   '<p class="lead">'+esc(it.h)+'</p>'+favBar("i:"+it.id)+
   '<div class="pmap">'+mapSvg({vb:vbFor(ks,.12),inert:true,seen:false,cls:"mini",hl:ks,path:routePath(pts),pts})+'</div>'+
   '<h2>Étapes</h2><ol class="steps-it">'+it.s.map((s,i)=>'<li><span class="n">'+(i+1)+'</span><div><div class="row between"><b>'+esc(s[0])+'</b><span class="tag">'+esc(s[2])+'</span></div><p class="small muted">'+esc(s[3])+'</p>'+(PROV[s[1]]?'<button class="linkbtn small" data-act="openprov" data-k="'+s[1]+'">'+esc(PROV[s[1]].n)+' →</button>':"")+'</div></li>').join("")+'</ol>'+
   '<div class="box note"><h3><span class="nn">'+ik("bulb")+'</span>Le conseil</h3><p>'+esc(it.tip)+'</p></div>'+
   '<p class="small muted credit">Source : <a href="'+esc(it.src[1])+'" target="_blank" rel="noopener">'+esc(it.src[0])+'</a>. Durées indicatives, à adapter à ton rythme.</p>';
  $("#app").innerHTML=h;}

/* ---------- recherche globale ---------- */
let SIDX=null;
function norm(x){return String(x||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");}
function searchIndex(){if(SIDX)return SIDX;const I=[];
  if(PLAT()){Object.keys(PROV).forEach(k=>{const p=PROV[k];I.push({g:"Provinces",t:p.n,s:"Capitale : "+p.cap+" · "+ISLOF(k)[1],a:'data-act="openprov" data-k="'+k+'"',x:norm(p.n+" "+p.cap+" "+(p.lang||"")+" "+(p.lead||"")+" "+(p.culture||[]).map(c=>c[0]).join(" ")+" "+(p.places||[]).map(c=>c[0]).join(" "))});});
    Object.keys(window.PCITIES||{}).forEach(k=>(PCITIES[k]||[]).forEach(c=>{if(!PROV[k])return;const ci=(window.CITIES||[]).find(x=>x.n===c[0]);I.push({g:"Villes",t:c[0],s:PROV[k].n+" · "+c[1],a:ci?'data-act="city" data-id="'+ci.id+'"':'data-act="openprov" data-k="'+k+'"',x:norm(c[0]+" "+c[1]+" "+PROV[k].n)});}));
    CATALOG.forEach((c,i)=>I.push({g:catLab(c),t:c.n,s:(PROV[c.k]||{}).n||"",a:'data-act="opencat" data-i="'+i+'"',x:norm(c.n+" "+c.h+" "+((PROV[c.k]||{}).n||""))}));
    if(!HIDDEN.includes("itins"))(window.ITINS||[]).forEach(x=>I.push({g:"Itinéraires",t:x.t,s:x.d,a:'data-act="openit" data-id="'+x.id+'"',x:norm(x.t+" "+x.h+" "+x.s.map(z=>z[0]+" "+z[3]).join(" "))}));
    HISTORY.forEach(e=>I.push({g:"Histoire",t:e.t,s:e.y,a:'data-act="tab" data-v="history"',x:norm(e.t+" "+e.y+" "+e.h)}));
    FIGURES.forEach(f=>I.push({g:"Figures",t:f.n,s:f.d+" · "+f.r,a:'data-act="tab" data-v="figures"',x:norm(f.n+" "+f.r+" "+f.h)}));}
  C.lessonIds.forEach(id=>{const L=LESSONS[id];if(!L)return;const info=pathLessonInfo(L),pts=((window.POINTS||{})[C.code]||[]).filter(p=>p.by.includes(id)).flatMap(p=>p.t);I.push({g:"Leçons",t:info[0],s:[L.level,info[1],L.sub].filter(Boolean).join(" · "),a:'data-act="open" data-id="'+id+'"',x:norm([itemTitle(id),...info,...pts,...(L.cando||[]),L.sub,...(L.words||[]).map(w=>w&&w[1]+" "+w[2])].filter(Boolean).join(" "))});});
  return SIDX=I;}
function searchRun(q){const box=$("#sres");if(!box)return;q=norm(q.trim());
  if(q.length<2){box.innerHTML='<p class="small muted">Provinces, plats, lieux, dates, figures, leçons et mots : tape au moins deux lettres.</p>'+searchHints();return;}
  const W=q.split(/\s+/),R=searchIndex().filter(it=>W.every(w=>it.x.includes(w))).sort((a,b)=>(norm(b.t).includes(q))-(norm(a.t).includes(q)));
  if(!R.length){box.innerHTML='<p class="muted">Aucun résultat pour « '+esc(q)+' ».</p>';return;}
  const G={};R.slice(0,60).forEach(r=>(G[r.g]=G[r.g]||[]).push(r));
  box.innerHTML=Object.keys(G).map(g=>'<h3 class="srg">'+esc(g)+' <span class="small muted">'+G[g].length+'</span></h3><div class="stack">'+G[g].slice(0,8).map(r=>'<button class="sr" '+r.a+'><b>'+esc(r.t)+'</b><span class="small muted">'+esc(r.s)+'</span></button>').join("")+'</div>').join("");}
function searchHints(){return '<div class="chips">'+(PLAT()?K().hints:["bonjour","café","famille"]).map(x=>'<button class="chip sm" data-act="shint" data-q="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div>';}
function searchView(){
  $("#app").innerHTML='<header class="head"><span class="eyebrow">Recherche</span><h1>Que cherches-tu ?</h1></header><div class="catsearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input id="gq" class="input" type="search" placeholder="Une province, un plat, un mot…" autocomplete="off" enterkeyhint="search"></div><div id="sres"></div>';
  searchRun("");setTimeout(()=>{const i=$("#gq");if(i)i.focus();},60);}
/* ---------- visite guidée au premier lancement ---------- */
let TOUR=0;
const TOURS=[["learn","Apprendre","Ta leçon du jour","Un vrai parcours de A1 à B2 : la leçon suivante en un bouton, et ton compagnon de voyage qui avance de ville en ville."],
 ["review","Réviser","Ne rien oublier","Les mots et les erreurs à revoir aujourd'hui, au bon moment."],
 ["map","Découvrir","Connaître le pays","La carte des régions, les plats et les lieux à voir, l'histoire, et tes favoris."],
 ["me","Carnet","Ton carnet","Ton personnage, ta progression par niveau, ce que tu sais faire, tes badges et tes souvenirs."]];
function tourHtml(){const x=TOURS[TOUR];
  return '<div class="tour" role="dialog" aria-modal="true" aria-label="Visite guidée"><div class="tour-in"><div class="tour-ic">'+ICONS[x[0]]+'</div><span class="eyebrow">'+(TOUR+1)+' / '+TOURS.length+' · '+esc(x[1])+'</span><h2>'+esc(x[2])+'</h2><p>'+esc(x[3])+'</p>'+
   '<div class="tour-dots">'+TOURS.map((_,i)=>'<i class="'+(i===TOUR?"on":"")+'"></i>').join("")+'</div><div class="row between"><button class="linkbtn" data-act="tourend">Passer</button><button class="btn primary" data-act="'+(TOUR<TOURS.length-1?"tournext":"tourend")+'">'+(TOUR<TOURS.length-1?"Suivant →":"C'est parti")+'</button></div></div></div>';}
function tourShow(){let t_=document.getElementById("tourbox");if(!t_){t_=document.createElement("div");t_.id="tourbox";document.body.appendChild(t_);}t_.innerHTML=tourHtml();
  const map=tabRoutes(),cur=["home","review","map","me"][TOUR];document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("tourhl",b.dataset.v===cur));}
function tourEnd(){const t_=document.getElementById("tourbox");if(t_)t_.remove();document.querySelectorAll(".tab.tourhl").forEach(b=>b.classList.remove("tourhl"));DB.tour=1;save();}

/* ---------- jeux : « Où est-ce ? » (carte) et « Avant ou après ? » (frise) ---------- */
let GM=null;const GN=8;
function gameNewWhere(){
  const pool=[],seen={};const add=q=>{if(!seen[q.t]){seen[q.t]=1;pool.push(q);}};
  (window.CATALOG||[]).forEach(x=>add({t:x.n,sub:x.h,k:x.k,wp:x.w}));
  Object.keys(PROV).forEach(k=>{const p=PROV[k];(p.places||[]).forEach(x=>add({t:x[0],sub:x[1],k,wp:MED().item[x[0]]||""}));});
  const caps=Object.keys(PROV).map(k=>({t:PROV[k].cap,sub:"",k,wp:"",cap:1}));
  GM={kind:"where",i:0,score:0,qs:shuffle(shuffle(pool).slice(0,GN-3).concat(shuffle(caps).slice(0,3))),pick:null};}
function gameNewOrder(){const qs=[];
  for(let n=0;n<GN;n++){let a,b;do{a=Math.floor(Math.random()*HISTORY.length);b=Math.floor(Math.random()*HISTORY.length);}while(a===b||Math.abs(a-b)<2||qs.some(q=>q.a===a&&q.b===b));qs.push({a,b});}
  GM={kind:"order",i:0,score:0,qs,pick:null};}
function gameEnd(nav,again){const s=GM.score,msg=s===GN?"Sans faute !":s>=GN*.75?"Très bien !":s>=GN/2?"Pas mal !":"On recommence ?";
  if(!GM.paid){GM.paid=1;gain(s*3);if(s>=GN*.75)setTimeout(()=>burst(),200);}
  return nav+'<div class="box empty gend">'+vig("rest")+'<span class="eyebrow">Résultat</span><h2>'+s+' / '+GN+'</h2><p>'+msg+' Tu gagnes <b>'+(s*3)+' XP</b>.</p><button class="btn primary" data-act="'+again+'">Rejouer</button></div>';}
function gameWhere(){
  if(!GM||GM.kind!=="where")gameNewWhere();
  const nav=hero("","Découvrir","Où est-ce ?","h1")+jelajahNav("game");
  if(GM.i>=GN){$("#app").innerHTML=gameEnd(nav,"gwhere");return;}
  const q=GM.qs[GM.i],isl=ISLOF(q.k),keys=isl[2],done=GM.pick!=null,ok=done&&GM.pick===q.k;
  let h=nav+'<div class="gbar"><span>Question '+(GM.i+1)+' / '+GN+'</span><span class="meter"><i style="width:'+Math.round(GM.i/GN*100)+'%"></i></span><b>'+GM.score+'</b></div>'+
   '<div class="card plain gq">'+wimg(q.wp,"hero")+'<span class="eyebrow">'+(q.cap?"Une capitale":"Un lieu, une tradition")+'</span><h2>'+esc(q.t)+'</h2>'+
   '<p class="small muted">'+(q.cap?"C'est une capitale de province, à "+esc(isl[1])+". Touche sa province.":"Dans quelle province de "+esc(isl[1])+" ? Touche-la sur la carte.")+'</p></div>'+
   '<div class="mapwrap">'+mapSvg({vb:vbFor(keys,.06),act:done?"":"gpick",seen:false,sel:done&&!ok?q.k:null,good:done?q.k:null,bad:done&&!ok?GM.pick:null,inert:done})+'</div>';
  if(done)h+='<div class="gfb '+(ok?"ok":"ko")+'"><b>'+(ok?"Bravo !":"Presque…")+'</b><p>'+esc(q.t)+' : <b>'+esc(PROV[q.k].n)+'</b>.'+(q.cap||!q.sub?"":" "+esc(q.sub.length>160?q.sub.slice(0,157)+"…":q.sub))+'</p><div class="row"><button class="btn primary" data-act="gnext">'+(GM.i+1<GN?"Suivant →":"Voir mon score")+'</button>'+(PROV[q.k].lead?'<button class="btn" data-act="openprov" data-k="'+q.k+'">Voir la fiche</button>':"")+'</div></div>';
  $("#app").innerHTML=h;}
function gameOrder(){
  if(!GM||GM.kind!=="order")gameNewOrder();
  const nav=hero("","Découvrir","Avant ou après ?","h1")+sejarahNav("quiz");
  if(GM.i>=GN){$("#app").innerHTML=gameEnd(nav,"gorder");return;}
  const q=GM.qs[GM.i],done=GM.pick!=null,first=Math.min(q.a,q.b);
  const opt=x=>{const e=HISTORY[x],cl=done?(x===first?" good":x===GM.pick?" bad":""):"";
    return '<button class="gopt'+cl+'" data-act="gorderpick" data-i="'+x+'"'+(done?" disabled":"")+'>'+wimg(MED().hist[x],"evt")+'<span class="t"><b>'+esc(e.t)+'</b>'+(done?'<span class="yr">'+esc(e.y)+'</span>':"")+'</span></button>';};
  let h=nav+'<div class="gbar"><span>Question '+(GM.i+1)+' / '+GN+'</span><span class="meter"><i style="width:'+Math.round(GM.i/GN*100)+'%"></i></span><b>'+GM.score+'</b></div>'+
   '<p class="muted">Lequel de ces deux moments est arrivé <b>en premier</b> ?</p><div class="stack">'+opt(q.a)+opt(q.b)+'</div>';
  if(done){const ok=GM.pick===first;h+='<div class="gfb '+(ok?"ok":"ko")+'"><b>'+(ok?"Exact !":"Eh non…")+'</b><p>'+esc(HISTORY[first].t)+' ('+esc(HISTORY[first].y)+') vient d\'abord.</p><div class="row"><button class="btn primary" data-act="gnext">'+(GM.i+1<GN?"Suivant →":"Voir mon score")+'</button></div></div>';}
  $("#app").innerHTML=h;}

/* ---------- photos libres : Wikipédia + Wikimedia Commons, avec crédit ---------- */
const WPMEM={};
function wpStrip(h){const d=document.createElement("div");d.innerHTML=h||"";return (d.textContent||"").replace(/\s+/g," ").trim();}
function wpGet(title){
  if(!title)return Promise.resolve(null);
  const loc=window.IMG&&IMG[title];if(loc)return Promise.resolve({src:loc.f,by:loc.by,lic:loc.lic,url:loc.url,ratio:loc.ratio});
  if(WPMEM[title])return WPMEM[title];
  const ck="kbwp2:"+title;try{const c=JSON.parse(localStorage.getItem(ck)||"null");if(c&&Date.now()-c.t<(c.r?30:1)*864e5)return WPMEM[title]=Promise.resolve(c.r);}catch(e){}
  return WPMEM[title]=(async()=>{
    try{
      const q=await (await fetch("https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=name&titles="+encodeURIComponent(title))).json();
      const pg=Object.values((q.query||{}).pages||{})[0],name=pg&&pg.pageimage;if(!name)throw 0;
      const c=await (await fetch("https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=720&titles="+encodeURIComponent("File:"+name))).json();
      const cp=Object.values((c.query||{}).pages||{})[0];if(!cp||cp.missing!=null||!cp.imageinfo)throw 0;
      const ii=cp.imageinfo[0],m=ii.extmetadata||{},lic=(m.LicenseShortName||{}).value||"";
      if(!lic||/fair use|non-free/i.test(lic))throw 0;
      let by=wpStrip((m.Artist||{}).value)||"Wikimedia Commons";if(by.length>60)by=by.slice(0,57)+"…";
      const r={src:ii.thumburl||ii.url,by,lic,url:ii.descriptionurl,ratio:ii.width/ii.height};
      try{localStorage.setItem(ck,JSON.stringify({t:Date.now(),r}));}catch(e){}
      return r;
    }catch(e){try{localStorage.setItem(ck,JSON.stringify({t:Date.now(),r:null}));}catch(_){}return null;}
  })();
}
function wimg(title,cls,fb){return title?'<figure class="wp '+(cls||"")+'" data-wp="'+esc(title)+'">'+(fb||"")+'</figure>':(fb||"");}
function wpShow(f){
  wpGet(f.dataset.wp).then(r=>{if(!r||!f.isConnected)return;const im=new Image();const inLink=!!f.closest("button,a");
    im.alt=inLink?"":(f.dataset.alt||f.dataset.wp);im.decoding="async";
    if(r.ratio){im.width=720;im.height=Math.round(720/r.ratio);}
    im.onload=()=>f.classList.add("has");im.onerror=()=>{im.remove();const c=f.querySelector("figcaption");if(c)c.remove();};im.src=r.src;f.prepend(im);
    const cap=document.createElement("figcaption");
    cap.innerHTML=inLink?esc(r.by)+" · "+esc(r.lic):'<a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.by)+" · "+esc(r.lic)+'</a>';
    f.appendChild(cap);});
}
/* chargement différé : une photo n'est demandée qu'à l'approche de l'écran */
const WPIO="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){WPIO.unobserve(e.target);wpShow(e.target);}}),{rootMargin:"400px 0px"}):null;
function hydrateWp(){
  document.querySelectorAll("figure.wp[data-wp]:not([data-done])").forEach(f=>{f.dataset.done="1";if(WPIO)WPIO.observe(f);else wpShow(f);});
}

/* ---------- icônes au trait : remplacent les émojis de l'interface ---------- */
const IK={
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',stamp:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="2.2 1.6"/><path d="M8.2 12.2l2.6 2.6 5-5.2"/>',bowl:'<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 7c0-1.5 1-1.5 1-3M13 7c0-1.5 1-1.5 1-3"/>',ext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',back:'<path d="M15 5l-7 7 7 7"/>',share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',route:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',camera:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',
spk:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
play:'<path d="M8 5.5l11 6.5-11 6.5z"/>',
slow:'<path d="M4 17a8 8 0 0 1 16 0"/><path d="M12 17l-4-4"/>',
eye:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
eyeoff:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><path d="M4 4l16 16"/>',
flame:'<path d="M12 3c.6 3.6 6 5.6 6 11a6 6 0 0 1-12 0c0-2.6 1.6-4 2.6-5.6.2 1.8 1 2.8 2 3.1-.3-3 .2-6 1.4-8.5z"/>',
star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
cross:'<path d="M6 6l12 12M18 6L6 18"/>',
review:'<path d="M20 11a8 8 0 0 0-14.6-4.5L3 9"/><path d="M3 4v5h5"/><path d="M4 13a8 8 0 0 0 14.6 4.5L21 15"/><path d="M21 20v-5h-5"/>',
listen:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
note:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h5"/>',
pencil:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
peak:'<path d="M3 20l6.5-11 4 6 2.5-3.5L21 20z"/>',
flag:'<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
medal:'<path d="M8 3l4 6 4-6"/><circle cx="12" cy="15" r="6"/><path d="M12 12.5v5"/>',
target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>',
flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
cap:'<path d="M2 9.5l10-5 10 5-10 5z"/><path d="M6 11.5v4.5c3 2.2 9 2.2 12 0v-4.5"/>',
bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.6 1 2.5h6c0-.9.2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
mend:'<path d="M4.5 13.5l9-9a3.2 3.2 0 0 1 4.5 0l1.5 1.5a3.2 3.2 0 0 1 0 4.5l-9 9a3.2 3.2 0 0 1-4.5 0L4.5 18a3.2 3.2 0 0 1 0-4.5z"/><path d="M10 10l4 4"/>',
book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5M19 18v3H6.5"/>',
cards:'<rect x="3.5" y="7" width="12" height="13" rx="2"/><path d="M8 4h10.5a2 2 0 0 1 2 2v11"/>',
speak:'<path d="M4 5h16v11H9.5L5 20v-4H4z"/><path d="M8 10.5h8"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
wave:'<path d="M3 10q3-3 6 0t6 0 6 0M3 16q3-3 6 0t6 0 6 0"/>',
seed:'<path d="M12 21v-9"/><path d="M12 12c0-4-3-6.5-7.5-6.5C4.5 9.5 7.5 12 12 12zM12 14.5c0-4 3-6.5 7.5-6.5 0 4-3 6.5-7.5 6.5z"/>',
phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/>',
pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
warn:'<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.5"/>',
ask:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17v.5"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>',
clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
plane:'<path d="M2.5 13.5 21 6l-4 13-4.5-4.5-3 3.5v-5.5z"/>'
};
const EMAP={"🔊":"spk","▶":"play","🐢":"slow","👀":"eye","🙈":"eyeoff","🔥":"flame","⭐":"star","🌟":"star","✅":"check","❌":"cross","🔁":"review","🔄":"review","🎧":"listen","📝":"note","✏":"pencil","✍":"pencil","💪":"peak","🏁":"flag","🏆":"medal","🏅":"medal","🥇":"medal","🥈":"medal","🥉":"medal","🎖":"medal","🎯":"target","🧪":"flask","⚡":"bolt","🎓":"cap","💡":"bulb","🩹":"mend","📖":"book","📚":"book","🧺":"cards","🧠":"cards","🎮":"cards","🎲":"cards","🗣":"speak","💬":"speak","👄":"speak","☀":"sun","🌙":"moon","🌊":"wave","🌱":"seed","📲":"phone","🏠":"home","🗺":"map","📈":"chart","👤":"user","⚠":"warn","❓":"ask","✉":"mail","⏱":"clock","✈":"plane"};
function ik(n,c){return '<svg class="ik'+(c?" "+c:"")+'" viewBox="0 0 24 24" aria-hidden="true">'+(IK[n]||"")+'</svg>';}
const EMO_RE=/([\u{1F1E6}-\u{1F1FF}]{2}|\p{Extended_Pictographic})(️|‍\p{Extended_Pictographic}️?)*\s?/gu;
const KEEP_EMO=".face,.wem,.cflag,[data-emo]";
function deEmoji(root){
  if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),hit=[];
  while(w.nextNode()){const n=w.currentNode;EMO_RE.lastIndex=0;if(EMO_RE.test(n.nodeValue)&&!(n.parentElement&&n.parentElement.closest(KEEP_EMO)))hit.push(n);}
  hit.forEach(n=>{const p=n.parentNode;if(!p)return;if(p.tagName==="TITLE"||p.tagName==="OPTION"||p.tagName==="TEXTAREA"){n.nodeValue=n.nodeValue.replace(EMO_RE,"");return;}
    const html=esc(n.nodeValue).replace(EMO_RE,(m,e)=>{const k=EMAP[e];return k?ik(k,"i-"+k)+(/\s$/.test(m)?" ":""):"";});
    const sp=document.createElement("kb-i");sp.innerHTML=html;p.replaceChild(sp,n);});
}
/* typographie française : espace insécable avant ? ! ; : et dans les guillemets « », pour que la ponctuation
   ne se retrouve jamais seule en début de ligne. Interface française, et contenus en français dans les autres interfaces. */
const TYPO_RE=/ ([?!;:»])|(«) /g;
function frTypo(root){
  if(!root)return;const all=UIL==="fr",w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(w.nextNode()){const n=w.currentNode,v=n.nodeValue;if(v.indexOf(" ")<0||!/ [?!;:»]|« /.test(v))continue;const pe=n.parentElement;if(!pe||/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(pe.tagName))continue;
    const lg=pe.closest("[lang]"),l=lg&&lg!==document.documentElement?lg.getAttribute("lang"):"";if(!(l?/^fr/i.test(l):all))continue;
    const nv=v.replace(TYPO_RE,(m,p,q)=>p?(p===":"||p==="»"?"\u00a0":"\u202f")+p:q+"\u00a0");if(nv!==v)n.nodeValue=nv;}
}
const deObs=new MutationObserver(()=>{deObs.disconnect();frTypo(document.getElementById("app"));deEmoji(document.getElementById("app"));deEmoji(document.getElementById("barR"));deEmoji(document.getElementById("nav"));obsOn();});
function obsOn(){["app","barR","nav"].forEach(id=>{const el=document.getElementById(id);if(el)deObs.observe(el,{childList:true,subtree:true,characterData:true});});}
obsOn();

/* vignettes au trait (120 × 72), une par unité : même style que les paysages de l'accueil */
const VG={
jakarta:'<circle class="sun" cx="98" cy="16" r="6"/><path d="M0 64h120"/><path d="M52 64l3-8h10l3 8"/><path d="M57 56V24h6v32"/><path d="M55 24h10"/><path d="M60 24v-5"/><path d="M60 19q-3-4 0-8q3 4 0 8"/><path d="M8 64V44h10v20M18 64V36h9v28M80 64V40h10v24M90 64V48h12v16"/><path d="M11 50h4M21 42h3M21 50h3M83 46h4M83 54h4"/>',
kos:'<circle class="sun" cx="96" cy="16" r="6"/><path d="M0 64h120"/><path d="M26 64V38h56v26"/><path d="M20 40l34-18 34 18"/><path d="M48 64V50h12v14"/><path d="M32 46h10v8H32zM66 46h10v8H66z"/><path d="M94 64v-8h8v8M98 56q-6-8 0-14q6 6 0 14"/><path d="M12 64v-6h8v6M16 58q-5-5 0-10q5 5 0 10"/>',
pasar:'<circle class="sun" cx="100" cy="14" r="6"/><path d="M0 64h120"/><path d="M14 30h60l-6 10H20z"/><path d="M20 30v-4M68 30v-4M14 26h60"/><path d="M26 30l-2 10M38 30v10M50 30v10M62 30l2 10"/><path d="M20 40v24M68 40v24M20 50h48"/><path d="M28 50q2-5 6 0M42 50q3-6 7 0M55 50q2-4 5 0"/><path d="M82 64l4-18h20l4 18"/><circle cx="88" cy="64" r="0"/><path d="M86 46h20"/><circle cx="90" cy="60" r="4"/><circle cx="104" cy="60" r="4"/>',
bandung:'<circle class="sun" cx="98" cy="14" r="6"/><path d="M0 46q20-14 40-6q22 9 42-4q18-10 38 0"/><path d="M0 64h120M0 68h120"/><path d="M14 64V50h40v14M56 64V50h40v14"/><path d="M14 50q0-4 6-4h28q6 0 6 4"/><path d="M20 54h8M34 54h8M62 54h8M76 54h8"/><circle cx="22" cy="64" r="2.5"/><circle cx="46" cy="64" r="2.5"/><circle cx="64" cy="64" r="2.5"/><circle cx="88" cy="64" r="2.5"/>',
jogja:'<circle class="sun" cx="100" cy="14" r="6"/><path d="M0 64h120"/><path d="M14 64v-8h92v8M22 56v-8h76v8M30 48v-8h60v8"/><path d="M48 40q0-12 12-14q12 2 12 14"/><path d="M60 26v-8"/><path d="M34 48q0-5 4-6q4 1 4 6M78 48q0-5 4-6q4 1 4 6M24 56q0-4 3-5q3 1 3 5M90 56q0-4 3-5q3 1 3 5"/>',
becak:'<circle class="sun" cx="98" cy="16" r="6"/><path d="M0 66h120"/><circle cx="34" cy="58" r="8"/><circle cx="78" cy="58" r="8"/><circle cx="96" cy="60" r="6"/><path d="M26 44q0-14 16-14h6v20H26z"/><path d="M26 50h28l20 8M54 50l24 8"/><path d="M78 58l18 2M88 42l8 18"/><path d="M84 42h8"/>',
bromo:'<circle class="sun" cx="20" cy="16" r="6"/><path d="M0 64h120"/><path class="solid" d="M18 64q18-10 28-30q6-6 12 0q10 20 30 30"/><path d="M44 36q6 4 12 0"/><path d="M50 30q-5-5 0-10t0-10"/><path d="M70 64q10-6 16-18q4-4 8 0q6 12 26 18"/>',
suramadu:'<circle class="sun" cx="100" cy="14" r="6"/><path d="M0 52h120"/><path d="M34 52V18M86 52V18"/><path d="M34 22L6 52M34 22l26 30M86 22L60 52M86 22l28 30"/><path d="M34 32 16 52M34 32l16 20M86 32 70 52M86 32l18 20"/><path d="M4 62q6-3 12 0t12 0M44 64q6-3 12 0t12 0M84 62q6-3 12 0t12 0"/>',
ubud:'<circle class="sun" cx="60" cy="14" r="6"/><path d="M0 64h120"/><path d="M0 52q30-8 52-4M0 42q24-7 44-4M68 48q22-4 52 4M76 38q20-3 44 4"/><path d="M44 64V40l4-4V26h4l2-6M76 64V40l-4-4V26h-4l-2-6"/><path d="M44 48h8M68 48h8"/>',
pantai:'<circle class="sun" cx="84" cy="20" r="7"/><path d="M0 52h120"/><path d="M4 60q6-3 12 0t12 0 12 0M64 62q6-3 12 0t12 0 12 0"/><path d="M24 52q4-22-4-38"/><path d="M20 14q-10-6-20-2M20 14q-2-10-12-12M20 14q8-8 18-6M20 14q10 0 16 10"/><path d="M62 46h36l-6 6H68z"/><path d="M78 46V30l12 14"/><path d="M56 50q10 4 46 0"/>',
cafe:'<circle class="sun" cx="98" cy="14" r="6"/><path d="M0 64h120"/><path d="M38 40h30v10a14 14 0 0 1-14 14h-2a14 14 0 0 1-14-14z"/><path d="M68 44h4a5 5 0 0 1 0 10h-6"/><path d="M48 34q-3-4 0-8t0-8M58 34q-3-4 0-8"/><path d="M80 60q8-14 24-10q-2 12-24 10z"/><path d="M84 56l16-4"/>',
duo:'<circle class="sun" cx="60" cy="12" r="5"/><path d="M0 64h120"/><circle cx="36" cy="30" r="8"/><path d="M20 64q0-22 16-22t16 22"/><circle cx="84" cy="30" r="8"/><path d="M68 64q0-22 16-22t16 22"/><path d="M50 18h20v10H58l-4 4v-4h-4z"/>',
jour:'<circle class="sun" cx="98" cy="14" r="6"/><path d="M0 64h120"/><circle cx="40" cy="36" r="18"/><path d="M40 24v12l8 5"/><path d="M70 62l34-18"/><path d="M74 60l4-6M82 56l4-6M90 52l4-6M98 48l3-5"/>',
ville:'<circle class="sun" cx="20" cy="14" r="6"/><path d="M0 64h120"/><path d="M60 64q6-20 9-50M80 64q-6-20-9-50M69 14h2M70 14V6"/><path d="M63 48h14M66 34h8"/><path d="M62 64q8-10 16 0"/><path d="M8 64V40h26v24M8 40l4-6h18l4 6"/><path d="M14 46h4v6h-4zM24 46h4v6h-4z"/><path d="M94 64V46h16v18M96 40h12v6H96z"/>',
projets:'<circle class="sun" cx="92" cy="18" r="6"/><path d="M0 64h120"/><path d="M28 34h40v30H28z"/><path d="M40 34v-6h16v6"/><path d="M28 46h40"/><path d="M78 38q4-8 12-6q6-6 14 0q8 0 8 8H78z"/>',
eiffel:'<circle class="sun" cx="98" cy="16" r="6"/><path d="M0 64h120"/><path d="M44 64q10-18 14-56M76 64q-10-18-14-56"/><path d="M58 8h4M60 8V2"/><path d="M50 44h20M54 28h12"/><path d="M48 64q12-12 24 0"/><path d="M6 64V48h14v16M20 64V40h10v24M88 64V46h12v18M100 64V52h14v12"/>',
mont:'<circle class="sun" cx="20" cy="16" r="6"/><path d="M0 60h120"/><path d="M30 60q14-4 22-18l8-6 8 6q8 14 22 18"/><path d="M58 36V14l2-8 2 8v22"/><path d="M48 46h24M52 40h16"/><path d="M4 66q8-3 16 0t16 0M70 68q8-3 16 0t16 0"/>',
alpes:'<circle class="sun" cx="96" cy="14" r="6"/><path d="M0 64h120"/><path d="M0 64l30-36 14 14 22-30 28 34 12-10 14 18"/><path d="M58 24l8 6 6-6M24 36l6 4 4-4"/><path d="M14 64v-8M10 58l4-8 4 8M104 64v-8M100 58l4-8 4 8"/>',
vigne:'<circle class="sun" cx="98" cy="14" r="6"/><path d="M0 64h120"/><path d="M0 42q30-10 60-4t60-2"/><path d="M10 64l14-18M34 64l12-18M58 64l10-18M82 64l8-18M106 64l6-18"/><path d="M40 30v-8h12v8M38 22l8-6 8 6"/>',
phare:'<circle class="sun" cx="22" cy="16" r="6"/><path d="M0 56h120"/><path d="M72 56l4-38h10l4 38"/><path d="M74 18h14M78 18v-6h6v6M81 12V8"/><path d="M75 34h12M74 44h14"/><path d="M90 14l22-6M90 18l22 4"/><path d="M4 64q8-3 16 0t16 0 16 0M70 66q8-3 16 0t16 0"/>',
calanque:'<circle class="sun" cx="60" cy="14" r="6"/><path d="M0 56h120"/><path d="M0 56V30l10-6 8 10 6-4 8 26M120 56V26l-12-4-6 10-8-2-10 26"/><path d="M44 50h22l-4 5H48z"/><path d="M55 50V36l8 12"/><path d="M36 64q8-3 16 0t16 0"/>',
chateau:'<circle class="sun" cx="98" cy="14" r="6"/><path d="M0 64h120"/><path d="M24 64V36h72v28"/><path d="M24 36l6-14 6 14M84 36l6-14 6 14M52 36V26h16v10M52 26l8-10 8 10"/><path d="M54 64V52q6-6 12 0v12"/><path d="M34 44h6v6h-6zM80 44h6v6h-6z"/>',
colombage:'<circle class="sun" cx="98" cy="14" r="6"/><path d="M0 64h120"/><path d="M20 64V30h40v34M20 30l20-18 20 18"/><path d="M20 42h40M20 54h40M30 30l10 12 10-12M30 64V54M50 64V54"/><path d="M68 64V38h34v26M66 38l19-16 19 16"/><path d="M68 50h34M78 38v26M92 38v26"/>',
rest:'<circle class="sun" cx="60" cy="14" r="6"/><path d="M0 64h120"/><path d="M20 64q4-24-2-40M100 64q-4-24 2-40"/><path d="M18 24q-10-4-16 2M18 24q4-10 14-8M102 24q10-4 16 2M102 24q-4-10-14-8"/><path d="M22 42q38 18 76 0"/>'
};
const VMAP={id:{111:"pantai",112:"pantai",113:"jakarta",114:"bromo",115:"ubud",116:"jakarta",101:"jakarta",102:"kos",103:"pasar",104:"bandung",105:"jogja",106:"becak",107:"bromo",108:"suramadu",109:"ubud",110:"pantai",1:"duo",2:"kos",3:"bandung",4:"kos",5:"jogja",6:"jour",7:"bromo",8:"pantai",9:"ubud"},fr:{1:"cafe",2:"duo",3:"jour",4:"cafe",5:"ville",6:"projets",201:"eiffel",202:"duo",203:"pasar",204:"ville",205:"mont",206:"cafe",207:"alpes",208:"calanque",209:"pantai",210:"vigne",211:"phare",212:"chateau",213:"colombage",214:"ville",215:"jour",216:"eiffel",217:"calanque",218:"vigne",219:"pantai",220:"bromo",221:"chateau",222:"projets"}};
function vig(k,cls){const d=VG[k];if(!d)return "";return '<svg class="vig '+(cls||"")+'" viewBox="0 0 120 72" aria-hidden="true"><g class="ln">'+d.replace(/<path /g,'<path pathLength="1" ').replace(/<circle class="sun"([^>]*)\/>/,'</g><circle class="sun"$1/><g class="ln">')+'</g></svg>';}
function unitVig(n,cls){return vig((VMAP[C.code]||{})[n],cls);}

/* ---------- identité : logo, transitions, confettis ---------- */
/* Paysages au trait : Indonésie (volcan, rizières, stupa, cocotier) et France (toits de Paris, tour Eiffel, Seine) */
const SCN={
id:'<svg class="scene" viewBox="0 0 360 120" aria-hidden="true">'+
 '<circle class="sun" cx="270" cy="30" r="11"/>'+
 '<g class="ln">'+
 '<path pathLength="1" d="M196 112q18-18 34-36q6-5 12 0q16 18 34 36" class="far"/>'+
 '<path pathLength="1" class="solid" d="M104 112q42-22 66-60q9-9 20 0q24 38 66 60"/>'+
 '<path pathLength="1" d="M168 55q6 4 11 0t12 0"/>'+
 '<path pathLength="1" d="M180 42q-7-7 0-13t0-13" class="smoke"/>'+
 '<path pathLength="1" d="M0 112q46-22 104-16"/><path pathLength="1" d="M0 101q40-18 86-14"/><path pathLength="1" d="M0 90q34-14 68-11"/>'+
 '<path pathLength="1" d="M40 79v-6M48 79v-8M56 78v-6"/>'+
 '<path pathLength="1" d="M74 77q0-11 9-13q9 2 9 13z"/><path pathLength="1" d="M83 64v-6"/><path pathLength="1" d="M70 77h26"/>'+
 '<path pathLength="1" d="M330 112q6-28-2-54"/>'+
 '<path pathLength="1" d="M328 58q-12-10-28-4M328 58q-4-14-20-18M328 58q8-14 24-12M328 58q14-4 26 8M328 58q2-12 12-18"/>'+
 '<path pathLength="1" d="M214 28l5 4 5-4M232 20l4 3 4-3"/>'+
 '<path pathLength="1" d="M0 112h360"/>'+
 
 '</g></svg>',
fr:'<svg class="scene" viewBox="0 0 360 120" aria-hidden="true">'+
 '<circle class="sun" cx="70" cy="30" r="11"/>'+
 '<g class="ln">'+
 '<path pathLength="1" d="M8 112V76h64v36"/><path pathLength="1" d="M8 76l7-12h50l7 12"/><path pathLength="1" d="M24 64v-8h6v8M52 64v-10h6v10"/>'+
 '<path pathLength="1" d="M18 86h8v8h-8zM36 86h8v8h-8zM54 86h8v8h-8z"/><path pathLength="1" d="M14 98h52"/>'+
 '<path pathLength="1" d="M80 112V84h46v28"/><path pathLength="1" d="M80 84l6-10h34l6 10"/><path pathLength="1" d="M92 92h7v7h-7zM108 92h7v7h-7z"/>'+
 '<path pathLength="1" d="M244 112q14-38 24-92M296 112q-14-38-24-92"/><path pathLength="1" d="M268 20h4M270 20v-10"/>'+
 '<path pathLength="1" d="M252 84h36M259 58h22M264 38h12"/><path pathLength="1" d="M254 112q16-20 32 0"/>'+
 '<path pathLength="1" d="M150 60l4 3 4-3M170 50l4 3 4-3"/>'+
 '<path pathLength="1" d="M318 112V94h34v18"/><path pathLength="1" d="M321 94q14-22 28 0"/><path pathLength="1" d="M335 75v-6"/><path pathLength="1" d="M312 112V98h6M352 98h6v14"/>'+
 '<path pathLength="1" d="M0 112h360"/>'+
 '<path pathLength="1" d="M130 117q8-3 16 0t16 0t16 0M196 117q8-3 16 0t16 0"/>'+
 '</g></svg>'};
function scene(c){return SCN[c||C.code]||"";}
function duoScene(){return '<div class="duoscene">'+SCN.id+SCN.fr.replace('class="scene"','class="scene fr"')+'</div>';}
function logo(cls){return '<svg class="logo '+(cls||"")+'" viewBox="-53 -63 106 126" aria-hidden="true"><g class="v v-n"><path class="kn" d="M-50 60V-10A50 50 0 0 1 50 -10V60Z"/><path class="kn" d="M-50 28H50"/><circle class="kn" cx="16" cy="-8" r="10"/></g><g class="v v-id"><g clip-path="url(#kbarch)"><rect class="ki-sky" x="-60" y="-70" width="120" height="140"/><circle class="ki-sun" cx="22" cy="-22" r="11"/><path class="ki-mnt" d="M-60 40L-14 -2Q-6 -9 2 -2L60 44Z"/><path class="ki-rice" d="M-60 44Q0 30 60 46V70H-60Z"/><path class="ki-lin" d="M-60 54Q0 42 60 56"/></g><path class="ki-frm" d="M-50 60V-10A50 50 0 0 1 50 -10V60Z"/></g><g class="v v-fr"><g clip-path="url(#kbarch)"><rect class="kf-sky" x="-60" y="-70" width="120" height="140"/><circle class="kf-sun" cx="-20" cy="-22" r="10"/><path class="kf-city" d="M-60 22L-36 6-24 14V0L-4 -18 16 0V-10H24V6L36 0 60 18V70H-60Z"/><rect class="kf-win" x="-38" y="30" width="7" height="10"/><rect class="kf-win" x="0" y="14" width="7" height="10"/><rect class="kf-win" x="36" y="30" width="7" height="10"/></g><path class="kf-frm" d="M-50 60V-10A50 50 0 0 1 50 -10V60Z"/></g></svg>';}
function brandHero(tag){return '<div class="brandhero">'+logo()+'<span class="wm">kita<span>belajar</span></span><span class="tagline">'+tag+'</span></div>';}
let HIT=null,LASTK=null,LASTR=null,ENT=0;
const TABORD=["home","path","review","stats","classes","map","carte","ville","catalog","cat","itins","it","provinces","facts","game","prov","history","figures","quiz","me"];
function hitSel(el){const d=el.dataset;let q='[data-act="'+d.act+'"]';["sec","i","k","n","v","id","g","th","c"].forEach(x=>{if(d[x]!=null)q+='[data-'+x+'="'+String(d[x]).replace(/"/g,'\\"')+'"]';});return q;}
function viewKey(){const st=ROUTE.v==="lesson"&&P&&P.L[ROUTE.id];return ROUTE.v+"|"+((ROUTE.v==="game"||ROUTE.v==="quiz")&&GM?GM.i:"")+"|"+(ROUTE.id||"")+"|"+(st?st.step:"")+(st&&st.sx&&sxOn(LESSONS[ROUTE.id])?"s"+st.sx.p:"")+"|"+(RS?"r"+(RS.i||0)+(RS.mode||""):"")+"|"+(needAuth()?"a":"");}
function afterRender(){
  const app=$("#app"),k=viewKey(),sl=ROUTE.v==="lesson"&&P&&P.L[ROUTE.id],r={v:ROUTE.v,id:ROUTE.id,step:sl?(sl.sx&&sxOn(LESSONS[ROUTE.id])?sl.sx.p:sl.step):0};
  if(k!==LASTK){let dir="";const o=LASTR;
    if(o){const a=TABORD.indexOf(o.v),b=TABORD.indexOf(r.v);
      if(o.v===r.v&&o.id===r.id&&r.v==="lesson")dir=r.step>o.step?"fwd":r.step<o.step?"back":"";
      else if(a>=0&&b>=0)dir=b>a?"fwd":b<a?"back":"";
      else if((r.v==="lesson"||r.v==="bank")&&o.v!==r.v)dir="up";
      else if((o.v==="lesson"||o.v==="bank")&&b>=0)dir="back";}
    app.classList.remove("enter","d-fwd","d-back","d-up");void app.offsetWidth;app.classList.add("enter");if(dir)app.classList.add("d-"+dir);
    clearTimeout(ENT);ENT=setTimeout(()=>app.classList.remove("enter","d-fwd","d-back","d-up"),900);
    LASTK=k;LASTR=r;
  }else{app.classList.remove("enter","d-fwd","d-back","d-up");}
  if(HIT){try{document.querySelectorAll(HIT).forEach(x=>{x.classList.remove("hit");void x.offsetWidth;x.classList.add("hit");});}catch(e){}HIT=null;}
}
function burst(n){
  if(matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const cs=C&&C.code==="fr"?["#2B4A9B","#C8323C","#E6DFD3","#C79A3B"]:["#A8322E","#C8102E","#E6DFD3","#C79A3B"];
  const w=document.createElement("div");w.className="confetti";w.setAttribute("aria-hidden","true");
  w.innerHTML=[...Array(n||34)].map((_,k)=>{const a=Math.random()*Math.PI*2,d=70+Math.random()*130;
    return '<i class="'+(k%3?"":"o")+'" style="--c:'+cs[k%cs.length]+';--x:'+Math.round(Math.cos(a)*d)+'px;--y:'+Math.round(Math.sin(a)*d-40)+'px;--r:'+Math.round(Math.random()*540)+'deg;--d:'+(Math.random()*.2).toFixed(2)+'s"></i>';}).join("");
  document.body.appendChild(w);setTimeout(()=>w.remove(),1600);
}

/* ---------- petits composants ---------- */
function hero(badge,sub,title,h){h=h||"h2";
  return '<header class="head"><span class="flagline" aria-hidden="true"></span><div class="row between"><span class="eyebrow">'+esc(sub)+'</span>'+(badge!==""&&badge!=null?'<span class="tag">'+esc(badge)+'</span>':"")+'</div><'+h+'>'+title+'</'+h+'></header>';}
function sayBtn(s,label,who){return '<button class="btn sm" data-act="say" data-t="'+esc(s)+'"'+(who?' data-w="'+who+'"':'')+'>🔊 '+esc(label||s)+'</button>';}
function topbar(back){return back?'<div class="top"><button class="linkbtn" data-act="tab" data-v="'+back[0]+'">'+esc(back[1])+'</button></div>':"";}
function barStats(){if(!P||!C)return;const dev=DEV(),mag='<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
  /* en-tête dépouillé : la recherche (et sur PC la langue apprise). Série et XP vivent sur l'accueil et dans Profil. */
  $("#barR").innerHTML=dev==="pc"&&PLAT()
    ?'<button class="hsearch" data-act="tab" data-v="search">'+mag+'<span>Rechercher un mot, une province, un plat…</span><kbd>Ctrl K</kbd></button><div class="hright">'+lswBtn(true)+meBtn()+'</div>'
    :lswBtn(false)+'<button class="sbtn" data-act="tab" data-v="search" aria-label="Rechercher">'+mag+'</button>'+meBtn();}
/* raccourci Profil et compte, toujours visible en haut à droite (l'onglet Profil reste) ; point vert = connecté à un compte */
function meBtn(){return '<button class="hme'+(ROUTE.v==="me"?" on":"")+'" data-act="tab" data-v="me" aria-label="Profil et compte" title="Profil et compte">'+avatarHtml(P)+(SYNC.user?'<i class="hme-dot" aria-hidden="true"></i>':"")+'</button>';}
/* ---------- Sélecteur de langues, ouvert depuis l'en-tête sur tous les écrans :
   langue de l'appli (FR / EN / ID) et langue apprise (= plateforme pays), à tout moment.
   Changer de langue apprise passe sur le profil de cette langue (même prénom), ou le crée : chaque langue garde sa progression. ---------- */
let LSW=false;
/* noms des langues apprises et de leur pays, déjà dans la langue de l'interface (.notr : le dictionnaire France change « Indonésie » en « France ») */
const LNAMES={fr:{id:["Indonésien","Indonésie"],fr:["Français","France"]},en:{id:["Indonesian","Indonesia"],fr:["French","France"]},id:{id:["Bahasa Indonesia","Indonesia"],fr:["Bahasa Prancis","Prancis"]}};
const LN=c=>(LNAMES[UIL]||LNAMES.fr)[c]||[c,c];
function lswBtn(pc){const ul=UIL.toUpperCase(),nm=LN(C.code)[0];
  return '<button class="hlang'+(pc?"":" sm")+'" data-act="lsw" aria-haspopup="dialog" aria-label="Langues">'+FLAG(C.code)+(pc?'<span class="notr">'+esc(nm)+'</span>':"")+'<span class="hl-ui notr">'+ul+'</span></button>';}
function learnOpts(){const o=(LEARNS[UIL]||["id"]).slice();if(C&&!o.includes(C.code))o.unshift(C.code);return o.filter(c=>COURSES[c]&&LNAMES.fr[c]);}
function profFor(code){if(!P)return null;const all=Object.values(DB.profiles).filter(p=>p.course===code),nm=String(P.name||"").trim().toLowerCase();
  return all.find(p=>String(p.name||"").trim().toLowerCase()===nm)||all.sort((a,b)=>(b.updated||0)-(a.updated||0))[0]||null;}
function learnCards(){const o=learnOpts();return '<div class="stack lsw-learn">'+o.map(c=>{const on=C&&C.code===c,q=profFor(c),n=q?Object.values(q.L||{}).filter(x=>x&&x.done).length:0;
    return '<button class="pickc lang'+(on?" on":"")+'" data-act="learn" data-c="'+c+'" aria-pressed="'+on+'">'+FLAG(c)+'<span><b class="notr">'+esc(LN(c)[0])+'</b><span class="muted small"><span class="notr">'+esc(LN(c)[1])+'</span> · <span>'+esc(on?"En cours":q?n+" leçon"+(n>1?"s":"")+" faite"+(n>1?"s":""):"Nouveau départ")+'</span></span></span><span class="go" aria-hidden="true">'+(on?ik("check"):"→")+'</span></button>';}).join("")+'</div>'+
  '<p class="small muted">Chaque langue garde sa progression : passe de l\'une à l\'autre quand tu veux.</p>';}
function uiLangBtns(){return '<div class="seg notr lsw-ui">'+UILANGS.map(x=>'<button class="btn sm'+(UIL===x[0]?" on":"")+'" data-act="uilang" data-l="'+x[0]+'" aria-pressed="'+(UIL===x[0])+'">'+FLAG(x[0],"sm")+' '+esc(x[1])+'</button>').join("")+'</div>';}
function lswRender(){let b=document.getElementById("lswbox");if(!b){b=document.createElement("div");b.id="lswbox";document.body.appendChild(b);}
  if(!LSW||!P||!C){b.innerHTML="";return;}
  const had=b.innerHTML!=="";
  b.innerHTML='<div class="sheetbg" data-act="lswx"></div><section class="psheet pdlg lswdlg" role="dialog" aria-modal="true" aria-labelledby="lswh"><span class="handle" aria-hidden="true"></span>'+
   '<div class="row between"><h2 id="lswh">Langues</h2><button class="linkbtn" data-act="lswx" aria-label="Fermer">'+ik("cross")+'</button></div>'+
   '<div><span class="eyebrow">Langue de l\'appli</span>'+uiLangBtns()+'</div>'+
   '<div><span class="eyebrow">J\'apprends</span>'+learnCards()+'</div></section>';
  trNode(b);
  if(!had){const f=b.querySelector(".lsw-ui .on");if(f)try{f.focus({preventScroll:true});}catch(e){}}}
async function switchCourse(code){
  if(!P||!COURSES[code])return;LSW=false;
  if(C&&C.code===code){lswRender();return;}
  let q=profFor(code);
  if(!q){q=newProfile(P.name,code);["photo","goal","slow","fx"].forEach(k=>{if(P[k]!==undefined)q[k]=P[k];});DB.profiles[q.id]=q;}
  q.ui=UIL;DB.cur=q.id;P=q;
  try{history.replaceState(null,"","#home");}catch(e){}
  save();lswRender();
  await loadCourse(code);go("home");toast((UIL==="fr"?"Tu apprends maintenant le ":UIL==="id"?"Sekarang belajar bahasa ":"Now learning ")+(UIL==="fr"?LN(code)[0].toLowerCase():UIL==="id"?LN(code)[1]:LN(code)[0]));}
/* numéro affiché : l'A2 de français suit l'A1 (leçons 29 à 63) ; les identifiants F36-F70 ne changent pas */
function dnum(L){return L&&C&&C.code==="fr"&&/^F\d/.test(L.id||"")&&L.num>=36?L.num-7:L&&L.num;}
function itemTitle(id){const L=LESSONS[id];if(L?.kind==="pre")return pLoc(window.KBPED.lessons[id].title);if(L)return (L.kind==="jalan"?dnum(L)+" · ":L.kind?"":id+" · ")+(L.short||L.title);const m=id.split("-");
  if(m[0]==="test")return "🧪 Tes akhir unit "+m[1];if(m[0]==="kilat")return "⚡ Kuis kilat "+m[1];return "🎓 Ujian akhir "+m[1].toUpperCase();}
function itemEmoji(id){const L=LESSONS[id];return L?L.emoji:id.startsWith("test")?"🧪":id.startsWith("kilat")?"⚡":"🎓";}
function itemDone(it){
  if(it.type==="lesson"||it.type==="recap")return !!(P.L[it.id]&&P.L[it.id].done);
  if(it.type==="exam")return !!(P.L[it.id]&&P.L[it.id].passed);
  if(it.type==="kilat")return !!(P.T[it.id]&&P.T[it.id].best!=null);
  return !!(P.T[it.id]&&P.T[it.id].passed);
}
function itemStarted(it){const st=P.L[it.id];return !!(st&&((st.seen||[]).length>1||Object.keys(st.ans||{}).length>0));}
function nextItem(){
  if(P.last){const it=C.order.find(i=>i.id===P.last);if(it&&!itemDone(it))return it;}
  if(LESSONS[P.last]?.kind==="pre"){
    const u=unitOfItem(P.last),next=u?.items.find(i=>!itemDone(i));if(next)return next;
  }
  return C.order.find(i=>LESSONS[i.id]?.kind!=="pre"&&!itemDone(i))||null;
}

/* =====================================================================
   10. Accueil (premier lancement) et création de profil
   ===================================================================== */
let W={name:"",course:null};
let AUTH={msg:"",err:false,busy:false};
const needAuth=()=>SYNC.on&&!SYNC.user&&!DB.guest;
function authForm(){
  const dis=AUTH.busy?" disabled":"";
  return '<button class="btn block gbtn" data-act="authgoogle"'+dis+'><svg class="gg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Continuer avec Google</button>'+
   '<div class="or">ou</div><div class="card plain authcard">'+
   '<div class="field"><label for="aemail">E-mail</label><input class="input" id="aemail" type="email" autocomplete="email" inputmode="email" placeholder="nama@email.com"></div>'+
   '<div class="field"><label for="apass">Mot de passe</label><input class="input" id="apass" type="password" autocomplete="current-password" minlength="6" placeholder="6 caractères minimum"></div>'+
   '<div class="split"><button class="btn primary" data-act="authin"'+dis+'>Se connecter</button><button class="btn" data-act="authup"'+dis+'>Créer un compte</button></div>'+
   '<p class="center"><button class="linkbtn small" data-act="authforgot"'+dis+'>Mot de passe oublié ?</button> · <button class="linkbtn small" data-act="authlink"'+dis+'>Recevoir un lien de connexion</button></p></div>'+
   (AUTH.msg?'<p class="fb '+(AUTH.err?"ko":"ok")+'">'+esc(AUTH.msg)+'</p>':"");
}
function authView(){
  document.documentElement.dataset.course="id";document.documentElement.dataset.brand="neutre";
  $("#app").innerHTML='<div class="onb">'+logo("onb-logo")+'<h1 class="onb-h">Ton espace</h1><p class="muted">Ta progression est gardée sur ton compte et retrouvée sur tous tes appareils.</p>'+authForm()+
  '<p class="center"><button class="linkbtn" data-act="guest">Explorer sans compte</button></p>'+
  '<p class="center small muted"><a href="confidentialite.html">Confidentialité</a> · <button class="linkbtn small notr" data-act="uireset">'+FLAG(UIL,"sm")+' '+(UILANGS.find(x=>x[0]===UIL)||UILANGS[0])[1]+'</button></p></div>';
}
function authErr(m,kind){
  if(/invalid login/i.test(m))return "E-mail ou mot de passe incorrect · Wrong e-mail or password";
  if(/email not confirmed/i.test(m))return "Confirme d'abord ton e-mail avec le lien reçu. · Please confirm your e-mail first.";
  if(/already registered|already exists/i.test(m))return "Ce compte existe déjà : clique sur « Se connecter ». · This account already exists: tap Sign in.";
  if(/not authorized|sending.*email|confirmation (mail|email)|smtp/i.test(m))return "Le serveur n'arrive pas à envoyer l'e-mail de confirmation. En attendant, tu peux continuer sans compte. · The server can't send the confirmation e-mail yet; you can go on without an account.";
  if(/rate limit|too many/i.test(m))return "Trop d'essais d'un coup : réessaie dans une heure, ou continue sans compte. · Too many attempts: try again in an hour.";
  if(/password/i.test(m)&&/(weak|short|at least|characters)/i.test(m))return "Mot de passe trop faible : 6 caractères minimum. · Password too weak.";
  if(/fetch|network/i.test(m))return "Pas de connexion au serveur. · Can't reach the server.";
  if(/signups? not allowed|signup.*disabled/i.test(m))return "Les inscriptions sont fermées pour l'instant. · Sign-ups are closed for now.";
  if(/redirect/i.test(m))return "Adresse de retour refusée par le serveur (réglage « Redirect URLs »). · Redirect URL not allowed.";
  return "Erreur du serveur : "+m;}
/* Retour d'une connexion Google ou d'un lien e-mail qui a échoué : le serveur ajoute error_description à l'adresse. */
function authUrlError(){
  try{const q=new URLSearchParams(location.search),h=new URLSearchParams((location.hash||"").replace(/^#/,""));
    const d=h.get("error_description")||q.get("error_description");if(!d)return;
    const m=d.replace(/\+/g," ");
    AUTH={msg:/expired|invalid/i.test(m)?"Ce lien a expiré ou a déjà servi. Demande-en un nouveau, ou connecte-toi avec ton mot de passe. · This link has expired: ask for a new one.":authErr(m),err:true};
    history.replaceState(null,"",location.pathname);}catch(e){}}
async function authGoogle(){
  if(!SYNC.sb){await SYNC.ready;}if(!SYNC.sb){AUTH={msg:"Connexion impossible pour l'instant · Can't reach the server",err:true};return;}
  AUTH.busy=true;render();let r;
  // Vérifie d'abord que Google est bien activé côté serveur : sinon le navigateur tomberait sur une page d'erreur brute.
  try{const st=await fetch(CFG.supabaseUrl+"/auth/v1/settings",{headers:{apikey:CFG.supabaseKey}}).then(x=>x.ok?x.json():null);
    if(st&&st.external&&st.external.google===false){AUTH={busy:false,msg:"La connexion Google n'est pas encore activée. Utilise ton e-mail en attendant. · Google sign-in isn't enabled yet: use your e-mail for now.",err:true};return;}}catch(e){}
  try{r=await SYNC.sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname}});}catch(e){r={error:e};}
  AUTH.busy=false;
  if(r&&r.error){const m=String(r.error.message||r.error);AUTH={msg:/provider is not enabled|unsupported provider/i.test(m)?"La connexion Google n'est pas encore activée. Utilise ton e-mail en attendant. · Google sign-in isn't enabled yet: use your e-mail for now.":authErr(m),err:true};}
}
async function authDo(kind){
  const em=(($("#aemail")||{}).value||"").trim(),pw=(($("#apass")||{}).value||"");
  if(!em||!/@/.test(em)){AUTH={msg:"Entre ton e-mail · Enter your e-mail",err:true};return;}
  if(kind!=="link"&&kind!=="forgot"&&pw.length<6){AUTH={msg:"Mot de passe : 6 caractères minimum · Password: 6 characters minimum",err:true};return;}
  if(!SYNC.sb){await SYNC.ready;}if(!SYNC.sb){AUTH={msg:"Connexion impossible pour l'instant · Can't reach the server",err:true};return;}
  AUTH.busy=true;render();
  const opt={emailRedirectTo:location.origin+location.pathname};let r;
  try{
    if(kind==="in")r=await SYNC.sb.auth.signInWithPassword({email:em,password:pw});
    else if(kind==="up")r=await SYNC.sb.auth.signUp({email:em,password:pw,options:opt});
    else if(kind==="forgot")r=await SYNC.sb.auth.resetPasswordForEmail(em,{redirectTo:opt.emailRedirectTo});
    else r=await SYNC.sb.auth.signInWithOtp({email:em,options:opt});
  }catch(e){r={error:e};}
  AUTH.busy=false;
  if(r.error){AUTH={msg:authErr(String(r.error.message||r.error),kind),err:true};return;}
  if(kind==="up"&&r.data&&r.data.user&&Array.isArray(r.data.user.identities)&&!r.data.user.identities.length){AUTH={msg:"Ce compte existe déjà : clique sur « Se connecter ». · This account already exists: tap Sign in.",err:true};return;}
  if(kind==="up"&&!(r.data&&r.data.session))AUTH={msg:"Compte créé ! Confirme ton e-mail avec le lien reçu, puis connecte-toi. · Account created! Confirm your e-mail, then sign in.",err:false};
  else if(kind==="forgot")AUTH={msg:"Si un compte existe avec cette adresse, un e-mail vient de partir. Ouvre le lien sur cet appareil pour choisir un nouveau mot de passe. · Check your e-mail for a reset link.",err:false};
  else if(kind==="link")AUTH={msg:"Lien envoyé ! Ouvre-le sur cet appareil. · Link sent! Open it on this device.",err:false};
  else AUTH={msg:"",err:false};
}
/* ---------- nouveau mot de passe, après le lien « Mot de passe oublié » ---------- */
let RECOVER=false;
function recoverView(){
  $("#tabs").hidden=true;$("#nav").hidden=true;$("#bar").hidden=true;
  document.documentElement.dataset.brand="neutre";
  $("#app").innerHTML='<div class="onb">'+logo("onb-logo")+'<h1 class="onb-h">Nouveau mot de passe</h1><p class="muted">Choisis ton nouveau mot de passe. Ta progression reste intacte.</p>'+
   '<div class="card plain authcard"><div class="field"><label for="anewpw">Nouveau mot de passe</label><input class="input" id="anewpw" type="password" autocomplete="new-password" minlength="6" placeholder="6 caractères minimum"></div>'+
   '<div class="field"><label for="anewpw2">Confirme-le</label><input class="input" id="anewpw2" type="password" autocomplete="new-password" minlength="6"></div>'+
   '<button class="btn primary block" data-act="authnewpw"'+(AUTH.busy?" disabled":"")+'>Enregistrer</button></div>'+
   (AUTH.msg?'<p class="fb '+(AUTH.err?"ko":"ok")+'">'+esc(AUTH.msg)+'</p>':"")+
   '<p class="center"><button class="linkbtn small" data-act="authrecx">Plus tard</button></p></div>';}
async function authNewPw(){
  const a=($("#anewpw")||{}).value||"",b=($("#anewpw2")||{}).value||"";
  if(a.length<6){AUTH={msg:"Mot de passe : 6 caractères minimum · Password: 6 characters minimum",err:true};return;}
  if(a!==b){AUTH={msg:"Les deux mots de passe ne sont pas identiques. · Passwords don't match.",err:true};return;}
  if(!SYNC.sb)await SYNC.ready;
  AUTH.busy=true;render();let r;
  try{r=await SYNC.sb.auth.updateUser({password:a});}catch(e){r={error:e};}
  AUTH.busy=false;
  if(r&&r.error){const m=String(r.error.message||r.error);AUTH={msg:/session|jwt|expired/i.test(m)?"Ce lien a expiré : redemande un e-mail depuis « Mot de passe oublié ». · This link has expired.":/different|same/i.test(m)?"Choisis un mot de passe différent de l'ancien. · Choose a different password.":authErr(m),err:true};return;}
  RECOVER=false;AUTH={msg:"",err:false};toast("Mot de passe changé ✓");}
/* ---------- premier pas : débuter ou passer le test de placement ---------- */
function startView(){
  const pl=C.code==="id"&&window.placementView;
  $("#app").innerHTML=hero(pl?"A1 → B2":C.jalan?"A1 → A2":"A1",C.code==="id"?"Selamat datang":"Bienvenue","Par où commencer ?","h1")+
  '<p class="muted">'+esc(P.name)+', choisis ton point de départ. Tu pourras changer d\'avis à tout moment depuis Mon voyage.</p>'+
  '<div class="stack">'+
  '<button class="pickc notr" data-act="startpick" data-s="pre"><span class="flag">'+ik("seed")+'</span><span><b>'+esc(pTxt("Je pars de zéro · Pré-A1","Starting from scratch · Pre-A1","Mulai dari nol · Pra-A1"))+'</b><span class="muted small">'+esc(pTxt("5 leçons pour préparer le voyage : sons, alphabet, politesse, nombres.","5 lessons to prepare: sounds, alphabet, polite words, numbers.","5 pelajaran persiapan: bunyi, alfabet, kesopanan, angka."))+'</span></span></button>'+
  '<button class="pickc" data-act="startpick" data-s="zero"><span class="flag">'+ik("seed")+'</span><span><b>Je débute</b><span class="muted small">On commence par la leçon 1 : saluer, se présenter, compter. Les premières leçons vont vite.</span></span></button>'+
  (pl?'<button class="pickc" data-act="startpick" data-s="test"><span class="flag">'+ik("target")+'</span><span><b>J\'ai déjà des bases</b><span class="muted small">Un test court (8 min, 8 à 32 questions) te place au bon endroit du parcours, de l\'A1 au B2.</span></span></button>'
   :'<button class="pickc" data-act="startpick" data-s="units"><span class="flag">'+ik("target")+'</span><span><b>J\'ai déjà des bases</b><span class="muted small">Choisis l\'unité qui te convient dans le parcours : tout est ouvert.</span></span></button>')+
  '</div><p class="center"><button class="linkbtn small" data-act="startpick" data-s="later">Plus tard, je veux d\'abord explorer</button></p>';}
function welcome(){
  $("#tabs").hidden=true;$("#nav").hidden=true;
  if(needAuth())return authView();
  document.documentElement.dataset.course=W.course||"id";document.documentElement.dataset.brand=W.course||"neutre";
  const canBack=Object.keys(DB.profiles).length>0,cs=LEARNS[UIL],H=W.course&&HUB[W.course];
  $("#app").innerHTML='<div class="onb">'+(canBack?'<div class="top"><button class="linkbtn" data-act="tab" data-v="me">← Retour</button></div>':"")+
  logo("onb-logo")+'<h1 class="onb-h">Quelle langue veux-tu apprendre ?</h1><p class="muted">Touche une langue pour voir le parcours. Tu pourras en changer à tout moment.</p>'+
  '<div class="field"><label for="wname">Ton prénom</label><input class="input" id="wname" autocomplete="given-name" maxlength="24" value="'+esc(W.name)+'"></div>'+
  '<div class="arches" role="list">'+cs.map(c=>'<button class="archb'+(W.course===c?" on":"")+'" role="listitem" data-act="wcourse" data-c="'+c+'" aria-pressed="'+(W.course===c)+'">'+archSvg(c)+'<span class="an">'+FLAG(c,"sm")+'<span class="notr">'+esc((LNAMES[UIL]||LNAMES.fr)[c][0])+'</span></span></button>').join("")+
   '<div class="archb soon" role="listitem" aria-disabled="true">'+archSvg("soon")+'<span class="an">Bientôt</span></div></div>'+
  (H?'<section class="hubsheet" aria-label="'+esc((LNAMES[UIL]||LNAMES.fr)[W.course][0])+'"><div class="row hs-h">'+FLAG(W.course)+'<div><h2 class="notr">'+esc((LNAMES[UIL]||LNAMES.fr)[W.course][0])+'</h2><span class="small muted">'+esc(H.sub)+'</span><br><span class="small muted">'+esc(explLang(W.course))+'</span></div></div>'+
    '<div class="hs-figs">'+H.figs.map(f=>'<div><b>'+f[0]+'</b><span>'+esc(f[1])+'</span></div>').join("")+'</div>'+
    '<span class="eyebrow">Ce qui t\'attend</span><ul class="hs-off">'+H.offer.map(o=>'<li>'+ik(o[0])+'<span>'+esc(o[1])+'</span></li>').join("")+'</ul>'+
    '<button class="btn primary block" data-act="wgo">'+esc(H.cta)+'</button></section>'
   :'<p class="small muted center">Touche une langue pour voir ce qui t\'attend.</p>')+
  (SYNC.user?'':'<p class="small muted center">Sans compte, ta progression reste sur cet appareil.</p>')+
  '<p class="center small"><button class="linkbtn small notr" data-act="uireset">'+FLAG(UIL,"sm")+(UILANGS.find(x=>x[0]===UIL)||UILANGS[0])[1]+'</button></p></div>';
  const inp=$("#wname");if(inp)inp.addEventListener("input",()=>{W.name=inp.value;});
  if(H){const s=document.querySelector(".hubsheet");if(s&&s.scrollIntoView)setTimeout(()=>s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"nearest"}),60);}
}

/* =====================================================================
   11. Tableau de bord
   ===================================================================== */
/* « Pour bien démarrer » : guide sans rien imposer ; le test de niveau reste une proposition */
function starterBox(){
  if(!PLAT()||P.onbDone)return "";
  const st=[[C.code==="id"&&window.placementView?"Choisir ton point de départ : débutant ou test de niveau":"Choisir ton point de départ : débutant ou unité de ton choix",!!(P.onb||P.place&&P.place.res||lessonsDone()>0),'data-act="tab" data-v="start"'],["Créer ton compagnon de voyage (facultatif)",!!(P.hero||P.heroLater),'data-act="heroopen"'],["Ta première leçon : « "+itemTitle(P.onb==="pre"?window.KBPED.pre[C.code][0]:C.lessonIds[0])+" »",lessonsDone()>0,'data-act="open" data-id="'+(P.onb==="pre"?window.KBPED.pre[C.code][0]:C.lessonIds[0])+'"']],n=st.filter(x=>x[1]).length;
  if(n===st.length){P.onbDone=1;save();return "";}
  let h='<section class="card plain starter"><div class="row between"><span class="eyebrow">Pour bien démarrer · '+n+' / '+st.length+'</span><button class="linkbtn small" data-act="onbhide">Masquer</button></div>'+
   st.map(x=>x[1]?'<div class="st-i done"><span class="ck">'+ik("check")+'</span><span>'+esc(x[0])+'</span></div>':'<button class="st-i" '+x[2]+'><span class="ck"></span><span>'+esc(x[0])+'</span><span class="go" aria-hidden="true">→</span></button>').join("")+'</section>';
  return h;}
/* Accueil de la plateforme : une action principale (reprendre), puis révisions et mot du jour.
   PC et tablette : le contexte (village, objectif, série, Ma prof) dans une colonne à droite.
   Téléphone : 4 blocs ; le village en petit dans la carte « Continuer », la semaine et les badges dans Profil. */
/* ---------- V2 : le compagnon de voyage ----------
   L'élève n'est pas le héros : il choisit un personnage fictif, lui donne un prénom, une silhouette et une couleur.
   Ce personnage avance sur la carte du voyage (le village) et vivra les dialogues des nouvelles leçons. */
const HCOLS=["#2B4A9B","#C8102E","#E07A2E","#2F8F6B","#7A5A82","#1F2A44"];
const HSILS=["Cheveux courts","Cheveux longs","Chignon","Béret"];
/* Personnage de l'élève (docs/format-lecon.md §8) : son compagnon, sinon « Alex », accordé au masculin. */
const HERO_DEF="Alex";
/* Aventure : en indonésien, le héros est Lucas (les 154 leçons sont écrites pour lui) ; en français, c'est le personnage
   de l'élève, Ayu par défaut (prénom et genre modifiables). */
function heroName(){if(C&&C.code==="id")return "Lucas";return P&&P.hero&&P.hero.n?P.hero.n:C&&C.code==="fr"?"Ayu":HERO_DEF;}
function heroMasc(){if(C&&C.code==="id")return true;return P&&P.hero&&P.hero.n?P.hero.g==="m":!(C&&C.code==="fr");}
function heroG(h){h=h||{s:0,c:HCOLS[0]};const c=h.c||HCOLS[0],sl=+h.s||0,k='stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  const hair=[
    '<path fill="currentColor" d="M12.6 17.5q-.6-9.5 7.4-9.5t7.4 9.5q-3.2-4.2-7.4-4.2t-7.4 4.2z"/>',
    '<path fill="currentColor" d="M12.4 19q-1.2-11 7.6-11t7.6 11l.4 9q-2.6.2-3-4l-.6-5.6q-4.4-3.4-8.8 0l-.6 5.6q-.4 4.2-3 4z"/>',
    '<path fill="currentColor" d="M12.6 17.5q-.6-9.5 7.4-9.5t7.4 9.5q-3.2-4.2-7.4-4.2t-7.4 4.2z"/><circle fill="currentColor" cx="20" cy="7" r="3.4"/>',
    '<path fill="currentColor" d="M12.8 18q0-5 7.2-5t7.2 5q-3.4-2.4-7.2-2.4t-7.2 2.4z"/><path fill="'+c+'" '+k+' d="M11 13.6q2-6.6 9.6-6.2 7.6.6 8.4 6.4q-9 2.4-18-.2z"/><path '+k+' fill="none" d="M20 7.4v-2"/>'][sl]||"";
  return '<g class="herog"><path fill="'+c+'" opacity=".45" d="M9 31h4v13H9z"/><path '+k+' fill="none" d="M17 47v11M23 47v11M17 58h-3.4M23 58h3.4M13.2 33l-3.4 10M26.8 33l3.4 10"/>'+
    '<path fill="'+c+'" '+k+' d="M12.4 47l2-15q5.6-4.4 11.2 0l2 15z"/><circle '+k+' fill="var(--card)" cx="20" cy="19" r="7.4"/>'+hair+
    '<circle fill="currentColor" cx="17.4" cy="20" r=".9"/><circle fill="currentColor" cx="22.6" cy="20" r=".9"/><path '+k+' fill="none" stroke-width="1.2" d="M18.2 23q1.8 1.4 3.6 0"/></g>';}
function heroFig(h,cls){return '<svg class="herofig'+(cls?" "+cls:"")+'" viewBox="0 0 40 62" aria-hidden="true">'+heroG(h)+'</svg>';}
let HED=null;
function heroOpen(){HED=Object.assign({n:"",s:0,c:HCOLS[0],g:C&&C.code==="id"?"m":"f"},P.hero||{});heroRender();}
function heroRender(){let b=document.getElementById("herobox");if(!b){b=document.createElement("div");b.id="herobox";document.body.appendChild(b);}
  if(!HED){b.innerHTML="";return;}const fr=C.code==="fr",inp=document.getElementById("heron");if(inp)HED.n=inp.value;
  b.innerHTML='<div class="sheetbg" data-act="herox"></div><section class="psheet pdlg herodlg" role="dialog" aria-modal="true" aria-labelledby="heroh"><span class="handle" aria-hidden="true"></span>'+
   '<div class="row between"><h2 id="heroh">Ton compagnon de voyage</h2><button class="linkbtn" data-act="herox" aria-label="Fermer">'+ik("cross")+'</button></div>'+
   '<p class="small muted">Il ou elle arrive '+(fr?"en France":"en Indonésie")+' et apprend la langue avec toi. Tu le retrouves dans les dialogues et sur la carte du voyage.</p>'+
   '<div class="herostage" style="color:var(--ink)">'+heroFig(HED,"big")+'</div>'+
   (fr?'<div class="field"><label for="heron">Son prénom</label><input class="input" id="heron" maxlength="16" placeholder="Ayu" value="'+esc(HED.n)+'"></div>':'<div class="field"><label>Son prénom</label><p class="small"><b>Lucas</b> · '+esc(pTxt("Toute l'aventure en indonésien est écrite pour lui : tu choisis son apparence.","The whole Indonesian story is written for him: you choose how he looks.","Seluruh cerita bahasa Indonesia ditulis untuknya: kamu memilih penampilannya."))+'</p><input type="hidden" id="heron" value="Lucas"></div>')+
   '<div class="field"><label>Silhouette</label><div class="herosils">'+HSILS.map((x,i)=>'<button class="herosil'+(HED.s===i?" on":"")+'" data-act="herosil" data-s="'+i+'" aria-pressed="'+(HED.s===i)+'" aria-label="'+esc(x)+'">'+heroFig({s:i,c:HED.c})+'</button>').join("")+'</div></div>'+
   '<div class="field"><label>Couleur</label><div class="herocols">'+HCOLS.map(c=>'<button class="herocol'+(HED.c===c?" on":"")+'" data-act="herocol" data-c="'+c+'" style="--hc:'+c+'" aria-pressed="'+(HED.c===c)+'" aria-label="'+c+'"></button>').join("")+'</div></div>'+
   (fr?'<div class="field"><label>Dans les dialogues</label><div class="seg"><button class="btn sm'+(HED.g==="f"?" on":"")+'" data-act="herog" data-g="f">Elle · arrivée</button><button class="btn sm'+(HED.g==="m"?" on":"")+'" data-act="herog" data-g="m">Il · arrivé</button></div></div>':"")+
   '<button class="btn primary block" data-act="herosave">C\'est parti</button></section>';
  trNode(b);}
/* ---------- Apprendre (tableau de bord) : une action principale, puis le reste en petit.
   PC et tablette : le voyage (village) et le mot du jour dans une colonne à droite. Téléphone : une seule colonne courte. */
function unitOfItem(id){return (C.units||[]).find(u=>(u.items||[]).some(i=>i.id===id));}
function homePlat(){
  const d=day(),g=P.goal,pct=Math.min(100,Math.round(100*d.xp/g)),s=streakInfo(),due=srsDue().length,mist=mistValid().length,nx=nextItem(),dev=DEV(),left=Math.max(0,g-d.xp);
  let m='<div class="hello"><div><h1>'+esc(greet()[0]+(P.name?", "+P.name:""))+'</h1><p class="muted">'+esc(left?"Encore "+left+" XP pour ton objectif du jour.":"Objectif du jour atteint, bravo !")+'</p></div></div>'+starterBox();
  if(!P.hero&&!P.heroLater&&P.onbDone)m+='<div class="hinv"><span class="hinv-f" style="color:var(--ink)">'+heroFig({s:1,c:"var(--accent)"})+'</span><span class="t"><b>Choisis ton compagnon de voyage</b><span class="small muted">Un personnage à qui tu donnes un prénom : il avance de ville en ville avec toi.</span><span class="row"><button class="btn primary sm" data-act="heroopen">Le créer</button><button class="linkbtn small" data-act="herolater">Plus tard</button></span></span></div>';
  {const rv0=due+mist;if(rv0>=10)m+='<button class="hrev" data-act="tab" data-v="review"><span class="eyebrow">À faire d\'abord</span><b>Réviser '+rv0+' cartes</b><span class="small muted">Tes mots et tes erreurs t\'attendent : 10 minutes avant la leçon du jour.</span></button>';}
  if(nx){const started=itemStarted(nx),L=LESSONS[nx.id],u=unitOfItem(nx.id),ls=u?u.items.filter(i=>i.type==="lesson"):[],dn=ls.filter(itemDone).length;
    const stn=P.L[nx.id],nst=L&&L.kind==="jalan"?jSteps().length:0,sd=stn&&nst?Math.min(nst,(stn.seen||[]).length):0;
    m+='<section class="hcont"><span class="eyebrow">'+esc((started?"Continuer":"Commencer")+(u?" · "+(u.label||"")+(u.name?" · "+u.name:""):""))+'</span><h2>'+esc(L?pathLessonInfo(L)[0]:itemTitle(nx.id))+'</h2>'+(L&&L.sub?'<p>'+esc(L.sub)+'</p>':"")+
      (started&&nst?'<div class="hsteps" aria-label="'+sd+' / '+nst+'">'+[...Array(nst)].map((_,i)=>'<i class="'+(i<sd?"d":"")+'"></i>').join("")+'</div>':"")+
      '<button class="btn hgo" data-act="open" data-id="'+nx.id+'">'+esc(started?"Reprendre la leçon":"Commencer la leçon")+'</button>'+(dev==="pc"?'<span class="hkey">≈ '+((L&&L.min)||(C.code==="fr"?25:30))+' min · touche Entrée</span>':"")+
      (ls.length?'<div class="hunit"><span class="hu-h" style="color:var(--bg)">'+heroFig(P.hero)+'</span><span class="hu-t"><b>'+esc(heroName())+'</b> · '+esc(u.name||"")+'</span><span class="hdots">'+ls.map(i=>'<i class="'+(itemDone(i)?"d":i.id===nx.id?"c":"")+'"></i>').join("")+'</span><span class="hu-n">'+dn+'/'+ls.length+'</span></div>':"")+'</section>';}
  const rv=due+mist;
  m+='<div class="htiles"><button class="htile" data-act="tab" data-v="review"><span class="eyebrow">Réviser</span><b>'+(rv?rv+" à revoir":"Tout est à jour")+'</b><span class="small muted">'+(rv?(due?due+" mot"+(due>1?"s":""):"")+(due&&mist?" · ":"")+(mist?mist+" erreur"+(mist>1?"s":""):""):"Reviens demain")+'</span></button>'+
    '<div class="htile"><span class="eyebrow">Aujourd\'hui</span><div class="row"><div class="ring sm" style="--p:'+pct+'" role="img" aria-label="'+pct+'%"><div>'+pct+'%</div></div><span><b>'+d.xp+' / '+g+' XP</b><span class="small muted">'+ik("flame")+' '+s.cur+' jour'+(s.cur>1?"s":"")+'</span></span></div></div></div>';
  if(dev==="tel")m+='<div class="hvil">'+(voyageTile()||village())+'</div>';
  m+=alsoLearn()+voyageDiscover();
  if(dev!=="tel")m+=homeDiscover3();
  m+=installBox();
  let a='';
  if(dev!=="tel")a+=(voyageTile()||village())+wordOfDay();
  $("#app").innerHTML='<div class="hgrid"><div class="hmain">'+m+'</div>'+(a?'<aside class="hside" aria-label="Mon voyage">'+a+'</aside>':"")+'</div>';
}
/* Mon voyage : la prochaine leçon du Programme, action principale de l'accueil (l'épisode de l'histoire est dans la leçon). */
function voyageNext(){
  const nx=nextItem();if(!nx)return "";const L=LESSONS[nx.id],u=unitOfItem(nx.id),started=itemStarted(nx),ped=window.KBPED.lessons[nx.id];
  const ls_=u?u.items.filter(i=>i.type==="lesson"):[],dn=ls_.filter(itemDone).length;
  const theme=L&&L.kind==="jalan"&&ped?pLoc(ped.goal).replace(/[.。]\s*$/,""):(L?pathLessonInfo(L)[0]:itemTitle(nx.id));
  const ep=L&&L.kind==="jalan"?pTxt("Épisode ","Episode ","Episode ")+L.num+pTxt(" · « "," · “"," · “")+L.title+pTxt(" »","”","”"):L&&L.story?hf(L.story.t).replace(/<[^>]+>/g,""):"";
  let ses="";if(L&&sxOn(L)&&P.L[nx.id]&&P.L[nx.id].sx){const R=sxScreens(L),mx=P.L[nx.id].sx.max||0,s=R[Math.min(mx,R.length-1)].s;ses=pTxt("séance ","session ","sesi ")+(s+1)+pTxt(" sur 3"," of 3"," dari 3");}
  return '<section class="vnext notr"><span class="eyebrow">'+esc((started?pTxt("Continuer","Continue","Lanjutkan"):pTxt("Leçon suivante","Next lesson","Pelajaran berikutnya"))+(u?" · "+(u.label||"")+(u.name?" · "+u.name:""):""))+'</span>'+
    '<h2>'+esc(theme)+'</h2>'+(ep?'<p class="vep">'+esc(ep)+(L&&L.goal&&L.kind==="jalan"?' · '+esc(L.goal):"")+'</p>':"")+
    (ls_.length?'<div class="vprog"><span class="hdots">'+ls_.map(i=>'<i class="'+(itemDone(i)?"d":i.id===nx.id?"c":"")+'"></i>').join("")+'</span><span class="small muted">'+dn+' / '+ls_.length+(ses?' · '+esc(ses):"")+'</span></div>':"")+
    '<button class="btn primary vgo" data-act="open" data-id="'+nx.id+'">'+esc(started?pTxt("Continuer","Continue","Lanjutkan"):pTxt("Commencer","Start","Mulai"))+'</button></section>';
}
function voyageDiscover(){if(DEV()!=="tel"||!PLAT())return "";return '<button class="hrow vdisc" data-act="tab" data-v="map"><span class="ico">'+ik("map")+'</span><span class="t"><b>'+esc(pTxt("Découvrir le pays","Discover the country","Jelajahi negaranya"))+'</b><span class="small muted">'+esc(pTxt("Carte, régions, cuisine, histoire","Map, regions, food, history","Peta, wilayah, kuliner, sejarah"))+'</span></span><span class="go">›</span></button>';}

/* Mon voyage : la carte du trajet (une étape = une ville = une ou plusieurs unités du Programme), avec l'étape ouverte dessous.
   Les étapes viennent de aventures/<cours>/route.js (champ u = unités) ; les couleurs, de la carte de Découvrir. */
let VSTOP=null;
function voyStops(){const r=window.KBADV&&KBADV.RT&&KBADV.RT[C.code];if(!r||!window.GEO||!GEO.p)return null;
  const nx=nextItem(),cu=nx?unitOfItem(nx.id):null;
  const st=r.stops.map((s,i)=>{const us=(s.u||[]).map(n=>(C.units||[]).find(u=>u.n===n)).filter(Boolean),ls=us.flatMap(u=>u.items.filter(x=>x.type==="lesson")),dn=ls.filter(itemDone).length;
    return {s,i,us,ls,dn,xy:pinXY({lon:s.lon,lat:s.lat}),st:cu&&us.includes(cu)?"cur":ls.length&&dn===ls.length?"done":dn?"part":"lock"};});
  /* avant le départ : les leçons Pré-A1 et la scène du prologue (ville de départ du personnage) */
  let pre=null;const pu=(C.units||[]).find(u=>u.n===(C.code==="fr"?2001:1001));
  if(pu){const ls=(pu.items||[]).filter(x=>x.type==="lesson"),dn=ls.filter(itemDone).length,ps=window.advStopScenes?advStopScenes(null,true):[],home=ps[0]?ps[0].place:"";
    pre={pre:true,s:{k:"depart",n:home||pTxt("Avant le départ","Before you leave","Sebelum berangkat"),t:["Les sons, la lecture et les premiers mots, la veille du départ.","Sounds, reading and first words, the day before you leave.","Bunyi, membaca, dan kata pertama, sehari sebelum berangkat."],ch:[]},us:[pu],ls,dn,st:nx&&LESSONS[nx.id]&&LESSONS[nx.id].kind==="pre"?"cur":ls.length&&dn===ls.length?"done":dn?"part":"open"};}
  let ci=pre&&pre.st==="cur"?-1:st.findIndex(x=>x.st==="cur");if(ci<0&&!(pre&&pre.st==="cur"))ci=Math.max(0,st.map(x=>x.st).lastIndexOf("done"));
  return {r,st,ci,pre};}
const voyAt=(V,i)=>i<0?V.pre:V.st[i];
/* chapitres de l'étape en cours (null si pas de trajet) : l'accueil ne montre que les scènes de cette ville */
function voyCurCh(){const V=voyStops();if(!V)return null;return V.ci<0?[]:(V.st[V.ci].s.ch||[]);}
function voyageSvg(V,sel){const {st}=V;
  const pts=st.map(x=>x.xy);let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]));
  const pad=Math.max(40,(x1-x0)*.16);x0-=pad;x1+=pad;y0-=pad;y1+=pad*1.3;let w=x1-x0,h=y1-y0,R=DEV()==="tel"?1.5:2.1;if(w/h<R){const n=h*R;x0-=(n-w)/2;w=n;}else{const n=w/R;y0-=(n-h)/2;h=n;}
  const lit=new Set(st.filter(x=>x.st!=="lock").map(x=>x.s.prov)),g=GEO.p.reduce((m,p)=>(m[p.k]=p,m),{});
  let land='<path class="mshade" transform="translate(0 2.4)" d="'+GEO.p.map(p=>p.d).join("")+'"/>'+(window.ISLANDS||[]).map(i=>'<g style="--c:'+zoneCol(i[0])+'">'+i[2].filter(k=>g[k]).map((k,j)=>'<path class="pv'+(lit.has(k)?" lit":"")+'" d="'+g[k].d+'" style="--t:'+[0,16,30][j%3]+'%"/>').join("")+'</g>').join("");
  let seg="";for(let i=0;i<pts.length-1;i++)seg+='<path class="vrt'+(st[i+1].st!=="lock"?" on":"")+'" d="M'+pts[i].join(" ")+" Q"+((pts[i][0]+pts[i+1][0])/2)+" "+(Math.min(pts[i][1],pts[i+1][1])-w/16)+" "+pts[i+1].join(" ")+'" style="stroke-width:'+(w/220).toFixed(2)+';stroke-dasharray:'+(w/80).toFixed(1)+" "+(w/110).toFixed(1)+'"/>';
  const rr=w/(DEV()==="tel"?42:60),fs=w/(DEV()==="tel"?22:30),lpos=(lp,rr)=>lp==="b"?' y="'+(rr*1.6+fs*.8).toFixed(1)+'"':lp==="l"?' x="'+(-rr*1.5).toFixed(1)+'" dy=".35em" style="text-anchor:end;font-size:'+fs.toFixed(1)+'px"':lp==="r"?' x="'+(rr*1.5).toFixed(1)+'" dy=".35em" style="text-anchor:start;font-size:'+fs.toFixed(1)+'px"':' y="'+(-rr*1.8).toFixed(1)+'"',pins=st.map((x,i)=>'<g class="vpin '+x.st+(i===sel?" sel":"")+'" transform="translate('+x.xy.map(v=>v.toFixed(1)).join(" ")+')" data-act="vstop" data-i="'+i+'" role="button" tabindex="0" aria-label="'+esc(x.s.n)+'">'+(x.st==="cur"?'<circle class="pulse" r="'+(rr*2).toFixed(1)+'"/>':"")+'<circle r="'+rr.toFixed(1)+'"/>'+(x.st==="done"?'<path d="M'+(-rr*.45)+' 0l'+(rr*.3)+' '+(rr*.32)+'l'+(rr*.6)+' '+(-rr*.62)+'" class="ck" style="stroke-width:'+(rr*.28).toFixed(2)+'"/>':'<text class="n" dy=".35em" style="font-size:'+(rr*1.1).toFixed(1)+'px">'+(i+1)+'</text>')+
    '<text class="lb"'+(/^[lr]$/.test(x.s.lp)?lpos(x.s.lp,rr):lpos(x.s.lp,rr)+' style="font-size:'+fs.toFixed(1)+'px"')+'>'+esc(x.s.n)+'</text></g>').join("");
  let svg='<svg class="vmapsvg" viewBox="'+[x0,y0,w,h].map(v=>v.toFixed(1)).join(" ")+'" role="img" aria-label="'+esc(pTxt("Carte de mon voyage","Map of my journey","Peta perjalananku"))+'">'+land+seg+pins+'</svg>';
  return svg;}
function voyPct(V){const tot=V.st.reduce((n,x)=>n+x.ls.length,0),dn=V.st.reduce((n,x)=>n+x.dn,0);return {tot,dn,pct:tot?Math.round(dn*100/tot):0};}
/* scènes de l'aventure rattachées à l'étape (chapitres de la ville ; prologue pour « avant le départ ») */
function voyScenes(S){if(!window.advStopScenes)return "";const sc=advStopScenes(S.s.ch||[],!!S.pre);
  if(!sc.length)return S.pre?"":'<p class="small muted vsc0">'+esc(pTxt("Les scènes de l'histoire dans cette ville arrivent bientôt. L'histoire continue dans chaque leçon.","The story scenes in this city are coming soon. The story goes on in every lesson.","Adegan cerita di kota ini segera hadir. Ceritanya berlanjut di setiap pelajaran."))+'</p>';
  return '<div class="vscenes"><span class="eyebrow">'+esc(S.pre?pTxt("Le prologue de l'histoire","The story's prologue","Prolog cerita"):pTxt("L'histoire dans cette ville","The story in this city","Cerita di kota ini"))+'</span>'+sc.map(x=>'<button class="vscene'+(x.done?" d":x.open?"":" lock")+'" data-act="'+(x.done?"av-replay":"av-open")+'" data-id="'+esc(x.id)+'"'+(x.open?"":' aria-disabled="true"')+'><span class="vsi" aria-hidden="true">'+(x.done?ik("check"):x.open?"▶":ik("lock"))+'</span><span><b>'+esc(x.title)+'</b><span class="small muted">'+esc(x.place)+'</span></span></button>').join("")+'</div>';}
function voyagePanel(V,sel,home){const st=V.st,S=voyAt(V,sel);
  /* panneau de l'étape choisie */
  const nx=nextItem(),here=S.st==="cur"&&nx,L=here?LESSONS[nx.id]:null,ped=here&&window.KBPED.lessons[nx.id];
  const theme=L?(L.kind==="jalan"&&ped?pLoc(ped.goal).replace(/[.。]\s*$/,""):pathLessonInfo(L)[0]):"";
  const ep=L&&L.kind==="jalan"?pTxt("Épisode ","Episode ","Episode ")+L.num+pTxt(" · « "," · “"," · “")+L.title+pTxt(" »","”","”"):L&&L.story?hf(L.story.t).replace(/<[^>]+>/g,""):"";
  const tag={open:pTxt("Facultatif, pour les grands débutants","Optional, for complete beginners","Opsional, untuk pemula total"),part:pTxt("Commencée, tu y reviendras","Started, you'll come back","Sudah dimulai, nanti kembali ke sini"),cur:pTxt("Tu es ici","You are here","Kamu di sini"),done:pTxt("Étape terminée","Stop completed","Perhentian selesai"),lock:pTxt("Plus tard dans le voyage","Later in the journey","Nanti dalam perjalanan")}[S.st];
  let pan='<div class="vpan '+S.st+(S.pre?" vpre":"")+'" style="--c:'+(S.pre?"var(--accent)":zoneCol(ISLOF(S.s.prov)[0]))+'"><div class="vpart">'+(S.pre?'<svg class="vbag" viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="120" height="120" fill="#F6E3D3"/><circle cx="92" cy="30" r="14" fill="#F2A86A"/><rect x="30" y="44" width="60" height="50" rx="8" fill="var(--accent)"/><rect x="48" y="34" width="24" height="12" rx="4" fill="none" stroke="#1C1B1F" stroke-width="4"/><path d="M30 64h60" stroke="#fff" stroke-width="3" opacity=".5"/><circle cx="42" cy="98" r="4" fill="#1C1B1F"/><circle cx="78" cy="98" r="4" fill="#1C1B1F"/><rect x="0" y="102" width="120" height="18" fill="#E4D6C2"/></svg>':regScene(S.s.prov,"",''))+'</div><div class="vpt">'+
    '<span class="eyebrow">'+esc((S.pre?pTxt("Avant le départ","Before you leave","Sebelum berangkat"):pTxt("Étape ","Stop ","Perhentian ")+(sel+1)+pTxt(" sur "," of "," dari ")+st.length)+" · "+tag)+'</span><h2>'+esc(S.s.n)+'</h2><p class="small muted">'+esc(pLoc(S.s.t))+'</p>'+
    (S.ls.length?'<div class="vprog"><span class="hdots">'+S.ls.map(i=>'<i class="'+(itemDone(i)?"d":nx&&i.id===nx.id?"c":"")+'"></i>').join("")+'</span><span class="small muted">'+S.dn+' / '+S.ls.length+' '+esc(pTxt("leçons","lessons","pelajaran"))+' · '+esc(S.us.length>1?(S.us[0].label||"")+" → "+(S.us[S.us.length-1].label||""):(S.us[0]||{}).label||"")+'</span></div>':"");
  if(here){const started=itemStarted(nx);pan+='<div class="vnext2"><span class="eyebrow">'+esc(started?pTxt("Ta leçon en cours","Your current lesson","Pelajaranmu sekarang"):pTxt("Prochaine leçon","Next lesson","Pelajaran berikutnya"))+'</span><b>'+esc(theme)+'</b>'+(ep?'<span class="small muted">'+esc(ep)+'</span>':"")+'</div>'+
    '<button class="btn primary vgo" data-act="open" data-id="'+nx.id+'">'+esc(started?pTxt("Continuer","Continue","Lanjutkan"):pTxt("Commencer","Start","Mulai"))+'</button>';}
  else if(S.st==="done"||S.st==="part")pan+='<button class="btn vgo" data-act="vunit" data-u="'+(S.us[0]||{}).n+'">'+esc(pTxt("Revoir les leçons","Review the lessons","Ulangi pelajaran"))+'</button>';
  else if(S.pre&&S.ls[0])pan+='<button class="btn vgo" data-act="vstart" data-id="'+S.ls[0].id+'">'+esc(pTxt("Faire le Pré-A1","Take Pre-A1","Ikuti Pra-A1"))+'</button>';
  else pan+='<p class="small muted">'+esc(pTxt("Cette étape s'ouvre quand tu as fini la précédente.","This stop opens when you finish the previous one.","Perhentian ini terbuka setelah yang sebelumnya selesai."))+'</p>';
  pan+=voyScenes(S);
  pan+=(PROV[S.s.prov]?'<button class="linkbtn small" data-act="openprov" data-k="'+S.s.prov+'">'+esc(pTxt("Découvrir la région","Discover the region","Jelajahi daerahnya"))+' · '+esc(PROV[S.s.prov].n)+' →</button>':"")+(home?'<button class="linkbtn small" data-act="tab" data-v="trip">'+esc(pTxt("Voir tout mon trajet","See my whole journey","Lihat seluruh perjalananku"))+' →</button>':"")+'</div></div>';
  return pan;}
/* explication du cheminement, tant qu'aucune étape n'est finie (et toujours sur la page du trajet) */
function voyHow(V,force){if(!force&&V.st.some(x=>x.dn))return "";const n=V.st.length,a=V.st[0].s.n,z=V.st[n-1].s.n,who=C.code==="id"?"Lucas":heroName();
  return '<section class="vhow notr"><b>'+esc(pTxt("Comment avance ton voyage","How your journey works","Cara perjalananmu berjalan"))+'</b><p>'+esc(pTxt("Tu suis "+who+" de "+a+" à "+z+", en "+n+" étapes. Dans chaque ville, tu fais les leçons de l'étape, une par une ; l'histoire continue dans chaque leçon et dans les scènes à jouer. Quand toutes les leçons d'une ville sont faites, tu pars pour la suivante.","You follow "+who+" from "+a+" to "+z+", in "+n+" stops. In each city, you take that stop's lessons one by one; the story goes on in every lesson and in the scenes you play. When all of a city's lessons are done, you move on to the next one.","Kamu mengikuti "+who+" dari "+a+" ke "+z+", dalam "+n+" perhentian. Di setiap kota, kamu mengerjakan pelajaran perhentian itu satu per satu; ceritanya berlanjut di setiap pelajaran dan adegan. Setelah semua pelajaran di satu kota selesai, kamu berangkat ke kota berikutnya."))+'</p></section>';}
/* point de départ : Pré-A1 (sons, lecture) ou A1 directement ; proposé tant que rien n'est commencé */
function voyStart(){const pre=C.code==="id"?"PI":"PF",p1=LESSONS[pre+"1"];if(!p1||P.start0||Object.keys(P.L||{}).some(k=>P.L[k]&&(P.L[k].done||(P.L[k].seen||[]).length>1)))return "";
  const nx=nextItem();
  return '<section class="vstart notr"><span class="eyebrow">'+esc(pTxt("Avant de partir","Before you set off","Sebelum berangkat"))+'</span><h2>'+esc(pTxt("Par où veux-tu commencer ?","Where do you want to start?","Mau mulai dari mana?"))+'</h2>'+
   '<div class="vsch"><button class="vsc" data-act="vstart" data-id="'+pre+'1"><b>'+esc(pTxt("Je pars de zéro","I'm a complete beginner","Saya mulai dari nol"))+'</b><span class="small muted">'+esc(pTxt("Quelques mini-leçons Pré-A1 d'abord : les sons, la lecture, les premiers mots.","A few Pre-A1 mini-lessons first: sounds, reading, first words.","Beberapa pelajaran singkat Pra-A1 dulu: bunyi, membaca, kata pertama."))+'</span></button>'+
   (nx?'<button class="vsc" data-act="vstart" data-id="'+nx.id+'"><b>'+esc(pTxt("Je commence directement en A1","I'll start right at A1","Saya langsung mulai A1"))+'</b><span class="small muted">'+esc(pTxt("Tu sais déjà lire les sons de base : première étape du voyage.","You can already read the basic sounds: first stop of the journey.","Kamu sudah bisa membaca bunyi dasar: perhentian pertama."))+'</span></button>':"")+'</div></section>';}
/* accueil : l'étape en cours (sans la grande carte) */
function voyageMap(){const V=voyStops();if(!V)return "";return voyStart()+'<section class="vmap vhome notr">'+voyagePanel(V,V.ci,true)+'</section>'+voyHow(V);}
/* tuile latérale : petite carte du trajet, à la place du village */
function voyageTile(){const V=voyStops();if(!V)return "";const q=voyPct(V);
  return '<button class="htile vtile" data-act="tab" data-v="trip"><span class="eyebrow">'+esc(pTxt("Mon trajet","My journey","Perjalananku"))+'</span><span class="vstage">'+voyageSvg(V,V.ci).replace(/ data-act="vstop"/g,"").replace(/ role="button" tabindex="0"/g,"")+'</span><b>'+q.pct+' %</b><span class="small muted">'+esc(V.ci<0?pTxt("Avant le départ","Before you leave","Sebelum berangkat"):pTxt("Étape ","Stop ","Perhentian ")+(V.ci+1)+pTxt(" sur "," of "," dari ")+V.st.length+" · "+V.st[V.ci].s.n)+'</span></button>';}
/* page « Mon trajet » : la grande carte, l'étape choisie, l'explication */
function tripView(){const V=voyStops();if(!V){go({v:"home"});return;}const sel=VSTOP!=null&&voyAt(V,VSTOP)?VSTOP:V.ci,q=voyPct(V);
  $("#app").innerHTML='<div class="trip">'+belajarNav("trip")+'<div class="notr"><span class="eyebrow">'+esc(pTxt("Mon voyage","My journey","Perjalananku"))+'</span><h1>'+esc(pTxt("Mon trajet","My route","Ruteku"))+'</h1></div>'+
   '<section class="vmap notr"><div class="vmhead"><span class="small muted">'+esc(V.st[0].s.n+" → "+V.st[V.st.length-1].s.n)+'</span><b>'+q.pct+' %</b><span class="small muted">'+esc(pTxt("du voyage","of the journey","perjalanan"))+' · '+q.dn+' / '+q.tot+'</span></div>'+(V.pre?'<button class="vdep'+(sel<0?" on":"")+'" data-act="vstop" data-i="-1">'+esc(pTxt("Avant le départ","Before you leave","Sebelum berangkat")+" · "+V.pre.s.n)+'</button>':"")+'<div class="vstage">'+voyageSvg(V,sel)+'</div>'+voyagePanel(V,sel,false)+'</section>'+voyHow(V,true)+'</div>';}

function alsoLearn(){const n=C.lessonIds.length;
  const row=(v,ic,b,sub,tag)=>'<button class="hrow'+(tag?" soon":"")+'" data-act="tab" data-v="'+v+'"><span class="ico">'+ik(ic)+'</span><span class="t"><b>'+esc(b)+'</b><span class="small muted">'+esc(sub)+'</span></span>'+(tag?'<span class="tag">'+esc(tag)+'</span>':'<span class="go">›</span>')+'</button>';
  return '<section class="halso"><span class="eyebrow">Aussi dans Apprendre</span>'+
    row("path","map","Mon parcours",n+" leçons, unité par unité")+
    row("memo","book",C.code==="id"?"Mémo : grammaire, affixes, vocabulaire":"Mémo : grammaire, conjugaison, vocabulaire","Les règles et les mots à garder en tête")+
    (C.code==="id"&&window.placementView?row("placement","target","Test de niveau","8 minutes pour te placer au bon endroit"):"")+
    row("classes","user","Cours avec un prof","Des cours en direct qui suivent ta progression","À venir")+'</section>';}
/* ---------- Carnet : le personnage et tout ce que l'élève a accompli ---------- */
const CEFR=["A1","A2","B1","B2"];
function cefrStats(){return ["pre",...CEFR].map(l=>{const ids=C.lessonIds.filter(id=>LESSONS[id]&&LESSONS[id].level===l);return {l,n:ids.length,d:ids.filter(id=>P.L[id]&&P.L[id].done).length};});}
function curCefr(){const st=cefrStats().filter(x=>x.n&&x.l!=="pre");const c=st.find(x=>x.d<x.n);return c?c.l:(st.length?st[st.length-1].l:"A1");}
/* Le passeport est dérivé des validations existantes, jamais stocké séparément.
   Une unité terminée = une étape du voyage. La visite réelle et les favoris
   restent des fonctions distinctes ; le contenu culturel est en libre accès. */
function travelStages(){return villageData().filter(x=>x.n>0).map(x=>({...x,k:unitProv(x.u.n),done:x.d===x.n}));}
function travelCard(){
  const stages=travelStages(),nx=nextItem(),active=nx&&stages.find(x=>x.u.items.some(it=>it.id===nx.id)),current=active||stages.find(x=>!x.done);
  const completed=stages.filter(x=>x.done),pre=cefrStats().find(x=>x.l==="pre");
  const inPrep=nx&&LESSONS[nx.id]?.kind==="pre",first=current?.u.items.find(it=>!itemDone(it)),target=inPrep?nx:active?nx:first;
  const idx=stages.indexOf(current);
  const rows=(current?[current,...stages.slice(idx+1).filter(x=>!x.done).slice(0,2)]:[]).map((x,i)=>{
    const region=x.k&&PROV[x.k];return '<div class="kb-trip-row"><span class="kb-trip-dot'+(!i?' current':'')+'">'+(stages.indexOf(x)+1)+'</span><div><b>'+esc(pathUnitTitle(x.u))+'</b><small>'+esc(region?region.n:x.u.name)+' · '+x.d+'/'+x.n+'</small></div>'+(region?'<button class="btn sm" data-act="openprov" data-k="'+esc(x.k)+'">'+esc(pTxt("Culture","Culture","Budaya"))+' →</button>':"")+'</div>';}).join("");
  return '<section class="card plain kb-trip notr"><div class="row between"><h2>'+esc(pTxt("Mon passeport","My passport","Paspor saya"))+'</h2><span class="tag">'+completed.length+' / '+stages.length+'</span></div>'+
   '<p class="muted small">'+esc(pTxt("Chaque unité terminée ajoute un tampon à ton passeport et fait avancer ton trajet. Les XP récompensent tes efforts ; les leçons terminées marquent ton avancée.","Each completed unit earns a passport stamp and moves you along your route. XP rewards effort; completed lessons track progress.","Setiap unit selesai menambah cap paspor dan memajukan rutemu. XP menghargai usaha; pelajaran selesai menandai kemajuan."))+'</p>'+
   '<div class="meter" role="progressbar" aria-valuenow="'+completed.length+'" aria-valuemax="'+stages.length+'" aria-valuemin="0" aria-label="'+esc(pTxt("Étapes terminées","Completed stops","Persinggahan selesai"))+'"><i style="width:'+Math.round(100*completed.length/Math.max(1,stages.length))+'%"></i></div>'+
   (pre?.n?'<div class="kb-trip-pre"><span>🌱 '+esc(pTxt("Pré-A1 · Préparation facultative","Pre-A1 · Optional preparation","Pra-A1 · Persiapan opsional"))+'</span><b>'+pre.d+'/'+pre.n+'</b><button class="linkbtn small" data-act="trippre">'+esc(pTxt("Voir","View","Lihat"))+' →</button></div>':"")+
   (current?'<h3>'+esc(inPrep?pTxt("Point de départ","Starting point","Titik awal"):pTxt("Prochaine étape du voyage","Next travel stop","Persinggahan berikutnya"))+'</h3>'+
    (inPrep?'<p>'+esc(pTxt("Tu prépares ton départ avant les premières étapes culturelles.","You are preparing for your first cultural stops.","Kamu sedang bersiap untuk persinggahan budaya pertama."))+'</p>':rows)+
    '<div class="row"><button class="btn primary" data-act="open" data-id="'+esc(target.id)+'">'+esc(pTxt("Poursuivre les leçons","Continue lessons","Lanjutkan pelajaran"))+' →</button><button class="btn" data-act="tab" data-v="map">'+esc(pTxt("Explorer la carte","Explore the map","Jelajahi peta"))+'</button></div>':
    '<p>'+esc(pTxt("Toutes les étapes disponibles sont terminées !","All available stops are complete!","Semua persinggahan yang tersedia telah selesai!"))+'</p><button class="btn" data-act="tab" data-v="map">'+esc(pTxt("Explorer la carte","Explore the map","Jelajahi peta"))+'</button>')+
   '<p class="small muted">'+esc(pTxt("Tu peux explorer la culture et ouvrir les leçons dans l’ordre de ton choix, même sans tampon.","Culture and lessons remain open, even without a stamp.","Budaya dan pelajaran tetap terbuka, meski belum mendapat cap."))+'</p></section>';
}
function carnet(){
  const s=streakInfo(),h=P.hero,li=UIL!=="en"?0:1,cs=cefrStats(),cur=curCefr(),dev=DEV();
  const cando=[];C.lessonIds.forEach(id=>{if(P.L[id]&&P.L[id].done)(LESSONS[id].cando||[]).forEach(c=>cando.push(c));});
  const bs=badgesFor(),got=bs.filter(b=>P.badges[b[0]]),bl=got.concat(bs.filter(b=>!P.badges[b[0]])).slice(0,8);
  const ud=C.units.filter(u=>{if(u.optional)return false;const ls=u.items.filter(i=>i.type==="lesson");return ls.length&&ls.every(itemDone);});
  const SV=["star","flag","pin","book","sun","medal","map","seed"];
  let m='<header class="chead"><div class="chfig">'+heroFig(h||{s:1,c:"rgba(255,255,255,.5)"})+'</div><div class="cht"><span class="eyebrow">Mon carnet</span><h1 class="notr">'+esc(h?heroName():P.name)+'</h1>'+
     '<p class="small">'+esc((h?"Voyage avec "+P.name+" · ":"")+"Niveau "+cur)+'</p><button class="chbtn" data-act="heroopen">'+(h?"Modifier mon personnage":"Créer mon personnage")+'</button></div>'+
     '<button class="chset" data-act="tab" data-v="settings" aria-label="Réglages" title="Réglages">'+ik("user")+'</button>'+
     '<div class="chstats"><div><b>'+s.cur+'</b><span>jour'+(s.cur>1?"s":"")+' de suite</span></div><div><b>'+P.xp+'</b><span>XP</span></div><div><b>'+wordsLearned()+'</b><span>mots</span></div><div><b>'+lessonsDone()+'</b><span>leçons</span></div></div></header>'+sayaNav("me")+(window.advCarnet?advCarnet():"")+travelCard()+'<button class="hrow" data-act="tab" data-v="been"><span class="ico">'+ik("pin")+'</span><span class="t"><b>Lieux visités</b><span class="small muted">Tes vrais voyages : lieux visités et plats goûtés</span></span><span class="go">›</span></button>';
  const sv=C.lessonIds.filter(id=>lessonState(id)==="seen").length,sd=lessonsDone(),sm=lessonsMastered();
  m+='<section class="card plain"><h3>Ma progression</h3><div class="lstates"><span><b>'+sv+'</b> en cours</span><span><b>'+sd+'</b> terminée'+(sd>1?"s":"")+'</span><span><b>'+sm+'</b> maîtrisée'+(sm>1?"s":"")+'</span></div><p class="small muted">Maîtrisée : au moins '+MASTER+' % de bonnes réponses du premier coup aux questions qui valident la leçon.</p><div class="cefr">'+cs.map(x=>{const pc=x.n?Math.round(100*x.d/x.n):0;
     return '<div class="cf'+(x.l===cur?" cur":"")+(x.n?"":" off")+'"><b>'+esc(levelLabel(x.l))+'</b><div class="meter'+(pc===100?" green":"")+'"><i style="width:'+pc+'%"></i></div><span class="small muted">'+(x.n?x.d+" / "+x.n:"Bientôt")+'</span></div>';}).join("")+'</div></section>';
  m+='<section class="card plain"><div class="row between"><h3>Je sais faire</h3><span class="tag">'+cando.length+'</span></div>'+(cando.length?'<ul class="cando">'+cando.slice(-5).reverse().map(c=>'<li>'+ik("check")+'<span>'+esc(c)+'</span></li>').join("")+'</ul>':'<p class="small muted">Chaque leçon terminée ajoute ici ce que tu sais faire.</p>')+'</section>';
  m+='<div class="row between"><h2>Badges · '+got.length+' / '+bs.length+'</h2><button class="linkbtn small" data-act="tab" data-v="stats">Tout voir →</button></div><div class="badges cbdg">'+bl.map(b=>'<div class="bdg'+(P.badges[b[0]]?"":" off")+'" title="'+esc(b[3][li])+'"><span class="e">'+ik(b[1])+'</span><b>'+esc(b[2][li])+'</b></div>').join("")+'</div>';
  let a='<span class="eyebrow">Mon voyage</span>'+village();
  a+='<section class="card plain notr"><h3>'+esc(pTxt("Mes tampons de voyage","My travel stamps","Cap perjalanan saya"))+'</h3>'+(ud.length?'<div class="souv">'+ud.map((u,i)=>{const k=unitProv(u.n),label=k&&PROV[k]?PROV[k].n:u.name,inner=ik(SV[i%SV.length])+'<b>'+esc(label)+'</b><span>'+esc(pathUnitTitle(u))+'</span>';return k?'<button class="sv kb-stamp" data-act="openprov" data-k="'+esc(k)+'">'+inner+'</button>':'<div class="sv">'+inner+'</div>';}).join("")+'</div>':'<p class="small muted">'+esc(pTxt("Termine une unité A1 pour recevoir ton premier tampon.","Finish an A1 unit to receive your first stamp.","Selesaikan satu unit A1 untuk mendapat cap pertama."))+'</p>')+'</section>';
  a+=favCard();
  $("#app").innerHTML='<div class="hgrid carnet"><div class="hmain">'+m+(dev==="tel"?a:"")+'</div>'+(dev!=="tel"?'<aside class="hside">'+a+'</aside>':"")+'</div>';
}
function homeDiscover3(){const dd=new Date().getDate(),F=CATALOG.map((x,i)=>[x,i]).filter(([x])=>x.c==="food"),Pl=CATALOG.map((x,i)=>[x,i]).filter(([x])=>x.c==="place");
  if(!F.length||!Pl.length)return "";const a=Pl[(dd*7)%Pl.length],b=F[dd%F.length],c=Pl[(dd*7+5)%Pl.length];
  return '<div class="row between"><h2>À découvrir cette semaine</h2><button class="linkbtn" data-act="tab" data-v="map">Tout voir →</button></div><div class="catgrid disc3">'+catCard(a[0],a[1])+catCard(b[0],b[1])+catCard(c[0],c[1])+'</div>';}
function home(){
  if(PLAT())return homePlat();
  const d=day(),g=P.goal,pct=Math.min(100,Math.round(100*d.xp/g)),s=streakInfo(),lv=levelOf(P.xp),due=srsDue().length,mist=mistValid().length,nx=nextItem();
  let h=topbar()+
  '<div class="hello"><button class="avbtn" data-act="tab" data-v="me" aria-label="'+esc(t.meTitle)+'">'+avatarHtml()+'</button><div><h1>'+esc(greet()[0]+(P.name?", "+P.name:""))+'</h1><p class="muted small">'+esc(greet()[1])+'</p></div></div>'+(PLAT()?village()+starterBox():'<div class="scenewrap">'+scene()+'</div>')+
  '<h2>'+esc(t.todo)+'</h2><div class="stack">';
  if(nx){const started=itemStarted(nx);
    const L=LESSONS[nx.id],stn=P.L[nx.id],nst=L?(L.kind==="recap"?3:L.kind==="test"?4:L.kind==="jalan"?jSteps().length:8):0,pc=stn&&nst?Math.round(100*(stn.seen||[]).length/nst):0;
    h+='<button class="todo main" data-act="open" data-id="'+nx.id+'">'+logo("wmark")+'<span class="ico">'+itemEmoji(nx.id)+'</span><span class="t"><b>'+esc(itemTitle(nx.id))+'</b><span class="small muted">'+esc(L&&L.sub||"")+'</span>'+(started&&nst?'<span class="meter mini"><i style="width:'+pc+'%"></i></span>':"")+'</span><span class="go">'+esc(started?t.cont:t.start)+' →</span></button>';}
  h+=due?'<button class="todo" data-act="tab" data-v="review"><span class="ico">🔁</span><span class="t"><b>'+esc(t.revDue(due))+'</b><span class="small muted">'+esc(t.revSub)+'</span></span><span class="go">→</span></button>'
     :'<div class="todo ok"><span class="ico">🔁</span><span class="t"><b>'+esc(t.revNone)+'</b><span class="small muted">'+esc(t.revNoneSub)+'</span></span><span class="go">✓</span></div>';
  if(mist)h+='<button class="todo" data-act="tab" data-v="review"><span class="ico">🩹</span><span class="t"><b>'+esc(t.mistN(mist))+'</b><span class="small muted">'+esc(t.mistSub)+'</span></span><span class="go">→</span></button>';
  if(!due&&!mist&&d.xp>=g)h+='<p class="muted center">'+esc(t.allDone)+'</p>';
  h+='</div>';
  const goalBox='<div class="card plain"><div class="goal"><div class="ring" style="--p:'+pct+'" role="img" aria-label="'+esc(t.dayGoal)+' '+pct+'%"><div>'+pct+'%</div></div>'+
   '<div class="stack" style="gap:4px"><span class="eyebrow">'+esc(t.dayGoal)+'</span><h3>'+esc(t.xpToday(d.xp,g))+'</h3><p class="small muted">'+(d.xp>=g?t.goalDone:t.goalLeft(g-d.xp))+'</p>'+
   '<p class="small"><b>'+esc(t.level)+' '+lv.n+'</b> · '+P.xp+' / '+lv.hi+' XP</p><div class="meter"><i style="width:'+Math.round(lv.pct*100)+'%"></i></div></div></div>';
  if(PLAT())h+='<h2>'+esc(t.week)+'</h2><div class="card plain">'+goalBox.replace(/^<div class="card plain">/,"")+weekBars()+'</div>'+wordOfDay()+homeDiscover()+installBox();
  else h+=goalBox+'</div>'+
  '<div class="tiles"><div class="tile"><b>🔥 '+s.cur+'</b><span>'+esc(s.cur===1?t.streak1:t.streak)+'</span></div><div class="tile"><b>'+lessonsDone()+'/'+C.lessonIds.length+'</b><span>'+esc(t.lessonsDone)+'</span></div><div class="tile"><b>'+wordsLearned()+'</b><span>'+esc(t.words)+'</span></div></div>'+wordOfDay()+'<h2>'+esc(t.week)+'</h2><div class="card plain">'+weekBars()+'</div>'+installBox();
  $("#app").innerHTML=h;
}
/* ---------- Kampung : le village qui grandit avec le parcours (option B) ----------
   Une maison par unité (Minggu), dans la région de la semaine ; maison en chantier
   pour l'unité en cours ; le personnage de l'élève se tient devant la dernière maison ; les badges
   deviennent des drapeaux ; le soleil suit l'heure réelle ; la nuit, les fenêtres
   s'allument si la série est en cours. Toucher une maison ouvre sa province. */
const UPROV_FIX={102:"ID-JK",103:"ID-JK",105:"ID-YO",106:"ID-YO"};
function unitProv(n){if(UPROV_FIX[n]&&PROV[UPROV_FIX[n]])return UPROV_FIX[n];for(const k in PROV)if((PROV[k].units||[]).includes(n))return k;return null;}
function villageData(){
  const us=C.units.filter(u=>u.n>=101&&!u.optional).map(u=>{const ls=u.items.filter(i=>i.type==="lesson"),d=ls.filter(itemDone).length;return {u,n:ls.length,d};});
  return us;}
function village(){
  const us=villageData(),now=new Date(),hr=now.getHours()+now.getMinutes()/60,day=hr>=6&&hr<18,
    s=streakInfo(),lit=!day&&s.cur>0,nb=badgesFor().filter(b=>P.badges[b[0]]).length,
    W=360,H=172,G=156,ink='stroke="currentColor" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"';
  /* soleil ou lune sur un arc, de l'est (6 h) à l'ouest (18 h) */
  const f=day?(hr-6)/12:((hr+6)%24)/12,ax=24+f*(W-48),ay=74-56*Math.sin(Math.PI*f);
  /* nuages et oiseaux qui traversent le ciel, fumée du volcan (animations CSS, coupées si « réduire les animations ») */
  const cloud=(x,y,k,c)=>'<g class="vcloud '+c+'"><path transform="translate('+x+' '+y+') scale('+k+')" d="M0 10h40q8 0 8-7t-9-7q-2-9-12-9t-13 8q-8-2-12 4t1 11z"/></g>';
  const birds='<g class="vbirds"><path d="M0 0q3-3 6 0q3-3 6 0"/><path d="M16 -8q2.4-2.4 4.8 0q2.4-2.4 4.8 0"/></g>';
  let sky=(day?cloud(30,30,.55,"c1")+cloud(200,18,.4,"c2")+cloud(110,52,.32,"c3")+birds:"")+(day
    ?'<g class="vsun"><circle cx="'+ax.toFixed(1)+'" cy="'+ay.toFixed(1)+'" r="9"/><g class="vrays">'+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return '<path d="M'+(ax+13*Math.cos(a)).toFixed(1)+' '+(ay+13*Math.sin(a)).toFixed(1)+'L'+(ax+17*Math.cos(a)).toFixed(1)+' '+(ay+17*Math.sin(a)).toFixed(1)+'"/>';}).join("")+'</g></g>'
    :'<rect class="vnight" x="0" y="0" width="'+W+'" height="'+H+'" rx="16"/><g class="vstar">'+[[40,22],[92,40],[150,16],[210,34],[268,20],[320,44],[120,62],[300,70]].map((p,i)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1" style="animation-delay:-'+(i*.7).toFixed(1)+'s"/>').join("")+'</g><path class="vmoon" d="M'+(ax+4).toFixed(1)+' '+(ay-9).toFixed(1)+'a9 9 0 1 0 6 15a7 7 0 1 1 -6 -15z"/>');
  /* décor au trait : volcan, collines, rizière, cocotiers */
  const FRV=C.code==="fr";
  let deco=FRV
    ?'<g '+ink+' class="vdeco"><path d="M0 '+(G-30)+'q50-26 110-12t120-10t130 8"/><path d="M206 '+(G-34)+'v-30l6-14 6 14v30M212 '+(G-78)+'v-8M209 '+(G-83)+'h6"/><path d="M200 '+(G-34)+'h24"/>'+
      '<path d="M0 '+G+'H'+W+'"/><path d="M8 '+(G+8)+'h70M110 '+(G+8)+'h90M232 '+(G+8)+'h60" opacity=".5"/>'+poplar(16,G)+poplar(30,G)+poplar(344,G)+'</g>'
    :'<g '+ink+' class="vdeco"><path d="M196 '+(G-38)+'L232 70q6-5 12 0L284 '+(G-38)+'"/><path d="M232 70q6 6 12 0"/><path d="M0 '+(G-34)+'q60-22 120-6t120-4t120 6"/>'+
    '<path d="M0 '+G+'H'+W+'"/><path d="M8 '+(G+8)+'h70M110 '+(G+8)+'h90M232 '+(G+8)+'h60" opacity=".5"/>'+
    palm(14,G)+palm(346,G)+'</g><g class="vsmoke" '+ink+'><circle cx="238" cy="62" r="3"/><circle cx="238" cy="62" r="3"/><circle cx="238" cy="62" r="3"/></g>';
  /* 22 parcelles : 11 devant, 11 derrière (plus petites) */
  const slot=i=>i<11?{x:34+i*29.5,y:G,s:1}:{x:48+(i-11)*29.5,y:G-30,s:.72};
  let back="",front="",cur=-1;us.forEach((o,i)=>{if(o.d>0)cur=i;});
  let flags=nb;
  us.forEach((o,i)=>{const p=slot(i),k=unitProv(o.u.n),full=o.d>=o.n&&o.n>0,start=o.d>0;
    let g='<g transform="translate('+p.x.toFixed(1)+' '+p.y+') scale('+p.s+')">';
    if(!start)g+='<path '+ink+' d="M-7 0h14" opacity=".28"/>';
    else{g+='<g class="vpop" style="animation-delay:'+(.15+i*.06).toFixed(2)+'s">'+(FRV?houseFr(full,lit,ink):house(full,lit,ink))+'</g>';if(full&&flags>0){flags--;g+=FRV?'<g class="vflag"><path '+ink+' d="M12 0V-34"/><path class="b" d="M12 -34h3v7h-3z"/><path class="w" d="M15 -34h3v7h-3z"/><path class="r" d="M18 -34h3v7h-3z"/></g>':'<g class="vflag"><path '+ink+' d="M12 0V-34"/><path class="r" d="M12 -34h9v3.5h-9z"/><path class="w" d="M12 -30.5h9v3.5h-9z"/></g>';}}
    g+='</g>';
    const lab=(o.u.label||"")+" · "+(o.u.name||"")+(k&&PROV[k]?" · "+PROV[k].n:"")+" · "+o.d+"/"+o.n;
    const el=(start&&k?'<a href="#p/'+k+'" class="vh" aria-label="'+esc(lab)+'"><title>'+esc(lab)+'</title>'+g+'</a>':g);
    if(i<11)front+=el;else back+=el;});
  const lp=cur<0?{x:14,y:G,s:1}:slot(cur),lx=lp.x+(cur<0?6:16*lp.s);
  const lucas='<g class="vlucas" transform="translate('+lx.toFixed(1)+' '+lp.y+') scale('+lp.s+')"><g class="vwalk"><g class="vbob">'+(P.hero?'<g transform="translate(-6 -18.6) scale(.3)">'+heroG(P.hero)+'</g>':'<g '+ink+'><circle cx="0" cy="-15" r="2.6"/><path d="M0 -12.4V-5M0 -5l-2.6 5M0 -5l2.6 5M-3 -10l3 1.6 3 -1.6"/></g><path class="vbag" d="M2.4 -11.5h2.6v4h-2.6z"/>')+'</g></g></g>';
  const tot=us.reduce((a,o)=>a+o.n,0),dn=us.reduce((a,o)=>a+o.d,0),pct=tot?Math.round(100*dn/tot):0,built=us.filter(o=>o.d>=o.n&&o.n>0).length;
  const alt=(FRV?"Ton village : ":"Ton kampung : ")+built+" maisons sur "+us.length+", "+pct+" % du parcours, "+nb+" drapeaux";
  const intro=!village.seen;village.seen=1;
  return '<section class="village'+(day?"":" night")+(intro?" intro":"")+'" aria-label="'+esc(alt)+'"><svg viewBox="0 0 '+W+' '+H+'" role="group" aria-label="'+esc(alt)+'">'+sky+deco+back+lucas+front+'</svg>'+
    '<div class="vbar"><div><span class="eyebrow">'+(FRV?"Ton village":"Ton kampung")+'</span><b class="vpct">'+pct+' %</b><span class="small muted">du parcours · '+built+' / '+us.length+' maisons</span></div>'+
    '<div class="vchips"><span title="Série">'+ik("flame")+' '+s.cur+'</span><span title="Drapeaux">'+ik("flag")+' '+nb+'</span><span title="Mots">'+ik("book")+' '+wordsLearned()+'</span></div></div>'+
    '<div class="meter"><i style="width:'+pct+'%"></i></div>'+(cur<0?'<p class="small muted vhint">'+"Termine ta première leçon : "+heroName()+" pose la première maison du village."+'</p>':'')+'</section>';
  function poplar(x,y){return '<path class="vsway" d="M'+x+' '+y+'v-10M'+x+' '+(y-10)+'q-6-8 0-30q6 22 0 30"/>';}
  function houseFr(full,lit,ink){
    const d=full?'':' stroke-dasharray="2.5 2.5"';
    return '<g '+ink+d+'><path class="vfill" d="M-9 0v-13h18v13z"/><path class="vfill" d="M-12 -12l12-11 12 11z"/><path d="M5 -19v-5h3v8"/><path d="M-2 0v-6h4v6"/></g>'+
      (full?'<rect class="vwin'+(lit?" lit":"")+'" x="-7" y="-10" width="4" height="4" rx=".5"/>':'');}
  function palm(x,y){return '<path class="vsway" d="M'+x+' '+y+'q-3-14 2-26M'+(x+2)+' '+(y-26)+'q-9-3-14 4M'+(x+2)+' '+(y-26)+'q9-4 14 3M'+(x+2)+' '+(y-26)+'q-3-7-10-8M'+(x+2)+' '+(y-26)+'q5-7 11-6"/>';}
  function house(full,lit,ink){
    const d=full?'':' stroke-dasharray="2.5 2.5"';
    return '<g '+ink+d+'><path d="M-8 0v-6M8 0v-6M0 0v-6"/><path d="M-11 -6h22"/><path class="vfill" d="M-9 -6v-10h18v10z"/><path class="vfill" d="M-13 -15q6-2 8-6l5-6 5 6q2 4 8 6z"/></g>'+
      (full?'<rect class="vwin'+(lit?" lit":"")+'" x="-3" y="-13.5" width="6" height="5" rx=".6"/>':'');}
}
/* salutation selon l'heure, comme on le fait vraiment en Indonésie */
function greet(){const h=new Date().getHours();
  if(C.code==="id")return h<11?["Selamat pagi","☀️ pagi = le matin, jusqu'à 11 h environ"]:h<15?["Selamat siang","🌤️ siang = le milieu de journée, de 11 h à 15 h"]:h<18?["Selamat sore","🌇 sore = l'après-midi, de 15 h à la tombée de la nuit"]:["Selamat malam","🌙 malam = le soir et la nuit"];
  return h<18?["Bonjour","☀️ Until about 6 pm, the French say “Bonjour”."]:["Bonsoir","🌙 In the evening, the French say “Bonsoir”."];}
/* mot du jour : tiré des leçons déjà ouvertes, change chaque jour */
function wordOfDay(){
  const ids=C.lessonIds.filter(id=>P.L[id]&&(P.L[id].done||(P.L[id].seen||[]).length>1));if(!ids.length)ids.push(C.lessonIds[0]);
  const pool=[].concat(...ids.map(id=>(LESSONS[id]&&LESSONS[id].words||[]).filter(w=>w&&w[1]&&String(w[1]).length<=24)));if(!pool.length)return "";
  let hsh=0;for(const ch of dkey()+P.id)hsh=(hsh*31+ch.charCodeAt(0))>>>0;const w=pool[hsh%pool.length];
  return '<div class="wotd"><div class="row between"><span class="eyebrow">'+(C.code==="id"?"Kata hari ini · Mot du jour":UIL==="en"?"Mot du jour · Word of the day":"Mot du jour")+'</span><button class="say" data-act="say" data-t="'+esc(w[1])+'" aria-label="🔊">🔊</button></div>'+
    '<div class="wrow"><span class="wem">'+w[0]+'</span><div><b class="ww">'+esc(w[1])+'</b><span class="wp">'+esc(w[3]||"")+'</span></div></div><p>'+esc(w[2])+'</p></div>';
}
function weekBars(){
  const today=dkey(),ks=[...Array(7)].map((_,i)=>addDays(today,i-6)),mx=Math.max(P.goal,...ks.map(k=>P.days[k]?P.days[k].xp:0));
  return '<div class="week">'+ks.map(k=>{const x=P.days[k]?P.days[k].xp:0,p=k.split("-").map(Number),wd=(new Date(p[0],p[1]-1,p[2]).getDay()+6)%7;
    return '<div class="col" title="'+k+' : '+x+' XP"><span>'+(x||"")+'</span><div class="b'+(x>=P.goal?" ok":"")+'" style="height:'+Math.round(80*x/mx)+'%"></div><span>'+DAYS()[wd]+(k===today?"•":"")+'</span></div>';}).join("")+'</div>';
}
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
const standalone=()=>window.matchMedia&&matchMedia("(display-mode: standalone)").matches||navigator.standalone;
function installBox(){
  if(standalone()||DB.noInstall)return "";
  if(installEvt)return '<div class="box blue deco"><h3>'+t.install+'</h3><p class="small">'+t.installSub+'</p><div class="row"><button class="btn primary sm" data-act="install">'+t.install.replace(/^📲 /,"")+'</button><button class="btn sm" data-act="noinstall">✕</button></div></div>';
  if(isIOS)return '<div class="box blue deco"><h3>'+t.install+'</h3><p class="small">'+t.iosInstall+'</p><div class="row"><button class="btn sm" data-act="noinstall">✕</button></div></div>';
  return "";
}

/* =====================================================================
   12. Parcours
   ===================================================================== */
function itemBtn(it){
  const here=CUR&&CUR.id===it.id?'<span class="here">'+esc(t.here)+'</span>':"";
  return itemBtn0(it).replace('<span class="t">',here+'<span class="t">').replace(/^<(button|div) class="/,m=>m+(here?"cur ":""));
}
let CUR=null;
/* Sous-titre d'une leçon dans le parcours : la notion travaillée (référentiel des points de langue),
   pour que le sommaire montre la théorie et pas seulement le décor. */
function lessonSub(L){
  if(L.sub)return L.sub;
  if(L.review)return pTxt("Révision de l'unité · 70 % pour le tampon","Unit review · 70% for the stamp","Ulangan unit · 70% untuk cap");
  const pts=((window.POINTS||{})[C.code]||[]).filter(p=>p.by[0]===L.id);
  return pts.slice(0,2).map(p=>pLoc(p.t)).join(" · ");
}
function itemBtn0(it){
  if(it.type==="soon")return '<div class="lesson soon"><span class="num">'+it.id+'</span><span class="t">'+esc(it.title)+'</span><span class="state">'+t.soon+'</span></div>';
  const done=itemDone(it);
  if(it.type==="lesson"){const L=LESSONS[it.id];
    return '<button class="lesson'+(done?" done":"")+'" data-act="open" data-id="'+it.id+'"><span class="num">'+(dnum(L)||it.id)+'</span><span class="em">'+L.emoji+'</span><span class="t">'+esc(L.title)+((sb=>sb?'<br><span class="muted small sub2">'+esc(sb)+'</span>':"")(lessonSub(L)))+'</span><span class="state">'+(()=>{const s=lessonState(it.id);return s==="master"?(t.masterLbl||"★ Maîtrisée"):s==="done"?t.doneLbl:s==="seen"?t.contLbl:t.goLbl;})()+'</span></button>';}
  if(it.type==="recap"){const L=LESSONS[it.id];
    return '<button class="lesson recap'+(done?" done":"")+'" data-act="open" data-id="'+it.id+'"><span class="num">🔁</span><span class="t">'+esc(L.short)+'<br><span class="muted small sub2">Quick review before you go on</span></span><span class="state">'+(done?t.doneLbl:"Réviser →")+'</span></button>';}
  if(it.type==="exam"){const L=LESSONS[it.id],st=P.L[it.id],best=st&&st.best!=null?st.best:null;
    return '<button class="lesson test'+(done?" pass":"")+'" data-act="open" data-id="'+it.id+'"><span class="num">🏅</span><span class="t">'+esc(L.short)+'<br><span class="muted small sub2">20 questions · validate the unit</span></span><span class="state">'+(best!=null?(done?"✓ ":"")+best+" / 20":"Passer →")+'</span></button>';}
  const key=it.id,tt=P.T[key],n=key.startsWith("kilat")?8:key.startsWith("ujian")?20:(TESTS[key.split("-")[1]]||[]).length;
  const cls=key.startsWith("kilat")?"kilat":key.startsWith("ujian")?"ujian":"test",[ico,title,sub]=bankTitle(key);
  const st=tt&&tt.best!=null?(tt.passed?"✓ "+tt.best+"/"+n:"🏅 "+tt.best+"/"+n):key.startsWith("kilat")?"Mulai →":"À passer →";
  return '<button class="lesson '+cls+(tt&&tt.passed?" pass":"")+'" data-act="open" data-id="'+key+'"><span class="em">'+ico+'</span><span class="t">'+esc(title)+'<br><span class="muted small sub2">'+esc(sub)+'</span></span><span class="state">'+st+'</span></button>';
}
/* Display-only curriculum navigation. Existing course order/IDs and all validators remain unchanged. */
const PATHSTATE=new Map();
function pTxt(a,b,c){return UIL==="en"?b:UIL==="id"?c:a;}
function pLoc(a){return a&&a[UIL==="en"?1:UIL==="id"?2:0]||"";}
function pLevel(L){return L&&L.level||"";}
function pUnitLevel(u){return pLevel(LESSONS[(u.items.find(i=>LESSONS[i.id])||{}).id]);}
function pathState(){
  const key=P.id+"|"+C.code;
  if(!PATHSTATE.has(key)){const nx=nextItem(),u=nx&&unitOfItem(nx.id);
    PATHSTATE.set(key,{level:u?pUnitLevel(u):curCefr(),unit:u?u.n:null});}
  return PATHSTATE.get(key);
}
function pathSelect(id){
  const u=unitOfItem(id);if(!u)return;
  const s=pathState();s.level=pUnitLevel(u);s.unit=u.n;
}
function levelLabel(l){return l==="pre"?pTxt("Pré-A1","Pre-A1","Pra-A1"):l;}
function pathUnitTitle(u){return pLoc(u.title||window.KBPATH.units[u.n])||u.name;}
function pathLessonInfo(L){
  if(L.kind==="pre"){const p=window.KBPED.lessons[L.id];return [pLoc(p.title),pLoc(p.goal)];}
  const pts=((window.POINTS||{})[C.code]||[]).filter(p=>p.by.includes(L.id));
  const localPts=pts.slice(0,2).map(p=>pLoc(p.t)).join(" · ");
  if(C.code==="fr"){
    const a=L.level==="A1"?window.KBPATH.frA1[L.num-1]:window.KBPATH.frA2[L.num-36];
    if(a)return [pLoc(a),L.title];
    if(UIL!=="fr"&&localPts&&L.type==="g")return [localPts,L.title];
    return [L.title,UIL==="en"?L.en||"":UIL==="id"?localPts:""];
  }
  if([35,70,112,154].includes(L.num))return [pTxt("Bilan du niveau","Level review","Evaluasi tingkat")+" "+L.level,L.title];
  if(L.review||/^Ulangan/i.test(L.title))return [pTxt("Révision de l’unité","Unit review","Ulangan unit"),L.title];
  if(UIL!=="id"&&L.cando&&L.cando.length)return [L.cando[0],L.title];
  return [localPts||L.title,localPts?L.title:""];
}
function pathItem(it,k,nx){
  const L=LESSONS[it.id];if(!L||it.type!=="lesson")return itemBtn(it);
  const done=itemDone(it),started=!!P.L[it.id],here=nx&&nx.id===it.id,info=pathLessonInfo(L);
  const status=done?pTxt("✓ Terminée","✓ Completed","✓ Selesai"):started?pTxt("En cours","In progress","Sedang dipelajari"):pTxt("À faire","To do","Belum dimulai");
  return '<button class="lesson kbp-item'+(done?" done":"")+(here?" cur":"")+'" data-act="open" data-id="'+esc(it.id)+'"><span class="num">'+(done?"✓":k+1)+'</span><span class="t"><b>'+esc(info[0])+'</b>'+(info[1]&&info[1]!==info[0]?'<small class="muted">'+esc(info[1])+'</small>':"")+'</span><span class="state">'+esc(here&&!done?pTxt("Conseillée","Up next","Disarankan"):status)+'</span></button>';
}
/* Écran « Mon parcours » : présentation d'avant la PR 47 (niveaux, unités dépliables), plus le sas Pré-A1. */
function pathUnit(u){
  const n=u.n,les=u.items.filter(i=>i.type==="lesson"||i.type==="soon"),dn=les.filter(i=>i.type==="lesson"&&itemDone(i)).length;
  const open=P.open&&P.open[n]!=null?P.open[n]:!!(CUR&&u.items.some(i=>i.id===CUR.id));
  const name=u.optional?pLoc(u.title):u.name,sub=u.optional?pTxt("5 leçons courtes pour partir de zéro","5 short lessons to start from scratch","5 pelajaran singkat untuk mulai dari nol"):pLoc(window.KBPATH.units[n])||u.sub||"";
  const stamp=!u.optional&&les.length&&dn===les.length?'<span class="ustamp" title="'+esc(pTxt("Tampon obtenu","Stamp earned","Cap didapat"))+'">🛂</span>':"";
  return '<div class="unit'+(open?" open":"")+'" id="unit-'+n+'"><button class="uhead" data-act="unit" data-n="'+n+'" aria-expanded="'+open+'">'+(unitVig(n,"uv")||'<span class="ucol" style="background:'+(u.color||"var(--accent)")+'"></span>')+'<span class="ut"><b>'+esc(u.label||"Unit "+n)+' · '+esc(name)+'</b><span class="muted small">'+esc(sub)+'</span></span>'+stamp+'<span class="ucount">'+dn+'/'+les.length+'</span><span class="chev" aria-hidden="true">›</span></button>'+
    '<div class="meter mini'+(dn===les.length?" green":"")+'"><i style="width:'+Math.round(100*dn/Math.max(1,les.length))+'%"></i></div>'+
    (open?'<div class="stack trail">'+u.items.map(itemBtn).join("")+'</div>':"")+'</div>';
}
function path(){
  CUR=nextItem();
  let h=topbar()+hero(CTRY[C.code]?K().pathName:"A1",PLAT()?"Mon voyage":C.name,PLAT()?"Programme":esc(t.pathTitle),"h1")+belajarNav("path")+'<p class="muted">'+esc(t.pathIntro)+'</p>'+(window.placementCard?placementCard():"");
  if(C.code==="fr"&&C.goals)h+=learnBox();
  else if(C.jalan&&UIL!=="en")h+='<details class="more"><summary>Comment ça marche ?</summary><div class="box blue deco"><ul class="clean"><li><b>Une leçon courte par jour</b>, comme dans un manuel : les objectifs et les mots, la règle, un dialogue qui l\'utilise, des exercices, puis un défi.</li><li><b>Une révision toutes les 7 leçons</b> pour reprendre la semaine.</li><li><b>Les mots appris</b> reviennent ensuite dans Réviser, juste avant que tu les oublies.</li><li><b>À partir de la leçon 50</b>, la deuxième vague : tu reprends aussi une ancienne leçon, de l\'anglais vers le français.</li></ul></div></details>';
  else if(C.jalan)h+='<details class="more"><summary>How it works</summary><div class="box blue deco"><ul class="clean"><li><b>One short lesson a day</b>, like a textbook: the goals and the words, the rule, a dialogue that uses it, exercises, then a challenge.</li><li><b>A review every 7 lessons</b> to go over the week.</li><li><b>The words you learn</b> come back in Review, just before you forget them.</li><li><b>From lesson 50</b>, the second wave: you also go back over an earlier lesson, from English into French.</li></ul></div></details>';
  else if(C.bank)h+='<details class="more"><summary>Comment ça marche ?</summary><div class="box blue deco"><ul class="clean"><li><b>Une leçon courte par jour</b> : un dialogue, quelques questions, de petites notes, puis un défi.</li><li><b>Une révision toutes les 7 leçons</b> (Ulangan) pour reprendre la semaine.</li><li><b>Les mots appris</b> reviennent ensuite dans Réviser, juste avant que tu les oublies.</li><li><b>Un examen blanc</b> à la fin du niveau B1.</li></ul></div></details>';
  else h+='<div class="box blue deco"><h3>How it works</h3><ul class="clean"><li>Tap 🔊 to hear French. Tap 🐢 for slow audio.</li><li>🔁 A <b>récap</b> after every two lessons, 🏅 a <b>mini-test</b> at the end of each unit (12 / 20 to pass).</li><li class="small">Units 3 to 6 are being written: they open as soon as they are ready.</li></ul></div>';
  if(C.code==="fr"&&C.units.some(u=>u.n===1)){const ol=[].concat(...[1,2].map(n=>(C.units.find(u=>u.n===n)||{items:[]}).items.filter(i=>i.type==="lesson"))),od=ol.filter(itemDone).length;
    h+='<div class="card plain row between"><span><b>Atelier · Premiers pas</b><br><span class="small muted">Les premières leçons de l\'appli</span> <span class="small muted">· '+od+' / '+ol.length+'</span></span><button class="btn sm" data-act="atelier">Ouvrir ↓</button></div>';}
  const pre=C.units.find(u=>u.optional);
  if(pre&&pre.items.length){h+='<section class="lvl-head"><div class="row between"><span class="eyebrow">'+esc(pTxt("Facultatif","Optional","Opsional"))+'</span></div><h2>'+esc(pTxt("Pré-A1 · Préparer le voyage","Pre-A1 · Prepare for the journey","Pra-A1 · Persiapan perjalanan"))+'</h2><p class="small muted">'+esc(pTxt("Les sons, l'alphabet et les premiers mots. À la fin, tu reçois ton passeport.","Sounds, the alphabet and first words. At the end you get your passport.","Bunyi, alfabet, dan kata pertama. Di akhir, kamu mendapat paspor."))+'</p></section>'+pathUnit(pre);}
  C.levels.forEach(lv=>{
    const ids=[].concat(...lv.units.map(n=>C.units.find(u=>u.n===n).items.filter(i=>i.type==="lesson"||i.type==="soon"))),d=ids.filter(i=>i.type==="lesson"&&itemDone(i)).length;
    h+='<section class="lvl-head"><div class="row between"><span class="eyebrow">'+esc(lv.sub)+'</span><span class="small muted">'+d+' / '+ids.length+' '+esc(t.lessonsDone)+'</span></div><h2>'+esc(lv.name)+'</h2><p class="small muted">'+esc(lv.desc)+'</p><div class="meter"><i style="width:'+Math.round(100*d/Math.max(1,ids.length))+'%"></i></div></section>';
    lv.units.forEach(n=>{h+=pathUnit(C.units.find(x=>x.n===n));});
  });
  $("#app").innerHTML=h;
  const cur=document.querySelector(".lesson.cur");if(cur&&!path.scrolled){path.scrolled=true;try{cur.scrollIntoView({block:"center"});}catch(e){}}
}
/* =====================================================================
   13. Leçon (8 étapes, commune aux deux parcours)
   ===================================================================== */
function fresh(id){const L=LESSONS[id];return {step:0,ans:{},known:[],card:0,blanks:L.blanks?L.blanks.chips.map(()=>null):[],checked:false,bdone:false,cando:[],seen:[0],done:false,reveal:{}};}
function ls(id){let st=P.L[id];const L=LESSONS[id];
  if(!st||!Array.isArray(st.blanks)||(L.blanks&&st.blanks.length!==L.blanks.chips.length)){const keep=st||{};st=P.L[id]=Object.assign(fresh(id),keep.done?{done:true}:{},keep.best!=null?{best:keep.best,passed:keep.passed}:{});}
  if(!st.reveal)st.reveal={};if(!st.seen)st.seen=[0];return st;}
const QSECS=["listenQ","readQ","ruleQ","quiz"];
function kbxT(){return {check:t.check,clear:t.clear,play:t.play,tryAgain:t.tryAgain,answer:t.answer,accent:t.accent||"Attention à l'accent : ",pairs:t.pairs||"Touche un élément à gauche, puis son partenaire à droite."};}
function kbxOn(q){return !!(window.KBX&&q&&q[4]&&typeof q[4]==="object");}
function qBlock(sec,i,flow){
  const id=ROUTE.id,L=LESSONS[id],st=ls(id),q=L[sec][i],k_=sec+i,a=st.ans[k_]||{t:[],ok:false};
  if(kbxOn(q)){const y=q[4].y,order=(y===""||y==="E")&&q[1].length>2?perm(q[1].length,id+k_):null;
    return '<div class="q"><div class="qt">'+esc(hf(q[0]||(y==="E"?t.listenQ||"Écoute, puis réponds.":"")))+'</div>'+KBX.html(q,a,sec+"|"+i,kbxT(),{order,lang:C.lang})+(a.ok&&!flow?'<div class="fb ok pop">'+t.right+esc(q[3])+' '+KBX.accentNote(q,a,kbxT())+'</div>':"")+'</div>';}
  const order=q[1].length>2?perm(q[1].length,id+k_):q[1].map((_,k)=>k);
  const opts=order.map(k=>{let c="opt";if(a.ok&&k===q[2])c+=" right";else if(a.t.includes(k))c+=" wrong";
    return '<button class="'+c+'" data-act="ans" data-sec="'+sec+'" data-i="'+i+'" data-k="'+k+'"'+(a.ok||a.t.includes(k)?" disabled":"")+'>'+esc(q[1][k])+'</button>';}).join("");
  const fb=a.ok?(flow?"":'<div class="fb ok pop">'+t.right+esc(q[3])+'</div>'):(a.t.length&&!a.ok?'<div class="fb ko pop">'+esc(flow?t.tryAgain:t.wrong)+'</div>':"");
  return '<div class="q"><div class="qt">'+esc(hf(q[0]))+'</div><div class="opts">'+opts+'</div>'+fb+'</div>';
}
/* Questions présentées une à une, comme dans les applis de langue : point de progression,
   bouton Continuer dans un panneau en bas d'écran, bilan à la fin de la série. */
function qFlow(sec){
  const id=ROUTE.id,L=LESSONS[id],st=ls(id),qs=L[sec]||[];if(!qs.length)return "";
  if(!st.qi)st.qi={};let i=st.qi[sec]||0;if(i>qs.length)i=st.qi[sec]=qs.length;
  const dots='<div class="qdots" aria-hidden="true">'+qs.map((_,k)=>{const a=st.ans[sec+k];return '<span class="'+(a&&a.ok?(a.t.length?"meh":"ok"):k===i?"cur":"")+'"></span>';}).join("")+'</div>';
  if(i>=qs.length){const ft=firstTry(id,sec),open=st.reveal["qa"+sec];
    return '<div class="qflow done" id="qf-'+sec+'"><div class="row between">'+dots+'<span class="small"><b>'+ft+' / '+qs.length+'</b> '+esc(t.firstTryShort)+'</span></div>'+
      '<button class="linkbtn small" data-act="reveal" data-k="qa'+sec+'">'+esc(open?t.hideAnswers:t.seeAnswers)+'</button>'+(open?'<div>'+qs.map((_,k)=>qBlock(sec,k)).join("")+'</div>':"")+'</div>';}
  return '<div class="qflow" id="qf-'+sec+'"><div class="row between"><span class="qnum">'+esc(t.question)+' '+(i+1)+' / '+qs.length+'</span>'+dots+'</div>'+qBlock(sec,i,true)+'</div>';
}
/* Défi de fin de leçon : phrases à reconstruire (production guidée) et mots à écrire (rappel actif). */
const CH={};
function chData(id){
  if(CH[id])return CH[id];const L=LESSONS[id];
  const lines=[];(L.dialogues||[]).forEach(d=>d.lines.forEach(l=>{const tk=String(l[2]).replace(/[«»"“”]/g,"").split(/\s+/).filter(Boolean);if(tk.length>=4&&tk.length<=9)lines.push({tk,tr:l[3],txt:l[2]});}));
  const pickL=perm(lines.length,id+"ch").slice(0,2).map(k=>lines[k]);
  const build=pickL.map((x,j)=>{const others=[];lines.forEach(y=>{if(y!==x)y.tk.forEach(w=>{if(!x.tk.some(v=>norm(v)===norm(w))&&!others.some(v=>norm(v)===norm(w)))others.push(w);});});
    const dis=perm(others.length,id+"d"+j).slice(0,2).map(k=>others[k]);const all=x.tk.concat(dis);return {ans:x.tk,tr:x.tr,txt:x.txt,toks:perm(all.length,id+"t"+j).map(k=>all[k])};});
  const ws=(L.words||[]).filter(w=>String(w[1]).split(/\s+/).length<=3);
  const words=perm(ws.length,id+"w").slice(0,3).map(k=>ws[k]);
  return CH[id]={build,words};
}
function chState(st,id){const d=chData(id);if(!st.ch||!st.ch.b||st.ch.b.length!==d.build.length)st.ch={b:d.build.map(()=>({sel:[],res:null})),w:d.words.map(()=>({v:"",res:null}))};return st.ch;}
function challenge(id){
  const st=ls(id),d=chData(id),c=chState(st,id);if(!d.build.length&&!d.words.length)return "";
  let h='<div class="box outline"><h3>'+esc(t.chH)+'</h3><p class="small muted">'+esc(t.chHelp)+'</p></div>';
  d.build.forEach((b,j)=>{const cs=c.b[j],res=cs.res;
    h+='<div class="q"><span class="qnum">'+esc(t.buildQ)+'</span><div class="qt">« '+esc(b.tr)+' »</div>'+
      '<div class="build'+(res===true?" ok":res===false?" ko":"")+'">'+cs.sel.map((k,pos)=>'<button class="tok" data-act="chun" data-j="'+j+'" data-p="'+pos+'"'+(res===true?" disabled":"")+'>'+esc(b.toks[k])+'</button>').join("")+'</div>'+
      (res===true?"":'<div class="chips">'+b.toks.map((w,k)=>'<button class="tok" data-act="chtok" data-j="'+j+'" data-k="'+k+'"'+(cs.sel.includes(k)?" disabled":"")+'>'+esc(w)+'</button>').join("")+'</div>'+
       '<div class="row"><button class="btn primary sm" data-act="chcheck" data-j="'+j+'"'+(cs.sel.length?"":" disabled")+'>'+esc(t.check)+'</button><button class="btn sm" data-act="chclear" data-j="'+j+'">'+esc(t.clear)+'</button></div>')+
      (res===true?'<div class="fb ok pop">'+esc(t.chOk)+' '+sayBtn(b.txt,t.hear)+'</div>':res===false?'<div class="fb ko pop">'+esc(t.chKo)+'<b>'+esc(b.ans.join(" "))+'</b></div>':"")+'</div>';});
  d.words.forEach((w,j)=>{const cs=c.w[j],res=cs.res;
    h+='<div class="q"><span class="qnum">'+esc(t.typeQ)+'</span><div class="qt">'+w[0]+' '+esc(w[2])+'</div>'+
      (res===true?'<div class="typed ok">'+esc(cs.v)+'</div>':'<form class="typeit" onsubmit="return false"><input class="input chin" data-j="'+j+'" autocomplete="off" autocapitalize="off" spellcheck="false" lang="'+C.lang+'" value="'+esc(cs.v)+'"><button class="btn primary" data-act="chtype" data-j="'+j+'">'+esc(t.checkIt)+'</button></form>')+
      (res===true?'<div class="fb ok pop">'+esc(t.chOk)+' <b>'+esc(w[1])+'</b></div>':res===false?'<div class="fb ko pop">'+esc(t.chKo)+'<b>'+esc(w[1])+'</b></div>':"")+'</div>';});
  return h;
}
function wordMatch(typed,target){
  const g=norm(typed);if(!g)return {ok:false,near:false};
  const alts=String(target).split(/[\/·,;()]|\bou\b|\bor\b|\batau\b/).map(norm).filter(Boolean).concat([norm(target)]);
  const exact=alts.some(a=>a===g||a.replace(/^(le|la|les|l|un|une|des|si|sang) /,"")===g);
  const near=!exact&&alts.some(a=>a.length>4&&lev(a,g)<=1);return {ok:exact||near,near};
}
function sheetHtml(){
  if(ROUTE.v!=="lesson")return "";const st=P.L[ROUTE.id];if(!st||!st.sheet)return "";
  const q=LESSONS[ROUTE.id][st.sheet.sec][st.sheet.i],a=st.ans[st.sheet.sec+st.sheet.i],first=a&&a.t.length===0;
  return '<div class="sheet ok pop" role="status"><div class="sheet-in"><div><b>'+(first?"✓ ":"")+esc(t.okShort)+'</b> <span>'+esc(q[3])+'</span>'+(kbxOn(q)&&a&&a.acc?'<br><span>'+KBX.accentNote(q,a,kbxT())+'</span>':"")+'</div><button class="btn primary" data-act="qnext" id="sheetgo">'+esc(t.cont2)+' →</button></div></div>';
}
function firstTry(id,sec){const st=ls(id);return (LESSONS[id][sec]||[]).filter((_,i)=>{const a=st.ans[sec+i];return a&&a.ok&&a.t.length===0;}).length;}
function allDone(id,sec){const st=ls(id);return (LESSONS[id][sec]||[]).every((_,i)=>st.ans[sec+i]&&st.ans[sec+i].ok);}
function nextAfter(id){const i=C.order.findIndex(x=>x.id===id),next=i>-1?C.order[i+1]:null;return next&&!(LESSONS[id]?.kind!=="pre"&&LESSONS[next.id]?.kind==="pre")?next:null;}
function preSteps(){return [["🎯",pTxt("Objectif","Goal","Tujuan")],["📚",pTxt("Cours","Learn","Materi")],["✍️",pTxt("Pratique","Practice","Latihan")],["🗣️",pTxt("Mission et bilan","Mission and summary","Misi dan evaluasi")]];}
function preLesson(){
  const id=ROUTE.id,L=LESSONS[id],p=window.KBPED.lessons[id],st=ls(id);
  const ST=preSteps();if(st.step>=ST.length)st.step=0;if(!st.seen.includes(st.step))st.seen.push(st.step);
  let b='<div class="notr">';
  if(st.step===0)b+=hero("🌱",pTxt("Pré-A1 · Préparer le voyage","Pre-A1 · Prepare for the journey","Pra-A1 · Persiapan perjalanan"),esc(pLoc(p.title)))+pedGoal(p);
  else if(st.step===1)b+=pedRule(p)+(p.audio?.length?'<section class="kbped-rule"><h3>'+esc(pTxt("Écoute et répète","Listen and repeat","Dengarkan dan ulangi"))+'</h3>'+p.audio.map(a=>'<div class="kbped-example"><b lang="'+C.code+'">'+esc(a)+'</b>'+sayBtn(a,pTxt("Écouter","Listen","Dengarkan"))+'</div>').join("")+'</section>':"");
  else if(st.step===2)b+='<h2>'+esc(pTxt("Vérifie tes acquis","Check your skills","Periksa kemampuanmu"))+'</h2><p class="muted">'+esc(pTxt("Réponds aux trois exercices. Tu peux réessayer autant que nécessaire.","Answer all three exercises. You can try again as often as needed.","Jawab tiga latihan. Kamu dapat mencoba kembali sesering yang diperlukan."))+'</p>'+qFlow("pact");
  else b+=pedMission(p.mission)+'<div class="box '+(allDone(id,"pact")?"green":"yellow")+'"><p>'+esc(allDone(id,"pact")?pTxt("Les trois exercices sont réussis. Tu peux valider cette étape !","All three exercises are correct. Finish this step!","Ketiga latihan benar. Selesaikan tahap ini!"):pTxt("Il reste des exercices à réussir avant de valider.","Complete the remaining exercises before finishing.","Selesaikan latihan tersisa sebelum menutup pelajaran."))+'</p></div>';
  frame(ST,st,b+'</div>');
}
function pSteps(ST,L){
  const A=pTxt("Objectif","Goal","Tujuan"),D=pTxt("Dialogue","Dialogue","Dialog"),R=pTxt("Cours","Learn","Materi"),P_=pTxt("Pratique","Practice","Latihan"),M=pTxt("Mission","Mission","Misi"),B=pTxt("Bilan","Summary","Evaluasi");
  if(L.kind==="jalan")return C.code==="fr"?[A,R,D,P_,M,B]:[D,R,P_,M,B];
  if(L.kind==="gram")return [A,...L.steps.map((_,i)=>R+" "+(i+1)),...(L.story?[D]:[]),B];
  return ST.map(s=>s[1]);
}
function pillsHtml(ST,st){
  const L=LESSONS[ROUTE.id],labs=pSteps(ST,L),u=unitOfItem(ROUTE.id),info=[L.kind==="pre"?pathLessonInfo(L)[0]:itemTitle(L.id)];
  return '<div class="lhead kbp-steps notr"><div class="kbp-stephead"><button class="close" data-act="tab" data-v="path" aria-label="'+esc(pTxt("Retour au parcours","Back to course path","Kembali ke jalur belajar"))+'">✕</button><div class="kbp-context"><b>'+esc(info[0])+'</b>'+(u?'<div class="muted small">'+esc(levelLabel(L.level)+" · "+pathUnitTitle(u))+'</div>':"")+'</div><span class="xp">⭐ '+P.xp+'</span></div><div class="segs" role="group" aria-label="'+esc(pTxt("Étapes de la leçon","Lesson steps","Tahap pelajaran"))+'">'+
    ST.map((s,i)=>'<button class="sg'+(i===st.step?" on":st.seen.includes(i)?" seen":"")+'" data-act="go" data-i="'+i+'"'+(i===st.step?' aria-current="step"':"")+' aria-label="'+esc(labs[i]+" · "+s[1])+'" title="'+esc(s[1])+'"><span>'+(i+1)+'</span>'+esc(labs[i])+'</button>').join("")+
    '</div></div><div class="stepname"><span>'+s0([ST[st.step][0],labs[st.step]])+'</span><span class="muted small">'+esc(pTxt("Étape","Step","Tahap"))+' '+(st.step+1)+' / '+ST.length+'</span></div>'+(sxPilot(L)&&P.sxOff?'<div class="row"><button class="linkbtn small" data-act="sxon">'+esc(pTxt("Essayer la nouvelle leçon en séances","Try the new lesson in sessions","Coba pelajaran baru per sesi"))+'</button></div>':"");
}
function pedGoal(p){
  return '<section class="kbped-goal notr"><h3>'+esc(pTxt("Objectif concret","Learning goal","Tujuan belajar"))+'</h3><p>'+esc(pLoc(p.goal))+'</p></section>';
}
function pedRule(p){
  return '<section class="kbped-rule notr"><h3>'+esc(pTxt("À retenir","Key point","Inti materi"))+'</h3><p>'+esc(pLoc(p.rule))+'</p><div class="kbped-examples">'+p.examples.map(([phrase,translation])=>'<div class="kbped-example"><div><b lang="'+C.code+'">'+esc(phrase)+'</b><small>'+esc(pLoc(translation))+'</small></div>'+sayBtn(phrase,pTxt("Écouter","Listen","Dengarkan"))+'</div>').join("")+'</div><p class="kbped-tip"><b>'+esc(pTxt("Erreur à éviter :","Watch out:","Hindari kesalahan:"))+'</b> '+esc(pLoc(p.trap))+'</p></section>';
}
function pedPractice(L){
  return L.pact?'<section class="kbped-practice notr"><h3>'+esc(pTxt("À toi de pratiquer","Try it yourself","Ayo berlatih"))+'</h3><p class="small muted">'+esc(pTxt("Trois exercices à réussir pour valider la leçon (essais illimités, non notés).","Three exercises to get right to complete the lesson (unlimited tries, not graded).","Tiga latihan yang harus diselesaikan untuk menuntaskan pelajaran (boleh mencoba berulang kali, tidak dinilai)."))+'</p>'+qFlow("pact")+'</section>':"";
}
function pedMission(m){return '<section class="kbp-mission notr"><span class="eyebrow">'+esc(pTxt("Production libre · non notée","Free production · not graded","Produksi bebas · tidak dinilai"))+'</span><h3>'+esc(pTxt("À toi de parler et d’écrire","Your turn to speak and write","Giliranmu berbicara dan menulis"))+'</h3><p>'+esc(pLoc(m.task))+'</p><p class="small"><b>'+esc(pTxt("Vérifie :","Check:","Periksa:"))+'</b> '+esc(pLoc(m.check))+'</p><details><summary>'+esc(pTxt("Voir un exemple après avoir essayé","See an example after trying","Lihat contoh setelah mencoba"))+'</summary><p lang="'+C.code+'">'+esc(m.model)+'</p>'+sayBtn(m.model,pTxt("Écouter","Listen","Dengarkan"))+'</details></section>';}
function pLessonExtra(L,st,b){
  const ped=window.KBPED.lessons[L.id],m=ped?ped.mission:window.KBPATH.missions[L.id];
  if(ped){
    if(st.step===0&&L.kind==="jalan")b=b.replace('<!--goal-->',pedGoal(ped));
    if(st.step===1&&L.kind==="jalan")b=pedRule(ped)+b;
    if(st.step===2&&L.kind==="jalan")b=pedPractice(L)+b;
    if(st.step===L.steps?.length&&L.kind==="gram")b+=pedPractice(L);
  }
  if(!ped&&L.kind==="jalan"&&C.code==="id"&&st.step===0&&L.cando&&L.cando.length&&UIL!=="id"){
    b='<section class="kbp-mission notr"><h3>'+esc(pTxt("À la fin de cette leçon, tu pourras…","By the end of this lesson, you can…","Setelah pelajaran ini, kamu dapat…"))+'</h3><ul class="clean">'+L.cando.slice(0,3).map(c=>'<li>'+esc(c)+'</li>').join("")+'</ul></section>'+b;
  }
  if(m&&((L.kind==="gram"&&L.story&&st.step===L.steps.length+1)||(L.kind==="jalan"&&C.code==="id"&&st.step===3))){
    const box=pedMission(m);
    b=L.kind==="jalan"?box+'<details class="more"><summary>'+esc(pTxt("Défi bonus (facultatif)","Bonus challenge (optional)","Tantangan bonus (opsional)"))+'</summary>'+b+'</details>':b+box;
  }
  return b;
}
function s0(s){return '<span class="emo">'+s[0]+'</span> '+esc(s[1]);}
/* dialogues en bulles : le premier qui parle à gauche, l'autre à droite */
function chatSides(){document.querySelectorAll(".dlg").forEach(d=>{const who=[];d.querySelectorAll(".line").forEach(l=>{const w=(l.querySelector(".who")||{}).textContent||"";if(!who.includes(w))who.push(w);l.classList.add(who.indexOf(w)%2?"r":"l");});});}
/* cours de français (interface anglaise ou indonésienne) : le contenu des leçons est déjà en anglais + français, on ne le passe pas au dictionnaire (sinon « ou » devient « or ») */
function NT(){return C&&C.code==="fr"&&UIL!=="fr"?" notr":"";}
function frame(ST,st,b){
  $("#app").innerHTML=pillsHtml(ST,st)+'<div class="card'+NT()+'">'+pLessonExtra(LESSONS[ROUTE.id],st,b)+'</div>'+sheetHtml();
  const segs=document.querySelector(".kbp-steps .segs"),active=segs&&segs.querySelector(".on");if(active){segs.scrollLeft=Math.max(0,active.offsetLeft-segs.offsetLeft-(segs.clientWidth-active.offsetWidth)/2);}
  chatSides();
  $("#prev").textContent=t.prev;$("#prev").style.visibility=st.step===0?"hidden":"visible";
  $("#next").textContent=st.step===ST.length-1?(LESSONS[ROUTE.id]?.kind==="pre"&&!allDone(ROUTE.id,"pact")?pTxt("Reprendre les exercices","Resume exercises","Lanjutkan latihan"):LESSONS[ROUTE.id]?.kind==="jalan"&&jalanPending(ROUTE.id)?jalanLabel("resume"):t.finish):t.next;
  $("#nav").classList.toggle("under",!!st.sheet);
  document.querySelectorAll(".chin").forEach(inp=>{const j=+inp.dataset.j;inp.addEventListener("input",()=>{const c=st.ch&&st.ch.w[j];if(c){c.v=inp.value;if(c.res===false)c.res=null;}});
    inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();e.stopPropagation();const b=inp.parentNode.querySelector("[data-act=chtype]");if(b)b.click();}});});
}
function lesson(){
  const id=ROUTE.id,L=LESSONS[id],st=ls(id);
  if(!st.seen.includes(st.step))st.seen.push(st.step);
  let b="";
  switch(st.step){
  case 0:
    b=unitVig(unitOf(L.id),"lhero")+hero(L.id,t.lessonWord+(C.code==="id"?" · "+(unitOf(L.id)<=4?"A1":"A2"):""),esc(L.title)+" "+L.emoji)+
      '<div class="box blue"><h3>'+esc(t.today)+'</h3><ul class="clean">'+L.goals.map(g=>"<li>"+esc(g)+"</li>").join("")+'</ul></div>'+
      '<div class="box yellow"><h3>'+esc(t.warm)+'</h3><div class="rich">'+L.warm.html+'</div>'+(L.warm.say?'<div class="row">'+L.warm.say.map(s=>sayBtn(s)).join("")+'</div>':"")+'</div>';
    break;
  case 1:
    b='<span class="eyebrow">'+esc(t.listenEb)+'</span><h2>'+esc(t.listenH)+'</h2>'+
      '<div class="box blue"><p>'+t.listenHelp+'</p></div>'+
      '<div class="row"><button class="btn sm '+(P.slow?"on":"")+'" data-act="slow">'+esc(t.slow(P.slow))+'</button></div>'+
      L.dialogues.map((d,di)=>{const show=st.reveal["d"+di],tr=st.reveal["t"+di];
        return '<div class="dlg" data-dlg="'+di+'"><h3>'+d.ico+' '+esc(d.title)+'</h3><p class="muted">'+esc(d.sit)+'</p>'+
        '<div class="row"><button class="btn sm primary" data-act="play" data-d="'+di+'">'+esc(t.play)+'</button><button class="btn sm" data-act="reveal" data-k="d'+di+'">'+esc(show?t.hide:t.show)+'</button>'+(show?'<button class="btn sm '+(tr?"on":"")+'" data-act="reveal" data-k="t'+di+'">'+esc(t.transl)+'</button>':"")+'</div>'+
        d.lines.map(l=>'<div class="line"><div><span class="who '+esc(l[1])+'">'+esc(l[0])+'</span><div class="tl'+(show?"":" blur")+'">'+esc(l[2])+'</div>'+(show&&tr?'<div class="tr">'+esc(l[3])+'</div>':"")+'</div><button class="say" data-act="say" data-t="'+esc(l[2])+'" data-w="'+esc(l[1])+'" aria-label="'+esc(t.hear)+'">🔊</button></div>').join("")+'</div>';}).join("")+
      '<h3>'+esc(t.questions)+'</h3>'+qFlow("listenQ");
    break;
  case 2:{
    const r=L.read;
    b='<span class="eyebrow">'+esc(t.readEb)+'</span><h2>'+esc(r.title||(r.from?"Message — "+r.from:""))+'</h2><p class="muted">'+esc(t.readHelp)+'</p>'+
      (r.kind==="msg"?'<div class="phone"><div class="bubble"><div class="from">'+esc(r.from)+'</div>'+esc(r.text)+'</div></div>':'<div class="doc">'+esc(r.text)+'</div>')+
      '<p class="muted small">💡 '+esc(r.gloss)+'</p><div class="row">'+sayBtn(r.text,t.hearText)+'</div>'+
      '<h3>'+esc(t.tf)+'</h3>'+qFlow("readQ");
    break;}
  case 3:{
    srsAddLesson(id);
    const w=L.words[st.card],known=st.known.includes(st.card);
    b='<span class="eyebrow">'+esc(t.wordsEb)+'</span><h2>'+esc(t.wordsH(L.words.length))+'</h2>'+
      (L.grid?'<h3>'+esc(L.grid.title)+'</h3><p class="muted">'+esc(t.tapListen)+'</p><div class="grid">'+L.grid.items.map(g=>'<button class="cell" data-act="say" data-t="'+esc(g[1])+'"><b>'+esc(g[0])+'</b><span>'+esc(g[2])+'</span></button>').join("")+'</div><h3>'+esc(t.flashH)+'</h3>':"")+
      '<p class="muted">'+esc(t.flashHelp)+'</p>'+
      '<button class="flash'+(flipped?" flip":"")+'" data-act="flip" aria-label="Flip"><div class="face front"><span class="emoji">'+w[0]+'</span><span class="word">'+esc(w[1])+'</span><span class="muted small">'+esc(t.tapFlip)+'</span></div><div class="face back"><span class="word" style="font-size:24px">'+esc(w[2])+'</span><span class="muted small">'+(w[3]?esc(t.w3)+'<b>'+esc(w[3])+'</b>':"")+'</span></div></button>'+
      '<div class="row" style="justify-content:center">'+sayBtn(w[1],t.hear)+'</div>'+
      '<div class="row between"><button class="btn sm" data-act="card" data-d="-1" aria-label="←">←</button><button class="btn sm '+(known?"":"primary")+'" data-act="know">'+esc(known?t.again:t.know)+'</button><button class="btn sm" data-act="card" data-d="1" aria-label="→">→</button></div>'+
      '<div class="dots">'+L.words.map((_,i)=>'<span class="dot '+(i===st.card?"cur":st.known.includes(i)?"known":"")+'"></span>').join("")+'</div>'+
      '<p class="muted center">'+st.known.length+' / '+L.words.length+' '+esc(t.known)+'</p>';
    break;}
  case 4:
    b='<span class="eyebrow">'+esc(t.ruleEb)+'</span><h2>'+esc(L.rule.title)+'</h2><div class="rich">'+L.rule.html+'</div>'+
      '<div class="box red"><p>⚠️ '+L.rule.tip+'</p></div>'+
      '<h3>'+esc(t.yourTurn)+'</h3>'+qFlow("ruleQ")+
      '<div class="box green"><h3>'+esc(t.pron)+'</h3><p>'+L.pron.text+'</p><div class="row">'+L.pron.say.map(s=>sayBtn(s)).join("")+'</div></div>';
    break;
  case 5:{
    const B=L.blanks,used=st.blanks.filter(x=>x!==null),full=st.blanks.every(x=>x!==null),good=st.blanks.every((v,i)=>v===i);
    const order=perm(B.chips.length,id+"chips");
    b='<span class="eyebrow">'+esc(t.practEb)+'</span><h2>'+esc(t.fillH)+'</h2><p class="muted">'+esc(t.fillHelp)+'</p>'+
      '<div class="gaps">'+B.lines.map(l=>"<div>"+l.map(p=>{if(typeof p==="string")return esc(p);const v=st.blanks[p];
        return '<button class="gap'+(st.checked&&v!==null?(v===p?" ok":" ko"):"")+'" data-act="ungap" data-i="'+p+'" aria-label="'+(p+1)+'">'+(v===null?"&nbsp;":esc(B.chips[v]))+'</button>';}).join("")+"</div>").join("")+'</div>'+
      '<div class="chips">'+order.map(i=>'<button class="chip" data-act="chip" data-i="'+i+'"'+(used.includes(i)?" disabled":"")+'>'+esc(B.chips[i])+'</button>').join("")+'</div>'+
      '<div class="row"><button class="btn primary sm" data-act="check"'+(full?"":" disabled")+'>'+esc(t.check)+'</button><button class="btn sm" data-act="regap">'+esc(t.restart)+'</button></div>'+
      (st.checked?'<div class="fb '+(good?"ok":"ko")+' pop">'+esc(good?t.perfect:t.misplaced)+'</div>':"")+
      '<div class="box yellow"><h3>'+esc(t.speakH)+'</h3><p>'+esc(L.speak)+'</p></div><div class="box blue"><h3>'+esc(t.writeH)+'</h3><p>'+esc(L.write)+'</p></div>';
    break;}
  case 6:{
    const sc=firstTry(id,"quiz"),n=L.quiz.length,dn=allDone(id,"quiz");
    b='<span class="eyebrow">'+esc(t.quizEb)+'</span><h2>'+esc(t.nq(n))+'</h2>'+qFlow("quiz")+
      (dn?'<div class="box '+(sc>=n-1?"green":sc>=n-2?"yellow":"red")+' pop"><h3>'+esc(t.firstTry)+' : '+sc+' / '+n+'</h3><p>'+esc(sc===n?t.quizTop:sc>=n-2?t.quizGood:t.quizLow)+'</p></div>':"")+
      challenge(id)+'<div class="box green"><h3>'+t.cultIco+' '+esc(L.culture.title)+'</h3><p>'+esc(L.culture.text)+'</p></div>';
    break;}
  case 7:{
    let tot=0,ok=0;QSECS.forEach(s=>{tot+=L[s].length;ok+=firstTry(id,s);});
    const nx=nextAfter(id);
    const inRev=L.words.filter((_,k)=>P.srs[id+"#"+k]).length,acc=tot?Math.round(100*ok/tot):0;
    b='<span class="eyebrow">'+esc(t.endEb)+'</span><div class="badge"><span class="medal">'+(acc>=90?"🥇":acc>=70?"🥈":"🥉")+'</span><div><h2>'+esc(t.lessonDone(L.id))+'</h2><p class="muted">'+ok+' / '+tot+' '+esc(t.rightFirst)+'</p></div></div>'+
      '<div class="tiles sum"><div class="tile"><b>+'+(st.xpg||0)+'</b><span>'+esc(t.sumXp)+'</span></div><div class="tile"><b>'+acc+' %</b><span>'+esc(t.sumAcc)+'</span></div><div class="tile"><b>'+Math.max(1,Math.round((st.sec||0)/60))+' '+t.min+'</b><span>'+esc(t.sumTime)+'</span></div><div class="tile"><b>'+inRev+'</b><span>'+esc(t.sumWords)+'</span></div></div>'+
      '<h3>'+esc(t.cando)+'</h3><div class="stack">'+L.cando.map((c,i)=>'<button class="check'+(st.cando.includes(i)?" on":"")+'" data-act="cando" data-i="'+i+'"><span class="tick">'+(st.cando.includes(i)?"✓":"")+'</span>'+esc(c)+'</button>').join("")+'</div>'+
      '<div class="box yellow"><h3>'+esc(t.hw)+'</h3><ul class="clean">'+L.homework.map(x=>"<li>"+esc(x)+"</li>").join("")+'</ul></div>'+
      '<div class="row">'+(nx?'<button class="btn primary sm" data-act="finishto" data-id="'+nx.id+'">'+esc((UIL==="en"?"Next: ":t.nextItem)+itemTitle(nx.id))+' →</button>':"")+'<button class="btn sm" data-act="redo">'+esc(t.redo)+'</button></div>';
    break;}
  }
  frame(t.steps,st,b);
}
function finishLesson(id){const st=ls(id);
  if(LESSONS[id].kind==="pre"&&(!LESSONS[id].pact?.length||!allDone(id,"pact")))return false;
  if(LESSONS[id].kind==="jalan"&&jalanResume(id))return false;
  const sc=lessonScore(id);if(sc&&sc.n){const pc=Math.round(100*sc.ft/sc.n);st.pct=Math.max(st.pct||0,pc);}
  srsAddLesson(id);
  if(!st.done){st.done=true;gain(30);
  const u=unitOfItem(id),items=u?.items.filter(i=>i.type==="lesson"),complete=items?.length&&items.every(itemDone);
  toast(complete?(u.optional?pTxt("Pré-A1 terminé ! Ton passeport est prêt : départ pour l’A1.","Pre-A1 completed! Your passport is ready: off to A1.","Pra-A1 selesai! Paspormu siap: berangkat ke A1."):pTxt("Unité terminée ! Nouveau tampon dans ton Carnet.","Unit completed! New stamp in your notebook.","Unit selesai! Cap baru di buku catatanmu.")):t.lessonDoneToast);burst();
  if(sc&&sc.n&&sc.ft===sc.n)P.stat.perfect=(P.stat.perfect||0)+1;}
  return true;}
/* Trois états d'une leçon : vue (ouverte, étapes parcourues), terminée (validée), maîtrisée
   (meilleur score du premier coup ≥ 80 % sur les questions qui valident la leçon). */
const MASTER=80;
function lessonScore(id){const L=LESSONS[id];if(!L)return null;const sec=L.kind==="gram"?"bilan":L.kind==="bilan"?"qs":"quiz";const n=(L[sec]||[]).length;return n?{sec,n,ft:firstTry(id,sec)}:null;}
function lessonPct(id){const st=P.L[id];if(!st||!st.done)return null;if(st.pct!=null)return st.pct;const sc=LESSONS[id]&&!LESSONS[id].stub?lessonScore(id):null;
  if(sc&&sc.n&&(LESSONS[id][sc.sec]||[]).every((_,i)=>st.ans&&st.ans[sc.sec+i]))return st.pct=Math.round(100*sc.ft/sc.n);return null;}
function lessonState(id){const st=P.L[id];if(st&&st.done){const p=lessonPct(id);return p!=null&&p>=MASTER?"master":"done";}return itemStarted({id})?"seen":"new";}
function lessonsMastered(){return C.lessonIds.filter(id=>lessonState(id)==="master").length;}

/* =====================================================================
   14. Récap (parcours français)
   ===================================================================== */
const RSTEPS=[["📝","Summary"],["🎮","Quiz"],["🗣️","Challenge"]];
function recap(){
  const id=ROUTE.id,L=LESSONS[id],st=ls(id);
  if(!st.seen.includes(st.step))st.seen.push(st.step);
  const hideEn=st.reveal.hideEn;let b="";
  if(st.step===0){
    b=hero("🔁","Review",esc(L.short))+
      '<div class="box blue"><p>Before the next lessons, let\'s look back at what you learned. Tap 🔊 to listen and repeat out loud.</p><p class="small">Challenge: hide the English and try to translate each sentence in your head.</p></div>'+
      '<div class="row"><button class="btn sm '+(hideEn?"on":"")+'" data-act="reveal" data-k="hideEn">'+(hideEn?"👀 Show English":"🙈 Hide English")+'</button><button class="btn sm '+(P.slow?"on":"")+'" data-act="slow">'+esc(t.slow(P.slow))+'</button></div>'+
      L.parts.map(p=>'<div class="box yellow"><h3>'+LESSONS[p.lesson].emoji+' '+p.lesson+' · '+esc(p.title)+'</h3><div class="stack">'+
        p.phrases.map(x=>'<div class="phr"><div><div class="tl">'+esc(x[0])+'</div><div class="tr'+(hideEn?" blur":"")+'">'+esc(x[1])+'</div></div><button class="say" data-act="say" data-t="'+esc(x[0])+'" aria-label="Écouter">🔊</button></div>').join("")+
        '</div><div class="box red" style="margin-top:6px"><p>🧠 '+p.rule+'</p></div><div class="row"><button class="btn sm" data-act="open" data-id="'+p.lesson+'">Open lesson '+p.lesson+' →</button></div></div>').join("");
  }else if(st.step===1){
    const sc=firstTry(id,"quiz"),n=L.quiz.length,dn=allDone(id,"quiz");
    b='<span class="eyebrow">🎮 Quiz · '+esc(L.short)+'</span><h2>'+n+' mixed questions</h2><p class="muted">Questions from both lessons. Wrong? Try again!</p>'+qFlow("quiz")+
      (dn?'<div class="box '+(sc>=n-1?"green":sc>=n-3?"yellow":"red")+' pop"><h3>First-try score: '+sc+' / '+n+'</h3><p>'+(sc>=n-1?"🏆 Parfait ! You're ready for what's next.":sc>=n-3?"👏 Très bien ! Have one more look at the Summary.":"💪 Go back to the two lessons, then try again tomorrow.")+'</p></div>':"");
  }else{
    const nx=nextAfter(id),cd=[];(L.after||[]).forEach(a=>(LESSONS[a].cando||[]).forEach(c=>cd.push(c)));
    b='<span class="eyebrow">🗣️ Speaking challenge</span><div class="box yellow"><h3>Your mission</h3><p>'+esc(L.challenge)+'</p></div>'+
      '<h3>✅ Je sais… · I can…</h3><p class="muted small">Tick what feels easy. If something isn\'t ticked, open that lesson again: that\'s normal!</p><div class="stack">'+cd.map((c,i)=>'<button class="check'+(st.cando.includes(i)?" on":"")+'" data-act="cando" data-i="'+i+'"><span class="tick">'+(st.cando.includes(i)?"✓":"")+'</span>'+esc(c)+'</button>').join("")+'</div>'+
      '<div class="row">'+(nx?'<button class="btn primary sm" data-act="finishto" data-id="'+nx.id+'">Next: '+esc(itemTitle(nx.id))+' →</button>':"")+'<button class="btn sm" data-act="redo">↺ Redo this review</button></div>';
  }
  frame(RSTEPS,st,b);
}


/* =====================================================================
   14 ter. Leçon « par point de langue » (méthode V2, façon petitfr.com) :
   intro (objectif, plan, mots) → étapes (règle, tableau, remarque, exercice corrigé) → histoire du personnage → bilan.
   Données : courses/fr/a1-*.js (G({...}) dans a1-base.js). {N} = prénom du personnage, {masc|fém} = accord selon son genre.
   ===================================================================== */
function hf(s){if(s==null)return "";const m=heroMasc();return String(s).replace(/\{N\}/g,esc(heroName())).replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(x,a,b)=>m?a:b);}
function gSteps(L){return [["","Intro"]].concat(L.steps.map(s=>["",s.t])).concat(L.story?[["","L'histoire"]]:[]).concat([["","Bilan"]]);}
function gNeed(L){return Math.ceil((L.bilan||[]).length*(L.review?.7:.8));}
function gPass(id){return firstTry(id,"bilan")>=gNeed(LESSONS[id]);}
/* Bilans d'unité et de niveau (docs/format-lecon.md §7) : questions tirées des points de langue,
   résultat détaillé par point et par compétence, réussi à 70 %. Données : KBX.bilan({…}) dans courses/<langue>/bilans-*.js (lots 4 et 5). */
const BCOMP={oral:["Comprendre à l'oral","Listening"],ecrit:["Comprendre à l'écrit","Reading"],ecrire:["Écrire","Writing"],langue:["Vocabulaire et grammaire","Vocabulary & grammar"]};
function bNeed(L){return Math.ceil((L.qs||[]).length*.7);}
function bPass(id){return firstTry(id,"qs")>=bNeed(LESSONS[id]);}
function ptTitle(pid){const P_=((window.POINTS||{})[C.code]||[]).find(p=>p.id===pid);return P_?P_.t[UIL==="en"?1:UIL==="id"?2:0]:pid;}
function bDetail(id){const L=LESSONS[id],st=ls(id),by={pt:{},cp:{}};
  (L.qs||[]).forEach((_,i)=>{const a=st.ans["qs"+i],ok=!!(a&&a.ok&&!a.t.length);[["pt",L.qp[i]],["cp",L.qc[i]]].forEach(([k,v])=>{if(!v)return;const o=by[k][v]||(by[k][v]={n:0,ok:0});o.n++;if(ok)o.ok++;});});
  const row=(lab,o)=>{const pc=Math.round(100*o.ok/o.n);return '<li class="'+(pc>=70?"ok":"ko")+'"><span>'+lab+'</span><b>'+o.ok+' / '+o.n+'</b><div class="meter mini'+(pc>=70?" green":"")+'"><i style="width:'+pc+'%"></i></div></li>';};
  const en=UIL==="en"?1:0;
  return '<h3>'+esc(t.bilanByComp||"Par compétence")+'</h3><ul class="bdet">'+Object.keys(by.cp).map(k=>row(esc((BCOMP[k]||[k,k])[en]),by.cp[k])).join("")+'</ul>'+
    '<h3>'+esc(t.bilanByPt||"Par point de langue")+'</h3><ul class="bdet">'+Object.keys(by.pt).map(k=>row('<span class="notr">'+esc(ptTitle(k))+'</span>',by.pt[k])).join("")+'</ul>'+
    (Object.keys(by.pt).some(k=>by.pt[k].ok/by.pt[k].n<.7)?'<p class="small muted">'+esc(t.bilanWeak||"Les points sous 70 % reviennent dans Réviser > Mes erreurs.")+'</p>':"");}
function bilanView(){
  const id=ROUTE.id,L=LESSONS[id],st=ls(id),n=(L.qs||[]).length,ST=[["",t.bilanIntro||"Présentation"],["",t.bilanQs||"Questions"]];
  if(!st.seen.includes(st.step))st.seen.push(st.step);let b;
  if(st.step===0)b='<span class="eyebrow">'+esc(L.scope==="level"?(t.bilanLevel||"Bilan de niveau"):(t.bilanUnit||"Bilan d'unité"))+'</span><h2 class="notr">'+esc(L.title)+'</h2>'+
    '<p class="muted">'+esc((t.bilanHelp||"{n} questions, sans aide. Il faut {k} bonnes réponses du premier coup (70 %).").replace("{n}",n).replace("{k}",bNeed(L)))+'</p>'+
    '<ul class="clean small">'+Object.keys(BCOMP).filter(k=>L.qc.includes(k)).map(k=>'<li>'+esc(BCOMP[k][UIL==="en"?1:0])+' · '+L.qc.filter(x=>x===k).length+'</li>').join("")+'</ul>';
  else{const dn=allDone(id,"qs"),sc=firstTry(id,"qs"),ok=sc>=bNeed(L);
    b='<span class="eyebrow">'+esc(L.scope==="level"?(t.bilanLevel||"Bilan de niveau"):(t.bilanUnit||"Bilan d'unité"))+'</span>'+qFlow("qs")+
      (dn?'<div class="box '+(ok?"green":"red")+' pop"><h3>'+sc+' / '+n+' · '+Math.round(100*sc/Math.max(1,n))+' %</h3><p>'+esc(ok?(t.bilanOk||"Bilan réussi. Appuie sur Terminer."):(t.bilanKo||"Pas encore : revois les points en rouge, puis refais le bilan."))+'</p>'+(ok?"":'<button class="btn sm" data-act="bretry">'+esc(t.bilanAgain||"Refaire le bilan")+'</button>')+'</div>'+bDetail(id):"");}
  frame(ST,st,b);
}
const GTY={g:"Grammaire",v:"Vocabulaire",m:"Mission"};
function gTable(tb){if(!tb||!tb.length)return "";const sc=Math.max(0,tb[0].findIndex(c=>/^(Exemple|Example|En phrase)/i.test(c)));
  const say=x=>String(x).replace(/<[^>]+>/g,"").replace(/\{N\}/g,heroName()).replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(m,a,b)=>heroMasc()?a:b);
  return '<div class="gtw"><table class="gtab"><thead><tr>'+tb[0].map(c=>'<th>'+hf(c)+'</th>').join("")+'<th aria-hidden="true"></th></tr></thead><tbody>'+
    tb.slice(1).map(r=>'<tr>'+r.map((c,i)=>'<td>'+(i===0?'<b>'+hf(c)+'</b>':hf(c))+'</td>').join("")+'<td class="gsay"><button class="say" data-act="say" data-t="'+esc(say(r[sc]))+'" aria-label="Écouter">'+ik("spk")+'</button></td></tr>').join("")+'</tbody></table></div>';}
/* interface anglaise : les libellés de la leçon passent en anglais (le contenu français reste en français) */
const GIFR={"Objectif · Goal":"Objectif","Je sais… · I can…":"Je sais…"};
const GIEN={"À noter":"Note","Attention":"Watch out","Prononciation":"Pronunciation","Étape":"Step","L'histoire":"The story","Bilan":"Check","Relis les étapes, puis refais le bilan.":"Read the steps again, then retake the check.","Refaire le bilan":"Retake the check","Objectif · Goal":"Goal","Les mots de la leçon":"The lesson's words","Je sais… · I can…":"I can…","Exercice":"Exercise","Dans cette leçon":"In this lesson","Compréhension":"Comprehension","Bravo ! Les erreurs reviendront dans Réviser. Appuie sur Terminer.":"Well done! Your mistakes will come back in Review. Tap Finish."," · Pas encore":" · Not yet"," · Leçon validée":" · Lesson passed"," questions, ":" questions, "," pour valider":" to pass"};
const DAYS=()=>UIL==="en"?["M","T","W","T","F","S","S"]:UIL==="id"?["S","S","R","K","J","S","M"]:t.days;
function gNote(n){if(!n)return "";const ty=/attention/i.test(n[0])?"warn":/pronon/i.test(n[0])?"pron":"info";return '<div class="gnote '+ty+'"><b>'+hf(UIL==="en"&&GIEN[n[0]]?GIEN[n[0]]:n[0])+'</b> '+hf(n[1])+'</div>';}
function gram(){
  const id=ROUTE.id,L=LESSONS[id],st=ls(id),ST=gSteps(L),ns=L.steps.length,u=unitOfItem(id);
  if(!st.seen.includes(st.step))st.seen.push(st.step);
  const I=(fr,id)=>L.kbId?id:UIL==="en"&&GIEN[fr]!=null?GIEN[fr]:UIL==="fr"&&GIFR[fr]?GIFR[fr]:fr,ped=window.KBPED.lessons[L.id];
  let b="";
  if(st.step===0){
    b='<span class="eyebrow">'+esc(I(GTY[L.type]||"",({g:"Tata bahasa",v:"Kosakata",m:"Misi"})[L.type]||""))+' · '+esc((u&&u.label)||"")+(u&&u.name?' · '+esc(u.name):"")+'</span><h2>'+esc(dnum(L)+" · "+L.title)+'</h2><p class="muted">'+(L.kbFr&&L.en===L.title?'':esc(L.en)+' · ')+'≈ '+L.min+' min</p>'+
      (ped?pedGoal(ped)+pedRule(ped):'<div class="gobj"><span class="eyebrow">'+I("Objectif · Goal","Tujuan belajar")+'</span><p>'+hf(L.goal)+'</p></div>')+
      (ped?'<details class="kbped-reference notr"><summary>'+esc(pTxt("Plan et vocabulaire de référence","Lesson plan and reference vocabulary","Rencana dan kosakata pelajaran"))+'</summary>':'')+'<h3>'+I("Dans cette leçon","Dalam pelajaran ini")+'</h3><ol class="gplan">'+L.steps.map(s=>'<li><b>'+hf(s.t)+'</b>'+(L.kbFr&&s.en===s.t?'':'<span class="muted small"> · '+hf(s.en)+'</span>')+'</li>').join("")+(L.story?'<li><b>'+I("L'histoire","Dialog")+'</b><span class="muted small"> · '+hf(L.story.t)+'</span></li>':"")+'<li><b>'+I("Bilan","Evaluasi")+'</b><span class="muted small"> · '+(L.bilan||[]).length+I(" questions, "," soal, ")+gNeed(L)+I(" pour valider"," benar untuk lulus")+'</span></li></ol>'+
      (L.words&&L.words.length?'<h3>'+I("Les mots de la leçon","Kosakata pelajaran")+'</h3>'+(L.kbId?'<p class="small muted">Dengarkan audio; panduan pelafalan hanya perkiraan.</p>':"")+gTable(L.kbFr?[["Mot","Sens"]].concat(L.words.map(w=>[w[1],w[2]])):[L.kbId?["Bahasa Prancis","Bahasa Indonesia","Perkiraan pelafalan"]:(UIL==="en"?["French","English","Say it"]:["Français","Anglais","On prononce"])].concat(L.words.map(w=>[w[1],w[2],w[3]||""]))):"")+(ped?"</details>":"");}
  else if(st.step<=ns){const i=st.step-1,s=L.steps[i],ex=s.ex;
    b='<span class="eyebrow">'+I("Étape","Tahap")+' '+(i+1)+' / '+ns+'</span><h2>'+hf(s.t)+'</h2>'+(L.kbFr&&s.en===s.t?'':'<p class="muted small">'+hf(s.en)+'</p>')+
      (s.rule?'<div class="grule">'+hf(s.rule)+'</div>':"")+gTable(s.table)+(s.note?(Array.isArray(s.note[0])?s.note:[s.note]).map(gNote).join(""):"")+
      (ex?'<h3 class="gex">'+I("Exercice","Latihan")+' '+(i+1)+' · '+hf(ex[0])+'</h3><p class="small muted">'+hf(ex[1])+'</p>'+qFlow("x"+i):"");}
  else if(L.story&&st.step===ns+1){const S=L.story,hideEn=st.reveal.hideEn;
    b='<span class="eyebrow">'+I("L'histoire","Dialog")+'</span><h2>'+hf(S.t)+'</h2><p class="muted">'+hf(S.sit)+'</p>'+
      '<div class="row"><button class="btn sm'+(hideEn?" on":"")+'" data-act="reveal" data-k="hideEn">'+(hideEn?I("Show English","Tampilkan terjemahan"):I("Hide English","Sembunyikan terjemahan"))+'</button><button class="btn sm'+(P.slow?" on":"")+'" data-act="slow">'+esc(t.slow(P.slow))+'</button></div>'+
      '<div class="gdlg">'+S.lines.map(l=>{const me=l[0]==="@",who=me?heroName():l[0],fr=hf(l[1]);
        return '<div class="gl'+(me?" me":"")+'"><span class="who">'+esc(who)+'</span><div class="gb"><span class="fr">'+fr+'</span>'+(l[2]?'<span class="en'+(hideEn?" blur":"")+'">'+hf(l[2])+'</span>':"")+'</div><button class="say" data-act="say" data-t="'+esc(fr.replace(/<[^>]+>/g,""))+'" aria-label="Écouter">'+ik("spk")+'</button></div>';}).join("")+'</div>'+
      (L.comp&&L.comp.length?'<h3 class="gex">'+I("Compréhension","Pemahaman dialog")+'</h3>'+qFlow("comp"):"");}
  else{const dn=allDone(id,"bilan"),sc=firstTry(id,"bilan"),n=(L.bilan||[]).length,ok=sc>=gNeed(L);
    b='<span class="eyebrow">'+I("Bilan","Evaluasi")+'</span><h2>'+esc(L.title)+'</h2><p class="muted">'+(L.kbId?n+" soal tanpa bantuan. Jawab "+gNeed(L)+" soal dengan benar pada percobaan pertama untuk lulus.":pTxt(n+" questions sans aide. Il faut "+gNeed(L)+" bonnes réponses du premier coup pour valider la leçon.",n+" questions, no help: "+gNeed(L)+" right first time to pass.",n+" soal tanpa bantuan. Jawab "+gNeed(L)+" soal dengan benar pada percobaan pertama untuk lulus."))+'</p>'+qFlow("bilan")+
      (dn?'<div class="box '+(ok?"green":"red")+' pop"><h3>'+sc+' / '+n+(ok?I(" · Leçon validée"," · Lulus"):I(" · Pas encore"," · Belum lulus"))+'</h3><p>'+(ok?I("Bravo ! Les erreurs reviendront dans Réviser. Appuie sur Terminer.","Bagus! Kesalahan akan muncul kembali di bagian Ulang. Tekan Selesai."):I("Relis les étapes, puis refais le bilan.","Baca kembali materi, lalu ulangi evaluasi."))+'</p>'+(ok?"":'<button class="btn sm" data-act="gretry">'+I("Refaire le bilan","Ulangi evaluasi")+'</button>')+'</div>':"")+
      (L.culture?'<div class="gnote info"><b>'+hf(L.culture[0])+'</b> '+hf(L.culture[1])+'</div>':"")+
      (L.cando&&L.cando.length?'<h3>'+I("Je sais… · I can…","Saya bisa…")+'</h3><ul class="cando">'+L.cando.map(c=>'<li>'+ik("check")+'<span>'+hf(c)+'</span></li>').join("")+'</ul>':"");}
  if(UIL==="id"&&!L.kbId&&C.code==="fr"&&st.step===0)b='<div class="box outline small">Penjelasan pelajaran ini masih dalam bahasa Inggris. Terjemahan bahasa Indonesia tersedia bertahap.</div>'+b;
  frame(ST,st,b);
}

/* =====================================================================
   14 ter. Lecteur de leçon en séances (pilote 2026-12)
   Même contenu, mêmes questions (st.ans), même validation que la vue classique :
   seule la forme change (3 séances, un écran par idée, reprise en fin de séance).
   Pilote : indonésien semaine 1 (unité 101), français unité 202. « Vue classique » reste accessible.
   ===================================================================== */
const SX_PILOT={id:[101],fr:[202]};
function sxOn(L){return !!(L&&C&&P&&!P.sxOff&&!L.stub&&(L.kind==="jalan"||L.kind==="gram")&&(SX_PILOT[C.code]||[]).includes(L.unit));}
function sxPilot(L){return !!(L&&C&&(L.kind==="jalan"||L.kind==="gram")&&(SX_PILOT[C.code]||[]).includes(L.unit));}
function sxNames(){return [pTxt("Découvrir","Discover","Mengenal"),pTxt("Comprendre","Understand","Memahami"),pTxt("Retenir","Remember","Mengingat")];}
function sxScreens(L){
  const c=sxScreens.c||(sxScreens.c={}),key=L.id+"|"+UIL+"|"+(L.pact||[]).length;if(c[key])return c[key];
  const ped=window.KBPED.lessons[L.id],S=[[],[],[]],add=(s,k,o)=>S[s].push(Object.assign({s,k},o||{})),qs=(s,sec)=>(L[sec]||[]).forEach((_,i)=>add(s,"q",{sec,i}));
  add(0,"intro");
  if(L.kind==="jalan"){
    const d0=(L.dialogues&&L.dialogues[0])||{lines:[]},n=d0.lines.length,half=n>3?Math.ceil(n/2):n;
    add(0,"dlg",{a:0,b:half});
    if(ped)add(0,"rule");else (L.notes||[]).forEach((_,k)=>add(0,"note",{n:k}));
    qs(0,"pact");if(ped&&ped.mission)add(0,"mission");
    if(half<n||(L.dialogues||[]).length>1)add(1,"dlg",{a:half,b:n,all:1});
    qs(1,"comp");if((L.words||[]).length)add(1,"words");
    if(ped)(L.notes||[]).forEach((_,k)=>add(1,"note",{n:k}));
    if(L.pron)add(1,"pron");
    if((L.ex1||[]).length)add(2,"ex1");
    qs(2,"quiz");if(L.culture)add(2,"cult");
  }else{
    const ns=(L.steps||[]).length,h=Math.ceil(ns/2);
    if(ped)add(0,"rule");
    (L.steps||[]).forEach((_,j)=>{const s=j<h?0:1;add(s,"step",{j});qs(s,"x"+j);});
    if(L.story){add(1,"story");qs(1,"comp");}
    if((L.words||[]).length)add(1,"words");
    qs(2,"pact");if(ped&&ped.mission)add(2,"mission");
    qs(2,"bilan");if(L.culture)add(2,"cult");
  }
  S.forEach((a,s)=>add(s,"end"));
  return c[key]=[].concat(S[0],S[1],S[2]);
}
function sxOk(st,y){const a=st.ans[y.sec+y.i];return !!(a&&a.ok);}
function sxState(st,R){if(!st.sx||typeof st.sx!=="object"||!(st.sx.p>=0)||st.sx.p>=R.length)st.sx={p:0,re:0,note:-1,fl:[]};if(!Array.isArray(st.sx.fl))st.sx.fl=[];return st.sx;}
function sxPending(st,R,s){return R.map((y,k)=>({y,k})).filter(z=>z.y.k==="q"&&(s==null||z.y.s===s)&&!sxOk(st,z.y));}
function sxNext(st,R){const x=st.sx;st.sheet=null;x.note=-1;hush();
  if(x.re){const s=R[x.p].s;let j=R.findIndex((y,k)=>k>x.p&&y.s===s&&y.k==="q"&&!sxOk(st,y));if(j<0){j=R.findIndex(y=>y.s===s&&y.k==="end");x.re=0;}x.p=j;}
  else x.p=Math.min(x.p+1,R.length-1);
  x.max=Math.max(x.max||0,x.p);window.scrollTo(0,0);}
function sxWalker(){const col=C.code==="fr"?"#2B4A9B":"#B3261E";return '<svg viewBox="0 0 20 28" aria-hidden="true"><circle cx="10" cy="6" r="5" fill="#E8B08D"/><path d="M5 4q5-6 10 0v-1q-5-4-10 0z" fill="#6B4A2E"/><path d="M4 24q0-12 6-12t6 12z" fill="'+col+'"/><path d="M7 24v4M13 24v4" stroke="#1C1B1F" stroke-width="2.4" stroke-linecap="round"/></svg>';}
function sxLine(who,me,tl,tr,hide,notes,say,sayW){
  return '<div class="sx-line '+(me?"r":"l")+'"><div class="sx-bub"><span class="who">'+esc(who)+'</span><div class="tl">'+tl+(notes||[]).map(k=>' <button class="sx-sup" data-act="sxnote" data-i="'+k+'" aria-label="'+esc(pTxt("Note ","Note ","Catatan ")+(k+1))+'">'+(k+1)+'</button>').join("")+'</div>'+(tr?'<div class="tr'+(hide?" blur":"")+'">'+tr+'</div>':"")+'</div><button class="say" data-act="say" data-t="'+esc(say)+'"'+(sayW?' data-w="'+esc(sayW)+'"':"")+' aria-label="'+esc(t.hear)+'">'+ik("spk")+'</button></div>';}
function sxNoteBox(L,k){const n=(L.notes||[])[k];if(!n)return "";return '<div class="sx-note pop" role="note"><div class="sx-nh"><span class="nn">'+(k+1)+'</span><b>'+esc(n.t)+'</b><button class="linkbtn" data-act="sxnote" data-i="-1" aria-label="'+esc(pTxt("Fermer la note","Close the note","Tutup catatan"))+'">✕</button></div><div class="rich">'+n.h+'</div></div>';}
function sxQTitle(sec){return sec==="pact"?pTxt("À toi de pratiquer","Your turn to practise","Ayo berlatih"):sec==="comp"?pTxt("As-tu compris ?","Did you understand?","Sudah paham?"):sec==="quiz"?pTxt("Quiz de la leçon","Lesson quiz","Kuis pelajaran"):sec==="bilan"?pTxt("Bilan · sans aide","Final check · no help","Evaluasi · tanpa bantuan"):pTxt("Exercice","Exercise","Latihan");}
function seance(){
  const id=ROUTE.id,L=LESSONS[id],st=ls(id),R=sxScreens(L),x=sxState(st,R),sc=R[x.p],N=sxNames(),ped=window.KBPED.lessons[id],F=C.code==="fr",I=(fr,idt)=>L.kbId?idt:UIL==="en"&&GIEN[fr]!=null?GIEN[fr]:UIL==="fr"&&GIFR[fr]?GIFR[fr]:fr;
  $("#nav").hidden=true;
  const inS=R.filter(y=>y.s===sc.s),posIn=inS.indexOf(sc)+1;
  const segs=[0,1,2].map(s=>{const all=R.map((y,k)=>({y,k})).filter(z=>z.y.s===s),done=all.filter(z=>z.k<x.p||(z.k===x.p&&sc.k==="end")).length;return '<span class="sx-seg"><i style="width:'+Math.round(100*done/Math.max(1,all.length))+'%"></i></span>';}).join("");
  const walk=Math.round(100*x.p/Math.max(1,R.length-1));
  const u=unitOfItem(id),theme=L.kind==="jalan"&&ped?pLoc(ped.goal).replace(/[.。]\s*$/,""):(L.title||""),
    lnum=pTxt("Leçon ","Lesson ","Pelajaran ")+dnum(L);
  let h='<div class="sx notr" data-s="'+sc.s+'"><div class="sx-head"><button class="close" data-act="tab" data-v="path" aria-label="'+esc(pTxt("Retour au parcours","Back to course path","Kembali ke jalur belajar"))+'">✕</button>'+
    '<div class="sx-bar" aria-label="'+esc(pTxt("Progression de la leçon","Lesson progress","Kemajuan pelajaran"))+'">'+segs+'<span class="sx-walk" style="left:'+walk+'%">'+sxWalker()+'</span></div>'+
    '<span class="sx-count">'+(sc.k==="intro"?"":posIn+" / "+inS.length)+'</span></div>'+
    '<div class="sx-kick">'+(sc.k==="intro"?esc(pTxt("Avant de commencer","Before you start","Sebelum mulai")):esc(pTxt("Séance ","Session ","Sesi ")+(sc.s+1)+" · "+N[sc.s]))+'</div><div class="sx-body">';
  let main="",mainLabel=pTxt("Continuer","Continue","Lanjut"),second="",fbx="";
  const mins=s=>Math.max(3,Math.round(R.filter(y=>y.s===s&&y.k==="q").length*.5+R.filter(y=>y.s===s&&y.k!=="q"&&y.k!=="end"&&y.k!=="intro").length*.8));
  const nx=nextAfter(id);
  if(sc.k==="intro"){
    const prev=(()=>{const i=C.order.findIndex(o=>o.id===id),p=i>0?LESSONS[C.order[i-1].id]:null;return p&&p.kind===L.kind&&p.goal&&!p.stub?p:null;})();
    h+=unitVig(L.unit,"lhero sx-vig")+
      (prev&&L.kind==="jalan"?'<div class="sx-prev"><b>'+esc(pTxt("Épisode précédent : ","Previously: ","Episode sebelumnya: "))+'</b>'+esc(prev.goal)+'</div>':"")+
      '<div class="sx-rise"><span class="eyebrow">'+esc((u&&u.label?u.label+" · ":"")+lnum+" · "+(L.level||""))+'</span><h1 class="sx-theme">'+esc(theme)+'</h1>'+
      (L.kind==="jalan"?'<div class="sx-ep"><span class="sx-tag">'+esc(pTxt("Épisode ","Episode ","Episode ")+L.num)+'</span><span><b>'+pTxt("« ","“","“")+esc(L.title)+pTxt(" »","”","”")+'</b> '+esc(L.goal||"")+'</span></div>':
       L.story?'<div class="sx-ep"><span class="sx-tag">'+esc(pTxt("L'histoire","The story","Cerita"))+'</span><span><b>'+hf(L.story.t)+'</b> '+hf(L.story.sit||"")+'</span></div>':(ped?'<p class="muted">'+esc(pLoc(ped.goal))+'</p>':""))+'</div>'+
      '<div class="sx-plan">'+N.map((n,s)=>{const qs=R.filter(y=>y.s===s&&y.k==="q").length,ok=R.filter(y=>y.s===s&&y.k==="q"&&sxOk(st,y)).length;
        return '<div class="sx-pl"><span class="sx-dot'+(qs&&ok===qs?" ok":s===0?" on":"")+'">'+(qs&&ok===qs?"✓":s+1)+'</span><div><b>'+esc(n)+'</b><small>'+esc(R.filter(y=>y.s===s&&y.k!=="end").length+" "+pTxt("écrans","screens","layar")+(qs?" · "+qs+" "+pTxt("questions","questions","soal"):""))+'</small></div><span class="small muted">≈ '+mins(s)+' min</span></div>';}).join("")+'</div>'+
      (L.cando&&L.cando.length?'<div class="sx-can"><b>'+esc(pTxt("À la fin, tu sauras :","By the end, you can:","Di akhir, kamu bisa:"))+'</b><ul>'+L.cando.map(c=>'<li>'+hf(c)+'</li>').join("")+'</ul></div>':"");
    mainLabel=sxPending(st,R).length<R.filter(y=>y.k==="q").length&&!st.done?pTxt("Reprendre","Resume","Lanjutkan"):pTxt("Commencer la séance 1","Start session 1","Mulai sesi 1");
    if(mainLabel!==pTxt("Commencer la séance 1","Start session 1","Mulai sesi 1"))second='<button class="linkbtn" data-act="sxgo" data-i="1">'+esc(pTxt("Recommencer depuis le début","Start from the beginning","Mulai dari awal"))+'</button>';
    main='sxresume';
  }else if(sc.k==="dlg"){
    const d0=L.dialogues[0],hide=st.reveal.hideFr,noteAt={};(L.notes||[]).forEach((n,k)=>{if(n.l!=null)(noteAt[n.l]=noteAt[n.l]||[]).push(k);});
    const first=d0.lines[0]&&d0.lines[0][0];
    h+=(sc.a===0?unitVig(L.unit,"lhero sx-vig"):"")+'<p class="muted small">'+esc(sc.a===0?(d0.sit?d0.sit+" ":"")+pTxt("Écoute, puis touche les petits numéros pour ouvrir les notes.","Listen, then tap the small numbers to open the notes.","Dengarkan, lalu sentuh nomor kecil untuk membuka catatan."):pTxt("La suite du dialogue. Écoute-la, puis réponds aux questions.","The rest of the dialogue. Listen, then answer the questions.","Lanjutan dialog. Dengarkan, lalu jawab pertanyaannya."))+'</p>'+
      '<div class="sx-dlg" data-dlg="0">'+d0.lines.slice(sc.a,sc.b).map((l,j)=>{const li=sc.a+j;return sxLine(l[0],l[0]!==first,esc(l[2]),esc(l[3]),hide,noteAt[li],l[2],l[1]);}).join("")+'</div>'+
      (sc.all?(L.dialogues||[]).slice(1).map(d=>'<div class="sx-dlg">'+(d.title?'<h3>'+esc(d.title)+'</h3>':"")+(d.sit?'<p class="muted small">'+esc(d.sit)+'</p>':"")+d.lines.map(l=>sxLine(l[0],l[0]!==d.lines[0][0],esc(l[2]),esc(l[3]),hide,null,l[2],l[1])).join("")+'</div>').join(""):"")+
      (x.note>=0?sxNoteBox(L,x.note):"")+
      '<div class="row"><button class="btn sm primary" data-act="play" data-d="0">'+esc(t.play)+'</button><button class="btn sm'+(P.slow?" on":"")+'" data-act="slow">'+esc(t.slow(P.slow))+'</button><button class="btn sm'+(hide?" on":"")+'" data-act="reveal" data-k="hideFr">'+esc(hide?pTxt("Voir la traduction","Show translation","Tampilkan terjemahan"):pTxt("Cacher la traduction","Hide translation","Sembunyikan terjemahan"))+'</button></div>';
  }else if(sc.k==="story"){
    const S_=L.story,hide=st.reveal.hideEn;
    h+='<h2>'+hf(S_.t)+'</h2><p class="muted small">'+hf(S_.sit||"")+'</p><div class="sx-dlg">'+S_.lines.map(l=>{const me=l[0]==="@",fr=hf(l[1]);return sxLine(me?heroName():l[0],me,fr,l[2]?hf(l[2]):"",hide,null,fr.replace(/<[^>]+>/g,""));}).join("")+'</div>'+
      '<div class="row"><button class="btn sm'+(hide?" on":"")+'" data-act="reveal" data-k="hideEn">'+esc(hide?I("Show English","Tampilkan terjemahan"):I("Hide English","Sembunyikan terjemahan"))+'</button><button class="btn sm'+(P.slow?" on":"")+'" data-act="slow">'+esc(t.slow(P.slow))+'</button></div>';
  }else if(sc.k==="rule"){
    h+='<h2>'+esc(pTxt("La règle","The rule","Aturannya"))+'</h2><div class="sx-rule">'+pedRule(ped)+'</div>';
  }else if(sc.k==="note"){
    const n=L.notes[sc.n],last=sc.n===L.notes.length-1;
    h+='<div class="sx-card sx-rise"><div class="sx-nh"><span class="nn">'+(sc.n+1)+'</span><h2>'+esc(n.t)+'</h2></div><div class="rich">'+n.h+'</div></div>'+
      (last&&L.more&&L.more.length?'<details class="more"><summary>'+esc(pTxt("Pour aller plus loin","Going further","Lebih lanjut"))+'</summary>'+L.more.map(m=>'<div class="box note"><h3>'+esc(m.t)+'</h3><div class="rich">'+m.h+'</div></div>').join("")+'</details>':"");
  }else if(sc.k==="step"){
    const s_=L.steps[sc.j];
    h+='<span class="eyebrow">'+esc(I("Étape","Tahap")+" "+(sc.j+1)+" / "+L.steps.length)+'</span><h2>'+hf(s_.t)+'</h2><p class="muted small">'+hf(s_.en)+'</p><div class="sx-rise">'+(s_.rule?'<div class="grule">'+hf(s_.rule)+'</div>':"")+gTable(s_.table)+(s_.note?(Array.isArray(s_.note[0])?s_.note:[s_.note]).map(gNote).join(""):"")+'</div>';
  }else if(sc.k==="q"){
    const q=L[sc.sec][sc.i],a=st.ans[sc.sec+sc.i];
    const ex=/^x\d+$/.test(sc.sec)&&L.steps[+sc.sec.slice(1)].ex;
    h+='<h2>'+esc(sxQTitle(sc.sec))+'</h2>'+(x.re?'<span class="sx-chip">'+esc(pTxt("Deuxième chance","Second chance","Kesempatan kedua"))+'</span>':"")+(ex?'<p class="small muted">'+hf(ex[1])+'</p>':"")+
      '<div class="sx-q">'+qBlock(sc.sec,sc.i,true)+'</div>';
    if(a&&a.ok){if(!st.sheet)main="sxnext";else fbx='<div class="sheet ok pop sx-fb" role="status"><div class="sheet-in"><div><b>'+(a.t.length?"":"✓ ")+esc(t.okShort)+'</b> <span>'+esc(q[3]||"")+'</span>'+(kbxOn(q)&&a.acc?'<br><span>'+KBX.accentNote(q,a,kbxT())+'</span>':"")+'</div><button class="btn primary" data-act="sxnext" id="sheetgo">'+esc(pTxt("Continuer","Continue","Lanjut"))+' →</button></div></div>';}
    else{main="";second='<button class="linkbtn" data-act="sxnext">'+esc(pTxt("Passer, je la reprendrai en fin de séance","Skip, I'll come back to it at the end","Lewati, nanti diulang di akhir sesi"))+'</button>';}
  }else if(sc.k==="words"){
    h+='<h2>'+esc(pTxt("Les mots de la leçon","The lesson's words","Kosakata pelajaran"))+'</h2><p class="muted small">'+esc(pTxt("Touche une carte pour l'entendre et la retourner.","Tap a card to hear it and flip it.","Sentuh kartu untuk mendengar dan membaliknya."))+' ('+x.fl.length+' / '+L.words.length+')</p><div class="sx-words">'+
      L.words.map((w,k)=>{const f=x.fl.includes(k);return '<button class="sx-wc'+(f?" on":"")+'" data-act="sxflip" data-i="'+k+'"><span class="sx-ic" aria-hidden="true">'+esc(w[0]||"")+'</span><span><b>'+esc(w[1])+'</b><small>'+(f?esc(w[2])+(w[3]?' · '+esc(w[3]):""):"&nbsp;")+'</small></span></button>';}).join("")+'</div>';
  }else if(sc.k==="pron"){
    h+='<h2>'+esc(t.pron||pTxt("Prononciation","Pronunciation","Pelafalan"))+'</h2><div class="sx-card rich">'+L.pron.html+'</div><p class="muted small">'+esc(pTxt("Écoute, puis répète à voix haute.","Listen, then repeat out loud.","Dengarkan, lalu ulangi dengan suara keras."))+'</p><div class="sx-say">'+L.pron.say.map(s=>'<button class="sx-sb" data-act="say" data-t="'+esc(s)+'">'+ik("spk")+'<b>'+esc(s)+'</b></button>').join("")+'</div>';
  }else if(sc.k==="ex1"){
    h+='<h2>'+esc(pTxt("Traduis dans ta tête","Translate in your head","Terjemahkan dalam hati"))+'</h2><p class="muted small">'+esc(pTxt("Puis touche la phrase pour vérifier.","Then tap the sentence to check.","Lalu sentuh kalimat untuk memeriksa."))+'</p><div class="stack">'+
      L.ex1.map((e_,k)=>{const o=st.reveal["x"+k];return '<button class="phr sx-ph" data-act="reveal" data-k="x'+k+'"><div><div class="tl">'+esc(e_[0])+'</div><div class="tr'+(o?"":" blur")+'">'+esc(o?e_[1]:"· · ·")+'</div></div></button>';}).join("")+'</div>';
  }else if(sc.k==="cult"){
    const ct=Array.isArray(L.culture)?{title:L.culture[0],text:L.culture[1]}:L.culture;
    h+='<div class="sx-cult sx-rise"><span class="eyebrow">'+esc(pTxt("Culture","Culture","Budaya"))+'</span><h2>'+hf(ct.title)+'</h2><p>'+hf(ct.text)+'</p></div>';
  }else if(sc.k==="mission"){
    h+=pedMission(ped.mission);
  }else if(sc.k==="end"){
    const last=sc.s===2,pend=sxPending(st,R,last?null:sc.s),sQ=R.filter(y=>y.s===sc.s&&y.k==="q"),ft=sQ.filter(y=>{const a=st.ans[y.sec+y.i];return a&&a.ok&&!a.t.length;}).length;
    h+='<div class="sx-sun" aria-hidden="true"><svg viewBox="0 0 350 110"><rect width="350" height="110" fill="#FDE9D7"/><circle cx="175" cy="92" r="40" fill="#F5A86B"/><path d="M0 92 L60 64 L95 78 L150 36 L205 78 L250 60 L350 88 L350 110 L0 110 Z" fill="#F2C7A5"/><rect y="96" width="350" height="14" fill="#EFD9C2"/></svg></div>';
    if(pend.length){
      h+='<h1 class="sx-theme">'+esc(pTxt("Encore ","Still ","Masih ")+pend.length+" "+pTxt(pend.length>1?"questions à reprendre":"question à reprendre",pend.length>1?"questions to finish":"question to finish","soal lagi"))+'</h1><p class="muted">'+esc(pTxt("Les questions passées reviennent maintenant. Il faut toutes les réussir pour valider la leçon.","Skipped questions come back now. Get them all right to complete the lesson.","Soal yang dilewati muncul lagi. Semua harus benar untuk menyelesaikan pelajaran."))+'</p>';
      main="sxre";mainLabel=pTxt("Reprendre ","Go back to ","Ulangi ")+pend.length+" "+pTxt("question"+(pend.length>1?"s":""),"question"+(pend.length>1?"s":""),"soal");
      if(!last)second='<button class="linkbtn" data-act="sxnext">'+esc(pTxt("Continuer quand même","Continue anyway","Lanjutkan saja"))+'</button>';
    }else if(!last){
      h+='<h1 class="sx-theme">'+esc(pTxt("Séance ","Session ","Sesi ")+(sc.s+1)+" "+pTxt("terminée !","complete!","selesai!"))+'</h1>'+
        (sQ.length?'<div class="tiles sum"><div class="tile"><b>'+ft+' / '+sQ.length+'</b><span>'+esc(pTxt("du premier coup","right first time","benar pertama kali"))+'</span></div><div class="tile"><b>⭐ '+P.xp+'</b><span>XP</span></div></div>':"")+
        '<div class="sx-next"><b>'+esc(pTxt("Séance suivante : ","Next session: ","Sesi berikutnya: ")+N[sc.s+1])+'</b><span>≈ '+mins(sc.s+1)+' min</span></div>';
      main="sxnext";mainLabel=pTxt("Séance ","Session ","Sesi ")+(sc.s+2)+" · "+N[sc.s+1];
      second='<button class="linkbtn" data-act="tab" data-v="path">'+esc(pTxt("Faire une pause, je reprendrai ici","Take a break, I'll pick up here","Istirahat, nanti lanjut dari sini"))+'</button>';
    }else{
      const jp=L.kind==="jalan"?jalanPending(id):null,gFail=L.kind==="gram"&&allDone(id,"bilan")&&!gPass(id);
      if(!st.done&&(jp==="retry"||gFail)){
        h+='<h1 class="sx-theme">'+esc(pTxt("Presque !","Almost!","Hampir!"))+'</h1><p>'+esc(gFail?pTxt("Il faut ","You need ","Perlu ")+gNeed(L)+" "+pTxt("bonnes réponses du premier coup au bilan. Relis les étapes, puis refais-le.","right first time in the final check. Review the steps, then try again.","jawaban benar pada percobaan pertama. Baca ulang, lalu ulangi."):jalanLabel("retry"))+'</p>';
        main="sxretry";mainLabel=pTxt("Refaire le quiz","Retake the quiz","Ulangi kuis");
      }else if(!st.done){
        h+='<h1 class="sx-theme">'+esc(pTxt("Dernière étape","Last step","Langkah terakhir"))+'</h1><p class="muted">'+esc(pTxt("Toutes les questions sont réussies. Valide la leçon pour gagner tes XP et envoyer les mots dans Réviser.","All questions are done. Complete the lesson to earn XP and send the words to Review.","Semua soal selesai. Selesaikan pelajaran untuk mendapat XP dan mengirim kata ke Ulang."))+'</p>';
        main="sxfinish";mainLabel=pTxt("Valider la leçon","Complete the lesson","Selesaikan pelajaran");
      }else{
        const sc_=lessonScore(id),inRev=(L.words||[]).filter((_,k)=>P.srs[id+"#"+k]).length;
        h+='<h1 class="sx-theme">'+esc(lnum+" "+pTxt("terminée !","complete!","selesai!"))+'</h1>'+
          '<div class="tiles sum"><div class="tile"><b>'+(sc_?sc_.ft+" / "+sc_.n:"✓")+'</b><span>'+esc(pTxt("du premier coup","right first time","benar pertama kali"))+'</span></div><div class="tile"><b>+'+(st.xpg||0)+'</b><span>XP</span></div><div class="tile"><b>'+inRev+'</b><span>'+esc(pTxt("mots dans Réviser","words in Review","kata di Ulang"))+'</span></div></div>'+
          (L.cando&&L.cando.length?'<div class="sx-can"><b>'+esc(pTxt("Tu sais maintenant :","You can now:","Sekarang kamu bisa:"))+'</b><ul class="ok">'+L.cando.map(c=>'<li>'+hf(c)+'</li>').join("")+'</ul></div>':"")+
          (nx&&LESSONS[nx.id]?'<div class="sx-next"><b>'+esc(pTxt("À suivre · ","Up next · ","Berikutnya · ")+itemTitle(nx.id))+'</b>'+(LESSONS[nx.id].goal?'<span>'+esc(LESSONS[nx.id].goal)+'</span>':"")+'</div>':"");
        main=nx?"open":"";mainLabel=pTxt("Leçon suivante","Next lesson","Pelajaran berikutnya");
        second='<button class="linkbtn" data-act="tab" data-v="path">'+esc(pTxt("Retour au parcours","Back to course path","Kembali ke jalur belajar"))+'</button>';
        if(!nx){main="tab";}
      }
    }
  }
  if(!main&&sc.k!=="q")main="sxnext";
  if(main==="sxnext"&&sc.k!=="end")mainLabel=pTxt("Continuer","Continue","Lanjut");
  const showMain=main&&!(sc.k==="q"&&st.sheet);
  h+='</div><div class="sx-foot">'+(showMain?'<button class="btn primary sx-main" data-act="'+main+'"'+(main==="open"&&nx?' data-id="'+nx.id+'"':main==="tab"?' data-v="path"':"")+'>'+esc(mainLabel)+'</button>':"")+second+
    '<button class="linkbtn small muted sx-classic" data-act="sxoff">'+esc(pTxt("Vue classique","Classic view","Tampilan klasik"))+'</button></div></div>';
  $("#app").innerHTML=h+fbx;
}

function learnBox(){const lv="A1",G=C.goals&&C.goals[lv];if(!G)return "";
  const ls_=C.lessonIds.map(i=>LESSONS[i]).filter(l=>l&&l.kind==="gram"&&l.level===lv),c=k=>ls_.filter(l=>l.type===k).length,mn=ls_.reduce((a,l)=>a+(l.min||0),0);
  return '<section class="learnbox"><span class="eyebrow">Ce que tu vas apprendre</span><h2>'+esc(G.tL?pTxt(G.tL[0],G.tL[1],G.tL[2]):G.t)+'</h2><p class="small muted">'+c("g")+' leçons de grammaire · '+c("v")+' de vocabulaire · '+c("m")+' missions · ≈ '+Math.round(mn/60)+' h</p>'+
    '<p class="small"><b>À la fin du niveau, je saurai :</b></p><ul class="cando">'+G.goals.map(g=>'<li>'+ik("check")+'<span>'+esc(g[UIL==="fr"?0:UIL==="id"&&g[2]?2:1])+'</span></li>').join("")+'</ul>'+
    '<p class="small muted">Chaque leçon : la règle expliquée simplement, un tableau, des exercices corrigés, une histoire, puis un bilan. Les fiches restent dans le Mémo.</p></section>';}
/* ---------- Mémo : engine/memo.js (écran), courses/<langue>/memo.js (rangement par thème) ---------- */
function memoView(){return window.KBMEMO.view();}

/* =====================================================================
   14 bis. Jalan Bahasa : leçon courte façon Assimil (dialogue, notes, exercices, défi)
   Phase d'imprégnation jusqu'à la leçon 49, puis deuxième vague : la leçon N reprend la leçon N-49 en version active.
   ===================================================================== */
const JSTEPS=[["💬","Dialog"],["📝","Catatan"],["✏️","Latihan"],["💪","Tantangan"],["🏁","Selesai"]],JSTEPSF=[["🎯","Goals"],["🧠","Rule"],["💬","Dialogue"],["✏️","Practice"],["💪","Challenge"],["🏁","Done"]],JWAVE=50;
const JSTEPSL=[["💬","Dialogue"],["📝","Notes"],["✏️","Pratique"],["💪","Défi"],["🏁","Bilan"]],JSTEPSE=[["💬","Dialogue"],["📝","Notes"],["✏️","Practice"],["💪","Challenge"],["🏁","Summary"]];
/* étapes d'une leçon Jalan : dans la langue de l'interface */
function jSteps(){return C&&C.code==="fr"?(UIL==="fr"?[["🎯","Objectifs"],["🧠","Règle"],["💬","Dialogue"],["✏️","Pratique"],["💪","Défi"],["🏁","Bilan"]]:JSTEPSF):UIL==="id"?JSTEPS:UIL==="en"?JSTEPSE:JSTEPSL;}
/* Les étapes restent libres à consulter. Seule la validation exige les questions de
   compréhension et le quiz ; le défi de production reste facultatif. Ne jamais retirer
   une validation déjà enregistrée, notamment lors d'une révision de la leçon. */
function jalanPending(id){
  if(ls(id).done)return null;
  const L=LESSONS[id],sec=["comp",...(L.pact&&L.pact.length?["pact"]:[]),"quiz"].find(sec=>!allDone(id,sec));
  if(sec)return sec;
  /* Révision de fin d'unité = bilan : 70 % du premier coup pour valider l'unité (et obtenir le tampon). */
  if(L.review&&(L.quiz||[]).length&&firstTry(id,"quiz")<Math.ceil(0.7*L.quiz.length))return "retry";
  return null;
}
function jalanLabel(key){
  const words={
    resume:["Reprendre les exercices","Continue the exercises","Lanjutkan latihan"],
    pending:["Bilan à compléter","Review to complete","Evaluasi belum selesai"],
    ready:["Bilan de la leçon","Lesson summary","Ringkasan pelajaran"],
    retry:["Il faut 70 % de bonnes réponses du premier coup à cette révision pour valider l'unité. Refais les exercices.","This unit review needs 70% right on the first try to complete the unit. Try the exercises again.","Revisi unit ini perlu 70% jawaban benar pada percobaan pertama. Ulangi latihannya."],
    help:["Réponds aux questions de compréhension et d'entraînement pour terminer la leçon. Le défi reste facultatif.","Answer the comprehension and practice questions to finish the lesson. The challenge is optional.","Jawab pertanyaan pemahaman dan latihan untuk menyelesaikan pelajaran. Tantangan bersifat opsional."]
  };
  return words[key][UIL==="en"?1:UIL==="id"?2:0];
}
function jalanResume(id){
  let sec=jalanPending(id);if(!sec)return false;
  const st=ls(id),L=LESSONS[id],fr=C.code==="fr";
  if(sec==="retry"){toast(jalanLabel("retry"));(L.quiz||[]).forEach((_,k)=>{delete st.ans["quiz"+k];});sec="quiz";}
  st.qi=st.qi||{};st.qi[sec]=L[sec].findIndex((_,i)=>!(st.ans[sec+i]&&st.ans[sec+i].ok));
  st.step=sec==="comp"?(fr?2:0):(fr?3:2);st.sheet=null;
  save();render();const flow=document.getElementById("qf-"+sec);
  if(flow)flow.scrollIntoView({block:"start"});return true;
}
function jById(n){return Object.keys(LESSONS).map(k=>LESSONS[k]).find(x=>x.kind==="jalan"&&x.num===n)||null;}
function jalan(){
  const id=ROUTE.id,L=LESSONS[id],st=ls(id),active=L.num>=JWAVE,F=C.code==="fr",E=F||UIL==="en",T2=(a,b)=>F?b:a;
  if(!st.seen.includes(st.step))st.seen.push(st.step);
  let b="";
  /* Français : ordre d'un manuel. 0 objectifs + mots, 1 règle, 2 dialogue, 3 exercices, 4 défi, 5 bilan. */
  const S=F?[-1,1,0,2,3,4][st.step]:st.step,hd=hero(L.review?"🔁":String(dnum(L)),(L.review?T2("Ulangan · Révision","Révision · Review"):T2("Pelajaran ","Leçon ")+dnum(L))+" · "+L.level,esc(L.title)+" "+L.emoji);
  if(S===-1){
    b=unitVig(L.unit,"lhero")+hd+(L.goal?'<p class="muted">'+esc(L.goal)+'</p>':"")+'<!--goal-->'+
      (L.cando&&L.cando.length?'<div class="box blue"><h3>🎯 '+(L.review?'In this review':'In this lesson, you will learn to')+'</h3><ul class="clean">'+L.cando.map(c=>'<li>'+esc(c)+'</li>').join("")+'</ul></div>':"")+
      '<h2>🧺 '+(L.review?'Words to remember':'The words you need')+'</h2><p class="muted small">Tap a word to hear it. Say it out loud. They also go into your reviews.</p><div class="grid">'+
      (L.words||[]).map(w=>'<button class="cell" data-act="say" data-t="'+esc(w[1])+'"><b>'+esc(w[1])+'</b><span>'+esc(w[2])+'</span>'+(w[3]?'<span class="small muted">'+esc(w[3])+'</span>':"")+'</button>').join("")+'</div>'+
      '<p class="small muted">Next: the rule of the day, then a dialogue where you will see it in action.</p>';
  }else if(S===0){
    const hideFr=st.reveal.hideFr,noteAt={};(L.notes||[]).forEach((n,k)=>{if(n.l!=null)(noteAt[n.l]=noteAt[n.l]||[]).push(k+1);});
    b=(F?'<span class="eyebrow">💬 Dialogue</span><p class="muted small">Now listen to the rule in action. The small numbers point to the rules you just read.</p>':unitVig(L.unit,"lhero")+hd)+
      (!F&&L.goal?'<p class="muted">'+esc(L.goal)+'</p>':"")+(F?"":'<!--goal-->')+
      '<div class="row"><button class="btn sm primary" data-act="play" data-d="0">'+esc(t.play)+'</button><button class="btn sm '+(P.slow?"on":"")+'" data-act="slow">'+esc(t.slow(P.slow))+'</button><button class="btn sm '+(hideFr?"on":"")+'" data-act="reveal" data-k="hideFr">'+(hideFr?T2("👀 Afficher le français","👀 Show the English"):T2("🙈 Cacher le français","🙈 Hide the English"))+'</button></div>'+
      L.dialogues.map((d,di)=>'<div class="dlg" data-dlg="'+di+'">'+(d.title?'<h3>'+d.ico+' '+esc(d.title)+'</h3>':"")+(d.sit?'<p class="muted small">'+esc(d.sit)+'</p>':"")+
        d.lines.map((l,li)=>'<div class="line"><div><span class="who '+esc(l[1])+'">'+esc(l[0])+'</span><div class="tl">'+esc(l[2])+(di===0&&noteAt[li]?' <sup class="muted">'+noteAt[li].join(",")+'</sup>':"")+'</div><div class="tr'+(hideFr?" blur":"")+'">'+esc(l[3])+'</div></div><button class="say" data-act="say" data-t="'+esc(l[2])+'" data-w="'+esc(l[1])+'" aria-label="'+esc(t.hear)+'">🔊</button></div>').join("")+'</div>').join("")+
      (L.comp&&L.comp.length?'<div class="comp"><h2>'+T2("Paham? · As-tu compris ?","Compris ? · Did you get it?")+'</h2><p class="muted small">'+T2("Quelques questions sur le dialogue, sans regarder la traduction si tu peux.","A few questions on the dialogue. Try not to look at the translation.")+'</p>'+qFlow("comp")+'</div>':"")+
      (L.pron?'<div class="box green"><h3>'+esc(t.pron)+'</h3><div class="rich">'+L.pron.html+'</div><div class="row">'+L.pron.say.map(s=>sayBtn(s)).join("")+'</div></div>':"")+
      (F&&L.culture?'<div class="box green"><h3>'+t.cultIco+' '+esc(L.culture.title)+'</h3><p>'+esc(L.culture.text)+'</p></div>':"")+
      '<p class="small muted">'+T2("Méthode : écoute le dialogue deux fois, lis-le avec la traduction, puis répète chaque phrase à voix haute.","Method: listen to the dialogue twice, read it with the translation, then repeat each sentence out loud.")+'</p>';
  }else if(S===1){
    b='<span class="eyebrow">'+T2("📝 Catatan · Notes","🧠 The rule")+'</span><h2>'+(L.review?T2("Ce qu'il faut retenir","What to remember"):T2("Comprendre le dialogue","Learn it before the dialogue"))+'</h2>'+(F&&!L.review?'<p class="muted small">Read each point, say the examples out loud. You will meet all of them in the dialogue.</p>':"")+
      (L.notes||[]).map((n,k)=>'<div class="box note'+(n.c?" yellow":"")+'"><h3><span class="nn">'+(k+1)+'</span>'+esc(n.t)+'</h3><div class="rich">'+n.h+'</div></div>').join("")+
      (L.more&&L.more.length?'<details class="more"><summary>'+T2("Pour aller plus loin · ","Going further · ")+L.more.length+' note'+(L.more.length>1?"s":"")+'</summary>'+L.more.map(n=>'<div class="box note"><h3>'+esc(n.t)+'</h3><div class="rich">'+n.h+'</div></div>').join("")+'</details>':"")+
      (F?"":'<h3>'+T2("🧺 Kosakata · Les mots de la leçon","🧺 Vocabulaire · The words of the lesson")+'</h3><p class="muted small">'+(E?'Tap to listen.':esc(t.tapListen))+(E?' They go into your reviews.':' Ils partent dans tes révisions.')+'</p><div class="grid">'+
      (L.words||[]).map(w=>'<button class="cell" data-act="say" data-t="'+esc(w[1])+'"><b>'+esc(w[1])+'</b><span>'+esc(w[2])+'</span></button>').join("")+'</div>')+
      (!F&&L.culture?'<div class="box green"><h3>'+t.cultIco+' '+esc(L.culture.title)+'</h3><p>'+esc(L.culture.text)+'</p></div>':"");
  }else if(S===2){
    const ex=L.ex1||[];
    b=(window.KBPED.lessons[id]?'<details class="kbped-reference"><summary>'+esc(pTxt("Traductions pour approfondir","Extra translation practice","Latihan terjemahan tambahan"))+'</summary>':'')+'<span class="eyebrow">'+T2("✏️ Latihan · Exercices","✏️ Exercices · Practice")+'</span><h2>'+T2("Exercice 1 · Terjemahkan","Exercise 1 · Traduire")+'</h2><p class="muted">'+(active?T2("Traduis en indonésien, à voix haute ou par écrit, puis touche la phrase pour voir la réponse.","Translate into French, out loud or in writing, then tap the sentence to see the answer."):T2("Traduis chaque phrase dans ta tête, puis touche-la pour vérifier.","Translate each sentence in your head, then tap it to check."))+'</p><div class="stack">'+
      ex.map((x,k)=>{const o=st.reveal["x"+k],q=active?x[1]:x[0],a=active?x[0]:x[1];
        return '<button class="phr" data-act="reveal" data-k="x'+k+'" style="text-align:left"><div><div class="tl">'+(k+1)+'. '+esc(q)+'</div><div class="tr'+(o?"":" blur")+'">'+esc(o?a:"· · ·")+'</div></div></button>';}).join("")+'</div>'+(window.KBPED.lessons[id]?'</details>':'')+
      '<h2>'+T2("Exercice 2 · Lengkapi","Exercise 2 · Compléter")+'</h2><p class="muted">'+T2("Choisis le mot qui complète la phrase.","Choose the word that completes the sentence.")+'</p>'+qFlow("quiz");
  }else if(S===3){
    let w=active&&!L.review?jById(L.num-JWAVE+1):null;
    if(w&&(w.stub||!w.dialogues)){const wi=w.id;ensureLesson(wi).then(()=>{if(ROUTE.v==="lesson"&&LESSONS[wi]&&!LESSONS[wi].stub)render();}).catch(()=>{});w=null;}
    b='<span class="eyebrow">'+T2("💪 Tantangan · Défi","💪 Défi · Challenge")+'</span>'+challenge(id)+
      (w?'<div class="box blue"><h3>'+T2("🌊 Gelombang kedua · Deuxième vague","🌊 Deuxième vague · Second wave")+'</h3><p class="small">'+(E?'Go back over lesson '+w.num+' in active mode: read the English, say the sentence in '+(F?'French':'Indonesian')+', then tap to check.':'Reprends la leçon '+w.num+' en version active : lis le français, dis la phrase en indonésien, puis touche pour vérifier.')+'</p><div class="stack">'+
        w.dialogues[0].lines.map((l,k)=>{const o=st.reveal["w"+k];return '<button class="phr" data-act="reveal" data-k="w'+k+'" style="text-align:left"><div><div class="tr">'+esc(l[3])+'</div><div class="tl'+(o?"":" blur")+'">'+esc(o?l[2]:"· · ·")+'</div></div></button>';}).join("")+
        '</div><div class="row"><button class="btn sm" data-act="open" data-id="'+w.id+'">'+(E?'Open lesson ':'Ouvrir la leçon ')+w.num+' →</button></div></div>':
       !active&&!L.review?'<div class="box"><p class="small muted">'+(E?'🌊 From lesson '+JWAVE+', the second wave starts: each day you\'ll also go back over an earlier lesson, translating from English into '+(F?'French':'Indonesian')+'.':'🌊 À partir de la leçon '+JWAVE+', la deuxième vague commence : chaque jour, tu reprendras aussi une ancienne leçon en traduisant du français vers l\'indonésien.')+'</p></div>':"");
  }else{
    const sc=firstTry(id,"quiz"),n=(L.quiz||[]).length,nx=nextAfter(id),inRev=(L.words||[]).filter((_,k)=>P.srs[id+"#"+k]).length;
    const pending=jalanPending(id),done=st.done,status=done?(L.review?T2("Ulangan selesai!","Révision terminée !"):T2("Pelajaran "+dnum(L)+" selesai!","Leçon "+dnum(L)+" terminée !")):jalanLabel(pending?"pending":"ready");
    b='<span class="eyebrow">'+esc(done?t.endEb:jalanLabel("ready"))+'</span><div class="badge"><span class="medal">'+(done?(n&&sc===n?"🥇":sc>=n-1?"🥈":"🥉"):"○")+'</span><div><h2>'+esc(status)+'</h2><p class="muted">'+sc+' / '+n+' '+esc(t.rightFirst)+'</p></div></div>'+
      (pending?'<div class="box yellow"><p>'+esc(jalanLabel(pending==="retry"?"retry":"help"))+'</p></div>':"")+
      '<div class="tiles sum"><div class="tile"><b>+'+(st.xpg||0)+'</b><span>'+esc(t.sumXp)+'</span></div><div class="tile"><b>'+Math.max(1,Math.round((st.sec||0)/60))+' '+t.min+'</b><span>'+esc(t.sumTime)+'</span></div><div class="tile"><b>'+inRev+'</b><span>'+esc(t.sumWords)+'</span></div></div>'+
      (L.cando?'<h3>'+esc(t.cando)+'</h3><div class="stack">'+L.cando.map((c,i)=>'<button class="check'+(st.cando.includes(i)?" on":"")+'" data-act="cando" data-i="'+i+'"><span class="tick">'+(st.cando.includes(i)?"✓":"")+'</span>'+esc(c)+'</button>').join("")+'</div>':"")+
      (PLAT()?(k_=>k_?'<h3>'+T2("Découvre la région de cette leçon","Discover this lesson's region")+'</h3>'+provCard(k_):"")(Object.keys(PROV).find(k=>(PROV[k].units||[]).includes(L.unit))):"")+
      '<div class="box yellow"><p class="small">'+T2("Assimil conseille une leçon par jour, pas plus : la régularité compte plus que la quantité. Demain, réécoute ce dialogue une fois avant d\'attaquer le suivant.","One lesson a day is enough: regularity matters more than quantity. Tomorrow, listen to this dialogue once more before you start the next one.")+'</p></div>'+
      '<div class="row">'+(nx&&!pending?'<button class="btn primary sm" data-act="finishto" data-id="'+nx.id+'">'+esc((UIL==="en"?"Next: ":t.nextItem)+itemTitle(nx.id))+' →</button>':"")+'<button class="btn sm" data-act="redo">'+esc(t.redo)+'</button></div>';
  }
  frame(jSteps(),st,b);
}

/* =====================================================================
   15. Mini-test d'unité en 3 parties (parcours français)
   ===================================================================== */
const TSTEPS=[["🎧","Listening"],["📖","Reading"],["🧠","Language"],["🏅","Result"]],EPASS=12;
function tAll(L){return [].concat(L.listen.map((q,i)=>["listen",i,q]),L.readT.map((q,i)=>["readT",i,q]),L.lang.map((q,i)=>["lang",i,q]));}
function tQ(sec,i){
  const id=ROUTE.id,L=LESSONS[id],st=ls(id),q=L[sec][i],k_=sec+i,a=st.ans[k_],res=st.submitted;
  const order=q[1].length>2?perm(q[1].length,id+k_):q[1].map((_,k)=>k);
  const opts=order.map(k=>{let c="opt";if(res){if(k===q[2])c+=" right";else if(k===a)c+=" wrong";}else if(k===a)c+=" chosen";
    return '<button class="'+c+'" data-act="eans" data-sec="'+sec+'" data-i="'+i+'" data-k="'+k+'"'+(res?" disabled":"")+'>'+esc(q[1][k])+'</button>';}).join("");
  const play=sec==="listen"?'<div class="row"><button class="btn sm primary" data-act="say" data-t="'+esc(q[5])+'">▶ Écouter</button><span class="muted small">Listen as many times as you need.</span></div>':"";
  return '<div class="q"><div class="qt">'+(i+1)+'. '+esc(q[0])+'</div>'+play+'<div class="opts">'+opts+'</div></div>';
}
function exam(){
  const id=ROUTE.id,L=LESSONS[id],st=ls(id);
  if(!st.seen.includes(st.step))st.seen.push(st.step);
  const all=tAll(L),answered=all.filter(x=>st.ans[x[0]+x[1]]!=null).length;
  let b="";
  if(st.step===0)b=hero(L.unit,"Assessment",esc(L.short))+'<div class="box blue"><p><b>20 questions, 20 points.</b> You need <b>'+EPASS+' / 20</b> to validate the unit. One answer per question: you can change it until you see your result. No time limit, no stress 🙂</p></div>'+
    '<div class="row"><button class="btn sm '+(P.slow?"on":"")+'" data-act="slow">'+esc(t.slow(P.slow))+'</button></div>'+
    '<h3>🎧 Part 1 · Listening (5 points)</h3><p class="muted small">Press ▶ Écouter (= Listen), then choose the answer. No text to read here!</p><div>'+L.listen.map((_,i)=>tQ("listen",i)).join("")+'</div>';
  else if(st.step===1){const r=L.read;b='<span class="eyebrow">📖 Part 2 · Reading (5 points)</span><h2>A message from '+esc(r.from)+'</h2>'+
    '<div class="phone"><div class="bubble"><div class="from">'+esc(r.from)+'</div>'+esc(r.text)+'</div></div><p class="muted small">💡 '+esc(r.gloss)+'</p><div>'+L.readT.map((_,i)=>tQ("readT",i)).join("")+'</div>';}
  else if(st.step===2)b='<span class="eyebrow">🧠 Part 3 · Language (10 points)</span><h2>Grammar and words</h2><div>'+L.lang.map((_,i)=>tQ("lang",i)).join("")+'</div>';
  else if(!st.submitted){
    b='<span class="eyebrow">🏅 Result</span><h2>Ready?</h2><p>You answered <b>'+answered+' / 20</b> questions.</p>'+
      (answered<20?'<div class="box yellow"><p>⚠️ '+(20-answered)+' question(s) without an answer will count as wrong. Use the tabs at the top to go back.</p></div>':'<div class="box green"><p>✅ All questions answered. Good luck!</p></div>')+
      '<div class="row"><button class="btn primary" data-act="esubmit">See my result</button></div>';
  }else{
    const sc=sec=>L[sec].filter((q,i)=>st.ans[sec+i]===q[2]).length;
    const tot=sc("listen")+sc("readT")+sc("lang"),pass=tot>=EPASS,wrong=all.filter(x=>st.ans[x[0]+x[1]]!==x[2][2]);
    const rev=[...new Set(wrong.map(x=>x[2][4]))].filter(x=>LESSONS[x]).sort(),nx=nextAfter(id);
    b='<span class="eyebrow">🏅 Result</span><div class="big">'+tot+' / 20</div>'+
      '<div class="stamp '+(pass?"ok":"ko")+' pop">'+(pass?"Unit "+L.unit+" passed ✓":"Not passed yet")+'</div>'+
      '<p class="center">'+(tot===20?"🏆 Parfait ! A flawless score.":pass?"👏 Bravo ! You can move on to the next unit.":"💪 Almost! Review the lessons below and try again. You need "+EPASS+" / 20.")+'</p>'+
      '<div class="secs"><div class="sec"><b>'+sc("listen")+'/5</b>🎧 Listening</div><div class="sec"><b>'+sc("readT")+'/5</b>📖 Reading</div><div class="sec"><b>'+sc("lang")+'/10</b>🧠 Language</div></div>'+
      (rev.length?'<div class="box yellow"><h3>📚 To review</h3><div class="row">'+rev.map(x=>'<button class="btn sm" data-act="open" data-id="'+x+'">'+LESSONS[x].emoji+' '+x+' · '+esc(LESSONS[x].title)+'</button>').join("")+'</div></div>':"")+
      (wrong.length?'<h3>❌ Your mistakes</h3><p class="muted small">They are also in your mistake notebook (🔁 Review).</p><div class="stack">'+wrong.map(x=>{const q=x[2],a=st.ans[x[0]+x[1]];return '<div class="mist"><b>'+esc(q[0])+'</b>'+(x[0]==="listen"?'<span class="muted small">🎧 « '+esc(q[5])+' »</span>':"")+'<span>Your answer: '+(a==null?"—":esc(q[1][a]))+' · Right answer: <b>'+esc(q[1][q[2]])+'</b></span><span class="muted small">'+esc(q[3])+'</span></div>';}).join("")+'</div>':"")+
      '<div class="row">'+(pass&&nx?'<button class="btn primary sm" data-act="open" data-id="'+nx.id+'">Next: '+esc(itemTitle(nx.id))+' →</button>':"")+'<button class="btn sm" data-act="redo">↺ Take the test again</button></div>'+
      (st.best!=null?'<p class="muted small">Best score: '+st.best+' / 20</p>':"");
  }
  frame(TSTEPS,st,b);
}

/* =====================================================================
   16. Tests du parcours indonésien : tes akhir, kuis kilat, ujian
   ===================================================================== */
const PASS=0.8;
function qref(r){return qResolve(r);}
function lessonRefs(n){const out=[];C.units.find(u=>u.n===n).items.filter(i=>i.type==="lesson").forEach(it=>["quiz","ruleQ"].forEach(s=>LESSONS[it.id][s].forEach((_,i)=>out.push("L|"+it.id+"|"+s+"|"+i))));return out;}
function testRefs(n){return (TESTS[n]||[]).map((_,i)=>"T|"+n+"|"+i);}
function pickN(arr,k,seed){return perm(arr.length,seed).slice(0,k).map(i=>arr[i]);}
function buildPick(key,seed){
  const m=key.split("-");
  if(m[0]==="test")return pickN(testRefs(+m[1]),99,seed);
  if(m[0]==="kilat"){const n=+m[1];const A=lessonRefs(n);let B=[];for(let u=1;u<n;u++)B=B.concat(lessonRefs(u),testRefs(u));
    const mix=B.length?pickN(A,4,seed+"a").concat(pickN(B,4,seed+"b")):pickN(A,8,seed);return pickN(mix,99,seed+"m");}
  const L=C.levels.find(l=>l.key===m[1]);let pool=[];L.units.forEach(u=>pool=pool.concat(testRefs(u)));return pickN(pool,20,seed);
}
function newRun(key){const tt=P.T[key];tt.seed=key+":"+Date.now();tt.pick=buildPick(key,tt.seed);tt.ans={};tt.sub=false;tt.counted=false;}
function tstate(key){let tt=P.T[key];if(!tt)tt=P.T[key]={best:null,tries:0,passed:false};if(!tt.pick||tt.pick.some(r=>!qref(r)))newRun(key);return tt;}
function bankTitle(key){const m=key.split("-");
  if(m[0]==="test"){const u=C.units.find(x=>x.n===+m[1]);return ["🧪","Tes akhir unit "+m[1],u.name+" · "+(TESTS[m[1]]||[]).length+" questions · objectif 80 %"];}
  if(m[0]==="kilat")return ["⚡","Kuis kilat",+m[1]===1?"Révision express de l'unité 1 · 8 questions":"Révision express, unités 1 à "+m[1]+" · 8 questions"];
  const L=C.levels.find(l=>l.key===m[1]);return ["🎓","Ujian akhir "+m[1].toUpperCase(),"Examen final du niveau · "+L.sub+" · 20 questions"];}
function lessonLabel(id){const L=LESSONS[id];return L?"Leçon "+(dnum(L)||id)+" · "+L.title:"";}
function bankView(){
  const key=ROUTE.id,kind=key.split("-")[0],tt=tstate(key),qs=tt.pick.map(qref),n=qs.length,immediate=kind==="kilat";
  const answered=Object.keys(tt.ans).length,right=qs.filter((x,i)=>tt.ans[i]===x.q[2]).length,finished=immediate?answered===n:tt.sub;
  const [ico,title,sub]=bankTitle(key);
  const intro=kind==="kilat"?"8 questions tirées de ce que tu as déjà vu, dont la moitié des unités précédentes pour ne rien oublier. Une seule réponse par question, la correction s'affiche tout de suite."
    :kind==="test"?"Toutes les notions de l'unité. Réponds à tout, puis touche <b>Periksa jawaban</b>. Objectif : <b>80 %</b> pour valider l'unité."
    :"20 questions tirées au hasard dans les tests du niveau. Objectif : <b>80 %</b>. Chaque essai donne une nouvelle série.";
  let h=hero(ico,sub,esc(title));
  if(!finished)h+='<div class="box blue"><p>'+intro+'</p>'+(tt.best!==null?'<p class="small muted">Meilleur score : '+tt.best+' / '+n+' · '+tt.tries+' essai'+(tt.tries>1?"s":"")+'</p>':"")+'</div>';
  const scoreBox=()=>{const pct=right/n,ok=pct>=PASS;
    const miss=[...new Set(qs.map((x,i)=>tt.ans[i]!==x.q[2]?x.lesson:null).filter(x=>x&&LESSONS[x]))];
    return '<div class="box '+(ok?"green":pct>=0.6?"yellow":"red")+' pop"><div class="score"><span class="big">'+right+'/'+n+'</span><div><h3>'+
      (kind==="kilat"?(pct===1?"Sempurna! 🏆":pct>=0.75?"Bagus! 👏":"Encore un effort 💪"):ok?"Lulus! Unité validée 🎉":pct>=0.6?"Hampir! Presque…":"Belum lulus")+'</h3><p class="small">'+Math.round(pct*100)+' %'+(kind!=="kilat"?" · objectif 80 %":"")+'</p></div></div>'+
      (miss.length?'<p class="small">À revoir (les questions ratées sont aussi dans ton carnet d\'erreurs) :</p><div class="row">'+miss.map(id=>'<button class="btn sm" data-act="open" data-id="'+id+'">↻ '+esc(lessonLabel(id))+'</button>').join("")+'</div>':'<p class="small">Aucune erreur. Tu peux passer à la suite.</p>')+
      '<div class="row"><button class="btn primary sm" data-act="tnew">'+(kind==="kilat"?"⚡ Nouvelle série":"↺ Recommencer le test")+'</button><button class="btn sm" data-act="tab" data-v="path">← Jalur</button></div></div>';};
  if(finished)h+=scoreBox();
  h+='<div>'+qs.map((x,i)=>{
    const q=x.q,a=tt.ans[i],reveal=immediate?a!==undefined:tt.sub;
    const order=q[1].length>2?perm(q[1].length,tt.seed+"|"+i):q[1].map((_,k)=>k);
    const opts=order.map(k=>{let c="opt";if(reveal){if(k===q[2])c+=" right";else if(k===a)c+=" wrong";}else if(k===a)c+=" sel";
      return '<button class="'+c+'" data-act="tans" data-i="'+i+'" data-k="'+k+'"'+(reveal?" disabled":"")+'>'+esc(q[1][k])+'</button>';}).join("");
    const fb=!reveal?"":a===q[2]?'<div class="fb ok pop">✅ Betul! '+esc(q[3])+'</div>'
      :'<div class="fb ko pop">❌ Réponse : <b>'+esc(q[1][q[2]])+'</b>. '+esc(q[3])+(LESSONS[x.lesson]?'<div class="redo"><button class="linkbtn small" data-act="open" data-id="'+x.lesson+'">↻ Revoir '+esc(lessonLabel(x.lesson))+'</button></div>':"")+'</div>';
    return '<div class="q"><span class="qnum">'+(i+1)+' / '+n+'</span><div class="qt">'+esc(q[0])+'</div><div class="opts">'+opts+'</div>'+fb+'</div>';}).join("")+'</div>';
  if(!immediate&&!tt.sub)h+='<div class="row"><button class="btn primary" data-act="tsub"'+(answered===n?"":" disabled")+'>Periksa jawaban ('+answered+' / '+n+')</button></div>';
  if(finished)h+=scoreBox();
  $("#app").innerHTML=topbar(["path",t.backPath])+'<div class="card">'+h+'</div>';
}
function finishRun(key){
  const tt=P.T[key],kind=key.split("-")[0];if(tt.counted)return;
  const qs=tt.pick.map(qref),n=qs.length;let right=0;
  qs.forEach((x,i)=>{const ok=tt.ans[i]===x.q[2];rec(ok);if(ok)right++;else addMist(tt.pick[i]);});
  tt.counted=true;tt.tries++;tt.best=tt.best===null?right:Math.max(tt.best,right);
  if(kind==="kilat"){gain(2*right);toast("⚡ "+right+" / "+n+" · +"+(2*right)+" XP");return;}
  if(right/n>=PASS&&!tt.passed){tt.passed=true;const g=kind==="ujian"?100:50;gain(g);toast("🎉 Lulus! +"+g+" XP");burst();}
}

/* =====================================================================
   17. Réviser : vocabulaire (révision espacée) et carnet d'erreurs
   ===================================================================== */
function review(){
  if(RS)return RS.kind==="srs"?srsSession():mistSession();
  const due=srsDue(),cnt=srsCounts(),tot=cnt.reduce((a,b)=>a+b,0),mist=mistValid();
  const cols=["var(--line)","var(--yellow)","var(--accent)","var(--green)"];
  let h=topbar()+hero("",PLAT()?"Réviser":C.name,esc(t.revTitle),"h1")+belajarNav("review")+
    '<div class="card plain"><p class="muted small">'+esc(t.revIntro)+'</p>'+
    (tot?'<div class="srsbar">'+cnt.map((c,i)=>'<i style="width:'+(100*c/tot)+'%;background:'+cols[i]+'"></i>').join("")+'</div><div class="legend">'+cnt.map((c,i)=>'<span><i style="background:'+cols[i]+'"></i>'+esc(t.boxes[i])+' '+c+'</span>').join("")+'</div>':'<p>'+esc(t.revEmpty)+'</p>')+
    '<div class="stack">'+(due.length?'<button class="btn primary block" data-act="srsgo">'+esc(t.revStart(Math.min(due.length,20)))+'</button>':'<div class="box green empty">'+vig("rest")+'<b>'+esc(t.revNone)+'</b><span class="small">'+esc(t.revNoneSub)+'</span></div>')+
    (tot>=4?'<button class="btn block" data-act="srsfree">'+esc(t.freeStart)+'</button>':"")+'</div></div>'+
    '<h2>🩹 '+esc(t.mistTitle)+'</h2><div class="card plain"><p class="muted small">'+esc(t.mistIntro)+'</p>'+
    (mist.length?'<p><b>'+esc(t.mistN(mist.length))+'</b></p><button class="btn primary block" data-act="mistgo">'+esc(t.mistStart(mist.length))+'</button>':'<div class="box green"><b>'+esc(t.mistEmpty)+'</b></div>')+'</div>';
  $("#app").innerHTML=h;
}
function srsStart(free){
  let keys;
  if(free){keys=shuffle(Object.keys(P.srs).filter(k=>srsWord(k))).slice(0,10);}
  else keys=srsDue().slice(0,20);
  if(!keys.length)return;
  RS={kind:"srs",free:!!free,queue:keys.map(k=>({k,retry:false})),i:0,ok:0,n:0,cur:null};prepCard();render();
}
function prepCard(){
  const it=RS.queue[RS.i];if(!it){RS.cur=null;return;}
  const W=srsWord(it.k),c=P.srs[it.k],b=c?c.b:0;
  let type=b<=1?"rec":b<=3?(Math.random()<.5?"rec":"prod"):(["type","type","ear","prod"])[Math.floor(Math.random()*4)];
  if(type==="ear"&&!voice())type="prod";
  const field=type==="prod"?1:2,pool=C.allWords.filter(x=>x.k!==it.k&&x.w[field]!==W.w[field]);
  const opts=[W.w[field]];shuffle(pool).some(x=>{if(!opts.includes(x.w[field]))opts.push(x.w[field]);return opts.length>=4;});
  RS.cur={W,type,opts:shuffle(opts),right:W.w[field],ans:null,typed:""};
  if(type==="ear")setTimeout(()=>speak(W.w[1]),250);
}
function srsSession(){
  const total=RS.queue.length;
  if(!RS.cur){
    const h=topbar()+'<div class="card"><span class="eyebrow">🔁 '+esc(t.revTitle)+'</span><div class="badge"><span class="medal">'+(RS.ok===RS.n?"🏆":"🌟")+'</span><div><h2>'+esc(t.revDoneH)+'</h2><p class="muted">'+esc(t.revDoneP(RS.ok,RS.n))+'</p></div></div>'+
      '<div class="row"><button class="btn primary sm" data-act="rshome">'+esc(t.backHome)+'</button>'+(srsDue().length?'<button class="btn sm" data-act="srsgo">'+esc(t.revStart(Math.min(srsDue().length,20)))+'</button>':"")+'</div></div>';
    $("#app").innerHTML=h;return;
  }
  const c=RS.cur,w=c.W.w,q=c.type==="rec"?t.qMeaning:c.type==="prod"?t.qWord:t.qEar;
  let h=topbar()+'<div class="progressline"><button class="linkbtn" data-act="rsend" aria-label="Stop">✕</button><div class="meter green"><i style="width:'+Math.round(100*RS.i/total)+'%"></i></div><span class="small muted">'+(RS.i+1)+'/'+total+'</span></div>'+
    '<div class="card'+NT()+'"><span class="eyebrow">'+esc(q)+'</span>';
  if(c.type==="rec")h+='<div class="rcard"><span class="emoji">'+w[0]+'</span><span class="word">'+esc(w[1])+'</span>'+sayBtn(w[1],t.hear)+'</div>';
  else if(c.type==="prod")h+='<div class="rcard"><span class="emoji">'+w[0]+'</span><span class="word" style="font-size:24px">'+esc(w[2])+'</span></div>';
  else if(c.type==="type")h+='<div class="rcard"><span class="emoji">'+w[0]+'</span><span class="word" style="font-size:22px">'+esc(w[2])+'</span></div>';
  else h+='<div class="rcard"><span class="emoji">🎧</span><button class="btn primary" data-act="say" data-t="'+esc(w[1])+'">'+esc(t.play)+'</button></div>';
  if(c.type==="type"){
    h+=c.ans==null?'<form class="typeit" data-act="noop" onsubmit="return false"><input class="input" id="typein" autocomplete="off" autocapitalize="off" spellcheck="false" lang="'+C.lang+'" placeholder="'+esc(t.typeIt)+'" value="'+esc(c.typed)+'"><button class="btn primary" data-act="typecheck">'+esc(t.checkIt)+'</button></form><p class="small muted">'+esc(t.typeHint)+'</p>':
      '<div class="typed '+(c.ok?"ok":"ko")+'">'+esc(c.typed||"—")+'</div>';
  }else
  h+='<div class="opts">'+c.opts.map((o,i)=>{let cl="opt";if(c.ans!=null){if(o===c.right)cl+=" right";else if(i===c.ans)cl+=" wrong";}
    return '<button class="'+cl+'" data-act="srsans" data-i="'+i+'"'+(c.ans!=null?" disabled":"")+'>'+esc(o)+'</button>';}).join("")+'</div>';
  if(c.ans!=null){const ok=c.type==="type"?c.ok:c.opts[c.ans]===c.right;
    h+='<div class="fb '+(ok?"ok":"ko")+' pop">'+(ok?"✅ ":"❌ ")+'<b>'+esc(w[1])+'</b> = '+esc(w[2])+(w[3]?' <span class="muted">· '+esc(t.w3)+esc(w[3])+'</span>':"")+'</div>'+
      (c.type==="type"&&c.near?'<p class="small">'+esc(t.almost)+'<b>'+esc(w[1])+'</b></p>':"")+
      '<div class="row between">'+sayBtn(w[1],t.hear)+(c.type==="type"&&!c.ok?'<button class="btn sm" data-act="typeok">'+esc(t.countOk)+'</button>':"")+'<button class="btn primary" data-act="srsnext">'+esc(t.nextQ)+'</button></div>';}
  h+='</div>';
  $("#app").innerHTML=h;
  const ti=$("#typein");if(ti){ti.focus();ti.addEventListener("input",()=>{c.typed=ti.value;});ti.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();e.stopPropagation();typeCheck();}});}
}
function norm(x){return String(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();}
function lev(a,b){const m=a.length,n=b.length,d=[...Array(n+1).keys()];for(let i=1;i<=m;i++){let p=d[0];d[0]=i;for(let j=1;j<=n;j++){const tmp=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=tmp;}}return d[n];}
function typeCheck(){
  const c=RS.cur;if(!c||c.ans!=null)return;const ti=$("#typein");c.typed=(ti?ti.value:c.typed).trim();if(!c.typed)return;
  const m=wordMatch(c.typed,c.W.w[1]);c.ok=m.ok;c.near=m.near;srsAnswer(c.ok?0:1,true);render();
}
function srsAnswer(i,typed){
  const c=RS.cur;if(c.ans!=null)return;c.ans=i;const ok=typed?c.ok:c.opts[i]===c.right,it=RS.queue[RS.i],card=P.srs[it.k],today=dkey();fx(ok);
  rec(ok);P.stat.rev=(P.stat.rev||0)+1;if(!it.retry){RS.n++;if(ok)RS.ok++;}
  if(ok){gain(it.retry?1:3);if(!RS.free&&!it.retry&&card){card.b=Math.min(card.b+1,7);card.d=addDays(today,INTERVALS[card.b]);card.n++;}}
  else{if(card){card.b=1;card.d=today;card.x++;}if(!it.retry)RS.queue.push({k:it.k,retry:true});}
  if(c.type!=="ear")speak(c.W.w[1]);
}
function mistStart(){const list=shuffle(mistValid()).slice(0,10);if(!list.length)return;RS={kind:"mist",queue:list,i:0,ok:0,n:0,ans:null};render();}
function mistSession(){
  const total=RS.queue.length,ref=RS.queue[RS.i];
  if(!ref){$("#app").innerHTML=topbar()+'<div class="card"><span class="eyebrow">🩹 '+esc(t.mistTitle)+'</span><div class="badge"><span class="medal">'+(RS.ok===RS.n?"🏆":"🌟")+'</span><div><h2>'+esc(t.revDoneH)+'</h2><p class="muted">'+esc(t.revDoneP(RS.ok,RS.n))+'</p></div></div><div class="row"><button class="btn primary sm" data-act="rshome">'+esc(t.backHome)+'</button></div></div>';return;}
  const x=qResolve(ref),q=x.q,seed=ref,order=q[1].length>2?perm(q[1].length,seed):q[1].map((_,k)=>k),a=RS.ans;
  let h=topbar()+'<div class="progressline"><button class="linkbtn" data-act="rsend" aria-label="Stop">✕</button><div class="meter"><i style="width:'+Math.round(100*RS.i/total)+'%"></i></div><span class="small muted">'+(RS.i+1)+'/'+total+'</span></div>'+
    '<div class="card'+NT()+'"><span class="eyebrow">🩹 '+esc(t.mistTitle)+(LESSONS[x.lesson]?' · '+esc(x.lesson):"")+'</span>'+
    (x.audio?'<div class="row"><button class="btn sm primary" data-act="say" data-t="'+esc(x.audio)+'">'+esc(t.play)+'</button></div>':"")+
    (kbxOn(q)?'<div class="qt">'+esc(q[0]||t.listenQ||"Écoute, puis réponds.")+'</div>'+(a==null?KBX.html(q,RS.ka||(RS.ka={t:[],ok:false}),"mist",kbxT(),{order:q[1].length>2?order:null,lang:C.lang}):
      q[4].y==="E"?'<div class="row"><button class="btn sm" data-act="say" data-t="'+esc(q[4].s)+'">'+esc(t.play)+'</button></div>':""):
    '<div class="qt">'+esc(q[0])+'</div><div class="opts">'+order.map(k=>{let c="opt";if(a!=null){if(k===q[2])c+=" right";else if(k===a)c+=" wrong";}
      return '<button class="'+c+'" data-act="mistans" data-k="'+k+'"'+(a!=null?" disabled":"")+'>'+esc(q[1][k])+'</button>';}).join("")+'</div>');
  if(a!=null){const ok=a===q[2],wx=kbxOn(q)&&!ok&&RS.ka&&RS.ka.wx;
    h+='<div class="fb '+(ok?"ok":"ko")+' pop">'+(ok?t.right:"❌ "+(wx?esc(wx)+" ":"")+esc(t.answer)+"<b>"+esc(q[1][q[2]])+"</b>. ")+esc(q[3])+(ok&&kbxOn(q)?" "+KBX.accentNote(q,RS.ka,kbxT()):"")+'</div><div class="row between">'+
      (LESSONS[x.lesson]?'<button class="btn sm" data-act="open" data-id="'+x.lesson+'">'+esc(t.reviewLesson+x.lesson)+'</button>':"<span></span>")+'<button class="btn primary" data-act="mistnext">'+esc(t.nextQ)+'</button></div>';}
  $("#app").innerHTML=h+'</div>';
}

/* =====================================================================
   18. Statistiques
   ===================================================================== */
function fmtTime(sec){const m=Math.round(sec/60);return m<60?m+" "+t.min:Math.floor(m/60)+" "+t.h+" "+pad(m%60);}
function stats(){
  const s=streakInfo(),lv=levelOf(P.xp),days=Object.values(P.days),sec=days.reduce((a,d)=>a+(d.sec||0),0),q=days.reduce((a,d)=>a+(d.q||0),0),ok=days.reduce((a,d)=>a+(d.ok||0),0);
  const cnt=srsCounts(),tot=cnt.reduce((a,b)=>a+b,0),cols=["var(--line)","var(--yellow)","var(--accent)","var(--green)"],li=UIL!=="en"?0:1;
  const today=dkey(),td=new Date(),m0=new Date(td.getFullYear(),td.getMonth(),1),off=(m0.getDay()+6)%7,nd=new Date(td.getFullYear(),td.getMonth()+1,0).getDate();
  let cal='<div class="cal">'+DAYS().map(d=>'<b>'+d+'</b>').join("")+'<i class="pad"></i>'.repeat(off);let actN=0,goalN=0;
  for(let d=1;d<=nd;d++){const k=dkey(new Date(td.getFullYear(),td.getMonth(),d)),x=P.days[k]?P.days[k].xp:0,fut=k>today;if(x>0)actN++;if(x>=P.goal)goalN++;
    cal+='<i class="'+(fut?"fut":x>=P.goal?"l3":x>0?"l1":"")+(k===today?" today":"")+'" title="'+k+' · '+x+' XP">'+d+'</i>';}
  cal+='</div><div class="legend small"><span><i class="lg c3"></i>Objectif atteint</span><span><i class="lg c1"></i>Un peu de travail</span><span><i class="lg c0"></i>Pas d\'activité</span></div><p class="small muted">Ce mois-ci : '+actN+' jour'+(actN>1?"s":"")+' d\'activité, objectif atteint '+goalN+' fois.</p>';
  const allL=C.units.reduce((a,u)=>a+u.items.filter(i=>i.type==="lesson").length,0),doneL=lessonsDone(),pctAll=allL?Math.round(100*doneL/allL):0;
  const lvBars=C.levels.map(l=>{const us=C.units.filter(u=>l.units.includes(u.n)),n=us.reduce((a,u)=>a+u.items.filter(i=>i.type==="lesson").length,0),d=us.reduce((a,u)=>a+u.items.filter(i=>i.type==="lesson"&&itemDone(i)).length,0),pc=n?Math.round(100*d/n):0;
    return '<div><div class="row between"><b class="small">'+esc(l.name)+'</b><span class="small muted">'+pc+' % · '+d+' / '+n+'</span></div><div class="meter'+(pc===100?" green":"")+'"><i style="width:'+pc+'%"></i></div></div>';}).join("");
  let h=topbar()+hero(pctAll+" %",PLAT()?"Carnet":C.name,esc(t.statsTitle),"h1")+sayaNav("stats")+
    '<div class="tiles"><div class="tile"><b>⭐ '+P.xp+'</b><span>'+esc(t.total)+'</span></div><div class="tile"><b>🔥 '+s.cur+'</b><span>'+esc(t.streak)+'</span></div><div class="tile"><b>🏅 '+s.best+'</b><span>'+esc(t.best)+'</span></div>'+
    '<div class="tile"><b>'+fmtTime(sec)+'</b><span>'+esc(t.time)+'</span></div><div class="tile"><b>'+(q?Math.round(100*ok/q):0)+'%</b><span>'+esc(t.acc)+'</span></div><div class="tile"><b>'+wordsLearned()+'</b><span>'+esc(t.words)+'</span></div></div>'+
    '<div class="card plain pgall"><div class="ring big" style="--p:'+pctAll+'"><b>'+pctAll+'%</b></div><div class="stack"><h3>Ton parcours</h3><p class="small muted">'+doneL+' leçon'+(doneL>1?"s":"")+' terminée'+(doneL>1?"s":"")+' sur '+allL+'</p>'+lvBars+'</div></div>'+
    '<div class="card plain"><h3>'+esc(t.last7)+'</h3>'+weekBars()+'</div>'+
    '<div class="card plain"><h3>'+esc(t.heat)+'</h3>'+cal+'</div>'+
    '<div class="card plain"><h3>'+esc(t.vocab)+'</h3>'+(tot?'<div class="srsbar">'+cnt.map((c,i)=>'<i style="width:'+(100*c/tot)+'%;background:'+cols[i]+'"></i>').join("")+'</div><div class="legend">'+cnt.map((c,i)=>'<span><i style="background:'+cols[i]+'"></i>'+esc(t.boxes[i])+' '+c+'</span>').join("")+'</div>':'<p class="muted small">'+esc(t.revEmpty)+'</p>')+'</div>'+
    '<div class="card plain"><h3>'+esc(t.unitsProg)+'</h3><div class="stack">'+C.units.map(u=>{const ls_=u.items.filter(i=>i.type==="lesson"||i.type==="soon"),d=ls_.filter(i=>i.type==="lesson"&&itemDone(i)).length;
      const tst=u.items.find(i=>i.type==="bank"||i.type==="exam");
      return '<div><div class="row between"><b class="small">'+esc(u.label||("Unit "+u.n))+(u.name&&u.name!==u.label?' · '+esc(u.name):"")+'</b><span class="small muted">'+Math.round(100*d/Math.max(1,ls_.length))+' % · '+d+'/'+ls_.length+(tst&&itemDone(tst)?" · 🧪✓":"")+'</span></div><div class="meter'+(d===ls_.length?" green":"")+'"><i style="width:'+Math.round(100*d/Math.max(1,ls_.length))+'%"></i></div></div>';}).join("")+'</div></div>'+
    (C.order.some(i=>["bank","exam","ujian","kilat"].includes(i.type))?'<div class="card plain"><h3>'+esc(t.tests)+'</h3><div class="stack">'+C.order.filter(i=>["bank","exam","ujian","kilat"].includes(i.type)).map(it=>{
      const best=it.type==="exam"?(P.L[it.id]&&P.L[it.id].best):(P.T[it.id]&&P.T[it.id].best),n=it.type==="exam"?20:it.type==="kilat"?8:it.type==="ujian"?20:(TESTS[it.id.split("-")[1]]||[]).length;
      return '<div class="row between"><span class="small">'+esc(itemTitle(it.id))+'</span><span class="small"><b>'+(best!=null?best+" / "+n+(itemDone(it)&&it.type!=="kilat"?" ✓":""):'<span class="muted">'+esc(t.none)+'</span>')+'</b></span></div>';}).join("")+'</div></div>':"")+
    '<h2>'+esc(t.badges)+'</h2><div class="badges">'+badgesFor().map(b=>'<div class="bdg'+(P.badges[b[0]]?"":" off")+'" title="'+esc(b[3][li])+'"><span class="e">'+ik(b[1])+'</span><b>'+esc(b[2][li])+'</b><span>'+esc(b[3][li])+'</span></div>').join("")+'</div>';
  $("#app").innerHTML=h;
}

/* =====================================================================
   19. Profil, réglages, compte, sauvegarde
   ===================================================================== */
/* =====================================================================
   Pop-culture & actualités · bonnes adresses
   ===================================================================== */
const ENX=()=>UIL==="en"||UIL==="id";
let NEWSF="all",NEWSLOAD=null,NEWSDONE=false;
function loadNews(){if(window.NEWS)return Promise.resolve();if(!NEWSLOAD)NEWSLOAD=loadScript(K().dir+"news.js?d="+dkey()).catch(()=>{});return NEWSLOAD;}
function ago(iso){const d=Date.parse(iso);if(!d)return "";const h=Math.round((Date.now()-d)/36e5);if(h<1)return "à l'instant";if(h<24)return "il y a "+h+" h";const j=Math.round(h/24);return j===1?"hier":"il y a "+j+" jours";}
/* Carrousel : défilement horizontal aimanté, flèches sur PC. Les fiches s'ouvrent au clic, sous le carrousel. */
function carou(inner,cls){return '<div class="carw"><button class="carb prev" data-act="car" data-d="-1" aria-label="Précédent">'+ik("back")+'</button><div class="carou '+(cls||"")+'">'+inner+'</div><button class="carb next" data-act="car" data-d="1" aria-label="Suivant">'+ik("back")+'</button></div>';}
let NEWSALL=false,MUSO=null,TRO=null;
/* Actualités dans la langue de l'interface (français ou anglais ; indonésien : anglais faute de fil indonésien). */
/* Actualités façon lecteur de flux (Netvibes) : bannière, thèmes en couleur, « À la une » en grand, vignettes,
   puis un widget par média. Un titre s'ouvre d'abord dans une fenêtre (extrait, thème, régions citées) ;
   c'est la personne qui choisit ensuite d'aller lire l'article complet chez le média. */
const NTH=[["pol","Politique","#7A5A82","flag",/élection|électo|président|prabowo|jokowi|gouvernement|ministr|parlement|politi|\bloi\b|armée|militaire|police|manifest|émeute|indépendan|election|president|minister|parliament|govern|\blaw\b|military|police|protest|riot|independence|court|tribunal|corruption/i],
 ["eco","Économie","#3E7A5A","chart",/économ|croissance|investiss|export|nickel|pétrole|banque|roupie|commerce|inflation|budget|econom|invest|trade|bank|rupiah|oil|palm oil|market|growth|tariff|industr|business|buyers/i],
 ["env","Nature et climat","#2F6E86","peak",/séisme|tremblement|éruption|volcan|inondation|tsunami|climat|forêt|déforest|incendie|pollution|orang-outan|earthquake|eruption|volcano|flood|climate|forest|fire|haze|landslide|glissement|environment|wildlife/i],
 ["cul","Culture et voyage","#C2703D","star",/culture|festival|film|cinéma|musique|\bart\b|patrimoine|touris|music|heritage|cuisine|food|museum|musée|unesco/i],
 ["spo","Sport","#B24A4A","medal",/football|badminton|sport|\bmatch\b|olymp|coupe du monde|world cup|league|\bjeux\b|games/i],
 ["soc","Société","#6F6A62","user",/./]];
const NPL=[[/papou|papua/i,"Papouasie","isl","papua"],[/\bbali\b/i,"Bali","p","ID-BA"],[/jakarta/i,"Jakarta","p","ID-JK"],[/\baceh\b/i,"Aceh","p","ID-AC"],[/yogya/i,"Yogyakarta","p","ID-YO"],[/lombok/i,"Lombok","p","ID-NB"],
 [/\bjava\b|\bjava\b|\bjawa\b/i,"Java","isl","jawa"],[/sumatra/i,"Sumatra","isl","sumatra"],[/kalimantan|bornéo|borneo/i,"Kalimantan","isl","kalimantan"],[/sulawesi|célèbes/i,"Sulawesi","isl","sulawesi"],[/moluques|maluku/i,"Maluku","isl","maluku"],[/nusantara/i,"Nusantara","p","ID-KI"]];
const NSRC={"RFI":"#C8102E","Le Monde":"#1C1B19","France 24":"#1E73BE","Antara":"#E8731C","The Local":"#1E8E6E","The Connexion":"#B0412E","Euronews":"#0B3D91"};
let NEWSO=null;
function newsTheme(x){const t=x.t+" "+(x.x||"");return NTH.find(z=>z[4].test(t));}
function newsPlaces(x){const t=x.t+" "+(x.x||""),seen=new Set();return (window.NEWSPL||NPL).filter(z=>z[0].test(t)&&!seen.has(z[1])&&seen.add(z[1]));}
function newsCover(x,cls){const th=newsTheme(x);
  return '<span class="ncov '+(cls||"")+'" style="--nc:'+th[2]+'">'+flatCover(th[2],th[3])+(x.i?'<img src="'+esc(x.i)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':"")+'<span class="ncic">'+ik(th[3])+'</span><span class="nth">'+esc(th[1])+'</span></span>';}
function newsList(){const all=(window.NEWS||{}).items||[],want=UIL==="fr"?"fr":"en";let L=all.filter(x=>x.l===want);if(!L.length)L=all;return L;}
function newsView(){
  let h=hero("","Découvrir","L'Indonésie aujourd'hui","h1")+sejarahNav("culture");
  if(!window.NEWS){$("#app").innerHTML=h+(NEWSDONE?'<div class="box empty"><h3>Actualités bientôt disponibles</h3><p class="muted">Le fil se met à jour automatiquement plusieurs fois par jour. Reviens un peu plus tard.</p></div>':'<div class="box empty"><p class="muted">Chargement des actualités…</p></div>');
    if(!NEWSDONE)loadNews().then(()=>{NEWSDONE=true;if(ROUTE.v==="culture")render();});return;}
  const L=newsList(),idx=x=>L.indexOf(x),F=NEWSF==="all"?L:L.filter(x=>newsTheme(x)[0]===NEWSF);
  h+='<section class="nban">'+illus("news")+'<div class="nbo"><span class="eyebrow">Le fil du jour</span><b>'+L.length+' titres sur l\'Indonésie</b><span class="small">Mis à jour '+esc(ago(window.NEWS.at))+' · '+[...new Set(L.map(x=>x.s))].map(esc).join(", ")+'</span></div></section>';
  const cnt=t_=>L.filter(x=>newsTheme(x)[0]===t_).length;
  h+='<div class="chips nthc">'+[["all","Tout",L.length]].concat(NTH.map(z=>[z[0],z[1],cnt(z[0])]).filter(z=>z[2])).map(z=>'<button class="chip'+(NEWSF===z[0]?" on":"")+'" data-act="newsf" data-f="'+z[0]+'"'+(z[0]!=="all"?' style="--nc:'+NTH.find(q=>q[0]===z[0])[2]+'"':"")+'>'+(z[0]!=="all"?'<i class="ndot"></i>':"")+esc(z[1])+' <span class="cnt">'+z[2]+'</span></button>').join("")+'</div>';
  const tile=(x,big)=>{const th=newsTheme(x);return '<button class="ntile'+(big?" lead":"")+'" data-act="newso" data-i="'+idx(x)+'">'+newsCover(x)+'<span class="ntx"><span class="nsrc"><i class="smk" style="--sc:'+(NSRC[x.s]||"#6F6A62")+'"></i><b class="notr">'+esc(x.s)+'</b> · '+esc(ago(x.d))+'</span><b class="nt notr">'+esc(x.t)+'</b>'+(big&&x.x?'<span class="small muted notr clamp3">'+esc(x.x)+'</span>':"")+'</span></button>';};
  if(F.length){h+='<div class="ngrid">'+tile(F[0],true)+F.slice(1,5).map(x=>tile(x)).join("")+'</div>';}
  else h+='<div class="box empty"><p class="muted">Aucun titre pour ce thème aujourd\'hui.</p></div>';
  /* widgets par média */
  const S=[...new Set(F.slice(5).map(x=>x.s))];
  if(S.length)h+='<h2>Par média</h2><div class="nwid">'+S.map(src=>{const M=F.slice(5).filter(x=>x.s===src);return '<section class="nw"><header><i class="smk big" style="--sc:'+(NSRC[src]||"#6F6A62")+'">'+esc(src.split(" ").map(w=>w[0]).join("").slice(0,2))+'</i><b class="notr">'+esc(src)+'</b><span class="small muted">'+M.length+'</span></header>'+
    M.slice(0,NEWSALL?20:5).map(x=>{const th=newsTheme(x);return '<button class="nwi" data-act="newso" data-i="'+idx(x)+'"><i class="ndot" style="--nc:'+th[2]+'"></i><span><b class="notr">'+esc(x.t)+'</b><span class="small muted">'+esc(ago(x.d))+' · '+esc(th[1])+'</span></span></button>';}).join("")+'</section>';}).join("")+'</div>'+
    (F.slice(5).some((x,i,a)=>a.filter(y=>y.s===x.s).length>5)?'<button class="btn sm" data-act="newsall">'+(NEWSALL?"Moins de titres":"Plus de titres")+'</button>':"");
  h+='<p class="small muted">Kita Belajar n\'affiche que les titres, un court extrait et la vignette fournis par chaque média ; les articles appartiennent à leurs éditeurs.'+(L.some(x=>x.s==="Antara")?' Antara est l\'agence de presse nationale indonésienne, publique : elle relaie surtout la parole officielle.':"")+'</p>';
  const o=NEWSO!=null?L[NEWSO]:null;
  if(o){const th=newsTheme(o),pl=newsPlaces(o);
    h+='<div class="sheetbg" data-act="newsx"></div><section class="psheet pdlg ndlg" role="dialog" aria-modal="true" aria-label="'+esc(o.t)+'"><span class="handle" aria-hidden="true"></span>'+newsCover(o,"big")+
     '<div class="row between"><span class="nsrc"><i class="smk" style="--sc:'+(NSRC[o.s]||"#6F6A62")+'"></i><b class="notr">'+esc(o.s)+'</b> · '+esc(ago(o.d))+' · '+esc(new Date(o.d).toLocaleDateString(UIL==="fr"?"fr-FR":"en-GB",{day:"numeric",month:"long"}))+'</span><button class="linkbtn" data-act="newsx" aria-label="Fermer">'+ik("cross")+'</button></div>'+
     '<h2 class="notr">'+esc(o.t)+'</h2>'+(o.x?'<p class="notr">'+esc(o.x)+'</p>':"")+
     (pl.length?'<div class="chips"><span class="small muted">Où ?</span>'+pl.map(z=>z[2]==="p"?'<button class="chip sm" data-act="openprov" data-k="'+z[3]+'">'+ik("pin")+' '+esc(z[1])+'</button>':'<button class="chip sm" data-act="isl" data-z="'+z[3]+'" data-go="carte">'+ik("map")+' '+esc(z[1])+'</button>').join("")+'</div>':"")+
     '<div class="row"><a class="btn primary" href="'+esc(o.u)+'" target="_blank" rel="noopener">Lire l\'article complet sur '+esc(o.s)+' '+ik("ext")+'</a></div>'+
     '<div class="row between ndn"><button class="btn sm" data-act="newso" data-i="'+((NEWSO+L.length-1)%L.length)+'">'+ik("back")+' Précédent</button><button class="btn sm" data-act="newso" data-i="'+((NEWSO+1)%L.length)+'">Suivant →</button></div></section>';}
  $("#app").innerHTML=h;}
function yt(q){return "https://www.youtube.com/results?search_query="+encodeURIComponent(q);}
/* Musique : une bannière illustrée avec le Top 50 Indonésie de Spotify (lecteur chargé seulement si on le demande),
   des vignettes d'artistes (photo libre ou affiche dessinée), et une fenêtre par artiste avec liens d'écoute. */
let SPOTON=false;
function artCover(x,cls){const ini=esc(initials(x.n)||x.n.slice(0,2));return wimg(x.w,"arti "+(cls||""),'<span class="artph">'+illus("music")+'<b>'+ini+'</b></span>');}
function musicView(){const M=(window.POP||{}).music||[],en=ENX(),tel=DEV()==="tel";
  let h=hero(M.reduce((a,g)=>a+g.items.length,0)+" artistes","Découvrir","La musique indonésienne","h1")+sejarahNav("music");
  h+='<section class="mban">'+illus("music")+'<div class="nbo light"><span class="eyebrow">Ce qu\'on écoute en ce moment</span><b>Le Top 50 Indonésie</b><span class="small">Le classement Spotify du pays, mis à jour chaque jour.</span>'+
   '<button class="btn sm primary" data-act="spot">'+ik("play")+(SPOTON?"Masquer le lecteur":"Écouter ici")+'</button></div></section>';
  if(SPOTON)h+='<iframe class="spotif" title="Top 50 Indonésie sur Spotify" src="https://open.spotify.com/embed/playlist/'+K().spot+'?utm_source=generator&theme=0" height="'+(tel?232:352)+'" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>';
  h+='<p class="muted">Des légendes que tout le pays connaît aux voix d\'aujourd\'hui. Touche un artiste pour son portrait et une chanson à écouter.</p>';
  M.forEach((g,gi)=>{h+='<h2>'+esc(en?g.ge:g.g)+'</h2><div class="artgrid">'+g.items.map((x,i)=>{const k=gi+":"+i;return '<button class="artc" data-act="muso" data-k="'+k+'">'+artCover(x)+'<b class="notr">'+esc(x.n)+'</b><span class="small muted">'+esc(x.s)+'</span></button>';}).join("")+'</div>';});
  const x=MUSO?((M[+MUSO.split(":")[0]]||{}).items||[])[+MUSO.split(":")[1]]:null;
  if(x)h+='<div class="sheetbg" data-act="muso" data-k=""></div><section class="psheet pdlg mdlg" role="dialog" aria-modal="true" aria-label="'+esc(x.n)+'"><span class="handle" aria-hidden="true"></span>'+
    '<div class="mdh">'+artCover(x,"big")+'<div><span class="eyebrow">'+esc(x.s)+' · '+esc(x.y)+'</span><h2 class="notr">'+esc(x.n)+'</h2><span class="small muted">À écouter : <b class="notr">'+esc(x.song)+'</b></span></div><button class="linkbtn" data-act="muso" data-k="" aria-label="Fermer">'+ik("cross")+'</button></div>'+
    '<p>'+esc(en?x.en:x.fr)+'</p><div class="row"><a class="btn primary" href="https://open.spotify.com/search/'+encodeURIComponent(x.n+" "+x.song)+'" target="_blank" rel="noopener">'+ik("play")+'Écouter sur Spotify</a><a class="btn" href="'+yt(x.n+" "+x.song)+'" target="_blank" rel="noopener">Voir sur YouTube '+ik("ext")+'</a></div></section>';
  $("#app").innerHTML=h;}
/* Tendances : vignettes en couleur par rubrique (photo quand il y en a une), fenêtre au clic avec la source. */
const TRC={net:["Réseaux sociaux","#C25A7C","phone"],debat:["Débat","#7A5A82","ask"],food:["Cuisine","#C2703D","star"],mode:["Mode","#B0677F","user"]};
function trendsView(){const T=(window.POP||{}).trends||[],en=ENX();
  let h=hero(T.length+" tendances","Découvrir","Ce dont on parle","h1")+sejarahNav("trends")+
   '<section class="mban tban">'+illus("trends")+'<div class="nbo"><span class="eyebrow">Réseaux, cuisine, mode, débats</span><b>Ce qui fait parler l\'Indonésie</b><span class="small">Choisis une tendance pour la lire, avec sa source.</span></div></section>'+
   '<div class="trgrid">'+T.map((x,i)=>{const c=TRC[x.c]||TRC.net;return '<button class="trc" data-act="tro" data-i="'+i+'" style="--nc:'+c[1]+'"><span class="ncov">'+flatCover(c[1],c[2])+(x.w?wimg(x.w,"trimg"):"")+'<span class="nth">'+esc(c[0])+'</span><span class="ncic">'+ik(c[2])+'</span></span><span class="ntx"><span class="eyebrow">'+esc(x.d)+'</span><b>'+esc(x.t)+'</b><span class="small muted clamp3">'+esc(en?x.en:x.fr)+'</span></span></button>';}).join("")+'</div>';
  if(TRO!=null&&T[TRO]){const x=T[TRO],c=TRC[x.c]||TRC.net;h+='<div class="sheetbg" data-act="tro" data-i="-1"></div><section class="psheet pdlg ndlg" role="dialog" aria-modal="true" aria-label="'+esc(x.t)+'" style="--nc:'+c[1]+'"><span class="handle" aria-hidden="true"></span><span class="ncov big">'+flatCover(c[1],c[2])+(x.w?wimg(x.w,"trimg"):"")+'<span class="nth">'+esc(c[0])+'</span></span>'+
    '<div class="row between"><span class="eyebrow">'+esc(x.d)+'</span><button class="linkbtn" data-act="tro" data-i="-1" aria-label="Fermer">'+ik("cross")+'</button></div><h2>'+esc(x.t)+'</h2><p>'+esc(en?x.en:x.fr)+'</p>'+
    '<div class="row"><a class="btn primary" href="'+esc(x.u)+'" target="_blank" rel="noopener">Lire la source : '+esc(x.src)+' '+ik("ext")+'</a></div>'+
    '<div class="row between ndn"><button class="btn sm" data-act="tro" data-i="'+((TRO+T.length-1)%T.length)+'">'+ik("back")+' Précédente</button><button class="btn sm" data-act="tro" data-i="'+((TRO+1)%T.length)+'">Suivante →</button></div></section>';}
  $("#app").innerHTML=h;}
/* Bonnes adresses : une carte avec une épingle par ville, des vignettes de villes, puis les fiches de la ville choisie
   en carrousel. Une fiche s'ouvre au clic ; chaque adresse a son lien Google Maps. */
const SPOTXY={"Jakarta":[106.8456,-6.2088],"Bandung":[107.6191,-6.9175],"Yogyakarta":[110.3695,-7.7956],"Ubud":[115.2625,-8.5069],"Gili Trawangan":[116.0384,-8.3483],"Medan":[98.6722,3.5952]};
let SPOTO=null;
function spotGmaps(x,c){return x.g||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(x.n+" "+(x.where||"")+" "+c);}
function spotsView(){const S=window.SPOTS||[],en=ENX(),n=S.reduce((a,c)=>a+c.items.length,0);
  if(!SPOTC||!S.some(c=>c.city===SPOTC))SPOTC=(S[0]||{}).city||"";const cur=S.find(c=>c.city===SPOTC)||{items:[]},CI=window.CITIES||[];
  let h=hero(n+" adresses","Découvrir","Bonnes adresses","h1")+jelajahNav("spots");
  const pins=S.map(c=>{const ll=(window.SPOTXYC||SPOTXY)[c.city];if(!ll)return "";const xy=pinXY({lon:ll[0],lat:ll[1]}),on=c.city===SPOTC;
    return '<g class="spin'+(on?" on":"")+'" data-act="spotc" data-c="'+esc(c.city)+'" tabindex="0" role="button" aria-label="'+esc(c.city+" : "+c.items.length+" adresses")+'" transform="translate('+xy[0].toFixed(1)+' '+xy[1].toFixed(1)+')"><circle r="'+(on?24:19)+'"/><text y="7">'+c.items.length+'</text>'+(on?'<text class="spl" y="-32">'+esc(c.city)+'</text>':"")+'</g>';}).join("");
  const map=mapSvg({vb:[0,0,GEO.w,GEO.h],inert:true,seen:false,cls:"mini"}).replace(/<\/svg>$/,'<g class="spins">'+pins+'</g></svg>');
  h+='<div class="spgrid"><div class="spmap card plain">'+map+'<p class="small muted">Touche une épingle ou une ville : ses adresses s\'affichent.</p></div>'+
   '<div class="spcities">'+S.map(c=>{const ci=CI.find(x=>x.n===c.city);return '<button class="jcity sm'+(c.city===SPOTC?" on":"")+'" data-act="spotc" data-c="'+esc(c.city)+'"'+(c.city===SPOTC?' aria-current="true"':"")+'>'+wimg(ci?ci.w:c.city,"jcimg",'<span class="cat-ph">'+vig("bromo")+'</span>')+'<span class="ov"><b>'+esc(c.city)+'</b><span>'+c.items.length+' adresse'+(c.items.length>1?"s":"")+'</span></span></button>';}).join("")+'</div></div>';
  const ci=CI.find(x=>x.n===SPOTC);
  h+='<div class="row between"><h2>'+esc(SPOTC)+' · <span>'+cur.items.length+' adresse'+(cur.items.length>1?"s":"")+'</span></h2>'+(ci?'<button class="linkbtn small" data-act="city" data-id="'+ci.id+'">Fiche ville →</button>':PROV[cur.k]?'<button class="linkbtn small" data-act="openprov" data-k="'+cur.k+'">'+esc(PROV[cur.k].n)+' →</button>':"")+'</div>'+
   carou(cur.items.map((x,i)=>'<button class="spc'+(SPOTO===i?" on":"")+(x.mine?" mine":"")+'" data-act="spoto" data-i="'+i+'"><span class="row between"><span class="tag">'+esc(x.type)+'</span>'+(x.mine?'<span class="minetag">Notre carte</span>':"")+'</span><b class="notr">'+esc(x.n)+'</b><span class="small muted">'+ik("pin")+' '+esc(x.where)+'</span><span class="clamp small">'+esc(en?x.en:x.fr)+'</span></button>').join(""),"spcar");
  if(SPOTO!=null&&cur.items[SPOTO]){const x=cur.items[SPOTO];
    h+='<article class="card spfiche"><div class="row between"><span class="eyebrow">'+esc(x.type)+' · '+esc(SPOTC)+'</span><button class="linkbtn small" data-act="spoto" data-i="-1" aria-label="Fermer">✕</button></div><h3 class="notr">'+esc(x.n)+'</h3><span class="small muted">'+ik("pin")+' '+esc(x.where)+(x.mine?' · <span class="minetag">Notre carte</span>':"")+'</span><p>'+esc(en?x.en:x.fr)+'</p>'+
      '<div class="row"><a class="btn primary sm" href="'+esc(spotGmaps(x,SPOTC))+'" target="_blank" rel="noopener">'+ik("pin")+' Y aller (Google Maps)</a>'+(x.u&&x.src!=="Notre carte"?'<a class="btn sm" href="'+esc(x.u)+'" target="_blank" rel="noopener">Source : '+esc(x.src)+' ↗</a>':"")+'</div>'+(x.chk?'<span class="small muted">Vérifié en '+esc(x.chk)+'. Horaires et prix changent : vérifie avant d\'y aller.</span>':"")+'</article>';}
  h+='<button class="jprep" data-act="tab" data-v="prep"><span class="di">'+ik("plane")+'</span><span><b>Avant de partir</b><span class="small muted">Visa, argent, papiers, santé : '+prepDone()+' / '+prepTotal()+' réglés</span></span><span class="go">→</span></button>';
  $("#app").innerHTML=h;}

/* ---------- Voyage : page d'accueil façon magazine, inspirée de Votre Tour du Monde (Bruno Maltor), notre référence.
   Une grande photo, « Nouveau ? Par où commencer », les destinations par zone (comme ses destinations par continent),
   les itinéraires, « Le Top 5 », ses articles, puis les outils (carte, adresses, jeu). ---------- */
let VZ=null,TOPO=null;
const QF={id:"Que faire en Indonésie ?",fr:"Que faire en France ?"};
function topCover(t){const it=CATALOG.find(x=>x.n===t.i[0]);return it?it.w:"";}
function voyHome(){const en=ENX(),I=window.ISLANDS||[],T=window.TOPS||[],L=window.ITINS||[],R=window.READC||[],CI=window.CITIES||[],k=C&&C.code==="fr"?"fr":"id";
  if(!VZ||!I.some(z=>z[0]===VZ))VZ=(I.find(z=>z[0]===K().big)||I[0]||[""])[0];
  const z=I.find(x=>x[0]===VZ)||["","",[]],nexp=r=>CATALOG.filter(x=>x.k===r&&x.c==="place").length;
  let h='<section class="vhero">'+wimg(K().islw[K().big]||"","vhimg",'<span class="cat-ph">'+vig("bromo","lhero")+'</span>')+'<div class="vhov"><span class="eyebrow">Voyage & découverte</span><h1>'+esc(QF[k])+'</h1><p>Nos coups de cœur région par région, des itinéraires éprouvés et tout pour préparer ton départ.</p>'+
   '<div class="row"><button class="btn primary" data-act="vjump" data-id="vstart">Nouveau ? Commence ici</button><button class="btn" data-act="tab" data-v="search"><svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg> Rechercher</button></div></div></section>'+jelajahNav("map");
  h+='<h2 id="vstart">Nouveau ? Par où commencer</h2><div class="vsteps">'+
   [["1","Choisis ta destination","Une région, ses incontournables et nos conseils.","#vdest"],["2","Suis un itinéraire",L.length+" circuits, étape par étape.","itins"],["3","Prépare ton départ",prepDone()+" / "+prepTotal()+" démarches réglées.","prep"]].map(x=>
    x[3][0]==="#"?'<button class="vstep" data-act="vjump" data-id="'+x[3].slice(1)+'"><span class="vn">'+x[0]+'</span><b>'+esc(x[1])+'</b><span class="small muted">'+esc(x[2])+'</span></button>':'<button class="vstep" data-act="tab" data-v="'+x[3]+'"><span class="vn">'+x[0]+'</span><b>'+esc(x[1])+'</b><span class="small muted">'+esc(x[2])+'</span></button>').join("")+'</div>';
  h+='<div class="row between"><h2 id="vdest">Destinations</h2><button class="linkbtn small" data-act="tab" data-v="carte">Voir la carte →</button></div>'+
   '<div class="chips vzones">'+I.map(x=>'<button class="chip'+(x[0]===VZ?" on":"")+'" data-act="vz" data-z="'+x[0]+'"'+(x[0]===VZ?' aria-pressed="true"':"")+'>'+esc(x[1])+'</button>').join("")+'</div>'+
   '<div class="vdest">'+z[2].filter(r=>PROV[r]).map(r=>{const p=PROV[r],n=nexp(r);return '<button class="vdc" data-act="openprov" data-k="'+r+'">'+wimg(MED().prov[r],"vdimg",'<span class="cat-ph">'+vig("bromo")+'</span>')+'<span class="ov"><b>'+esc(p.n)+'</b><span>'+(n?n+" incontournable"+(n>1?"s":""):esc(p.cap||""))+'</span></span></button>';}).join("")+'</div>';
  if(L.length)h+='<div class="row between"><h2>Itinéraires</h2><button class="linkbtn small" data-act="tab" data-v="itins">Tout voir →</button></div><div class="jrail">'+
   L.map(it=>'<button class="vit" data-act="openit" data-id="'+it.id+'">'+wimg(it.w,"vitimg",'<span class="cat-ph">'+vig("bromo")+'</span>')+'<span class="ov"><span class="tag">'+esc(it.d)+'</span><b>'+esc(it.t)+'</b>'+(it.src&&/votretourdumonde/.test(it.src[1])?'<span class="small">d\'après Bruno Maltor</span>':"")+'</span></button>').join("")+'</div>';
  if(T.length)h+='<h2>Le Top 5</h2><div class="jrail">'+T.map((t,i)=>'<button class="vtop" data-act="topo" data-i="'+i+'">'+wimg(topCover(t),"vtimg",'<span class="cat-ph">'+vig("bromo")+'</span>')+'<span class="vt5">5</span><span class="ov"><b>'+esc(en?t.tE:t.t)+'</b></span></button>').join("")+'</div>';
  if(CI.length)h+='<div class="row between"><h2>Les villes</h2><button class="linkbtn small" data-act="tab" data-v="spots">Bonnes adresses →</button></div><div class="jrail">'+
   CI.map(c=>'<button class="jcity" data-act="city" data-id="'+c.id+'">'+wimg(c.w,"jcimg",'<span class="cat-ph">'+vig("bromo")+'</span>')+'<span class="ov"><b>'+esc(c.n)+'</b><span>'+esc(en?c.daysE:c.days)+'</span></span></button>').join("")+'</div>';
  if(R.length)h+='<h2>À lire chez Bruno Maltor</h2><p class="small muted">Votre Tour du Monde, le blog voyage qui nous sert de référence (en français).</p><div class="stack">'+R.map(r=>'<a class="card plain rlink" href="'+esc(r[1])+'" target="_blank" rel="noopener"><b class="notr">'+esc(r[0])+'</b><span class="small muted notr">'+esc(srcName(r[1]))+' ↗</span></a>').join("")+'</div>';
  h+='<h2>Les outils du voyageur</h2><div class="vtools">'+[["carte","map","Carte"],["catalog","star","À goûter, à voir"],["spots","pin","Bonnes adresses"],["prep","plane","Avant de partir"],["game","target","Jeu : où est-ce ?"],["facts","chart","Chiffres"]].map(x=>'<button class="vtool" data-act="tab" data-v="'+x[0]+'"><span class="di">'+ik(x[1])+'</span><span>'+esc(x[2])+'</span></button>').join("")+'</div>';
  if(TOPO!=null&&T[TOPO]){const t=T[TOPO];
    h+='<div class="sheetbg" data-act="topo" data-i="-1"></div><section class="psheet pdlg" role="dialog" aria-modal="true" aria-label="'+esc(en?t.tE:t.t)+'"><span class="handle" aria-hidden="true"></span><div class="row between"><span class="eyebrow">Le Top 5</span><button class="linkbtn" data-act="topo" data-i="-1" aria-label="Fermer">'+ik("cross")+'</button></div><h2>'+esc(en?t.tE:t.t)+'</h2><p class="muted">'+esc(en?t.hE:t.h)+'</p><ol class="vtl">'+
     t.i.map(n=>{const j=CATALOG.findIndex(x=>x.n===n);if(j<0)return "";const x=CATALOG[j],p=PROV[x.k]||{};return '<li><button class="vti" data-act="opencat" data-i="'+j+'">'+wimg(x.w,"vtiimg",'<span class="cat-ph"></span>')+'<span><b>'+esc(x.n)+'</b><span class="small muted">'+esc(p.n||"")+'</span><span class="small clamp">'+esc(x.h)+'</span></span></button></li>';}).join("")+'</ol>'+
     '<div class="row between ndn"><button class="btn sm" data-act="topo" data-i="'+((TOPO+T.length-1)%T.length)+'">'+ik("back")+' Précédent</button><button class="btn sm" data-act="topo" data-i="'+((TOPO+1)%T.length)+'">Suivant →</button></div></section>';}
  $("#app").innerHTML=h;}
/* ---------- Jelajah : tableau de bord (comme ZCENE) ---------- */
let SPOTC="",JEDIT=false,DISC=null,PREPG=null;
const JTILES=[["carte","map","Carte",()=>K().nRegs],["spots","pin","Bonnes adresses",()=>{const S=window.SPOTS||[];return S.reduce((a,c)=>a+c.items.length,0)+" adresses · "+S.length+" villes";}],
 ["catalog","star","À goûter, à voir",()=>CATALOG.length+" fiches · "+CATALOG.filter((x,i)=>favOf(i)).length+" dans ma liste"],["itins","route","Itinéraires",()=>(window.ITINS||[]).length+" circuits"],
 ["prep","plane","Avant de partir",()=>prepDone()+" / "+prepTotal()+" réglés"],["game","target","Jeu",()=>"Où est-ce ?"],["provinces","flag","Provinces",()=>K().nFiches],["facts","chart","Chiffres",()=>"L'essentiel en un coup d'œil"]];
const JDEF=["carte","spots","catalog","itins","prep","game"];
function jOn(){const a=P&&Array.isArray(P.jt)?P.jt.filter(k=>JTILES.some(x=>x[0]===k)):JDEF;return a.length?a:JDEF;}
function dayN(){const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)+d.getFullYear()*400;}
function jdash(){const on=jOn(),pl=CATALOG.map((x,i)=>[x,i]).filter(([x])=>x.c==="place"&&x.w&&x.g!=="city"&&x.g!=="arts"),food=CATALOG.map((x,i)=>[x,i]).filter(([x])=>x.c==="food"&&x.w);
  if(DISC==null)DISC=dayN()%Math.max(1,pl.length);const d=pl[DISC%pl.length],dp=d?PROV[d[0].k]||{}:{};
  const tiles=(JEDIT?JTILES:on.map(k=>JTILES.find(x=>x[0]===k))).map(x=>{const sel=on.includes(x[0]),pr=x[0]==="prep";
    return '<button class="jt'+(JEDIT?" edit"+(sel?" sel":""):"")+'" data-act="'+(JEDIT?"jtog":"tab")+'" data-v="'+x[0]+'"'+(JEDIT?' aria-pressed="'+sel+'"':"")+'><span class="di">'+ik(x[1])+'</span><b>'+esc(x[2])+'</b><span class="small muted">'+esc(x[3]())+'</span>'+
     (pr&&!JEDIT?'<span class="meter"><i style="width:'+Math.round(prepDone()/Math.max(1,prepTotal())*100)+'%"></i></span>':"")+(JEDIT?'<span class="jck">'+(sel?ik("check"):"")+'</span>':"")+'</button>';}).join("");
  const S=window.SPOTS||[];
  let h='<header class="head"><span class="flagline" aria-hidden="true"></span><h1>Voyage & découverte</h1><p class="small muted">'+seenCount()+' région'+(seenCount()>1?"s":"")+' en favoris</p></header>'+jelajahNav("map")+
   '<button class="jsearch" data-act="tab" data-v="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>Une ville, un plat, un temple…</button>'+
   '<div class="row between"><h2>Tableau de bord</h2><button class="btn sm" data-act="jedit">'+(JEDIT?"Terminé":"Personnaliser")+'</button></div>'+
   (JEDIT?'<p class="small muted">Choisis les tuiles à garder. Les autres restent dans le menu.</p>':"")+'<div class="jgrid">'+tiles+'</div>';
  if(d)h+='<div class="row between"><h2>Lieu à découvrir</h2><button class="btn sm" data-act="jdisc">'+ik("review")+' Un autre</button></div>'+
   '<div class="jdisc">'+wimg(d[0].w,"jdimg",'<span class="cat-ph">'+vig("bromo")+'</span>')+'<div><span class="small muted">'+esc((dp.n||"").replace(/^(DKI|DI) /,""))+'</span><h3>'+esc(d[0].n)+'</h3><p class="small">'+esc(d[0].h.length>120?d[0].h.slice(0,117).replace(/\s+\S*$/,"")+"…":d[0].h)+'</p><div class="row"><button class="btn sm dark" data-act="opencat" data-i="'+d[1]+'">Voir la fiche</button>'+favBtn("c:"+d[0].fk,"inl")+'</div></div></div>';
  h+='<h2>Défi du jour</h2><button class="jdefi" data-act="tab" data-v="game"><span class="small">Où est-ce ?</span><b>8 lieux à placer sur la carte</b><span class="small">Temples, volcans, plats : retrouve leur province. Tes erreurs t\'apprennent la géographie.</span><em>Lancer le défi →</em></button>';
  const CI=window.CITIES||[];
  if(CI.length)h+='<div class="row between"><h2>Les villes</h2><button class="linkbtn small" data-act="spotc" data-c="">Toutes les adresses</button></div><div class="jrail">'+
   CI.map(c=>{const na=(S.find(x=>x.city===c.n)||{items:[]}).items.length;return '<button class="jcity" data-act="city" data-id="'+c.id+'">'+wimg(c.w,"jcimg",'<span class="cat-ph">'+vig("bromo")+'</span>')+'<span class="ov"><b>'+esc(c.n)+'</b><span>'+esc(ENX()?c.daysE:c.days)+(na?' · '+na+' adresse'+(na>1?"s":""):"")+'</span></span></button>';}).join("")+'</div>';
  h+='<div class="row between"><h2>À goûter</h2><button class="linkbtn small" data-act="catc" data-c="food">'+food.length+' plats</button></div><div class="jrail">'+
   food.slice(0,14).map(([x,i])=>'<button class="jfood" data-act="opencat" data-i="'+i+'">'+wimg(x.w,"jfimg",'<span class="cat-ph"></span>')+'<span>'+esc(x.n)+'</span></button>').join("")+'</div>';
  $("#app").innerHTML=h;}

/* ---------- Fiche ville : grande photo, repères, onglets (Voir · Manger · Adresses · Pratique) ---------- */
const CTAB={};
function spotCard(x,en){return '<article class="card plain spot'+(x.mine?" mine":"")+'"><div class="row between"><h3 class="notr">'+esc(x.n)+'</h3><span class="tag">'+esc(x.type)+'</span></div><span class="small muted">'+ik("pin")+' '+esc(x.where)+(x.mine?' · <span class="minetag">Notre carte</span>':"")+'</span><p>'+esc(en?x.en:x.fr)+'</p><span class="small muted">'+(x.src==="Notre carte"?'<a href="'+esc(x.g)+'" target="_blank" rel="noopener">Ouvrir dans Google Maps ↗</a>':'Vérifié en '+esc(x.chk)+' · <a href="'+esc(x.u)+'" target="_blank" rel="noopener">Source : '+esc(x.src)+' ↗</a>'+(x.g?' · <a href="'+esc(x.g)+'" target="_blank" rel="noopener">Plan ↗</a>':""))+'</span></article>';}
/* Fiche ville, façon Wikivoyage : Comprendre (intro, quartiers), puis onglets Voir, Faire, Manger, Sortir, Dormir, Environs, Adresses, Pratique.
   Textes : countries/<pays>/cityx.js (window.CITYX[id] : i = [fr, en], listes [nom, fr, en]). Source d'inspiration : fr.wikivoyage.org (CC BY-SA). */
function cxList(L,en){return '<ol class="cxl">'+L.map((x,j)=>'<li><span class="cxn">'+(j+1)+'</span><div><b>'+esc(x[0])+'</b><p>'+esc(en&&x[2]?x[2]:x[1])+'</p></div></li>').join("")+'</ol>';}
function cityView(){const c=(window.CITIES||[]).find(x=>x.id===ROUTE.id);if(!c)return go("map");const en=ENX(),p=PROV[c.k]||{},isl=ISLOF(c.k),X=(window.CITYX||{})[c.id]||{};
  const ci=CATALOG.findIndex(x=>x.n===c.n),seen=new Set();
  const voir=CATALOG.map((x,i)=>[x,i]).filter(([x])=>x.c==="place"&&x.n!==c.n&&x.k===c.k).filter(([x])=>!seen.has(x.n)&&seen.add(x.n));
  const near=CATALOG.map((x,i)=>[x,i]).filter(([x])=>x.c==="place"&&(c.near||[]).includes(x.n)&&!seen.has(x.n));
  const manger=CATALOG.map((x,i)=>[x,i]).filter(([x])=>x.c==="food"&&x.k===c.k);
  const adr=((window.SPOTS||[]).find(x=>x.city===c.n)||{items:[]}).items,n=k=>(X[k]||[]).length;
  const tabs=[["voir","Voir",voir.length+n("v")],["faire","Faire",n("f")],["manger","Manger",manger.length+n("m")],["sortir","Sortir",n("s")],["dormir","Dormir",n("d")],["env","Aux environs",near.length+n("e")],["adr","Adresses",adr.length],["prat","Pratique",0]].filter(t_=>t_[0]==="prat"||t_[2]);
  let tb=CTAB[c.id]&&tabs.some(t_=>t_[0]===CTAB[c.id])?CTAB[c.id]:tabs[0][0];
  const grid=L=>'<div class="cgrid2">'+L.map(([x,i])=>'<button class="gcard" data-act="opencat" data-i="'+i+'">'+wimg(x.w,"gcimg",'<span class="cat-ph">'+vig(x.c==="food"?"pasar":"bromo")+'</span>')+'<b>'+esc(x.n)+'</b>'+(x.k!==c.k&&PROV[x.k]?'<span class="gk">'+esc(PROV[x.k].n.replace(/^(DKI|DI) /,""))+'</span>':"")+'</button>').join("")+'</div>';
  const sub=t=>'<h3 class="cxh">'+esc(t)+'</h3>';
  let h=sheetHero(c.k,{eye:(c.n===p.cap?pTxt("Capitale","Capital","Ibu kota")+" · ":"")+(p.n||""),t:c.n,notr:1,sub:en?c.en:c.fr,btn:'<div class="row"><button class="btn" data-act="openprov" data-k="'+c.k+'">'+ik("map")+' <span>La province : '+esc(p.n||"")+'</span></button>'+(ci>=0?favBtn("c:"+CATALOG[ci].fk):"")+'</div>'})+wimg(c.w,"hero big")+
   '<div class="pfacts"><div><b>'+esc(en?c.daysE:c.days)+'</b><span class="small muted">conseillés</span></div><div><b>'+esc(c.air)+'</b><span class="small muted">'+esc(c.airN)+'</span></div>'+(c.season?'<div><b>'+esc(en?c.seasonE:c.season)+'</b><span class="small muted">meilleure saison</span></div>':"")+'</div>'+
   '<div class="favbar">'+(ci<0?favBtn("v:"+c.id,"lg"):"")+beenBtn(ci>=0?"c:"+CATALOG[ci].fk:"v:"+c.id)+'</div>';
  if(X.i)h+='<div class="cxintro"><h2>Comprendre '+esc(c.n)+'</h2>'+(en?X.i[1]:X.i[0]).split("\n").map(t=>'<p>'+esc(t)+'</p>').join("")+'</div>';
  if(X.q&&X.q.length)h+='<h3 class="cxh">Les quartiers</h3><div class="cxq">'+X.q.map(q=>'<div class="cxqi"><b>'+esc(q[0])+'</b><span class="small">'+esc(en&&q[2]?q[2]:q[1])+'</span></div>').join("")+'</div>';
  h+=(c.tip?'<div class="box note"><h3><span class="nn">'+ik("bulb")+'</span>Bon à savoir</h3><p>'+esc(en&&c.tipE?c.tipE:c.tip)+'</p></div>':"")+
   '<div class="ctabs cxtabs" role="tablist">'+tabs.map(t_=>'<button class="'+(t_[0]===tb?"on":"")+'" role="tab" aria-selected="'+(t_[0]===tb)+'" data-act="ctab" data-id="'+c.id+'" data-g="'+t_[0]+'">'+esc(t_[1])+(t_[2]?' <span class="cnt">'+t_[2]+'</span>':"")+'</button>').join("")+'</div>';
  if(tb==="voir")h+=(voir.length?grid(voir):"")+(n("v")?(voir.length?sub("Aussi à voir"):"")+cxList(X.v,en):"");
  else if(tb==="faire")h+=cxList(X.f,en);
  else if(tb==="manger")h+=(n("m")?sub("Spécialités et bonnes tables")+cxList(X.m,en):"")+(manger.length?sub("À goûter dans la région")+grid(manger):"");
  else if(tb==="sortir")h+=cxList(X.s,en);
  else if(tb==="dormir")h+='<p class="small muted">Où poser son sac, quartier par quartier. Compare ensuite les prix sur ton site de réservation habituel.</p>'+cxList(X.d,en);
  else if(tb==="env")h+=(n("e")?cxList(X.e,en):"")+(near.length?sub("Nos fiches")+grid(near):"");
  else if(tb==="adr")h+='<div class="stack">'+adr.map(x=>spotCard(x,en)).join("")+'</div>';
  else h+='<div class="stack">'+(c.get?'<div class="card plain"><h3>'+ik("plane")+' S\'y rendre</h3><p>'+esc(en?c.getE:c.get)+'</p></div>':"")+(c.move?'<div class="card plain"><h3>'+ik("route")+' Se déplacer</h3><p>'+esc(en?c.moveE:c.move)+'</p></div>':"")+
   (X.w?'<div class="card plain"><h3>'+ik("bulb")+' Prudence</h3><p>'+esc(en?X.w[1]:X.w[0])+'</p></div>':"")+
   '<button class="jprep" data-act="tab" data-v="prep"><span class="di">'+ik("plane")+'</span><span><b>Avant de partir</b><span class="small muted">Visa, argent, papiers, santé : '+prepDone()+' / '+prepTotal()+' réglés</span></span><span class="go">→</span></button>'+
   '<p class="small muted">Repères vérifiés en 12/2026. Horaires et dessertes changent : vérifie avant de réserver.</p></div>';
  const wv=X.wv==null?c.n:X.wv,lk=(u,t_)=>'<a href="'+esc(u)+'" target="_blank" rel="noopener" class="notr">'+esc(t_)+'</a>';
  h+='<p class="small muted credit">Pour aller plus loin : '+[wv?lk("https://fr.wikivoyage.org/wiki/"+encodeURIComponent(wv.replace(/ /g,"_")),"Wikivoyage · "+wv):"",c.src?lk(c.src,srcName(c.src)):""].filter(Boolean).join(" · ")+'</p>';
  const oth=gateCities(c.k).filter(x=>x.id!==c.id);
  if(oth.length)h+='<div class="chips">'+oth.map(x=>'<button class="chip" data-act="city" data-id="'+x.id+'">'+ik("pin")+' '+esc(x.n)+'</button>').join("")+'</div>';
  h+='<button class="btn" data-act="openprov" data-k="'+c.k+'">'+ik("map")+' La province : '+esc(p.n||"")+'</button>';
  $("#app").innerHTML=h;}

/* ---------- Avant de partir : tuiles + tiroir à cocher ---------- */
function prepTotal(){return (window.TIPS||[]).reduce((a,g)=>a+g.items.length,0);}
function prepDone(){const m=(P&&P.prep)||{};return (window.TIPS||[]).reduce((a,g)=>a+g.items.filter((x,i)=>m[g.id+":"+i]).length,0);}
/* Illustrations au trait plein, façon affiche : aplats et dégradés de couchant (style aimé par Antoine, 12/12).
   Un décor commun (ciel, soleil, montagnes, mer) et un motif par rubrique. */
const ILLP={voyage:["#F8E6DA","#F9C9A0","#D8A7A6","#CB9BA6","#E5A08A","#9C7B99","#5A4659"],
  news:["#EEF1F3","#F6D9BF","#B9C7CF","#A7B7C2","#C9D7DC","#8AA2B2","#3E4B5A"],
  music:["#3E3556","#C9748A","#7A5A82","#5F4A72","#A0667E","#3B2F4D","#F4C987"],
  trends:["#FCE7E3","#F7B9A8","#E7A9B3","#D695A6","#F2B6A5","#C98AA0","#6B3E52"],
  history:["#F6EEDD","#EBC89A","#C9A98A","#B8977A","#D9B48F","#9A7B62","#4E3B2E"]};
/* vignette d'affiche : dégradé de la couleur de la rubrique, soleil, collines et grand pictogramme au trait */
function flatCover(col,icon){return '<svg class="fcov" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="fc'+col.slice(1)+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+col+'" stop-opacity=".28"/><stop offset="1" stop-color="'+col+'" stop-opacity=".9"/></linearGradient></defs><rect width="320" height="180" fill="#FBEBDD"/><rect width="320" height="180" fill="url(#fc'+col.slice(1)+')"/>'+
  '<circle cx="232" cy="118" r="44" fill="#F7B36B" opacity=".9"/><path d="M0 128 L70 112 L130 132 L210 104 L270 126 L320 116 V180 H0Z" fill="'+col+'" opacity=".55"/><path d="M0 150 L90 138 L170 156 L250 140 L320 150 V180 H0Z" fill="'+col+'" opacity=".85"/>'+
  '<g transform="translate(40 34) scale(3.4)" fill="none" stroke="#FFF8EE" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+(IK[icon]||"")+'</g></svg>';}
function illus(kind,cls){const c=ILLP[kind]||ILLP.voyage,id="il"+kind;
  let s='<svg class="illus '+(cls||"")+'" viewBox="0 0 800 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="'+id+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient><linearGradient id="'+id+'m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c[4]+'"/><stop offset="1" stop-color="'+c[5]+'"/></linearGradient></defs>'+
   '<rect width="800" height="260" fill="url(#'+id+'s)"/>';
  const sun=kind==="music"?'#F4C987':'#F7A65E';
  s+='<circle cx="'+(kind==="news"?560:kind==="history"?250:kind==="voyage"?470:420)+'" cy="178" r="62" fill="'+sun+'" opacity=".95"/>';
  s+='<path d="M0 150 L120 132 L190 160 L300 120 L370 165 L470 150 L560 118 L640 150 L720 128 L800 140 V190 H0Z" fill="'+c[2]+'"/>';
  s+='<path d="M0 170 L90 158 L170 176 L260 150 L340 182 L430 168 L520 186 L610 160 L700 178 L800 165 V190 H0Z" fill="'+c[3]+'"/>';
  s+='<rect y="186" width="800" height="74" fill="url(#'+id+'m)"/>';
  const rx=kind==="news"?560:kind==="history"?250:kind==="voyage"?470:420;
  for(let i=0;i<7;i++)s+='<rect x="'+(rx-46+i*4)+'" y="'+(196+i*9)+'" width="'+(92-i*8)+'" height="3" rx="1.5" fill="'+sun+'" opacity=".7"/>';
  const ink=c[6];
  if(kind==="voyage"){/* pinisi */s+='<g fill="'+ink+'" transform="translate(380 0)"><path d="M120 214 L300 210 L280 232 L140 234Z"/><path d="M178 210 V120 M238 210 V104" stroke="'+ink+'" stroke-width="3"/><path d="M150 206 L176 132 V204Z"/><path d="M182 204 L236 112 V206Z"/><path d="M242 206 V112 L300 206Z"/></g>'+
    '<g transform="translate(-660 0)"><g fill="#FFF8EE"><circle cx="730" cy="228" r="16"/><circle cx="752" cy="214" r="16"/><circle cx="772" cy="234" r="16"/><circle cx="748" cy="246" r="16"/><circle cx="722" cy="248" r="14"/></g><circle cx="747" cy="233" r="9" fill="#F7CB6B"/></g>';}
  if(kind==="news"){/* Monas et toits de la ville */s+='<g fill="'+ink+'"><path transform="translate(270 0)" d="M160 186 V150 h30 V128 h22 v58Z M232 186 v-44 h40 v44Z M300 186 v-30 h18 v-10 h18 v40Z"/><path d="M640 186 h44 l-8-10 h-28Z"/><path d="M652 176 h20 L666 100 h-8Z"/><path d="M658 100 q4-14 8 0Z" fill="#F7CB6B"/></g>';}
  if(kind==="music"){/* ondes sonores et gong */s+='<g fill="none" stroke="#F4C987" stroke-width="3" stroke-linecap="round" opacity=".85" transform="translate(360 0)"><path d="M150 90 q20 20 0 40"/><path d="M170 76 q36 34 0 68"/><path d="M190 62 q52 48 0 96"/></g><g fill="'+ink+'"><circle cx="640" cy="190" r="34"/><circle cx="640" cy="190" r="12" fill="#F4C987"/><path d="M596 150 h88 v6 h-88Z M602 156 v80 M678 156 v80" stroke="'+ink+'" stroke-width="5"/></g>';}
  if(kind==="trends"){/* palmier et bulles */s+='<g fill="'+ink+'"><path d="M640 236 q6-70 -6-120" stroke="'+ink+'" stroke-width="6" fill="none"/><path d="M634 116 q-40-10 -70 14 q34-6 70-14Z M634 116 q-20-30 -56-34 q26 14 56 34Z M634 116 q20-34 60-30 q-34 8 -60 30Z M634 116 q44 0 66 28 q-34-14 -66-28Z"/></g>'+
    '<g transform="translate(330 -30)"><g fill="#FFF8EE" opacity=".9"><rect x="120" y="70" width="96" height="40" rx="20"/><rect x="230" y="96" width="60" height="30" rx="15"/></g><g fill="'+ink+'" opacity=".55"><circle cx="146" cy="90" r="5"/><circle cx="168" cy="90" r="5"/><circle cx="190" cy="90" r="5"/></g></g>';}
  if(kind==="history"){/* stupas */s+='<g fill="'+ink+'"><path d="M470 186 h200 l-14-14 h-172Z M500 172 h140 l-12-12 h-116Z M526 160 h88 l-10-10 h-68Z"/><path d="M552 150 q18-34 36 0Z"/><path d="M568 120 h4 v-12 h-4Z"/><path d="M506 160 q8-16 16 0Z M618 160 q8-16 16 0Z M484 172 q8-16 16 0Z M640 172 q8-16 16 0Z"/></g>';}
  s+='<g fill="none" stroke="'+ink+'" stroke-width="2.4" stroke-linecap="round" opacity=".7"><path d="M560 60 q8-8 16 0 q8-8 16 0"/><path d="M610 40 q6-6 12 0 q6-6 12 0"/><path d="M660 70 q5-5 10 0 q5-5 10 0"/></g>';
  return s+'</svg>';}
/* ---------- Préparer mon voyage : une vraie to-do list, la date du départ, et une fenêtre centrée par rubrique
   avec les démarches officielles (liens « Faire la démarche ») et des exemples de prestataires reconnus. ---------- */
let PREPI=null;
function tripDays(){if(!P||!P.trip||!/^\d{4}-\d\d-\d\d$/.test(P.trip))return null;return daysBetween(dkey(),P.trip);}
function tipLinks(g,i){return ((window.TIPLINKS||{})[g.id+":"+i])||[];}
function prepView(){const T=window.TIPS||[],en=ENX(),m=(P&&P.prep)||{},tot=prepTotal(),dn=prepDone(),dd=tripDays(),pc=Math.round(dn/Math.max(1,tot)*100);
  let h=hero(dn+" / "+tot,"Découvrir","Préparer mon voyage","h1")+jelajahNav("prep");
  h+='<section class="pbanner">'+illus("voyage")+'<div class="pbo"><span class="eyebrow">Mon prochain voyage</span><b class="pbd">'+(dd==null?"Quand pars-tu ?":dd>1?"J-"+dd:dd===1?"Demain !":dd===0?"C'est le grand jour":"Bon retour !")+'</b>'+
    '<label class="pdate small">'+ik("cal")+'<span>Départ</span><input type="date" id="tripd" value="'+esc((P&&P.trip)||"")+'" min="'+dkey()+'"></label>'+
    '<div class="pring" style="--p:'+pc+'"><span>'+pc+'%</span></div><span class="small pbs">'+dn+' sur '+tot+' réglés'+(dd!=null&&dd>0&&dn<tot?' · '+(tot-dn)+' à faire':"")+'</span></div></section>';
  h+='<p class="muted">Coche au fur et à mesure : ta liste est gardée dans ton profil. Touche une ligne pour les explications, les sources et les liens vers les démarches.</p>';
  h+='<div class="tdcols">'+T.map((g,gi)=>{const k=g.items.filter((x,i)=>m[g.id+":"+i]).length,ok=k===g.items.length;
    return '<section class="tdg'+(ok?" ok":"")+'"><header><span class="di">'+ik(ok?"check":g.ic)+'</span><b>'+esc(en?g.ge:g.g)+'</b><span class="small muted">'+k+' / '+g.items.length+'</span></header><ul class="tdl">'+
      g.items.map((x,i)=>{const kk=g.id+":"+i,on=!!m[kk],L=tipLinks(g,i),d1=L.find(l=>l[3]==="do");
        return '<li class="'+(on?"done":"")+'"><button class="ck" data-act="prepck" data-k="'+kk+'" aria-pressed="'+on+'" aria-label="'+(on?"Décocher":"Cocher")+'">'+(on?ik("check"):"")+'</button><button class="tdt" data-act="prepi" data-g="'+g.id+'" data-i="'+i+'"><span>'+esc(en?x.te:x.t)+'</span>'+(L.length?'<span class="tdlk small">'+ik("ext")+(d1?esc(en?d1[1]:d1[0]):L.length+" lien"+(L.length>1?"s":""))+'</span>':"")+'</button></li>';}).join("")+'</ul></section>';}).join("")+'</div>'+
   '<p class="small muted">Ces règles changent souvent : chaque ligne indique sa source et la date de notre vérification. Les prestataires cités sont des exemples connus, à comparer : aucun partenariat.</p>'+
   '<button class="jprep" data-act="tab" data-v="been"><span class="di">'+ik("stamp")+'</span><span><b>Mon carnet de voyage</b><span class="small muted">Ce que tu as déjà vu et goûté, ce qu\'il te reste à voir</span></span><span class="go">→</span></button>';
  const gi=T.findIndex(g=>g.id===PREPG);
  if(gi>=0){const g=T[gi],pv=T[(gi+T.length-1)%T.length],nx=T[(gi+1)%T.length];
    const src=(n,u)=>u?'<a href="'+esc(u)+'" target="_blank" rel="noopener">Source : '+esc(n)+' ↗</a>':'<span>Source : '+esc(n)+'</span>';
    h+='<div class="sheetbg" data-act="prepx"></div><section class="psheet pdlg" role="dialog" aria-modal="true" aria-label="'+esc(en?g.ge:g.g)+'"><span class="handle" aria-hidden="true"></span>'+
     '<div class="row between"><div class="row"><span class="di big">'+ik(g.ic)+'</span><div><span class="eyebrow">Préparer mon voyage · '+(gi+1)+' / '+T.length+'</span><h2>'+esc(en?g.ge:g.g)+'</h2></div></div><button class="linkbtn" data-act="prepx" aria-label="Fermer">'+ik("cross")+'</button></div>'+
     (g.facts?'<div class="pfacts">'+g.facts.map(f=>'<div><b>'+esc(en?f[2]:f[0])+'</b><span class="small muted">'+esc(en?f[3]:f[1])+'</span></div>').join("")+'</div>':"")+
     '<ul class="pck">'+g.items.map((x,i)=>{const k=g.id+":"+i,on=!!m[k],L=tipLinks(g,i),D=L.filter(l=>l[3]==="do"),E=L.filter(l=>l[3]==="ex");
       return '<li class="'+(on?"done":"")+'" id="pi-'+k.replace(":","-")+'"><button class="ck" data-act="prepck" data-k="'+k+'" aria-pressed="'+on+'" aria-label="'+(on?"Décocher":"Cocher")+'">'+(on?ik("check"):"")+'</button><details'+(PREPI===i?" open":"")+'><summary><b>'+esc(en?x.te:x.t)+'</b></summary><p>'+esc(en?x.en:x.fr)+'</p>'+
        (D.length?'<div class="plinks">'+D.map(l=>'<a class="btn sm primary" href="'+esc(l[2])+'" target="_blank" rel="noopener">'+esc(en?l[1]:l[0])+' ↗</a>').join("")+'</div>':"")+
        (E.length?'<div class="pex"><span class="small muted">Exemples reconnus, à comparer :</span><div class="chips">'+E.map(l=>'<a class="chip sm" href="'+esc(l[2])+'" target="_blank" rel="noopener">'+esc(en?l[1]:l[0])+' ↗</a>').join("")+'</div></div>':"")+
        '<span class="small muted">Vérifié en '+esc(x.chk)+' · '+src(x.src,x.u)+(x.src2?' <span>·</span> '+src(x.src2,x.u2):"")+'</span></details></li>';}).join("")+'</ul>'+
     '<div class="row pnav"><button class="btn" data-act="prepg" data-g="'+pv.id+'">'+ik("back")+' '+esc(en?pv.ge:pv.g)+'</button><button class="btn primary" data-act="prepg" data-g="'+nx.id+'">'+esc(en?nx.ge:nx.g)+' →</button></div></section>';}
  $("#app").innerHTML=h;
  const td=$("#tripd");if(td)td.addEventListener("change",()=>{if(td.value)P.trip=td.value;else delete P.trip;save();render();});
  if(gi>=0&&PREPI!=null){const li=document.getElementById("pi-"+T[gi].id+"-"+PREPI);if(li)setTimeout(()=>li.scrollIntoView({block:"nearest"}),60);}}
function me(){
  const v=voice(),profs=Object.values(DB.profiles).sort((a,b)=>a.created-b.created);
  const lvm=levelOf(P.xp),stm=streakInfo().cur;
  let h=topbar()+'<header class="mehead"><button class="avbtn" data-act="photo" aria-label="Changer la photo de profil">'+avatarHtml(P,"big")+'<span class="avcam">'+ik("camera")+'</span></button><div><span class="eyebrow">'+(PLAT()?"Réglages":esc(t.meTitle))+'</span><h1'+(P.name?' class="notr"':'')+'>'+esc(P.name||t.meTitle)+'</h1><p class="small muted">'+esc(C.name)+' · '+esc(t.level)+' '+lvm.n+' · '+P.xp+' XP</p>'+meAccLine()+'</div></header>'+sayaNav(PLAT()?"settings":"me")+(PLAT()?"":
   '<div class="tiles"><div class="tile"><b>'+stm+'</b><span>'+esc(stm===1?t.streak1:t.streak)+'</span></div><div class="tile"><b>'+lessonsDone()+'</b><span>'+esc(t.lessonsDone)+'</span></div><div class="tile"><b>'+(PLAT()?Object.keys(favs()).length:wordsLearned())+'</b><span>'+(PLAT()?"favoris":esc(t.words))+'</span></div></div>'+(P.photo?'<p class="small"><button class="linkbtn small" data-act="photodel">Retirer ma photo</button></p>':'<p class="small muted">Touche le rond pour ajouter une photo de profil (facultatif).</p>')+"")+shareCard()+'<div class="card plain" id="acccard"><h3>'+esc(t.account)+'</h3>'+accountHtml()+'</div>'+
    '<div class="card plain"><div class="field"><label for="pname">'+esc(t.name)+'</label><input class="input" id="pname" maxlength="24" value="'+esc(P.name)+'"></div>'+
    '<div class="field"><label>'+esc(t.goal)+'</label><div class="seg">'+t.goals.map(g=>'<button class="btn sm'+(P.goal===g[1]?" on":"")+'" data-act="goal" data-g="'+g[1]+'">'+esc(g[0])+'<br><span class="small muted">'+g[1]+' XP</span></button>').join("")+'</div></div></div>'+
    '<div class="card plain"><h3>'+esc(t.audio)+'</h3><div class="row"><button class="btn sm'+(P.slow?" on":"")+'" data-act="slow">'+esc(t.slow(P.slow))+'</button><button class="btn sm" data-act="say" data-t="'+(C.code==="id"?"Selamat pagi! Apa kabar?":"Bonjour ! Comment ça va ?")+'">'+esc(t.test)+'</button><button class="btn sm'+(P.fx!==false?" on":"")+'" data-act="fxtoggle">🔔 '+esc(t.fx)+' : '+(P.fx!==false?"✓":"—")+'</button></div>'+
    '<p class="small '+(v?"":"muted")+'">'+esc(v?t.voiceOk(v.name):t.voiceKo)+'</p></div>'+
    '<div class="card plain"><h3>J\'apprends</h3>'+learnCards()+'</div>'+
    '<div class="card plain"><h3>Langue de l\'appli</h3>'+uiLangBtns()+(UIL!=="fr"&&C.code==="id"?'<p class="small muted">Les leçons sont encore expliquées en français : leur traduction arrive petit à petit.</p>':"")+'</div>'+
    '<div class="card plain"><h3>'+esc(t.theme)+'</h3><div class="seg">'+t.themes.map(x=>'<button class="btn sm'+(DB.theme===x[0]?" on":"")+'" data-act="theme" data-th="'+x[0]+'">'+esc(x[1])+'</button>').join("")+'</div></div>'+
    '<div class="card plain"><h3>Affichage</h3><p class="small muted">Automatique : l\'appli s\'adapte à ton appareil (souris ou doigt, taille de l\'écran).</p><div class="seg">'+[["auto","Automatique"],["pc","Ordinateur"],["tab","Tablette"],["tel","Téléphone"]].map(x=>'<button class="btn sm'+((DB.dev||"auto")===x[0]?" on":"")+'" data-act="dev" data-d="'+x[0]+'">'+esc(x[1])+'</button>').join("")+'</div></div>'+
    '<div class="card plain"><h3>'+esc(t.profiles)+'</h3><div class="stack">'+profs.map(p=>'<div class="prof'+(p.id===P.id?" cur":"")+'">'+avatarHtml(p)+'<span class="t"><b>'+esc(p.name||"—")+'</b><br><span class="small muted">'+COURSES[p.course].flag+' '+esc(COURSES[p.course].name)+' · ⭐ '+p.xp+'</span></span>'+
      (p.id===P.id?'<span class="small muted">'+esc(t.current)+'</span>':'<button class="btn sm" data-act="useprof" data-p="'+p.id+'">'+esc(t.switchTo)+'</button><button class="btn sm danger" data-act="delprof" data-p="'+p.id+'">'+esc(confirm_==="del"+p.id?t.delConfirm:"✕")+'</button>')+'</div>').join("")+'</div>'+
    '<button class="btn sm" data-act="newprof">'+esc(t.addProf)+'</button></div>'+
    '<div class="card plain"><h3>'+esc(t.backup)+'</h3><div class="row"><button class="btn sm" data-act="export">'+esc(t.exp)+'</button><button class="btn sm" data-act="import">'+esc(t.imp)+'</button></div></div>'+
    (installEvt&&!standalone()?'<button class="btn primary" data-act="install">'+esc(t.install)+'</button>':isIOS&&!standalone()?'<p class="small muted">'+t.iosInstall+'</p>':"")+
    '<div class="row" style="justify-content:center"><button class="linkbtn small" data-act="reset">'+esc(confirm_==="reset"?t.resetConfirm:t.reset)+'</button></div>'+
    '<p class="small muted center">'+esc(t.keys)+'</p><p class="small muted center">'+esc(t.about)+'</p>';
  $("#app").innerHTML=h;
  const inp=$("#pname");if(inp)inp.addEventListener("change",()=>{P.name=inp.value.trim().slice(0,24)||P.name;save();});
}
function exportData(){
  const blob=new Blob([JSON.stringify(DB,null,1)],{type:"application/json"}),a=document.createElement("a");
  a.href=URL.createObjectURL(blob);a.download="kita-belajar-"+dkey()+".json";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);
}
$("#importfile").addEventListener("change",e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();
  r.onload=async()=>{try{const d=JSON.parse(r.result);if(!d||!d.profiles)throw 0;Object.values(d.profiles).forEach(p=>{fixProfile(p);const mine=DB.profiles[p.id];if(!mine||(p.updated||0)>=(mine.updated||0))DB.profiles[p.id]=p;});
    if(!DB.cur||!DB.profiles[DB.cur])DB.cur=d.cur||Object.keys(DB.profiles)[0];P=DB.profiles[DB.cur];await loadCourse(P.course);save();toast(t.impOk);go("home");}catch(err){toast(t.impKo);}};
  r.readAsText(f);e.target.value="";
});

/* =====================================================================
   20. Synchronisation optionnelle (Supabase), comme ZCENE
   ===================================================================== */
const CFG=window.KB_CONFIG||{};
const SYNC={on:!!(CFG.supabaseUrl&&CFG.supabaseKey),sb:null,user:null,state:"",busy:false,sent:false};
/* ligne compte sous le nom : se déconnecter, ou se connecter quand on explore sans compte */
function meAccLine(){
  if(!SYNC.on)return "";
  if(SYNC.user)return '<p class="small muted meacc">'+esc(SYNC.user.email||"")+' · <button class="linkbtn small" data-act="logout">'+esc(t.logout)+'</button></p>';
  return '<p class="small meacc"><button class="linkbtn small" data-act="meacc">'+esc(UIL==="fr"?"Se connecter ou créer un compte":"Sign in or create an account")+'</button></p>';}
function accountHtml(){
  if(!SYNC.on)return '<p class="small muted">'+esc(t.accountOff)+'</p>';
  if(SYNC.user)return '<p class="small">'+esc(t.logged(SYNC.user.email||""))+'</p><p class="small">'+esc(SYNC.state==="err"?t.syncErr:t.synced)+'</p><button class="btn sm" data-act="logout">'+esc(t.logout)+'</button>';
  return authForm();
}
async function syncInit(){
  if(!SYNC.on)return;
  authUrlError();
  if(/type=recovery/.test(location.hash)){RECOVER=true;render();}
  let ok;SYNC.ready=new Promise(r=>ok=r);
  try{
    await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js");
    SYNC.sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:"implicit"}});
    const {data}=await SYNC.sb.auth.getSession();SYNC.user=data&&data.session?data.session.user:null;
    SYNC.sb.auth.onAuthStateChange((ev,s)=>{if(ev==="PASSWORD_RECOVERY"&&!RECOVER){RECOVER=true;setTimeout(render,0);}const was=SYNC.user;SYNC.user=s?s.user:null;if(SYNC.user&&!was){AUTH={msg:"",err:false};DB.guest=false;syncPull();}else if(ROUTE.v==="me"||ROUTE.v==="welcome")render();});
    ok();
    if(SYNC.user)await syncPull();else if(ROUTE.v==="welcome")render();
  }catch(e){SYNC.state="err";ok&&ok();}
}
async function syncPull(){
  if(!SYNC.sb||!SYNC.user)return;
  try{
    const {data,error}=await SYNC.sb.from("learn_state").select("data").eq("user_id",SYNC.user.id).maybeSingle();
    if(error)throw error;
    const remote=data&&data.data;let changed=false;
    if(remote&&remote.profiles){Object.values(remote.profiles).forEach(p=>{fixProfile(p);const mine=DB.profiles[p.id];if(!mine){DB.profiles[p.id]=p;changed=true;return;}
        const mg=mergeProfile(mine,p),s0=JSON.stringify(mine);if(JSON.stringify(mg)!==s0){Object.keys(mine).forEach(k=>delete mine[k]);Object.assign(mine,mg);changed=true;}});
      (remote.deleted||[]).forEach(id=>{if(DB.profiles[id]&&id!==DB.cur){delete DB.profiles[id];changed=true;}});}
    if(changed||!P){if(!DB.cur||!DB.profiles[DB.cur])DB.cur=remote&&remote.cur&&DB.profiles[remote.cur]?remote.cur:Object.keys(DB.profiles)[0]||null;P=DB.cur?DB.profiles[DB.cur]:null;if(P){await loadCourse(P.course);}try{localStorage.setItem(KEY,JSON.stringify(DB));}catch(e){}}
    SYNC.state="ok";if(P)await syncPush();
  }catch(e){SYNC.state="err";}
  ROUTE=parseHash();render();
}
async function syncPush(){
  if(!SYNC.sb||!SYNC.user||SYNC.busy||!Object.keys(DB.profiles).length)return;SYNC.busy=true;
  try{const {error}=await SYNC.sb.from("learn_state").upsert({user_id:SYNC.user.id,data:DB,updated_at:new Date().toISOString()});SYNC.state=error?"err":"ok";}
  catch(e){SYNC.state="err";}
  SYNC.busy=false;
}
addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")syncPush();else if(SYNC.user)syncPull();});

/* =====================================================================
   21. Événements
   ===================================================================== */
/* Carrousels et frise à la souris : on attrape et on fait glisser (le doigt garde le défilement natif). */
(function(){let D=null;
  addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0)return;const c=e.target.closest(".carou,.frise,.artgrid");if(!c||c.scrollWidth<=c.clientWidth+4)return;D={c,x:e.clientX,l:c.scrollLeft,m:0};});
  addEventListener("pointermove",e=>{if(!D)return;const dx=e.clientX-D.x;D.m=Math.max(D.m,Math.abs(dx));if(D.m>5){D.c.classList.add("dragging");D.c.scrollLeft=D.l-dx;}});
  addEventListener("pointerup",()=>{if(!D)return;const c=D.c,m=D.m;D=null;if(m>5){const stop=ev=>{ev.stopPropagation();ev.preventDefault();};addEventListener("click",stop,{capture:true,once:true});setTimeout(()=>removeEventListener("click",stop,{capture:true}),50);}setTimeout(()=>c.classList.remove("dragging"),0);});
  /* molette verticale sur la frise = défilement horizontal, tant qu'il reste de la place */
  addEventListener("wheel",e=>{const f=e.target.closest(".frise");if(!f||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const max=f.scrollWidth-f.clientWidth;if(max<4)return;
    if((e.deltaY>0&&f.scrollLeft<max-1)||(e.deltaY<0&&f.scrollLeft>0)){e.preventDefault();f.scrollLeft+=e.deltaY;}},{passive:false});
  addEventListener("keydown",e=>{if(ROUTE.v!=="history"||e.target.closest("input,textarea")||(e.key!=="ArrowRight"&&e.key!=="ArrowLeft"))return;
    const E=ERAS.filter(er=>HISTORY.some(x=>x.e===er[0])),i=E.findIndex(er=>er[0]===HERA),n=e.key==="ArrowRight"?Math.min(E.length-1,i+1):Math.max(0,i<0?0:i-1);
    if(E[n]){e.preventDefault();const b=document.querySelector('.fera[data-e="'+E[n][0]+'"]');if(b)b.click();}});})();
function applyTheme(){const r=document.documentElement;if(DB.theme==="auto")delete r.dataset.theme;else r.dataset.theme=DB.theme;}
document.addEventListener("input",e=>{if(e.target.id==="gq"){searchRun(e.target.value);return;}if(e.target.id!=="catq")return;const q=e.target.value.trim().toLowerCase();let n=0;const ch=document.querySelector(".cathome"),ca=document.querySelector(".catall");if(ch&&ca){ch.hidden=!!q;ca.hidden=!q;}
  document.querySelectorAll(".catgrid .ccat").forEach(c=>{const ok=!q||c.dataset.name.includes(q);c.hidden=!ok;if(ok)n++;});const z=document.querySelector(".catnone");if(z)z.hidden=n>0;});
document.addEventListener("click",async e=>{
  const el=e.target.closest("[data-act]");if(!el)return;
  if(MDRAG&&Date.now()-MDRAG<350&&el.closest("#imap"))return;
  const a=el.dataset.act,i=+el.dataset.i;HIT=hitSel(el);
  const st=ROUTE.v==="lesson"?ls(ROUTE.id):null;
  if(a!=="reset"&&a!=="delprof")confirm_=null;
  switch(a){
    /* navigation */
    case "tab":if(el.dataset.v==="path")path.scrolled=false;if((el.dataset.v==="game"||el.dataset.v==="quiz")&&GM&&GM.i>=GN)GM=null;go(el.dataset.v);return;
    case "isl":{const z=el.dataset.z;if(MAPSEL&&(z==="all"||ISLOF(MAPSEL)[0]!==z))MAPSEL=null;if(el.dataset.go||!$("#mstage")){MAPZ=z;mapInit.z=null;go("carte");return;}
      if(!el.closest(".mapstage"))window.scrollTo({top:0,behavior:"smooth"});mZone(z);mapPop();return;}
    case "prov":if($("#mstage"))mPick(el.dataset.k);return;
    case "onmap":MAPSEL=el.dataset.k;MAPZ=ISLOF(MAPSEL)[0];mapInit.z=null;go("carte");return;
    case "mpclose":MAPSEL=null;mapPop();mSet(mTarget(),true);return;
    case "mzoom":{const S=mStage();if(S)mZoomAt(+el.dataset.d>0?1.8:1/1.8,S.r.width/2,S.r.height/2);return;}
    case "openprov":go({v:"prov",id:el.dataset.k});return;
    case "back":{if(NAVD>0){history.back();return;}const v=ROUTE.v;go(v==="prov"?"carte":v==="cat"?"catalog":v==="it"?"itins":v==="favs"?"me":tabOf(v)!==v?tabOf(v):"home");return;}
    case "shint":{const i=$("#gq");if(i){i.value=el.dataset.q;searchRun(el.dataset.q);}return;}
    case "tournext":TOUR++;tourShow();return;
    case "tourend":tourEnd();if(ROUTE.v==="home")render();return;
    case "newsf":NEWSF=el.dataset.f;NEWSO=null;break;
    case "newso":NEWSO=+el.dataset.i;break;
    case "newsx":NEWSO=null;break;
    case "newsall":NEWSALL=!NEWSALL;break;
    case "hera":HERA=HERA===el.dataset.e?null:el.dataset.e;render();{const f=document.querySelector(".fera.on");if(f&&f.parentNode.scrollWidth>f.parentNode.clientWidth)f.parentNode.scrollLeft=f.offsetLeft-f.parentNode.clientWidth/2+f.clientWidth/2;}return;
    case "muso":MUSO=el.dataset.k||null;break;
    case "spot":SPOTON=!SPOTON;break;
    case "tro":{const i=+el.dataset.i;TRO=i<0?null:i;break;}
    case "topo":{const i=+el.dataset.i;TOPO=i<0?null:i;break;}
    case "vz":VZ=el.dataset.z;break;
    case "vjump":{const t=document.getElementById(el.dataset.id);if(t)t.scrollIntoView({behavior:"smooth",block:"start"});return;}
    case "car":{const c=el.parentNode.querySelector(".carou");if(c)c.scrollBy({left:(+el.dataset.d)*c.clientWidth*.85,behavior:"smooth"});return;}
    case "heroopen":heroOpen();return;
    case "bretry":{const L=LESSONS[ROUTE.id];(L.qs||[]).forEach((_,k)=>{delete st.ans["qs"+k];});if(st.qi)st.qi.qs=0;break;}
    case "gretry":{const L=LESSONS[ROUTE.id];(L.bilan||[]).forEach((_,k)=>{delete st.ans["bilan"+k];});if(st.qi)st.qi.bilan=0;break;}
    case "herox":HED=null;heroRender();return;
    case "herolater":P.heroLater=1;save();render();return;
    case "herosil":HED.s=+el.dataset.s;heroRender();return;
    case "herocol":HED.c=el.dataset.c;heroRender();return;
    case "herog":HED.g=el.dataset.g;heroRender();return;
    case "herosave":{const inp=$("#heron"),n=(inp&&inp.value||"").trim().slice(0,16);if(!n){toast("Donne-lui un prénom.");if(inp)inp.focus();return;}
      P.hero={n,s:HED.s,c:HED.c,g:HED.g};HED=null;heroRender();save();render();toast(n+" est prêt"+(P.hero.g==="m"||C.code!=="fr"?"":"e")+" pour le voyage !");return;}
    case "tourstart":TOUR=0;tourShow();return;
    case "onbhide":P.onbDone=1;save();render();return;
    case "opencat":go({v:"cat",id:el.dataset.i});return;
    case "catc":CATF.c=el.dataset.c;CATF.tag=null;CATF.mine=false;if(ROUTE.v!=="catalog"){go("catalog");return;}window.scrollTo(0,0);break;
    case "city":go({v:"ville",id:el.dataset.id});return;
    case "ctab":CTAB[el.dataset.id]=el.dataset.g;break;
    case "spotc":SPOTC=el.dataset.c||"";SPOTO=null;if(ROUTE.v!=="spots"){go("spots");return;}break;
    case "spoto":{const i=+el.dataset.i;SPOTO=i<0||SPOTO===i?null:i;render();if(SPOTO!=null){const f=document.querySelector(".spfiche");if(f)f.scrollIntoView({behavior:"smooth",block:"nearest"});}return;}
    case "jedit":JEDIT=!JEDIT;break;
    case "jtog":{const k=el.dataset.v;let a=jOn().slice();a=a.includes(k)?a.filter(x=>x!==k):JTILES.map(x=>x[0]).filter(x=>a.includes(x)||x===k);if(a.length){P.jt=a;save();}break;}
    case "jdisc":DISC=(DISC||0)+1;break;
    case "prepg":PREPG=el.dataset.g;PREPI=null;break;
    case "prepi":PREPG=el.dataset.g;PREPI=+el.dataset.i;break;
    case "prepx":PREPG=null;break;
    case "prepck":{P.prep=P.prep||{};const k=el.dataset.k;if(P.prep[k])delete P.prep[k];else P.prep[k]=1;save();break;}
    case "cattag":CATF.tag=CATF.tag===el.dataset.g?null:el.dataset.g;break;
    case "catmine":CATF.mine=!CATF.mine;CATF.c="all";CATF.tag=null;window.scrollTo(0,0);break;
    case "been":{const k=el.dataset.k,B=been();if(B[k])delete B[k];else{B[k]=Date.now();toast(beenLab(k,true)+" : ajouté à ton carnet de voyage");}save();
      if($("#mstage")&&MAPSEL){mapPop();const v=$('#imap .pv[data-k="'+MAPSEL+'"]');if(v)v.classList.toggle("been",beenProv().includes(MAPSEL));return;}break;}
    case "fv":{const k=el.dataset.k,F=favs();if(F[k])delete F[k];else{F[k]=Date.now();toast("Ajouté à tes favoris");}save();break;}
    case "colpick":COLPICK=COLPICK===el.dataset.k?null:el.dataset.k;break;
    case "colt":{const c=cols().find(x=>x.id===el.dataset.c),k=el.dataset.k;if(!c)break;const j=c.items.indexOf(k);if(j>=0)c.items.splice(j,1);else{c.items.push(k);favs()[k]=favs()[k]||Date.now();}save();break;}
    case "colnew":{const inp=$("#newcol"),n=(inp&&inp.value||"").trim();if(!n)return;const c={id:uid(),n:n.slice(0,40),items:el.dataset.k?[el.dataset.k]:[]};if(el.dataset.k)favs()[el.dataset.k]=favs()[el.dataset.k]||Date.now();cols().push(c);save();toast("Collection créée");break;}
    case "colopen":FAVF.col=el.dataset.c;window.scrollTo(0,0);break;
    case "colback":FAVF.col=null;break;
    case "colren":{const c=cols().find(x=>x.id===el.dataset.c);if(!c)break;const n=prompt("Nouveau nom",c.n);if(n&&n.trim())c.n=n.trim().slice(0,40);save();break;}
    case "coldel":{const id=el.dataset.c;if(confirm_!=="col"+id){confirm_="col"+id;break;}P.cols=cols().filter(x=>x.id!==id);FAVF.col=null;confirm_=null;save();break;}
    case "favty":FAVF.ty=el.dataset.t;break;
    case "photo":pickPhoto();return;
    case "photodel":delete P.photo;save();break;
    case "pubopt":{const o=shareCfg();o[el.dataset.o]=!o[el.dataset.o];save();break;}
    case "pubpreview":{const u=await shareLink();location.hash=u.split("#")[1];return;}
    case "pubshare":{const u=await shareLink();try{if(navigator.share){await navigator.share({title:"Mon profil Kita Belajar",url:u});return;}await navigator.clipboard.writeText(u);toast("Lien copié : colle-le où tu veux");}catch(e){prompt("Copie ce lien :",u);}return;}
    case "openit":go({v:"it",id:el.dataset.id});return;
    case "toc":{const x=document.getElementById(el.dataset.id);if(x)window.scrollTo({top:x.getBoundingClientRect().top+scrollY-70,behavior:"smooth"});return;}
    case "gpick":if(!GM||GM.pick!=null)return;GM.pick=el.dataset.k;if(GM.pick===GM.qs[GM.i].k){GM.score++;fx(true);}else fx(false);break;
    case "gorderpick":{if(!GM||GM.pick!=null)return;const q=GM.qs[GM.i];GM.pick=+el.dataset.i;if(GM.pick===Math.min(q.a,q.b)){GM.score++;fx(true);}else fx(false);break;}
    case "gnext":GM.i++;GM.pick=null;window.scrollTo(0,0);break;
    case "gwhere":gameNewWhere();window.scrollTo(0,0);break;
    case "gorder":gameNewOrder();window.scrollTo(0,0);break;
    case "openunit":{const u=C.units.find(x=>x.n===+el.dataset.n);if(!u)return;const ls_=u.items.filter(i=>i.type==="lesson"),f=ls_.find(i=>!itemDone(i))||ls_[0];if(f)openItem(f.id);return;}
    case "trippre":{const n=C.units.find(u=>u.optional)?.n;if(n){P.open=P.open||{};P.open[n]=true;save();}path.scrolled=true;go("path");setTimeout(()=>{const u=document.getElementById("unit-"+n);if(u)try{u.scrollIntoView({block:"start"});}catch(e){}},50);return;}
    case "pathlevel":{const p=pathState();p.level=el.dataset.id;const units=C.units.filter(u=>pUnitLevel(u)===p.level),nx=nextItem(),u=nx&&unitOfItem(nx.id);p.unit=u&&pLevel(LESSONS[nx.id])===p.level?u.n:units[0]?.n||null;render();return;}
    case "pathunit":{const p=pathState(),n=+el.dataset.n;p.unit=p.unit===n?null:n;render();const b=document.querySelector('[data-act="pathunit"][data-n="'+n+'"]');if(b)b.focus({preventScroll:true});return;}
    case "unit":{const n=+el.dataset.n,u=document.getElementById("unit-"+n);P.open=P.open||{};P.open[n]=!(u&&u.classList.contains("open"));path.scrolled=true;break;}
    case "atelier":{P.open=P.open||{};P.open[1]=true;P.open[2]=true;path.scrolled=true;save();render();const u=document.getElementById("unit-1");if(u)try{u.scrollIntoView({block:"start",behavior:"smooth"});}catch(e){}return;}
    case "open":openItem(el.dataset.id);return;
    case "say":hush();speak(el.dataset.t,el.dataset.w);return;
    /* accueil */
    case "uilang":DB.ui=el.dataset.l;if(P){P.ui=DB.ui;}await uiSet(DB.ui);save();if(window.CTXL&&window.CTXL!==DB.ui&&window.CTXL!=="fr"){location.reload();return;}if(P){await loadCourse(P.course);}render();return;
    case "lsw":LSW=!LSW;lswRender();return;
    case "lswx":{LSW=false;lswRender();const hb=document.querySelector(".hlang");if(hb)hb.focus();return;}
    case "learn":await switchCourse(el.dataset.c);return;
    case "uireset":delete DB.ui;W.course=null;save();render();return;
    case "wcourse":W.course=el.dataset.c;W.name=($("#wname")||{}).value||W.name;welcome();return;
    case "wgo":{W.name=(($("#wname")||{}).value||"").trim();if(!W.course)return;
      const fallback=SYNC.user&&SYNC.user.email?SYNC.user.email.split("@")[0]:"";const p=newProfile(W.name||fallback||(W.course==="id"?"Pelajar":"Élève"),W.course);p.ui=UIL;DB.profiles[p.id]=p;DB.cur=p.id;P=p;W={name:"",course:null};
      await loadCourse(P.course);save();go("home");return;}
    case "startpick":{const s=el.dataset.s;P.onb=s;save();if(s==="test")go("placement");else if(s==="units")go("path");else if(s==="pre"){const f=window.KBPED.pre[C.code][0];P.last=f;save();openItem(f);}else if(s==="zero"){const f=C.lessonIds[0];P.last=f;save();go({v:"lesson",id:f});}else go("home");return;}
    /* leçon */
    case "go":hush();st.step=i;st.sheet=null;flipped=false;window.scrollTo(0,0);break;
    case "play":{hush();const lines=LESSONS[ROUTE.id].dialogues[+el.dataset.d].lines,d=+el.dataset.d;
      const hl=k=>document.querySelectorAll('[data-dlg="'+d+'"] .line').forEach((x,j)=>x.classList.toggle("speaking",j===k));
      lines.forEach((l,k)=>speak(l[2],l[1],()=>hl(k),k===lines.length-1?()=>hl(-1):null));return;}
    case "slow":P.slow=!P.slow;break;
    case "fxtoggle":P.fx=P.fx===false;if(P.fx)fx(true);break;
    case "reveal":st.reveal[el.dataset.k]=!st.reveal[el.dataset.k];break;
    case "ans":{const sec=el.dataset.sec,k=+el.dataset.k,id=sec+i,q=LESSONS[ROUTE.id][sec][i];
      const r=st.ans[id]||(st.ans[id]={t:[],ok:false});if(r.ok)return;
      if(k===q[2]){r.ok=true;qGain(id,r.t.length?5:10);rec(true);fx(true);if(!el.closest(".qflow.done"))st.sheet={sec,i};}
      else if(!r.t.includes(k)){if(!r.t.length){rec(false);addMist("L|"+ROUTE.id+"|"+sec+"|"+i);}r.t.push(k);fx(false);}
      break;}
    case "kbx":{const key=el.dataset.key||"",op=el.dataset.op,k=el.dataset.p!=null?+el.dataset.p:+el.dataset.k;
      const inp=op==="type"?document.querySelector('.kbxin[data-key="'+key+'"]'):null,typed=inp?inp.value:"";
      if(key==="mist"){if(RS.ans!=null)return;const ref=RS.queue[RS.i],x=qResolve(ref);RS.ka=RS.ka||{t:[],ok:false};
        const res=KBX.act(x.q,RS.ka,op,k,typed);if(!res)break;RS.ans=res==="ok"?x.q[2]:-1;RS.n++;const ok=res==="ok";rec(ok);fx(ok);
        if(ok){RS.ok++;P.mist=P.mist.filter(r=>r!==ref);P.stat.fixed=(P.stat.fixed||0)+1;gain(5);}break;}
      const [sec,qi]=key.split("|"),ix=+qi,q=LESSONS[ROUTE.id][sec][ix],kid=sec+ix,r=st.ans[kid]||(st.ans[kid]={t:[],ok:false});
      const before=r.t.length,res=KBX.act(q,r,op,k,typed);
      if(res==="ok"){qGain(kid,r.t.length?5:10);rec(true);fx(true);if(!el.closest(".qflow.done"))st.sheet={sec,i:ix};}
      else if(res==="ko"){if(!before){rec(false);addMist("L|"+ROUTE.id+"|"+sec+"|"+ix);}fx(false);}
      break;}
    case "chtok":{const c=chState(st,ROUTE.id).b[+el.dataset.j];if(c.res===true)return;c.sel.push(+el.dataset.k);c.res=null;break;}
    case "chun":{const c=chState(st,ROUTE.id).b[+el.dataset.j];if(c.res===true)return;c.sel.splice(+el.dataset.p,1);c.res=null;break;}
    case "chclear":{const c=chState(st,ROUTE.id).b[+el.dataset.j];c.sel=[];c.res=null;break;}
    case "chcheck":{const j=+el.dataset.j,b=chData(ROUTE.id).build[j],c=chState(st,ROUTE.id).b[j];
      const ok=norm(c.sel.map(k=>b.toks[k]).join(" "))===norm(b.ans.join(" "));const first=c.res==null&&!c.tried;c.tried=true;c.res=ok;rec(ok);fx(ok);if(ok){qGain("cb"+j,first?15:5);speak(b.txt);}break;}
    case "chtype":{e.preventDefault();const j=+el.dataset.j,w=chData(ROUTE.id).words[j],c=chState(st,ROUTE.id).w[j],inp=document.querySelector('.chin[data-j="'+j+'"]');
      c.v=(inp?inp.value:c.v).trim();if(!c.v)return;const m=wordMatch(c.v,w[1]);const first=!c.tried;c.tried=true;c.res=m.ok;rec(m.ok);fx(m.ok);
      if(m.ok){qGain("cw"+j,first?10:3);speak(w[1]);}break;}
    case "qnext":{const sh=st.sheet;st.sheet=null;if(sh){st.qi=st.qi||{};st.qi[sh.sec]=sh.i+1;}render();
      const el2=sh&&document.getElementById("qf-"+sh.sec);if(el2&&el2.scrollIntoView)try{el2.scrollIntoView({block:"center",behavior:"smooth"});}catch(e){}return;}
    case "sxnext":{const R=sxScreens(LESSONS[ROUTE.id]);sxState(st,R);sxNext(st,R);break;}
    case "sxgo":{const R=sxScreens(LESSONS[ROUTE.id]),x=sxState(st,R);hush();x.p=Math.max(0,Math.min(R.length-1,i));x.re=0;x.note=-1;st.sheet=null;window.scrollTo(0,0);break;}
    case "sxresume":{const R=sxScreens(LESSONS[ROUTE.id]),x=sxState(st,R);x.p=Math.max(1,Math.min(R.length-1,x.max||1));x.re=0;x.note=-1;st.sheet=null;window.scrollTo(0,0);break;}
    case "sxre":{const R=sxScreens(LESSONS[ROUTE.id]),x=sxState(st,R),s=R[x.p].s,pend=sxPending(st,R,s===2?null:s);if(pend.length){x.p=pend[0].k;x.re=1;x.note=-1;st.sheet=null;}window.scrollTo(0,0);break;}
    case "sxnote":{const R=sxScreens(LESSONS[ROUTE.id]),x=sxState(st,R);x.note=x.note===i?-1:i;break;}
    case "sxflip":{const R=sxScreens(LESSONS[ROUTE.id]),x=sxState(st,R),w=(LESSONS[ROUTE.id].words||[])[i];if(w)speak(w[1]);if(!x.fl.includes(i))x.fl.push(i);break;}
    case "sxfinish":finishLesson(ROUTE.id);break;
    case "sxretry":{const L=LESSONS[ROUTE.id],sec=L.kind==="gram"?"bilan":"quiz",R=sxScreens(L),x=sxState(st,R);(L[sec]||[]).forEach((_,k)=>{delete st.ans[sec+k];});if(st.qi)st.qi[sec]=0;x.p=Math.max(0,R.findIndex(y=>y.k==="q"&&y.sec===sec));x.re=0;st.sheet=null;window.scrollTo(0,0);break;}
    case "sxoff":P.sxOff=1;save();break;
    case "sxon":P.sxOff=0;save();break;
    case "vstop":VSTOP=+el.dataset.i;render();return;
    case "vstart":P.start0=1;save();openItem(el.dataset.id);return;
    case "vunit":{const u=(C.units||[]).find(x=>x.n===+el.dataset.u);if(u&&u.items[0])pathSelect(u.items[0].id);go({v:"path"});return;}
    case "flip":flipped=!flipped;break;
    case "card":{const n=LESSONS[ROUTE.id].words.length;st.card=(st.card+ +el.dataset.d+n)%n;flipped=false;break;}
    case "know":{const n=LESSONS[ROUTE.id].words.length;
      if(st.known.includes(st.card)){st.known=st.known.filter(x=>x!==st.card);srsKnow(ROUTE.id,st.card,false);}
      else{st.known.push(st.card);srsKnow(ROUTE.id,st.card,true);gain(2);st.card=(st.card+1)%n;flipped=false;}break;}
    case "chip":{const s=st.blanks.indexOf(null);if(s>-1){st.blanks[s]=i;st.checked=false;}break;}
    case "ungap":st.blanks[i]=null;st.checked=false;break;
    case "check":st.checked=true;if(st.blanks.every((v,k)=>v===k)&&!st.bdone){st.bdone=true;gain(20);}break;
    case "regap":st.blanks=st.blanks.map(()=>null);st.checked=false;break;
    case "cando":st.cando=st.cando.includes(i)?st.cando.filter(x=>x!==i):st.cando.concat(i);break;
    case "redo":{const keep=P.L[ROUTE.id]||{};P.L[ROUTE.id]=Object.assign(fresh(ROUTE.id),{done:!!keep.done,sec:keep.sec||0,xq:keep.xq||[],pct:keep.pct},keep.best!=null?{best:keep.best,passed:keep.passed}:{});flipped=false;window.scrollTo(0,0);break;}
    case "finishto":if(finishLesson(ROUTE.id))openItem(el.dataset.id);return;
    /* mini-test FR */
    case "eans":if(st.submitted)return;st.ans[el.dataset.sec+i]=+el.dataset.k;break;
    case "esubmit":{const id=ROUTE.id,L=LESSONS[id];st.submitted=true;let tot=0;
      tAll(L).forEach(x=>{const ok=st.ans[x[0]+x[1]]===x[2][2];rec(ok);if(ok)tot++;else addMist("E|"+id+"|"+x[0]+"|"+x[1]);});
      st.best=st.best==null?tot:Math.max(st.best,tot);
      if(tot>=EPASS&&!st.passed){st.passed=true;st.done=true;gain(50);toast("🎉 +50 XP");burst();}else gain(tot);
      window.scrollTo(0,0);break;}
    /* tests ID */
    case "tans":{const tt=tstate(ROUTE.id),kind=ROUTE.id.split("-")[0];
      if(kind==="kilat"){if(tt.ans[i]!==undefined)return;tt.ans[i]=+el.dataset.k;fx(tt.ans[i]===qref(tt.pick[i]).q[2]);if(Object.keys(tt.ans).length===tt.pick.length)finishRun(ROUTE.id);}
      else{if(tt.sub)return;tt.ans[i]=+el.dataset.k;}break;}
    case "tsub":{const tt=tstate(ROUTE.id);if(Object.keys(tt.ans).length<tt.pick.length)return;tt.sub=true;finishRun(ROUTE.id);window.scrollTo(0,0);break;}
    case "tnew":newRun(ROUTE.id);window.scrollTo(0,0);break;
    /* révisions */
    case "srsgo":srsStart(false);window.scrollTo(0,0);return;
    case "srsfree":srsStart(true);window.scrollTo(0,0);return;
    case "srsans":srsAnswer(i);break;
    case "typecheck":e.preventDefault();typeCheck();return;
    case "typeok":{const c=RS.cur,it=RS.queue[RS.i],card=P.srs[it.k];if(c&&!c.ok){c.ok=true;RS.ok++;if(it.retry===false&&card){card.b=Math.min((card.b||1)+1,7);card.d=addDays(dkey(),INTERVALS[card.b]);}RS.queue=RS.queue.filter((x,k)=>!(k>RS.i&&x.k===it.k&&x.retry));gain(3);}break;}
    case "srsnext":RS.i++;prepCard();window.scrollTo(0,0);break;
    case "mistgo":mistStart();window.scrollTo(0,0);return;
    case "mistans":{if(RS.ans!=null)return;const ref=RS.queue[RS.i],x=qResolve(ref),k=+el.dataset.k;RS.ans=k;RS.n++;const ok=k===x.q[2];rec(ok);fx(ok);
      if(ok){RS.ok++;P.mist=P.mist.filter(r=>r!==ref);P.stat.fixed=(P.stat.fixed||0)+1;gain(5);}break;}
    case "mistnext":RS.i++;RS.ans=null;RS.ka=null;window.scrollTo(0,0);break;
    case "rsend":RS=null;window.scrollTo(0,0);break;
    case "rshome":RS=null;go("home");return;
    /* réglages */
    case "goal":P.goal=+el.dataset.g;{const d=day();d.goal=d.xp>=P.goal;}break;
    case "theme":DB.theme=el.dataset.th;applyTheme();break;
    case "dev":DB.dev=el.dataset.d==="auto"?undefined:el.dataset.d;applyDev();break;
    case "useprof":{P=DB.profiles[el.dataset.p];DB.cur=P.id;await loadCourse(P.course);save();go("home");return;}
    case "delprof":{const id=el.dataset.p;if(confirm_==="del"+id){delete DB.profiles[id];DB.deleted=(DB.deleted||[]).concat(id);confirm_=null;}else confirm_="del"+id;break;}
    case "newprof":W={name:"",course:null};go("newprofile");return;
    case "export":exportData();return;
    case "import":$("#importfile").click();return;
    case "reset":if(confirm_==="reset"){const keep={id:P.id,name:P.name,course:P.course,created:P.created,goal:P.goal,slow:P.slow};P=DB.profiles[P.id]=Object.assign(newProfile(P.name,P.course),keep);confirm_=null;toast(t.resetDone);}else confirm_="reset";break;
    case "install":if(installEvt){installEvt.prompt();try{await installEvt.userChoice;}catch(err){}installEvt=null;}break;
    case "noinstall":DB.noInstall=true;break;
    case "authin":await authDo("in");break;
    case "authup":await authDo("up");break;
    case "authlink":await authDo("link");break;
    case "authforgot":await authDo("forgot");break;
    case "authnewpw":await authNewPw();break;
    case "authrecx":RECOVER=false;AUTH={msg:"",err:false};break;
    case "authgoogle":await authGoogle();break;
    case "guest":DB.guest=true;save();break;
    case "meacc":{const c=$("#acccard");if(c){c.scrollIntoView({behavior:"smooth",block:"center"});const i=$("#aemail");if(i)setTimeout(()=>i.focus(),400);}return;}
    case "logout":{for(let i=0;i<40&&SYNC.busy;i++)await new Promise(r=>setTimeout(r,150));clearTimeout(saveT);await syncPush();
      // Jamais de perte : si la dernière sauvegarde sur le compte a échoué, on ne vide pas l'appareil.
      if(SYNC.state==="err"&&Object.keys(DB.profiles).length){toast(UIL==="fr"?"Sauvegarde impossible : reconnecte-toi à Internet avant de te déconnecter.":"Can't save right now: get back online before signing out.");return;}
      try{await SYNC.sb.auth.signOut();}catch(err){}SYNC.user=null;
      DB={v:1,profiles:{},cur:null,theme:DB.theme,updated:0};P=null;try{localStorage.setItem(KEY,JSON.stringify(DB));}catch(err){}go("welcome");return;}
  }
  render();
});
$("#prev").addEventListener("click",()=>{if(ROUTE.v!=="lesson")return;hush();const st=ls(ROUTE.id);st.sheet=null;if(st.step>0){st.step--;flipped=false;window.scrollTo(0,0);render();}});
$("#next").addEventListener("click",()=>{if(ROUTE.v!=="lesson")return;hush();const id=ROUTE.id,L=LESSONS[id],st=ls(id),n=L.kind==="pre"?preSteps().length:L.kind==="recap"?RSTEPS.length:L.kind==="test"?TSTEPS.length:L.kind==="jalan"?jSteps().length:L.kind==="gram"?gSteps(L).length:L.kind==="bilan"?2:t.steps.length;
  st.sheet=null;if(st.step<n-1){st.step++;flipped=false;window.scrollTo(0,0);render();return;}
  if(L.kind==="pre"&&(!L.pact?.length||!allDone(id,"pact"))){toast(pTxt("Termine les trois exercices pour valider.","Finish all three exercises to validate.","Selesaikan ketiga latihan."));st.step=2;render();return;}
  if(L.kind==="gram"&&L.pact&&L.pact.length&&!allDone(id,"pact")){toast(pTxt("Termine les trois exercices de pratique pour valider la leçon.","Finish the three practice exercises to complete the lesson.","Selesaikan tiga latihan untuk menyelesaikan pelajaran."));st.step=L.steps.length;render();const f=document.getElementById("qf-pact");if(f)f.scrollIntoView({block:"start"});return;}
  if(L.kind==="gram"){if(!allDone(id,"bilan")){toast("Termine le bilan pour valider la leçon.");return;}if(!gPass(id)){toast("Il faut "+gNeed(L)+" bonnes réponses : refais le bilan.");return;}}
  if(L.kind==="bilan"){if(!allDone(id,"qs")){toast(t.bilanFinish||"Réponds à toutes les questions pour terminer le bilan.");return;}if(!bPass(id)){toast(t.bilanRetry||"Il faut 70 % de bonnes réponses : refais le bilan.");return;}}
  if(L.kind==="test"){if(!st.submitted)return;}else if(!finishLesson(id))return;
  st.step=0;go("path");});
addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&(e.key==="k"||e.key==="K")&&P&&C){e.preventDefault();go("search");return;}
  if(e.target&&/input|textarea|select/i.test(e.target.tagName))return;if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==="/"&&P&&C&&ROUTE.v!=="lesson"&&ROUTE.v!=="search"){e.preventDefault();go("search");return;}
  const n=+e.key;
  if(n>=1&&n<=9){const scope=document.querySelector(".qflow:not(.done)")||document.querySelector(".card");if(!scope)return;
    const o=scope.querySelectorAll(".opt");if(o[n-1]&&!o[n-1].disabled){e.preventDefault();o[n-1].click();}return;}
  if(e.key==="Enter"){const b=document.querySelector("#sheetgo,[data-act=srsnext],[data-act=mistnext]");if(b){e.preventDefault();b.click();return;}
    if(ROUTE.v==="lesson"&&!$("#nav").hidden){e.preventDefault();$("#next").click();}}
  if(e.key==="Escape"&&LSW){LSW=false;lswRender();return;}
  if(e.key==="Escape"&&ROUTE.v==="lesson"){go("path");}
  if(e.key==="Escape"&&PREPG&&ROUTE.v==="prep"){PREPG=null;render();}
});
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;if(ROUTE.v==="home"||ROUTE.v==="me")render();});
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{if(ROUTE.v==="me")render();};}catch(e){}

/* =====================================================================
   22. Démarrage
   ===================================================================== */
async function boot(){
  applyTheme();
  await uiSet(P?P.ui:DB.ui);
  if(P){try{await loadCourse(P.course);}catch(e){P=null;}}
  ROUTE=parseHash();render();
  syncInit();
  if("serviceWorker" in navigator&&location.protocol==="https:"&&!/claude\.(ai|site)|claudeusercontent/.test(location.hostname))navigator.serviceWorker.register("sw.js").then(swUpdate).catch(()=>{});
}
/* Aventure (engine/aventure.js) : on lui transmet l'état et les fonctions dont elle a besoin. */
if(window.KBADV&&KBADV.make)KBADV.make({get P(){return P;},get C(){return C;},get UIL(){return UIL;},get ROUTE(){return ROUTE;},set ROUTE(v){ROUTE=v;},get LESSONS(){return LESSONS;},
  voyageNext,voyageMap,voyageTile,voyageDiscover,voyCurCh,esc,$,pTxt,pLoc,heroName,heroMasc,heroFig,ik,vig,speak,hush,gain,rec,fx,addMist,pinXY,srsAddLesson,ls,burst,toast,go,render,save,ensureLesson,itemTitle,pathSelect,nextItem,greet,day,srsDue,mistValid,village,DEV,sayaNav,kbxT,VG,IK});
if(window.KBMEMO)KBMEMO.make({get P(){return P;},get C(){return C;},get UIL(){return UIL;},get ROUTE(){return ROUTE;},get LESSONS(){return LESSONS;},
  esc,$,ik,pTxt,pLoc,hf,gTable,gNote,go,render,save,norm,loadUnit,curCefr,levelExists,pUnitLevel,pathUnitTitle,pathLessonInfo,dnum,DEV});
window.KB={get DB(){return DB;},get P(){return P;},get C(){return C;},get ROUTE(){return ROUTE;},go,render,save,hero,migrateProfile,lessonState,switchCourse};
boot();
})();
