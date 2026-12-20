/* Aventure indonésienne · Chapitre 1 « Tiba di Jakarta » (pilote).
   Données seulement : le moteur est engine/aventure.js (format décrit dans docs/aventure.md).
   Les dialogues de compréhension, la théorie, les mots et les exercices viennent des leçons existantes
   (PI4, J1 à J4) : rien n'est recopié ici. Les répliques interactives ci-dessous n'utilisent que des
   structures vues dans ces leçons ; les quelques mots nouveaux sont toujours traduits.
   Narration : [français, anglais, indonésien]. Traductions des répliques : [français, anglais]. */
KBADV.add({
course: "id", id: "id-c1",
title: ["Arriver à Jakarta", "Arriving in Jakarta", "Tiba di Jakarta"],
city: { k: "jakarta", n: "Jakarta", lon: 106.85, lat: -6.2, prov: "ID-JK" },
after: ["Demain matin, premier petit-déjeuner au warung du coin… et une voisine à rencontrer.",
  "Tomorrow morning, first breakfast at the corner warung… and a neighbour to meet.",
  "Besok pagi, sarapan pertama di warung dekat kos… dan tetangga yang akan dikenal."],
alias: { "Petugas": "petugas", "Dewi": "dewi", "Rina": "rina", "Sopir": "sopir", "Bu Sari": "sari", "Lucas": "me" },
npcs: {
  dewi: { n: "Dewi", voice: "dewi", look: { s: 1, c: "#2F8F6B" },
    role: ["Ton amie de Bandung", "Your friend from Bandung", "Temanmu dari Bandung"],
    bio: ["Elle a grandi à Bandung et travaille aujourd'hui à Jakarta. Chaleureuse et taquine, elle ne laisse jamais un ami arriver seul à l'aéroport.",
      "She grew up in Bandung and now works in Jakarta. Warm and teasing, she never lets a friend arrive alone at the airport.",
      "Dia besar di Bandung dan sekarang bekerja di Jakarta. Hangat dan suka bercanda, dia tidak pernah membiarkan teman tiba sendirian di bandara."],
    likes: [["le café", "coffee", "kopi"], ["Bandung, sa ville", "Bandung, her hometown", "Bandung, kota asalnya"], ["taquiner Lucas", "teasing Lucas", "menggoda Lucas"]],
    says: { s: "Ini Jakarta, Lucas!", tr: ["C'est Jakarta, Lucas !", "This is Jakarta, Lucas!"] },
    mem: [{ if: "dewi_bu", t: ["Tu l'as appelée « Bu Dewi » dans ton message. Elle en rit encore.", "You called her “Bu Dewi” in your message. She still laughs about it.", "Kamu memanggilnya « Bu Dewi » di pesanmu. Dia masih tertawa."] },
      { if: "tired", t: ["À l'arrivée, tu lui as avoué que tu étais fatigué.", "When you arrived, you told her you were tired.", "Saat tiba, kamu bilang kamu capek."] }] },
  rina: { n: "Rina", voice: "ratna", look: { s: 2, c: "#E07A2E" },
    role: ["L'amie de Dewi", "Dewi's friend", "Teman Dewi"],
    bio: ["Une amie de Dewi, venue l'accompagner à l'aéroport. Curieuse et enthousiaste, elle adore entendre des étrangers parler indonésien.",
      "A friend of Dewi's who came along to the airport. Curious and enthusiastic, she loves hearing foreigners speak Indonesian.",
      "Teman Dewi yang ikut menjemput di bandara. Penasaran dan bersemangat, dia senang mendengar orang asing berbahasa Indonesia."],
    likes: [["les langues", "languages", "bahasa"], ["faire des compliments", "giving compliments", "memberi pujian"]],
    says: { s: "Wah, bahasa Indonesia kamu bagus!", tr: ["Oh, ton indonésien est bon !", "Wow, your Indonesian is good!"] },
    mem: [{ if: "modest", t: ["À son compliment, tu as répondu avec modestie : « sedikit-sedikit saja ».", "You answered her compliment modestly: “sedikit-sedikit saja”.", "Kamu menjawab pujiannya dengan rendah hati: « sedikit-sedikit saja »."] },
      { if: "proud", t: ["À son compliment, tu as simplement dit merci.", "You simply said thank you to her compliment.", "Kamu hanya berterima kasih atas pujiannya."] }] },
  petugas: { n: ["L'agente d'immigration", "The immigration officer", "Petugas imigrasi"], voice: "other", look: { s: 2, c: "#1F2A44" },
    role: ["Aéroport Soekarno-Hatta", "Soekarno-Hatta airport", "Bandara Soekarno-Hatta"],
    bio: ["Polie et efficace. Elle voit passer des centaines de voyageurs chaque matin.", "Polite and efficient. She sees hundreds of travellers every morning.", "Sopan dan cekatan. Setiap pagi dia melayani ratusan pelancong."] },
  satpam: { n: ["Le vigile", "The security guard", "Pak Satpam"], voice: "made", look: { s: 0, c: "#1F2A44" },
    role: ["Hall de l'aéroport", "Airport hall", "Aula bandara"],
    bio: ["Il répond cent fois par jour à la même question, toujours avec le sourire.", "He answers the same question a hundred times a day, always with a smile.", "Seratus kali sehari dia menjawab pertanyaan yang sama, selalu sambil tersenyum."] },
  sopir: { n: ["Le chauffeur", "The driver", "Pak Sopir"], voice: "made", look: { s: 0, c: "#2B4A9B" },
    role: ["Chauffeur de Dewi pour la journée", "Dewi's driver for the day", "Sopir Dewi hari ini"],
    bio: ["Il connaît chaque embouteillage de Jakarta par cœur.", "He knows every Jakarta traffic jam by heart.", "Dia hafal semua kemacetan di Jakarta."] },
  sari: { n: "Bu Sari", voice: "sari", look: { s: 2, c: "#7A5A82" },
    role: ["Ta logeuse, à Tebet", "Your landlady in Tebet", "Ibu kos di Tebet"],
    bio: ["Elle tient le kos (la pension) où Lucas va vivre. Directe, drôle et très maternelle avec ses locataires.",
      "She runs the kos (boarding house) where Lucas will live. Direct, funny and very motherly with her tenants.",
      "Dia mengelola kos tempat Lucas akan tinggal. Blak-blakan, lucu, dan sangat keibuan kepada penghuninya."],
    likes: [["ses locataires", "her tenants", "anak kos"], ["les photos de famille", "family photos", "foto keluarga"]],
    says: { s: "Ini Jakarta, Mas, bukan Paris!", tr: ["Ici, c'est Jakarta, pas Paris !", "This is Jakarta, not Paris!"] },
    mem: [{ if: "price", t: ["Tu as dit que la chambre était chère. Elle n'a pas oublié !", "You said the room was expensive. She hasn't forgotten!", "Kamu bilang kamarnya mahal. Dia belum lupa!"] }] }
},
items: {
  tiket: { ic: "ticket", n: ["Le billet d'avion", "The plane ticket", "Tiket pesawat"], d: ["Lyon → Jakarta, aller simple.", "Lyon → Jakarta, one way.", "Lyon → Jakarta, sekali jalan."] },
  cap: { ic: "stamp", n: ["Le tampon d'entrée", "The entry stamp", "Cap imigrasi"], d: ["Le premier tampon indonésien du passeport de Lucas.", "The first Indonesian stamp in Lucas's passport.", "Cap Indonesia pertama di paspor Lucas."] },
  papan: { ic: "sign", n: ["La pancarte de Dewi", "Dewi's sign", "Papan nama dari Dewi"], d: ["« LUCAS », écrit en grand. Dewi l'a gardée pour lui.", "“LUCAS” in big letters. Dewi kept it for him.", "« LUCAS » dengan huruf besar. Dewi menyimpannya untuknya."] },
  foto: { ic: "camera", n: ["Une photo de Monas", "A photo of Monas", "Foto Monas"], d: ["Prise depuis la voiture, un peu floue.", "Taken from the car, a bit blurry.", "Diambil dari mobil, agak buram."] },
  kunci: { ic: "key", n: ["La clé de la chambre", "The room key", "Kunci kamar"], d: ["La clé du kos de Bu Sari. Ta chambre est petite, mais propre.", "The key to Bu Sari's kos. Your room is small but clean.", "Kunci kos Bu Sari. Kamarmu kecil, tapi bersih."] }
},
msgs: {
  "dewi-tired": { from: "dewi", s: "Selamat malam, Lucas! Kamu masih capek? Istirahat, ya!", tr: ["Bonsoir Lucas ! Tu es encore fatigué ? Repose-toi, hein !", "Good evening, Lucas! Still tired? Get some rest, OK?"],
    reply: [{ s: "Ya, sedikit. Terima kasih, Dewi!", tr: ["Oui, un peu. Merci, Dewi !", "Yes, a little. Thanks, Dewi!"], ok: 1, re: { s: "Sama-sama! Selamat malam!", tr: ["De rien ! Bonne nuit !", "You're welcome! Good night!"] } },
      { s: "Sama-sama, Dewi!", ok: 0, why: ["Sama-sama répond à un merci. Dewi te demande si tu es encore fatigué.", "Sama-sama answers a thank-you. Dewi is asking whether you're still tired.", "Sama-sama menjawab ucapan terima kasih. Dewi bertanya apakah kamu masih capek."] }] },
  "dewi-fine": { from: "dewi", s: "Selamat malam, Lucas! Kamar kamu bagus?", tr: ["Bonsoir Lucas ! Ta chambre est bien ?", "Good evening, Lucas! Is your room nice?"],
    reply: [{ s: "Bagus, tapi kecil!", tr: ["Bien, mais petite !", "Nice, but small!"], ok: 1, re: { s: "Haha! Ini Jakarta, Lucas!", tr: ["Haha ! C'est Jakarta, Lucas !", "Haha! This is Jakarta, Lucas!"] } },
      { s: "Bagus, ada air panas!", ok: 0, why: ["Souviens-toi : chez Bu Sari, il n'y a pas d'eau chaude !", "Remember: there's no hot water at Bu Sari's!", "Ingat: di kos Bu Sari tidak ada air panas!"] }] },
  "rina-modest": { from: "rina", s: "Halo Lucas! Bahasa Indonesia kamu bagus, bukan sedikit-sedikit!", tr: ["Salut Lucas ! Ton indonésien est bon, pas « un petit peu » !", "Hi Lucas! Your Indonesian is good, not just “a little”!"],
    reply: [{ s: "Terima kasih, Rina! Saya masih belajar.", tr: ["Merci, Rina ! J'apprends encore.", "Thanks, Rina! I'm still learning."], ok: 1, re: { s: "Semangat, Lucas!", tr: ["Courage, Lucas !", "Keep it up, Lucas!"] } },
      { s: "Ini teman saya.", ok: 0, why: ["Ini teman saya sert à présenter quelqu'un. Ici, remercie Rina.", "Ini teman saya introduces someone. Here, thank Rina.", "Ini teman saya untuk memperkenalkan orang. Di sini, berterima kasihlah kepada Rina."] }] },
  "rina-proud": { from: "rina", s: "Halo Lucas! Senang bertemu dengan kamu tadi!", tr: ["Salut Lucas ! Contente de t'avoir rencontré tout à l'heure !", "Hi Lucas! Nice meeting you earlier!"],
    reply: [{ s: "Senang bertemu dengan kamu juga!", tr: ["Content de t'avoir rencontrée aussi !", "Nice meeting you too!"], ok: 1, re: { s: "Sampai jumpa, Lucas!", tr: ["À bientôt, Lucas !", "See you, Lucas!"] } },
      { s: "Selamat datang, Rina!", ok: 0, why: ["Selamat datang (bienvenue) se dit à quelqu'un qui arrive. Ici, réponds avec juga (aussi).", "Selamat datang (welcome) is for someone arriving. Here, answer with juga (too).", "Selamat datang untuk orang yang baru tiba. Di sini, jawab dengan juga."] }] }
},
scenes: [
/* ---------- 1. La veille du départ ---------- */
{ id: "id1-depart", vig: "valise", lesson: "PI4", npcs: ["dewi"], min: 10,
  place: ["Lyon, France", "Lyon, France", "Lyon, Prancis"], day: ["La veille du départ", "The day before departure", "Sehari sebelum berangkat"],
  title: ["La veille du départ", "The day before", "Sehari sebelum berangkat"],
  teaser: ["La valise est presque prête. Un message de Dewi arrive… en indonésien.", "The suitcase is almost packed. A message from Dewi arrives… in Indonesian.", "Koper hampir siap. Pesan dari Dewi datang… dalam bahasa Indonesia."],
  beats: [
    { k: "intro", t: [["Lyon, le soir. La valise de Lucas est presque prête : demain, il s'envole pour Jakarta, où il va vivre plusieurs mois.", "Lyon, in the evening. Lucas's suitcase is almost packed: tomorrow he flies to Jakarta, where he will live for several months.", "Lyon, malam hari. Koper Lucas hampir siap: besok dia terbang ke Jakarta dan akan tinggal di sana beberapa bulan."],
      ["Son téléphone vibre. C'est Dewi, son amie indonésienne. Elle lui écrit dans sa langue : à lui de comprendre !", "His phone buzzes. It's Dewi, his Indonesian friend. She writes in her language: his turn to understand!", "Teleponnya bergetar. Dari Dewi, temannya dari Indonesia. Dia menulis dalam bahasa Indonesia: Lucas harus memahaminya!"]],
      phone: { from: "dewi", s: "Halo Lucas! Besok saya tunggu kamu di bandara. Sampai besok!", tr: ["Salut Lucas ! Demain, je t'attends à l'aéroport. À demain !", "Hi Lucas! Tomorrow I'll wait for you at the airport. See you tomorrow!"] } },
    { k: "meet", who: "dewi", t: ["Dewi et Lucas se sont rencontrés à Lyon, pendant ses études. Elle a promis de l'accueillir à Jakarta.", "Dewi and Lucas met in Lyon during her studies. She promised to welcome him in Jakarta.", "Dewi dan Lucas bertemu di Lyon saat Dewi kuliah. Dia berjanji menyambut Lucas di Jakarta."] },
    { k: "check", ask: ["Que dit Dewi dans son message ?", "What does Dewi say in her message?", "Apa kata Dewi dalam pesannya?"],
      opts: [["Elle attendra Lucas à l'aéroport demain.", "She'll wait for Lucas at the airport tomorrow.", "Dia akan menunggu Lucas di bandara besok."], ["Elle ne peut pas venir à l'aéroport.", "She can't come to the airport.", "Dia tidak bisa datang ke bandara."], ["Elle arrive à Lyon demain.", "She arrives in Lyon tomorrow.", "Dia tiba di Lyon besok."]], ok: 0,
      why: ["Besok = demain, tunggu = attendre, bandara = aéroport.", "Besok = tomorrow, tunggu = wait, bandara = airport.", "Besok, tunggu, bandara."] },
    { k: "learn", t: ["Avant de répondre, les salutations de base. En Indonésie, on salue selon le moment de la journée.", "Before replying, the basic greetings. In Indonesia, you greet according to the time of day.", "Sebelum membalas, pelajari salam dasar. Di Indonesia, salam disesuaikan dengan waktu."],
      words: [["besok", ["demain", "tomorrow", "besok"], "bé-sok"], ["sampai besok", ["à demain", "see you tomorrow", "sampai besok"], "sam-paï bé-sok"], ["bandara", ["aéroport", "airport", "bandara"], "ban-da-ra"], ["tunggu", ["attendre", "wait", "tunggu"], "toung-gou"], ["selamat jalan", ["bon voyage (à celui qui part)", "have a good trip (to someone leaving)", "selamat jalan"], "se-la-mat dja-lan"]] },
    { k: "drill" },
    { k: "talk", t: ["Réponds à Dewi.", "Reply to Dewi.", "Balas pesan Dewi."], nodes: [
      { who: "dewi", s: "Halo Lucas! Besok saya tunggu kamu di bandara. Sampai besok!", tr: ["Salut Lucas ! Demain, je t'attends à l'aéroport. À demain !", "Hi Lucas! Tomorrow I'll wait for you at the airport. See you tomorrow!"] },
      { by: "dewi", ask: ["Que lui écris-tu ?", "What do you write back?", "Apa balasanmu?"], opts: [
        { s: "Terima kasih, Dewi! Sampai besok!", tr: ["Merci, Dewi ! À demain !", "Thanks, Dewi! See you tomorrow!"], ok: 1, re: { who: "dewi", s: "Sama-sama! Selamat jalan!", tr: ["De rien ! Bon voyage !", "You're welcome! Have a good trip!"] } },
        { s: "Selamat malam, Bu Dewi.", tr: ["Bonsoir, madame Dewi.", "Good evening, Mrs Dewi."], ok: 2, set: "dewi_bu", why: ["Juste et poli… mais très formel pour une amie : entre amis, le prénom suffit.", "Correct and polite… but very formal for a friend: between friends, the first name is enough.", "Benar dan sopan… tetapi terlalu formal untuk teman: cukup sebut namanya."], re: { who: "dewi", s: "Haha! Bu Dewi? Dewi saja!", tr: ["Haha ! « Madame Dewi » ? Juste Dewi !", "Haha! “Mrs Dewi”? Just Dewi!"] } },
        { s: "Selamat pagi, Pak!", tr: ["Bonjour (le matin), monsieur !", "Good morning, sir!"], ok: 0, why: ["Dewi est une femme et une amie : pas de Pak (monsieur). Et c'est le soir.", "Dewi is a woman and a friend: no Pak (sir). And it's the evening.", "Dewi perempuan dan temanmu: jangan pakai Pak. Lagi pula ini malam hari."] }] },
      { who: "dewi", s: "Selamat malam, Lucas!", tr: ["Bonne soirée, Lucas !", "Good evening, Lucas!"] },
      { type: ["Réponds-lui « bonsoir ».", "Wish her good evening.", "Balas dengan salam malam."], a: ["Selamat malam", "Selamat malam, Dewi", "Malam, Dewi", "Malam"], why: ["Le soir : selamat malam.", "In the evening: selamat malam.", "Malam hari: selamat malam."] }] },
    { k: "end", items: ["tiket"], xp: 20,
      journal: ["Dewi m'attendra demain à l'aéroport. J'ai répondu à mon premier message en indonésien !", "Dewi will wait for me at the airport tomorrow. I replied to my first message in Indonesian!", "Dewi akan menunggu saya di bandara besok. Saya membalas pesan pertama dalam bahasa Indonesia!"] }
  ] },
/* ---------- 2. L'immigration ---------- */
{ id: "id1-imigrasi", vig: "bandara", lesson: "J1", npcs: ["petugas"], min: 15,
  place: ["Aéroport Soekarno-Hatta", "Soekarno-Hatta airport", "Bandara Soekarno-Hatta"], day: ["Jour 1", "Day 1", "Hari 1"],
  title: ["Au guichet de l'immigration", "At the immigration desk", "Di imigrasi"],
  teaser: ["Premier échange en indonésien, face à une agente qui ne parle pas français.", "First exchange in Indonesian, with an officer who doesn't speak French.", "Percakapan pertama dalam bahasa Indonesia dengan petugas yang tidak berbahasa Prancis."],
  beats: [
    { k: "intro", t: [["Après une longue nuit d'avion, Lucas atterrit à Jakarta. Il est 6 h 40. L'air est chaud et humide, même à l'intérieur du terminal.", "After a long night flight, Lucas lands in Jakarta. It's 6:40 a.m. The air is hot and humid, even inside the terminal.", "Setelah semalaman di pesawat, Lucas mendarat di Jakarta. Pukul 06.40. Udaranya panas dan lembap, bahkan di dalam terminal."],
      ["Premier obstacle avant de retrouver Dewi : le guichet de l'immigration.", "First hurdle before meeting Dewi: the immigration desk.", "Rintangan pertama sebelum bertemu Dewi: loket imigrasi."]] },
    { k: "meet", who: "petugas" },
    { k: "listen" },
    { k: "check", ask: ["D'après la salutation de l'agente, quel moment de la journée est-ce ?", "From the officer's greeting, what time of day is it?", "Dari salam petugas, kapan percakapan ini terjadi?"],
      opts: [["Le matin", "Morning", "Pagi"], ["Le soir", "Evening", "Malam"], ["L'après-midi", "Afternoon", "Sore"]], ok: 0, why: ["Selamat pagi : on salue ainsi le matin.", "Selamat pagi is a morning greeting.", "Selamat pagi diucapkan pada pagi hari."] },
    { k: "learn" },
    { k: "drill" },
    { k: "talk", t: ["À ton tour de passer le guichet.", "Your turn at the desk.", "Sekarang giliranmu di loket."], nodes: [
      { who: "petugas", s: "Selamat pagi, Pak.", tr: ["Bonjour, monsieur.", "Good morning, sir."] },
      { by: "petugas", ask: ["Salue l'agente.", "Greet the officer.", "Sapa petugas."], opts: [
        { s: "Selamat pagi, Bu.", tr: ["Bonjour, madame.", "Good morning, ma'am."], ok: 1 },
        { s: "Selamat malam, Bu.", ok: 0, why: ["Il est 6 h 40 : le matin, on dit selamat pagi.", "It's 6:40 a.m.: in the morning, say selamat pagi.", "Pukul 06.40: pagi hari, ucapkan selamat pagi."] },
        { s: "Halo!", ok: 0, why: ["Trop familier avec une agente : salue-la avec selamat pagi et Bu.", "Too casual with an officer: greet her with selamat pagi and Bu.", "Terlalu santai untuk petugas: gunakan selamat pagi dan Bu."] }] },
      { who: "petugas", s: "Paspor, Pak?", tr: ["Votre passeport, monsieur ?", "Your passport, sir?"] },
      { by: "petugas", ask: ["Tends-lui ton passeport.", "Hand her your passport.", "Berikan paspormu."], opts: [
        { s: "Ini, Bu.", tr: ["Le voici, madame.", "Here it is, ma'am."], ok: 1 },
        { s: "Terima kasih, Bu.", ok: 0, why: ["Elle te demande ton passeport : tends-le en disant ini (voici).", "She's asking for your passport: hand it over with ini (here it is).", "Dia meminta paspormu: berikan sambil berkata ini."] },
        { s: "Sama-sama, Bu.", ok: 0, why: ["Sama-sama veut dire « de rien » : on le dit après un merci.", "Sama-sama means “you're welcome”: it follows a thank-you.", "Sama-sama diucapkan setelah terima kasih."] }] },
      { who: "petugas", s: "Nama Bapak Lucas Martin?", tr: ["Vous vous appelez Lucas Martin ?", "Is your name Lucas Martin?"] },
      { by: "petugas", ask: ["Confirme ton nom.", "Confirm your name.", "Konfirmasi namamu."], opts: [
        { s: "Ya, nama saya Lucas Martin.", tr: ["Oui, je m'appelle Lucas Martin.", "Yes, my name is Lucas Martin."], ok: 1 },
        { s: "Ya, saya nama Lucas Martin.", ok: 0, why: ["Le possesseur vient après le nom : nama saya (« nom moi »), pas saya nama.", "The owner comes after the noun: nama saya (“name me”), not saya nama.", "Pemilik ditulis sesudah benda: nama saya, bukan saya nama."] },
        { s: "Ya, nama Bapak Lucas Martin.", ok: 0, why: ["Nama Bapak = « le nom de monsieur », c'est-à-dire votre nom. Pour parler de toi : nama saya.", "Nama Bapak means “sir's name”, i.e. your name. To talk about yourself: nama saya.", "Nama Bapak berarti nama lawan bicara. Untuk dirimu: nama saya."] }] },
      { who: "petugas", s: "Bapak dari mana?", tr: ["D'où venez-vous ?", "Where are you from?"] },
      { by: "petugas", type: ["Réponds : tu viens de France.", "Answer: you're from France.", "Jawab: kamu dari Prancis."], a: ["Saya dari Prancis", "Saya dari Prancis, dari Lyon", "Dari Prancis", "Saya dari Lyon, Prancis"], why: ["saya dari + pays : Saya dari Prancis.", "saya dari + country: Saya dari Prancis.", "saya dari + negara: Saya dari Prancis."],
        re: { who: "petugas", s: "Baik. Selamat datang di Indonesia!", tr: ["Bien. Bienvenue en Indonésie !", "Good. Welcome to Indonesia!"] } },
      { by: "petugas", ask: ["Elle te souhaite la bienvenue. Que réponds-tu ?", "She welcomes you. What do you say?", "Dia menyambutmu. Apa jawabanmu?"], opts: [
        { s: "Terima kasih, Bu!", tr: ["Merci, madame !", "Thank you, ma'am!"], ok: 1, re: { who: "petugas", s: "Sama-sama.", tr: ["Je vous en prie.", "You're welcome."] } },
        { s: "Sama-sama, Bu!", ok: 0, why: ["Sama-sama répond à un merci. Ici, c'est toi qui remercies.", "Sama-sama answers a thank-you. Here, you're the one thanking.", "Sama-sama menjawab terima kasih. Di sini kamulah yang berterima kasih."] },
        { s: "Selamat datang, Bu!", ok: 0, why: ["C'est elle qui t'accueille : toi, tu remercies.", "She's the one welcoming you: you say thank you.", "Dia yang menyambutmu: kamu berterima kasih."] }] }] },
    { k: "end", items: ["cap"],
      journal: ["Premier tampon dans mon passeport ! J'ai dit selamat pagi, mon nom et mon pays : l'agente m'a compris.", "First stamp in my passport! I said selamat pagi, my name and my country: the officer understood me.", "Cap pertama di paspor saya! Saya mengucapkan selamat pagi, nama, dan negara saya: petugas mengerti."] }
  ] },
/* ---------- 2 bis. Trouver la sortie (séquence ID02 du cahier V2) ---------- */
{ id: "id1-keluar", vig: "bandara", npcs: ["satpam"], min: 12,
  place: ["Aéroport Soekarno-Hatta", "Soekarno-Hatta airport", "Bandara Soekarno-Hatta"], day: ["Jour 1, 7 h", "Day 1, 7 a.m.", "Hari 1, pukul 07.00"],
  title: ["Trouver la sortie", "Finding the exit", "Mencari pintu keluar"],
  teaser: ["Dewi t'attend dehors. Mais le terminal est immense : demande ton chemin.", "Dewi is waiting outside. But the terminal is huge: ask the way.", "Dewi menunggu di luar. Tapi terminalnya besar sekali: tanyakan jalan."],
  goal: ["Demander où se trouve un lieu et comprendre une indication simple.", "Ask where a place is and understand a simple direction.", "Menanyakan letak tempat dan memahami arah sederhana."],
  key: { s: "Di mana pintu keluar?", tr: ["Où est la sortie ?", "Where is the exit?"] },
  beats: [
    { k: "intro", t: [["Passeport tamponné, valise récupérée. Dewi a promis d'attendre à la sortie. Encore faut-il la trouver : des couloirs partout, des panneaux en indonésien et en anglais.", "Passport stamped, suitcase collected. Dewi promised to wait at the exit. You still have to find it: corridors everywhere, signs in Indonesian and English.", "Paspor sudah dicap, koper sudah diambil. Dewi berjanji menunggu di pintu keluar. Tapi di mana? Ada lorong di mana-mana, papan dalam bahasa Indonesia dan Inggris."]] },
    { k: "check", ask: ["Observe les panneaux. Lequel mène à la sortie ?", "Look at the signs. Which one leads to the exit?", "Perhatikan papan-papan. Mana yang menuju pintu keluar?"],
      opts: [["KELUAR", "KELUAR", "KELUAR"], ["MASUK", "MASUK", "MASUK"], ["TOILET", "TOILET", "TOILET"]], ok: 0,
      why: ["Keluar, c'est sortir : pintu keluar, la porte de sortie.", "Keluar means to go out: pintu keluar, the exit door.", "Keluar artinya ke luar: pintu keluar."],
      miss: ["Pas celui-là. Masuk veut dire entrer ; cherche keluar, sortir.", "Not that one. Masuk means to go in; look for keluar, to go out.", "Bukan itu. Masuk artinya ke dalam; cari keluar."] },
    { k: "seq", id: "ID02" },
    { k: "talk", t: ["Les panneaux se contredisent. Demande au vigile.", "The signs disagree. Ask the security guard.", "Papan-papannya membingungkan. Tanyakan kepada satpam."], nodes: [
      { by: "satpam", ask: ["Demande poliment où est la sortie.", "Politely ask where the exit is.", "Tanyakan dengan sopan di mana pintu keluar."], opts: [
        { s: "Permisi, Pak. Di mana pintu keluar?", tr: ["Excusez-moi, monsieur. Où est la sortie ?", "Excuse me, sir. Where is the exit?"], ok: 1, why: ["Di mana demande une position ; permisi et Pak rendent la question polie.", "Di mana asks for a position; permisi and Pak make it polite.", "Di mana menanyakan posisi; permisi dan Pak membuatnya sopan."], re: { who: "satpam", s: "Di sebelah kanan.", tr: ["Sur la droite.", "On the right."] } },
        { s: "Permisi, Pak. Ke mana pintu keluar?", ok: 0, why: ["Ke introduit une destination. Pour une position, di mana.", "Ke introduces a destination. For a position, di mana.", "Ke untuk tujuan. Untuk posisi: di mana."] },
        { s: "Permisi, Pak. Di mana kiri?", ok: 0, why: ["Kiri veut dire gauche. Tu cherches la sortie : pintu keluar.", "Kiri means left. You're looking for the exit: pintu keluar.", "Kiri artinya kiri. Kamu mencari pintu keluar."] }] },
      { me: "Terima kasih, Pak.", tr: ["Merci, monsieur.", "Thank you, sir."] },
      { who: "satpam", s: "Sama-sama.", tr: ["Je vous en prie.", "You're welcome."] }] },
    { k: "end", xp: 20,
      t: ["Sur la droite, derrière les portes vitrées : la chaleur, le bruit… et une pancarte avec ton nom.", "On the right, behind the glass doors: the heat, the noise… and a sign with your name.", "Di sebelah kanan, di balik pintu kaca: panas, ramai… dan papan bertuliskan namamu."],
      journal: ["J'ai demandé mon chemin en indonésien, et j'ai compris la réponse : di sebelah kanan !", "I asked the way in Indonesian, and I understood the answer: di sebelah kanan!", "Saya bertanya jalan dalam bahasa Indonesia, dan saya mengerti jawabannya: di sebelah kanan!"] }
  ] },
/* ---------- 3. Dewi et Rina ---------- */
{ id: "id1-kedatangan", vig: "bandara", lesson: "J2", npcs: ["dewi", "rina"], min: 15,
  place: ["Hall des arrivées", "Arrivals hall", "Pintu kedatangan"], day: ["Jour 1", "Day 1", "Hari 1"],
  title: ["Dewi n'est pas venue seule", "Dewi didn't come alone", "Dewi tidak datang sendiri"],
  teaser: ["Dans la foule, une pancarte : LUCAS. Prends des nouvelles et fais connaissance.", "In the crowd, a sign: LUCAS. Ask how she is and meet someone new.", "Di tengah keramaian ada papan bertuliskan LUCAS. Tanyakan kabar dan berkenalan."],
  beats: [
    { k: "intro", t: [["Hall des arrivées, terminal 3. Des dizaines de pancartes se lèvent. Sur l'une d'elles, en grandes lettres : LUCAS.", "Arrivals hall, terminal 3. Dozens of signs go up. On one of them, in big letters: LUCAS.", "Pintu kedatangan, terminal 3. Puluhan papan nama diangkat. Di salah satunya tertulis besar: LUCAS."],
      ["C'est Dewi ! Et à côté d'elle, une jeune femme que Lucas ne connaît pas.", "It's Dewi! And next to her, a young woman Lucas doesn't know.", "Itu Dewi! Di sebelahnya ada seorang perempuan yang belum Lucas kenal."]] },
    { k: "meet", who: "rina" },
    { k: "listen" },
    { k: "check", ask: ["Qui est Rina ?", "Who is Rina?", "Siapa Rina?"], opts: [["Une amie de Dewi", "A friend of Dewi's", "Teman Dewi"], ["La sœur de Dewi", "Dewi's sister", "Adik Dewi"], ["La chauffeuse", "The driver", "Sopir"]], ok: 0,
      why: ["Ini Rina, teman saya : « voici Rina, mon amie ».", "Ini Rina, teman saya: “this is Rina, my friend”.", "Ini Rina, teman saya."] },
    { k: "learn" },
    { k: "drill" },
    { k: "talk", t: ["Retrouvailles : à toi de parler.", "Reunion: your turn to speak.", "Bertemu lagi: giliranmu bicara."], nodes: [
      { who: "dewi", s: "Lucas! Halo! Apa kabar?", tr: ["Lucas ! Salut ! Comment ça va ?", "Lucas! Hi! How are you?"] },
      { by: "dewi", ask: ["Réponds à Dewi.", "Answer Dewi.", "Jawab Dewi."], opts: [
        { s: "Kabar baik! Kamu apa kabar?", tr: ["Ça va bien ! Et toi, comment ça va ?", "I'm fine! How are you?"], ok: 1, set: "fine", re: { who: "dewi", s: "Baik juga!", tr: ["Bien aussi !", "Fine too!"] } },
        { s: "Baik, tapi capek.", tr: ["Bien, mais fatigué.", "Fine, but tired."], ok: 1, set: "tired", re: { who: "dewi", s: "Kasihan!", tr: ["Mon pauvre !", "Poor you!"] } },
        { s: "Sama-sama.", ok: 0, why: ["Sama-sama répond à un merci. À « Apa kabar ? », on répond baik.", "Sama-sama answers a thank-you. To “Apa kabar?”, answer baik.", "Sama-sama menjawab terima kasih. Untuk « Apa kabar? », jawab baik."] }] },
      { who: "dewi", s: "Oh ya, kenalkan, ini Rina, teman saya.", tr: ["Ah oui, je te présente Rina, mon amie.", "Oh yes, let me introduce Rina, my friend."] },
      { who: "rina", s: "Halo, Lucas. Senang bertemu dengan kamu.", tr: ["Salut, Lucas. Ravie de te rencontrer.", "Hi, Lucas. Nice to meet you."] },
      { by: "rina", ask: ["Réponds à Rina.", "Answer Rina.", "Jawab Rina."], opts: [
        { s: "Senang bertemu dengan kamu juga.", tr: ["Ravi de te rencontrer aussi.", "Nice to meet you too."], ok: 1 },
        { s: "Selamat datang, Rina.", ok: 0, why: ["C'est toi qui arrives : c'est Rina qui t'accueille, pas l'inverse.", "You're the one arriving: Rina is welcoming you, not the other way round.", "Kamu yang baru tiba: Rina yang menyambutmu."] },
        { s: "Ini teman saya.", ok: 0, why: ["Ini teman saya sert à présenter quelqu'un. Ici, réponds avec juga (aussi).", "Ini teman saya introduces someone. Here, answer with juga (too).", "Ini teman saya untuk memperkenalkan orang. Di sini, jawab dengan juga."] }] },
      { who: "rina", s: "Wah, bahasa Indonesia kamu bagus!", tr: ["Oh, ton indonésien est bon !", "Wow, your Indonesian is good!"] },
      { by: "rina", ask: ["Rina te fait un compliment.", "Rina pays you a compliment.", "Rina memujimu."], opts: [
        { s: "Ah, sedikit-sedikit saja.", tr: ["Oh, juste un petit peu.", "Oh, just a little."], ok: 1, set: "modest", re: { who: "rina", s: "Hehe, rendah hati!", tr: ["Hihi, modeste !", "Hehe, so modest!"] } },
        { s: "Terima kasih!", tr: ["Merci !", "Thank you!"], ok: 2, set: "proud", why: ["Juste ! Mais en Indonésie, on répond souvent avec modestie : sedikit-sedikit (un petit peu).", "Correct! But in Indonesia people often answer modestly: sedikit-sedikit (a little).", "Benar! Tetapi orang Indonesia sering menjawab dengan rendah hati: sedikit-sedikit."], re: { who: "rina", s: "Sama-sama!", tr: ["De rien !", "You're welcome!"] } },
        { s: "Baik juga.", ok: 0, why: ["Baik juga (« bien aussi ») répond à Apa kabar ?. Ici, Rina te complimente.", "Baik juga (“fine too”) answers Apa kabar?. Here, Rina is complimenting you.", "Baik juga menjawab Apa kabar?. Di sini Rina memujimu."] }] },
      { who: "dewi", s: "Ayo, kita ke mobil!", tr: ["Allez, on va à la voiture !", "Come on, let's go to the car!"] },
      { by: "dewi", type: ["Plus tard, tu présenteras Rina à quelqu'un. Écris « Voici mon amie. »", "Later you'll introduce Rina to someone. Write “This is my friend.”", "Nanti kamu akan memperkenalkan Rina. Tulis « Ini teman saya. »"], a: ["Ini teman saya", "Ini teman saya, Rina", "Ini Rina, teman saya"], why: ["ini + personne : ini teman saya.", "ini + person: ini teman saya.", "ini + orang: ini teman saya."] }] },
    { k: "end", friends: ["dewi", "rina"], items: ["papan"],
      journal: ["Dewi m'attendait avec une pancarte. J'ai rencontré Rina, son amie : elle trouve mon indonésien bon !", "Dewi was waiting with a sign. I met Rina, her friend: she thinks my Indonesian is good!", "Dewi menunggu dengan papan nama. Saya berkenalan dengan Rina, temannya: katanya bahasa Indonesia saya bagus!"] }
  ] },
/* ---------- 4. La route ---------- */
{ id: "id1-jalan", vig: "mobil", lesson: "J3", npcs: ["dewi", "sopir"], min: 15,
  place: ["Autoroute de l'aéroport", "Airport toll road", "Jalan tol bandara"], day: ["Jour 1", "Day 1", "Hari 1"],
  title: ["Par la vitre de la voiture", "Through the car window", "Dari jendela mobil"],
  teaser: ["Monas, la chaleur, les bouchons : Dewi joue au guide. Observe et nomme ce que tu vois.", "Monas, the heat, the traffic: Dewi plays tour guide. Look and name what you see.", "Monas, panas, macet: Dewi menjadi pemandu. Amati dan sebutkan yang kamu lihat."],
  beats: [
    { k: "intro", t: [["Sur l'autoroute qui mène au centre. Il fait chaud, la circulation est dense. Lucas colle son nez à la vitre : tout est nouveau.", "On the road into the centre. It's hot and the traffic is heavy. Lucas presses his nose to the window: everything is new.", "Di jalan tol menuju pusat kota. Panas dan padat. Lucas menempelkan wajahnya ke jendela: semuanya baru."]] },
    { k: "meet", who: "sopir" },
    { k: "listen" },
    { k: "check", ask: ["Qu'est-ce que Monas ?", "What is Monas?", "Apa itu Monas?"], opts: [["Le Monument national", "The National Monument", "Monumen Nasional"], ["Un centre commercial", "A shopping mall", "Pusat perbelanjaan"], ["L'aéroport", "The airport", "Bandara"]], ok: 0,
      why: ["Itu Monas, Monumen Nasional.", "Itu Monas, Monumen Nasional.", "Itu Monas, Monumen Nasional."] },
    { k: "learn" },
    { k: "drill" },
    { k: "talk", t: ["Dewi propose un jeu : elle montre, tu nommes. Proche : ini. Loin : itu.", "Dewi suggests a game: she points, you name it. Near: ini. Far: itu.", "Dewi mengajak bermain: dia menunjuk, kamu menyebutkan. Dekat: ini. Jauh: itu."], nodes: [
      { who: "dewi", s: "Ayo, main tebak-tebakan! Itu apa?", tr: ["Allez, on joue aux devinettes ! C'est quoi, ça, là-bas ?", "Come on, let's play a guessing game! What's that over there?"] },
      { by: "dewi", pic: "jakarta", ask: ["Dewi montre la grande tour, au loin.", "Dewi points at the tall tower in the distance.", "Dewi menunjuk menara tinggi di kejauhan."], opts: [
        { s: "Itu Monas.", tr: ["Ça, c'est Monas.", "That's Monas."], ok: 1, re: { who: "dewi", s: "Betul! Dan ini apa?", tr: ["Exact ! Et ça, c'est quoi ?", "Right! And what's this?"] } },
        { s: "Ini Monas.", ok: 0, why: ["Monas est loin : on dit itu (cela), pas ini (ceci).", "Monas is far away: say itu (that), not ini (this).", "Monas jauh: gunakan itu, bukan ini."] },
        { s: "Itu mobil.", ok: 0, why: ["Regarde bien : c'est la grande tour de Monas.", "Look closely: it's the tall tower of Monas.", "Lihat baik-baik: itu menara Monas."] }] },
      { by: "dewi", pic: "💧", ask: ["Dewi te tend une bouteille d'eau.", "Dewi hands you a bottle of water.", "Dewi memberimu sebotol air."], opts: [
        { s: "Ini air mineral.", tr: ["Ça, c'est de l'eau minérale.", "This is mineral water."], ok: 1, re: { who: "dewi", s: "Ya, untuk kamu.", tr: ["Oui, pour toi.", "Yes, for you."] } },
        { s: "Itu air mineral.", ok: 0, why: ["La bouteille est dans ta main, tout près : ini (ceci).", "The bottle is in your hand, close by: ini (this).", "Botolnya di tanganmu, dekat: ini."] },
        { s: "Ada air mineral?", ok: 0, why: ["Ada sert à demander s'il y en a. Ici, Dewi veut savoir ce que c'est : ini + nom.", "Ada asks whether there is some. Here, Dewi wants to know what it is: ini + noun.", "Ada untuk bertanya apakah sesuatu ada. Di sini, jawab ini + nama benda."] }] },
      { note: ["Il fait très chaud dans la voiture. Demande au chauffeur s'il y a la clim.", "It's very hot in the car. Ask the driver if there's air conditioning.", "Di mobil panas sekali. Tanyakan kepada sopir apakah ada AC."] },
      { by: "sopir", type: ["Écris : « Il y a la clim ? » (AC = clim)", "Write: “Is there air conditioning?” (AC)", "Tulis: « Ada AC? »"], a: ["Ada AC?", "Ada AC di mobil ini?", "Ada AC di mobil ini, Pak?", "Ada AC, Pak?"], why: ["ada = il y a : Ada AC?", "ada = there is: Ada AC?", "ada: Ada AC?"],
        re: { who: "sopir", s: "Ada, Mas. Tapi hari ini panas sekali.", tr: ["Oui, monsieur. Mais il fait très chaud aujourd'hui.", "Yes, sir. But it's very hot today."] } },
      { who: "dewi", s: "Dan itu? Macet!", tr: ["Et ça ? Les bouchons !", "And that? Traffic!"] },
      { by: "dewi", ask: ["Demande si Jakarta est toujours embouteillé.", "Ask whether Jakarta is always jammed.", "Tanyakan apakah Jakarta selalu macet."], opts: [
        { s: "Jakarta selalu macet?", tr: ["Jakarta, c'est toujours embouteillé ?", "Is Jakarta always jammed?"], ok: 1, re: { who: "dewi", s: "Ya, selalu! Ini Jakarta, Lucas!", tr: ["Oui, toujours ! C'est Jakarta, Lucas !", "Yes, always! This is Jakarta, Lucas!"] } },
        { s: "Jakarta macet selalu?", ok: 0, why: ["selalu (toujours) se place avant le mot qu'il précise : selalu macet.", "selalu (always) comes before the word it describes: selalu macet.", "selalu diletakkan sebelum kata yang diterangkan: selalu macet."] },
        { s: "Itu Jakarta?", ok: 0, why: ["Tu es déjà à Jakarta : Dewi parle des bouchons (macet).", "You're already in Jakarta: Dewi is talking about the traffic (macet).", "Kamu sudah di Jakarta: Dewi membicarakan kemacetan."] }] }] },
    { k: "end", items: ["foto"], prov: "ID-JK",
      journal: ["Deux heures pour traverser Jakarta ! J'ai vu Monas de loin. Itu = là-bas, ini = ici : j'ai compris en jouant avec Dewi.", "Two hours to cross Jakarta! I saw Monas from afar. Itu = over there, ini = here: I got it playing with Dewi.", "Dua jam untuk melewati Jakarta! Saya melihat Monas dari jauh. Itu jauh, ini dekat: saya paham sambil bermain dengan Dewi."] }
  ] },
/* ---------- 5. Le kos de Bu Sari ---------- */
{ id: "id1-kos", vig: "kos", lesson: "J4", npcs: ["sari"], min: 15,
  place: ["Tebet, Jakarta", "Tebet, Jakarta", "Tebet, Jakarta"], day: ["Jour 1, le soir", "Day 1, evening", "Hari 1, malam"],
  title: ["Chez Bu Sari", "At Bu Sari's", "Di kos Bu Sari"],
  teaser: ["Ta logeuse t'attend. Visite ta chambre, décris-la et trouve la salle de bains.", "Your landlady is waiting. Tour your room, describe it and find the bathroom.", "Ibu kos sudah menunggu. Lihat kamarmu, jelaskan, dan cari kamar mandi."],
  beats: [
    { k: "intro", t: [["Le soir, dans une rue calme du quartier de Tebet. Dewi dépose Lucas devant un kos : une pension où l'on loue une chambre au mois.", "In the evening, on a quiet street in Tebet. Dewi drops Lucas off at a kos: a boarding house where you rent a room by the month.", "Malam hari, di jalan yang tenang di Tebet. Dewi mengantar Lucas ke sebuah kos: rumah tempat menyewa kamar bulanan."],
      ["Sur le pas de la porte, une dame l'attend.", "At the door, a woman is waiting for him.", "Di depan pintu, seorang ibu sudah menunggu."]] },
    { k: "meet", who: "sari" },
    { k: "listen" },
    { k: "check", ask: ["Comment est la chambre ?", "What is the room like?", "Bagaimana kamarnya?"], opts: [["Propre, mais petite", "Clean but small", "Bersih, tapi kecil"], ["Grande et chère", "Big and expensive", "Besar dan mahal"], ["Sale, mais pas chère", "Dirty but cheap", "Kotor, tapi murah"]], ok: 0,
      why: ["Kamar ini bersih, tapi kecil.", "Kamar ini bersih, tapi kecil.", "Kamar ini bersih, tapi kecil."] },
    { k: "learn" },
    { k: "drill" },
    { k: "talk", t: ["Installe-toi chez Bu Sari.", "Settle in at Bu Sari's.", "Mulai tinggal di kos Bu Sari."], nodes: [
      { who: "sari", s: "Selamat malam. Mas Lucas, ya?", tr: ["Bonsoir. Vous êtes Lucas, c'est bien ça ?", "Good evening. You're Lucas, right?"] },
      { by: "sari", ask: ["Réponds à Bu Sari.", "Answer Bu Sari.", "Jawab Bu Sari."], opts: [
        { s: "Ya, Bu. Selamat malam.", tr: ["Oui, madame. Bonsoir.", "Yes, ma'am. Good evening."], ok: 1 },
        { s: "Ya, Bu. Selamat pagi.", ok: 0, why: ["Il fait nuit : selamat malam.", "It's night-time: selamat malam.", "Sudah malam: selamat malam."] },
        { s: "Ya, Mbak. Selamat malam.", ok: 0, why: ["Bu Sari est plus âgée que toi : Bu (madame) est plus respectueux que Mbak.", "Bu Sari is older than you: Bu (ma'am) is more respectful than Mbak.", "Bu Sari lebih tua: Bu lebih sopan daripada Mbak."] }] },
      { who: "sari", s: "Saya Bu Sari. Mari, masuk.", tr: ["Je suis Madame Sari. Entrez, je vous en prie.", "I'm Mrs Sari. Please, come in."] },
      { who: "sari", s: "Ini kamar Mas Lucas.", tr: ["Voici votre chambre.", "This is your room."] },
      { by: "sari", ask: ["Décris la chambre : elle est petite, mais propre.", "Describe the room: it's small but clean.", "Jelaskan kamarnya: kecil, tapi bersih."], opts: [
        { s: "Kamar ini kecil, tapi bersih.", tr: ["Cette chambre est petite, mais propre.", "This room is small but clean."], ok: 1, re: { who: "sari", s: "Kecil, tapi murah!", tr: ["Petite, mais pas chère !", "Small, but cheap!"] } },
        { s: "Kamar ini mahal.", tr: ["Cette chambre est chère.", "This room is expensive."], ok: 2, set: "price", why: ["La phrase est juste… mais ce n'est pas ce que tu voulais dire, et Bu Sari n'apprécie pas trop !", "The sentence is correct… but it's not what you meant, and Bu Sari isn't pleased!", "Kalimatnya benar… tetapi bukan itu maksudmu, dan Bu Sari kurang senang!"], re: { who: "sari", s: "Mahal? Tidak! Murah!", tr: ["Chère ? Non ! Pas chère !", "Expensive? No! Cheap!"] } },
        { s: "Kamar kecil ini.", ok: 0, why: ["Attention : kamar kecil veut souvent dire… les toilettes ! Pour décrire : kamar ini kecil.", "Careful: kamar kecil often means… the toilet! To describe: kamar ini kecil.", "Hati-hati: kamar kecil sering berarti toilet! Untuk menjelaskan: kamar ini kecil."] }] },
      { note: ["Après le voyage, une douche serait parfaite. Où est la salle de bains ?", "After the trip, a shower would be perfect. Where's the bathroom?", "Setelah perjalanan, mandi pasti enak. Di mana kamar mandinya?"] },
      { by: "sari", type: ["Écris : « Où est la salle de bains ? »", "Write: “Where's the bathroom?”", "Tulis: « Kamar mandi di mana? »"], a: ["Kamar mandi di mana?", "Di mana kamar mandi?", "Kamar mandi di mana, Bu?", "Di mana kamar mandi, Bu?"], why: ["kamar mandi + di mana ?", "kamar mandi + di mana?", "kamar mandi + di mana?"],
        re: { who: "sari", s: "Di sana, di belakang.", tr: ["Là-bas, derrière.", "Over there, at the back."] } },
      { by: "sari", ask: ["Demande s'il y a de l'eau chaude.", "Ask whether there's hot water.", "Tanyakan apakah ada air panas."], opts: [
        { s: "Ada air panas?", tr: ["Il y a de l'eau chaude ?", "Is there hot water?"], ok: 1, re: { who: "sari", s: "Air panas? Tidak ada. Ini Jakarta, Mas, bukan Paris!", tr: ["De l'eau chaude ? Il n'y en a pas. Ici, c'est Jakarta, pas Paris !", "Hot water? There isn't any. This is Jakarta, not Paris!"] } },
        { s: "Ini air panas.", ok: 0, why: ["Ini air panas = « voici de l'eau chaude ». Pour demander s'il y en a : ada… ?", "Ini air panas = “here is hot water”. To ask if there is any: ada…?", "Ini air panas berarti « ini air panas ». Untuk bertanya: ada…?"] },
        { s: "Air panas tidak ada.", ok: 0, why: ["C'est une affirmation (« il n'y a pas d'eau chaude »). Pose la question : Ada air panas?", "That's a statement (“there's no hot water”). Ask the question: Ada air panas?", "Itu pernyataan. Ajukan pertanyaan: Ada air panas?"] }] },
      { if: "price", who: "sari", s: "Dan kamar ini murah, ya!", tr: ["Et cette chambre n'est pas chère, hein !", "And this room is cheap, OK!"] },
      { by: "sari", ask: ["Remercie Bu Sari et souhaite-lui bonne nuit.", "Thank Bu Sari and wish her good night.", "Berterima kasih dan ucapkan selamat malam."], opts: [
        { s: "Terima kasih, Bu. Selamat malam.", tr: ["Merci, madame. Bonne nuit.", "Thank you, ma'am. Good night."], ok: 1, re: { who: "sari", s: "Sama-sama, Mas. Selamat tidur!", tr: ["Je vous en prie. Dormez bien !", "You're welcome. Sleep well!"] } },
        { s: "Sama-sama, Bu.", ok: 0, why: ["Sama-sama répond à un merci : c'est à toi de remercier d'abord.", "Sama-sama answers a thank-you: you should thank her first.", "Sama-sama menjawab terima kasih: kamu yang harus berterima kasih dulu."] },
        { s: "Terima kasih, Bu. Selamat pagi.", ok: 0, why: ["Il fait nuit : selamat malam.", "It's night-time: selamat malam.", "Sudah malam: selamat malam."] }] }] },
    { k: "end", friends: ["sari"], items: ["kunci"], stamp: ["Tiba di Jakarta", "Tiba di Jakarta", "Tiba di Jakarta"], xp: 40, prov: "ID-JK",
      msgs: [{ id: "dewi-tired", if: "tired" }, { id: "dewi-fine", if: "!tired" }, { id: "rina-modest", if: "modest" }, { id: "rina-proud", if: "proud" }],
      t: ["Premier jour terminé. Lucas a une chambre, une clé… et déjà trois amis à Jakarta.", "First day over. Lucas has a room, a key… and already three friends in Jakarta.", "Hari pertama selesai. Lucas punya kamar, kunci… dan sudah tiga teman di Jakarta."],
      journal: ["Ma chambre est petite, mais propre. Pas d'eau chaude : « Ini Jakarta, bukan Paris ! » Bu Sari me fait rire.", "My room is small but clean. No hot water: “Ini Jakarta, bukan Paris!” Bu Sari makes me laugh.", "Kamar saya kecil, tapi bersih. Tidak ada air panas: « Ini Jakarta, bukan Paris! » Bu Sari lucu sekali."] }
  ] }
]
});
