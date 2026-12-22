/* Aventure française · Chapitre 1 « Bienvenue à Paris » (pilote).
   Données seulement : le moteur est engine/aventure.js (format décrit dans docs/aventure.md).
   Théorie, mots, exercices et dialogues de compréhension viennent des leçons existantes (PF4, FA1, FA2, FA3).
   Héros : le personnage de l'élève (Ayu par défaut). {N} = son prénom, {a|b} = masculin|féminin.
   Narration : [français, anglais, indonésien]. Traductions des répliques : [—, anglais, indonésien].
   Les textes indonésiens sont à faire relire par une locutrice native. */
KBADV.add({
course: "fr", id: "fr-c1",
title: ["Bienvenue à Paris", "Welcome to Paris", "Selamat datang di Paris"],
city: { k: "paris", n: "Paris", lon: 2.35, lat: 48.86, prov: "FR-IDF" },
after: ["Demain, premier vrai jour à Paris : un café, une librairie… et une rencontre.",
  "Tomorrow, the first real day in Paris: a café, a bookshop… and a new friend.",
  "Besok, hari pertama yang sebenarnya di Paris: kafe, toko buku… dan teman baru."],
alias: { "Léa": "lea", "M. Petit": "petit", "L'agent": "agent" },
npcs: {
  lea: { n: "Léa", voice: "lea", look: { s: 1, c: "#C8102E" },
    role: ["Ta colocataire", "Your flatmate", "Teman serumahmu"],
    bio: ["Parisienne de 25 ans, directe et accueillante. Elle tutoie tout le monde dès le premier jour et connaît tous les cafés du quartier.",
      "A 25-year-old Parisian, direct and welcoming. She uses tu with everyone from day one and knows every café in the neighbourhood.",
      "Perempuan Paris berusia 25 tahun, blak-blakan dan ramah. Sejak hari pertama dia memakai tu dengan semua orang dan kenal semua kafe di sekitar rumah."],
    likes: [["les cafés de quartier", "neighbourhood cafés", "kafe di sekitar rumah"], ["son quartier", "her neighbourhood", "lingkungannya"], ["tutoyer", "saying tu", "memakai tu"]],
    says: { s: "Moi, c'est Léa. Enchantée !", tr: ["", "I'm Léa. Nice to meet you!", "Aku Léa. Senang berkenalan!"] },
    mem: [{ if: "lea_vous", t: ["Dans ton premier message, tu lui as dit « madame ». Elle t'a vite demandé de la tutoyer.", "In your first message you called her “madame”. She quickly asked you to use tu.", "Di pesan pertamamu kamu memanggilnya « madame ». Dia langsung memintamu memakai tu."] }] },
  petit: { n: "M. Petit", voice: "moreau", look: { s: 3, c: "#1F2A44" },
    role: ["Votre voisin", "Your neighbour", "Tetanggamu"],
    bio: ["Un voisin d'un certain âge, élégant et très poli. Il vit dans l'immeuble depuis toujours. Avec lui, on dit vous.",
      "An older neighbour, elegant and very polite. He has lived in the building forever. With him, you say vous.",
      "Tetangga yang sudah berumur, rapi dan sangat sopan. Dia sudah lama sekali tinggal di gedung ini. Dengannya, gunakan vous."],
    likes: [["la politesse", "good manners", "sopan santun"], ["son béret", "his beret", "baretnya"]],
    says: { s: "Bienvenue à Paris !", tr: ["", "Welcome to Paris!", "Selamat datang di Paris!"] },
    mem: [{ if: "petit_ok", t: ["Tu lui as dit que tu étais {indonésien|indonésienne}, de Yogyakarta.", "You told him you're Indonesian, from Yogyakarta.", "Kamu bilang kamu orang Indonesia, dari Yogyakarta."] }] },
  voyageuse: { n: ["Une voyageuse", "A traveller", "Seorang penumpang"], voice: "ayu", look: { s: 1, c: "#E07A2E" },
    role: ["Devant toi dans la file", "Ahead of you in the queue", "Di depanmu dalam antrean"], bio: ["", "", ""] },
  thomas: { n: "Thomas", voice: "hugo", look: { s: 0, c: "#2F8F6B" },
    role: ["Un Parisien rencontré à Roissy", "A Parisian met at Roissy", "Orang Paris yang ditemui di Roissy"],
    bio: ["Il rentre d'un voyage en Asie et se souvient de son premier jour perdu à Jakarta. Alors il aide volontiers les voyageurs égarés.",
      "He's back from a trip to Asia and remembers his own first lost day in Jakarta. So he gladly helps lost travellers.",
      "Dia baru pulang dari Asia dan ingat hari pertamanya yang membingungkan di Jakarta. Jadi dia senang membantu pelancong yang tersesat."],
    likes: [["les voyages", "travel", "jalan-jalan"], ["le café", "coffee", "kopi"]],
    says: { s: "Bienvenue à Paris !", tr: ["", "Welcome to Paris!", "Selamat datang di Paris!"] } },
  agent: { n: ["L'agent", "The officer", "Petugas"], voice: "other", look: { s: 0, c: "#1F2A44" },
    role: ["Contrôle des passeports", "Passport control", "Pemeriksaan paspor"],
    bio: ["Il contrôle les passeports à Roissy. Pressé, mais aimable.", "He checks passports at Roissy. In a hurry, but friendly.", "Dia memeriksa paspor di Roissy. Terburu-buru, tetapi ramah."] }
},
items: {
  billet: { ic: "ticket", n: ["Le billet d'avion", "The plane ticket", "Tiket pesawat"], d: ["Yogyakarta → Paris, avec une escale.", "Yogyakarta → Paris, with a stopover.", "Yogyakarta → Paris, dengan transit."] },
  tampon: { ic: "stamp", n: ["Le tampon d'entrée", "The entry stamp", "Cap masuk"], d: ["Le premier tampon français du passeport.", "The first French stamp in the passport.", "Cap Prancis pertama di paspor."] },
  cles: { ic: "key", n: ["Les clés de l'appartement", "The flat keys", "Kunci apartemen"], d: ["Deux clés : une pour l'immeuble, une pour l'appartement.", "Two keys: one for the building, one for the flat.", "Dua kunci: satu untuk gedung, satu untuk apartemen."] }
},
msgs: {
  "lea-cafe": { from: "lea", s: "Demain matin, on prend un café avec Hugo, un ami. Tu viens ?", tr: ["", "Tomorrow morning we're having coffee with Hugo, a friend. Are you coming?", "Besok pagi kita ngopi dengan Hugo, temanku. Kamu ikut?"],
    reply: [{ s: "Oui, avec plaisir !", tr: ["", "Yes, I'd love to!", "Ya, dengan senang hati!"], ok: 1, re: { s: "Super ! Bonne nuit, {N} !", tr: ["", "Great! Good night, {N}!", "Asyik! Selamat tidur, {N}!"] } },
      { s: "Bonjour, madame !", ok: 0, why: ["Léa te propose un café : réponds oui ou non. Et pas de madame avec ta colocataire !", "Léa is inviting you for coffee: answer yes or no. And no madame with your flatmate!", "Léa mengajakmu ngopi: jawab ya atau tidak. Dan jangan panggil teman serumahmu madame!"] }] }
},
scenes: [
/* ---------- 1. La veille du départ ---------- */
{ id: "fr1-depart", vig: "valise", entry: "message1",
  routes: { message1: ["talk", "check", "drill", "end"] }, lesson: "PF4", npcs: ["lea"], min: 10,
  place: ["Yogyakarta, Indonésie", "Yogyakarta, Indonesia", "Yogyakarta, Indonesia"], day: ["La veille du départ", "The day before departure", "Sehari sebelum berangkat"],
  title: ["La veille du départ", "The day before", "Sehari sebelum berangkat"],
  teaser: ["La valise est prête. Un message de ta future colocataire arrive… en français.", "The suitcase is ready. A message from your future flatmate arrives… in French.", "Koper sudah siap. Pesan dari calon teman serumahmu datang… dalam bahasa Prancis."],
  beats: [
    { k: "intro", t: [["Yogyakarta, le soir. {N} ferme sa valise : demain, {il|elle} s'envole pour Paris, pour étudier et faire un stage pendant plusieurs mois.", "Yogyakarta, in the evening. {N} closes the suitcase: tomorrow, {he|she} flies to Paris to study and do an internship for several months.", "Yogyakarta, malam hari. {N} menutup kopernya: besok dia terbang ke Paris untuk kuliah dan magang selama beberapa bulan."],
      ["Le téléphone vibre. C'est Léa, sa future colocataire. Elle écrit en français : à {N} de comprendre !", "The phone buzzes. It's Léa, the future flatmate. She writes in French: {N}'s turn to understand!", "Teleponnya bergetar. Dari Léa, calon teman serumahnya. Dia menulis dalam bahasa Prancis: {N} harus memahaminya!"]],
      phone: { from: "lea", s: "Bonjour {N} ! C'est Léa, ta colocataire. À demain à Paris ! Bon voyage !", tr: ["", "Hello {N}! It's Léa, your flatmate. See you tomorrow in Paris! Have a good trip!", "Halo {N}! Ini Léa, teman serumahmu. Sampai besok di Paris! Selamat jalan!"] } },
    { k: "meet", who: "lea", t: ["Léa et {N} se sont {trouvés|trouvées} grâce à une annonce de colocation. {Ils|Elles} ne se sont encore jamais {vus|vues}.", "Léa and {N} found each other through a flatshare ad. They have never met.", "Léa dan {N} saling menemukan lewat iklan berbagi apartemen. Mereka belum pernah bertemu."] },
    { k: "check", ask: ["Qui est Léa ?", "Who is Léa?", "Siapa Léa?"],
      opts: [["Sa future colocataire à Paris", "The future flatmate in Paris", "Calon teman serumahnya di Paris"], ["Une agente de l'aéroport", "An airport officer", "Petugas bandara"], ["Sa professeure de français", "The French teacher", "Guru bahasa Prancisnya"]], ok: 0,
      why: ["« C'est Léa, ta colocataire. »", "“C'est Léa, ta colocataire.” (It's Léa, your flatmate.)", "« C'est Léa, ta colocataire. » (Ini Léa, teman serumahmu.)"] },
    { k: "learn", t: ["Avant de répondre, les mots polis de base.", "Before replying, the basic polite words.", "Sebelum membalas, pelajari kata-kata sopan dasar."],
      words: [["colocataire", ["colocataire", "flatmate", "teman serumah"], "ko-lo-ka-TAIR"], ["à demain", ["à demain", "see you tomorrow", "sampai besok"], "a duh-MAN"], ["bon voyage", ["bon voyage", "have a good trip", "selamat jalan"], "bon vwa-YAZH"], ["c'est…", ["c'est…", "it's…, this is…", "ini…, itu…"], "SAY"]] },
    { k: "drill" },
    { k: "talk", t: ["Réponds à Léa.", "Reply to Léa.", "Balas pesan Léa."], nodes: [
      { who: "lea", s: "Bonjour {N} ! C'est Léa, ta colocataire. À demain à Paris ! Bon voyage !", tr: ["", "Hello {N}! It's Léa, your flatmate. See you tomorrow in Paris! Have a good trip!", "Halo {N}! Ini Léa, teman serumahmu. Sampai besok di Paris! Selamat jalan!"] },
      { by: "lea", ask: ["Que lui écris-tu ?", "What do you write back?", "Apa balasanmu?"], opts: [
        { s: "Merci, Léa ! À demain !", tr: ["", "Thanks, Léa! See you tomorrow!", "Terima kasih, Léa! Sampai besok!"], ok: 1, re: { who: "lea", s: "Avec plaisir ! Bonne nuit !", tr: ["", "My pleasure! Good night!", "Sama-sama! Selamat tidur!"] } },
        { s: "Merci, madame. Au revoir.", tr: ["", "Thank you, madam. Goodbye.", "Terima kasih, Bu. Sampai jumpa."], ok: 2, set: "lea_vous", why: ["Juste et poli… mais très formel : Léa a ton âge et sera ta colocataire.", "Correct and polite… but very formal: Léa is your age and will be your flatmate.", "Benar dan sopan… tetapi terlalu formal: Léa seumuran denganmu dan akan menjadi teman serumahmu."], re: { who: "lea", s: "Madame ? Non, Léa ! On se tutoie !", tr: ["", "Madame? No, just Léa! Let's use tu!", "Madame? Bukan, Léa saja! Kita pakai tu, ya!"] } },
        { s: "Pardon, Léa !", ok: 0, why: ["Pardon sert à s'excuser. Ici, remercie-la et dis à demain.", "Pardon is for apologising. Here, thank her and say see you tomorrow.", "Pardon untuk meminta maaf. Di sini, ucapkan terima kasih dan sampai besok."] }] },
      { who: "lea", s: "Bonsoir {N} !", tr: ["", "Good evening, {N}!", "Selamat malam, {N}!"] },
      { by: "lea", type: ["Réponds-lui « bonsoir ».", "Wish her good evening.", "Balas dengan « bonsoir »."], a: ["Bonsoir", "Bonsoir Léa", "Bonsoir, Léa"], why: ["Le soir : bonsoir.", "In the evening: bonsoir.", "Malam hari: bonsoir."] }] },
    { k: "end", items: ["billet"], xp: 20,
      journal: ["Léa m'a écrit en français et j'ai répondu ! Demain, Paris.", "Léa wrote to me in French and I replied! Tomorrow, Paris.", "Léa menulis dalam bahasa Prancis dan aku membalasnya! Besok, Paris."] }
  ] },
/* ---------- 2. Roissy ---------- */
{ id: "fr1-roissy", vig: "roissy", lesson: "FA1", npcs: ["agent"], min: 15,
  place: ["Aéroport Roissy-Charles-de-Gaulle", "Roissy-Charles-de-Gaulle airport", "Bandara Roissy-Charles-de-Gaulle"], day: ["Jour 1", "Day 1", "Hari 1"],
  title: ["Au contrôle des passeports", "At passport control", "Di pemeriksaan paspor"],
  teaser: ["Saluer, dire son nom, choisir entre tu et vous : premier échange en France.", "Greet, give your name, choose between tu and vous: first exchange in France.", "Menyapa, menyebut nama, memilih tu atau vous: percakapan pertama di Prancis."],
  beats: [
    { k: "intro", t: [["Roissy-Charles-de-Gaulle, 7 heures du matin. Après une longue nuit d'avion, {N} fait la queue au contrôle des passeports.", "Roissy-Charles-de-Gaulle, 7 a.m. After a long night flight, {N} queues at passport control.", "Roissy-Charles-de-Gaulle, pukul 07.00. Setelah semalaman di pesawat, {N} mengantre di pemeriksaan paspor."],
      ["Ici, tout le monde parle français. Et vite !", "Here, everyone speaks French. And fast!", "Di sini semua orang berbahasa Prancis. Dan cepat sekali!"]] },
    { k: "meet", who: "agent" },
    { k: "listen", t: ["Écoute l'échange du voyageur devant toi.", "Listen to the traveller in front of you.", "Dengarkan percakapan penumpang di depanmu."], lines: [
      ["agent", "Bonjour, madame.", ["", "Good morning, madam.", "Selamat pagi, Bu."]],
      ["voyageuse", "Bonjour, monsieur.", ["", "Good morning, sir.", "Selamat pagi, Pak."]],
      ["agent", "Votre passeport, s'il vous plaît.", ["", "Your passport, please.", "Paspor Anda, silakan."]],
      ["voyageuse", "Voilà.", ["", "Here you are.", "Ini."]],
      ["agent", "Merci. Vous vous appelez comment ?", ["", "Thank you. What's your name?", "Terima kasih. Siapa nama Anda?"]],
      ["voyageuse", "Je m'appelle Lina Santoso.", ["", "My name is Lina Santoso.", "Nama saya Lina Santoso."]],
      ["agent", "Bienvenue en France ! Bonne journée !", ["", "Welcome to France! Have a nice day!", "Selamat datang di Prancis! Semoga harimu menyenangkan!"]],
      ["voyageuse", "Merci, monsieur. Au revoir !", ["", "Thank you, sir. Goodbye!", "Terima kasih, Pak. Sampai jumpa!"]]] },
    { k: "check", ask: ["Comment l'agent demande-t-il le nom ?", "How does the officer ask for the name?", "Bagaimana petugas menanyakan nama?"],
      opts: ["Vous vous appelez comment ?", "Tu t'appelles comment ?", "Je m'appelle comment ?"], ok: 0,
      why: ["Avec un inconnu, on vouvoie : vous vous appelez comment ?", "With a stranger, use vous: vous vous appelez comment ?", "Dengan orang asing, gunakan vous: vous vous appelez comment ?"] },
    { k: "learn" },
    { k: "drill" },
    { k: "talk", t: ["À ton tour.", "Your turn.", "Giliranmu."], nodes: [
      { who: "agent", s: "Bonjour, {monsieur|madame}.", tr: ["", "Good morning, {sir|madam}.", "Selamat pagi, {Pak|Bu}."] },
      { by: "agent", ask: ["Salue l'agent.", "Greet the officer.", "Sapa petugas."], opts: [
        { s: "Bonjour, monsieur.", tr: ["", "Good morning, sir.", "Selamat pagi, Pak."], ok: 1 },
        { s: "Salut !", ok: 0, why: ["Salut est familier : avec un agent, dis bonjour + monsieur.", "Salut is casual: with an officer, say bonjour + monsieur.", "Salut itu akrab: dengan petugas, ucapkan bonjour + monsieur."] },
        { s: "Bonsoir, monsieur.", ok: 0, why: ["Il est 7 heures du matin : bonjour.", "It's 7 a.m.: bonjour.", "Ini pukul 07.00 pagi: bonjour."] }] },
      { who: "agent", s: "Votre passeport, s'il vous plaît.", tr: ["", "Your passport, please.", "Paspor Anda, silakan."] },
      { by: "agent", ask: ["Donne ton passeport.", "Hand over your passport.", "Berikan paspormu."], opts: [
        { s: "Voilà.", tr: ["", "Here you are.", "Ini."], ok: 1 },
        { s: "S'il vous plaît.", ok: 0, why: ["S'il vous plaît sert à demander. Pour donner quelque chose : voilà.", "S'il vous plaît is for asking. To hand something over: voilà.", "S'il vous plaît untuk meminta. Untuk memberikan sesuatu: voilà."] },
        { s: "Merci, au revoir !", ok: 0, why: ["Ce n'est pas fini : l'agent attend ton passeport. Donne-le en disant voilà.", "It's not over: the officer is waiting for your passport. Hand it over with voilà.", "Belum selesai: petugas menunggu paspormu. Berikan sambil berkata voilà."] }] },
      { who: "agent", s: "Merci. Vous vous appelez comment ?", tr: ["", "Thank you. What's your name?", "Terima kasih. Siapa nama Anda?"] },
      { by: "agent", type: ["Dis ton prénom.", "Say your first name.", "Sebutkan namamu."], a: ["Je m'appelle {N}"], why: ["Je m'appelle + prénom.", "Je m'appelle + first name.", "Je m'appelle + nama."],
        re: { who: "agent", s: "Bienvenue en France ! Bonne journée !", tr: ["", "Welcome to France! Have a nice day!", "Selamat datang di Prancis! Semoga harimu menyenangkan!"] } },
      { by: "agent", ask: ["Remercie l'agent et prends congé.", "Thank the officer and say goodbye.", "Berterima kasih dan berpamitan."], opts: [
        { s: "Merci, monsieur. Bonne journée !", tr: ["", "Thank you, sir. Have a nice day!", "Terima kasih, Pak. Semoga harimu menyenangkan!"], ok: 1 },
        { s: "Merci, monsieur. Bonne soirée !", ok: 0, why: ["Le matin et la journée : bonne journée. Bonne soirée, c'est pour le soir.", "Morning and daytime: bonne journée. Bonne soirée is for the evening.", "Pagi dan siang: bonne journée. Bonne soirée untuk malam hari."] },
        { s: "{Enchanté|Enchantée}, monsieur.", ok: 0, why: ["{Enchanté|Enchantée} se dit quand on fait connaissance. Ici, l'agent te dit au revoir : remercie-le.", "Enchanté(e) is for meeting someone. Here the officer is saying goodbye: thank him.", "Enchanté(e) diucapkan saat berkenalan. Di sini petugas berpamitan: ucapkan terima kasih."] }] }] },
    { k: "end", items: ["tampon"],
      journal: ["Premier « bonjour » en France ! L'agent m'a compris{|e} et m'a souhaité une bonne journée.", "My first “bonjour” in France! The officer understood me and wished me a nice day.", "« Bonjour » pertamaku di Prancis! Petugas mengerti dan mengucapkan semoga hariku menyenangkan."] }
  ] },
/* ---------- 2 bis. Trouver la sortie (séquence FR02 du cahier V2) ---------- */
{ id: "fr1-sortie", vig: "roissy", npcs: ["thomas"], min: 12,
  place: ["Aéroport Charles-de-Gaulle", "Charles de Gaulle airport", "Bandara Charles-de-Gaulle"], day: ["Jour 1, 8 h", "Day 1, 8 a.m.", "Hari 1, pukul 08.00"],
  title: ["Trouver la sortie", "Finding the exit", "Mencari pintu keluar"],
  teaser: ["Léa attend à la sortie. Mais Roissy est un labyrinthe : demande ton chemin.", "Léa is waiting at the exit. But Roissy is a maze: ask the way.", "Léa menunggu di pintu keluar. Tapi Roissy seperti labirin: tanyakan jalan."],
  goal: ["Demander où se trouve un lieu et comprendre une indication simple.", "Ask where a place is and understand a simple direction.", "Menanyakan letak tempat dan memahami arah sederhana."],
  key: { s: "Où est la sortie ?", tr: ["", "Where is the exit?", "Pintu keluar di mana?"] },
  beats: [
    { k: "intro", t: [["Passeport tamponné, valise récupérée. Léa a promis d'attendre à la sortie. Encore faut-il la trouver : des tapis roulants, des couloirs, des panneaux partout.", "Passport stamped, suitcase collected. Léa promised to wait at the exit. You still have to find it: moving walkways, corridors, signs everywhere.", "Paspor sudah dicap, koper sudah diambil. Léa berjanji menunggu di pintu keluar. Tapi di mana? Ada travelator, lorong, dan papan di mana-mana."]] },
    { k: "check", pre: 1, ask: ["Observe les panneaux. Lequel mène à la sortie ?", "Look at the signs. Which one leads to the exit?", "Perhatikan papan-papan. Mana yang menuju pintu keluar?"],
      opts: [["Sortie", "Sortie", "Sortie"], ["Correspondances", "Correspondances", "Correspondances"], ["Toilettes", "Toilettes", "Toilettes"]], ok: 0,
      why: ["Sortie : la porte pour quitter l'aéroport.", "Sortie means exit.", "Sortie berarti pintu keluar."],
      miss: ["Pas celui-là. Cherche le mot sortie.", "Not that one. Look for the word sortie (exit).", "Bukan itu. Cari kata sortie (pintu keluar)."] },
    { k: "seq", id: "FR02" },
    { k: "talk", t: ["Un voyageur te voit hésiter.", "A traveller sees you hesitating.", "Seorang pelancong melihatmu bingung."], nodes: [
      { who: "thomas", s: "Bonjour ! Tu cherches quelque chose ?", tr: ["", "Hi! Are you looking for something?", "Halo! Kamu mencari sesuatu?"] },
      { by: "thomas", ask: ["Demande où est la sortie.", "Ask where the exit is.", "Tanyakan letak pintu keluar."], opts: [
        { s: "Où est la sortie ?", tr: ["", "Where is the exit?", "Pintu keluar di mana?"], ok: 1, why: ["La sortie est un seul lieu : est.", "La sortie is one place: est.", "La sortie adalah satu tempat, jadi est."], re: { who: "thomas", s: "À droite, près de la porte.", tr: ["", "On the right, near the door.", "Di sebelah kanan, dekat pintu."] } },
        { s: "Ou est la sortie ?", ok: 0, why: ["Ou sans accent veut dire « or ». Pour un lieu : où.", "Ou without an accent means “or”. For a place: où.", "Ou tanpa aksen berarti “atau”. Untuk lokasi: où."] },
        { s: "Où sont la sortie ?", ok: 0, why: ["La sortie est un seul lieu : est, pas sont.", "La sortie is one place: est, not sont.", "La sortie adalah satu tempat: est, bukan sont."] }] },
      { me: "Merci !", tr: ["", "Thank you!", "Terima kasih!"] },
      { who: "thomas", s: "Bienvenue à Paris !", tr: ["", "Welcome to Paris!", "Selamat datang di Paris!"] }] },
    { k: "end", friends: ["thomas"], xp: 20,
      t: ["À droite, près de la porte : Léa agite une pancarte. Thomas te glisse son numéro, « pour un café, un jour ».", "On the right, near the door: Léa is waving a sign. Thomas gives you his number, “for a coffee some day”.", "Di sebelah kanan, dekat pintu: Léa melambaikan papan nama. Thomas memberimu nomornya, “untuk ngopi kapan-kapan”."],
      journal: ["J'ai demandé « Où est la sortie ? » avec l'accent sur le où. Un Parisien m'a répondu… et je l'ai compris !", "I asked “Où est la sortie ?” with the accent on où. A Parisian answered… and I understood him!", "Saya bertanya « Où est la sortie ? » dengan aksen pada où. Orang Paris menjawab… dan saya mengerti!"] }
  ] },
/* ---------- 3. L'immeuble ---------- */
{ id: "fr1-immeuble", vig: "immeuble", lesson: "FA2", npcs: ["lea", "petit"], min: 15,
  place: ["Paris", "Paris", "Paris"], day: ["Jour 1, le soir", "Day 1, evening", "Hari 1, malam"],
  title: ["Dans le hall de l'immeuble", "In the building's hallway", "Di lobi gedung"],
  teaser: ["Trouve le bon train, puis rencontre Léa… et le voisin, M. Petit.", "Find the right train, then meet Léa… and the neighbour, M. Petit.", "Cari kereta yang tepat, lalu bertemu Léa… dan tetangga, M. Petit."],
  beats: [
    { k: "intro", t: [["À la sortie de l'aéroport, des panneaux partout. Il faut rejoindre Paris, où Léa attend {N}.", "At the airport exit, signs everywhere. {N} has to get to Paris, where Léa is waiting.", "Di pintu keluar bandara ada papan petunjuk di mana-mana. {N} harus pergi ke Paris, tempat Léa menunggu."]] },
    { k: "check", pre: 1, ask: ["Pour aller à Paris en train, quel panneau suis-tu ?", "To get to Paris by train, which sign do you follow?", "Untuk ke Paris naik kereta, papan mana yang kamu ikuti?"],
      opts: ["Paris par RER B", "Arrivées", "Parking"], ok: 0,
      why: ["Le RER B est le train qui relie l'aéroport au centre de Paris.", "The RER B is the train linking the airport to central Paris.", "RER B adalah kereta yang menghubungkan bandara dengan pusat Paris."],
      miss: ["Regarde bien : tu cherches un train pour Paris.", "Look closely: you're looking for a train to Paris.", "Perhatikan: kamu mencari kereta ke Paris."] },
    { k: "intro", t: [["Le soir, après le RER, le métro et quelques erreurs de direction, {N} arrive enfin devant l'immeuble. Une jeune femme ouvre la porte.", "In the evening, after the RER, the metro and a few wrong turns, {N} finally reaches the building. A young woman opens the door.", "Malam hari, setelah naik RER, metro, dan beberapa kali salah jalan, {N} akhirnya tiba di depan gedung. Seorang perempuan muda membuka pintu."]] },
    { k: "meet", who: "petit", t: ["Dans le hall, un monsieur arrive au même moment.", "In the hallway, a gentleman arrives at the same moment.", "Di lobi, seorang bapak datang pada saat yang sama."] },
    { k: "listen", lesson: "FA1" },
    { k: "check", ask: ["Avec M. Petit, on dit…", "With M. Petit, you say…", "Dengan M. Petit, kita memakai…"], opts: ["vous", "tu"], ok: 0,
      why: ["Un voisin plus âgé : vous.", "An older neighbour: vous.", "Tetangga yang lebih tua: vous."] },
    { k: "learn", t: ["M. Petit est curieux : il veut savoir qui tu es. Pour répondre, il faut le verbe être.", "M. Petit is curious: he wants to know who you are. To answer, you need the verb être.", "M. Petit penasaran: dia ingin tahu siapa kamu. Untuk menjawab, kamu perlu kata kerja être."] },
    { k: "drill" },
    { k: "talk", t: ["M. Petit te pose des questions.", "M. Petit asks you some questions.", "M. Petit bertanya kepadamu."], nodes: [
      { who: "petit", s: "Vous êtes d'où, {N} ?", tr: ["", "Where are you from, {N}?", "Anda dari mana, {N}?"] },
      { by: "petit", type: ["Réponds : tu es {indonésien|indonésienne}.", "Answer: you're Indonesian.", "Jawab: kamu orang Indonesia."], a: ["Je suis {indonésien|indonésienne}", "Je suis {indonésien|indonésienne}, de Yogyakarta", "Je suis {indonésien|indonésienne} de Yogyakarta", "Je suis de Yogyakarta"],
        why: ["Être + nationalité accordée : je suis {indonésien|indonésienne}.", "Être + nationality, with agreement: je suis {indonésien|indonésienne}.", "Être + kebangsaan yang disesuaikan: je suis {indonésien|indonésienne}."],
        re: { who: "petit", s: "Ah, l'Indonésie ! Et vous êtes {étudiant|étudiante} ?", tr: ["", "Ah, Indonesia! And are you a student?", "Wah, Indonesia! Dan Anda mahasiswa?"] } },
      { by: "petit", ask: ["Réponds : oui, tu es {étudiant|étudiante}.", "Answer: yes, you're a student.", "Jawab: ya, kamu mahasiswa."], opts: [
        { s: "Oui, je suis {étudiant|étudiante}.", tr: ["", "Yes, I'm a student.", "Ya, saya mahasiswa."], ok: 1, set: "petit_ok" },
        { s: "Oui, je suis {étudiante|étudiant}.", ok: 0, why: ["L'adjectif s'accorde avec toi : {étudiant au masculin|étudiante au féminin}.", "The word agrees with you: {étudiant (masculine)|étudiante (feminine)}.", "Kata ini disesuaikan dengan dirimu: {étudiant (maskulin)|étudiante (feminin)}."] },
        { s: "Oui, tu es {étudiant|étudiante}.", ok: 0, why: ["Pour parler de toi : je suis. Tu es, c'est pour l'autre personne.", "To talk about yourself: je suis. Tu es is for the other person.", "Untuk dirimu: je suis. Tu es untuk orang lain."] }] },
      { who: "lea", s: "Et nous, on est colocataires !", tr: ["", "And we're flatmates!", "Dan kami teman serumah!"] },
      { who: "petit", s: "Très bien ! Bonne soirée, les jeunes !", tr: ["", "Very good! Have a nice evening, you two!", "Bagus! Selamat malam, anak-anak muda!"] },
      { by: "petit", ask: ["Prends congé poliment.", "Say goodbye politely.", "Berpamitan dengan sopan."], opts: [
        { s: "Merci, monsieur. Bonne soirée !", tr: ["", "Thank you, sir. Have a nice evening!", "Terima kasih, Pak. Selamat malam!"], ok: 1 },
        { s: "Salut !", ok: 0, why: ["Avec M. Petit, on reste poli : merci, monsieur.", "With M. Petit, stay polite: merci, monsieur.", "Dengan M. Petit, tetap sopan: merci, monsieur."] },
        { s: "Bonne journée, monsieur !", ok: 0, why: ["C'est le soir : bonne soirée.", "It's the evening: bonne soirée.", "Sudah malam: bonne soirée."] }] }] },
    { k: "end", friends: ["lea", "petit"],
      journal: ["J'ai enfin vu Léa ! Et M. Petit, notre voisin : avec lui, on dit vous.", "I finally met Léa! And M. Petit, our neighbour: with him, we say vous.", "Akhirnya aku bertemu Léa! Juga M. Petit, tetangga kami: dengannya, kami memakai vous."] }
  ] },
/* ---------- 4. L'appartement ---------- */
{ id: "fr1-appart", vig: "immeuble", lesson: "FA3", npcs: ["lea"], min: 15,
  place: ["Paris", "Paris", "Paris"], day: ["Jour 1, le soir", "Day 1, evening", "Hari 1, malam"],
  title: ["La visite de l'appartement", "Touring the flat", "Melihat apartemen"],
  teaser: ["Léa fait visiter : nomme les objets avec le bon article, un ou une.", "Léa shows you around: name things with the right article, un or une.", "Léa mengajakmu berkeliling: sebutkan benda dengan artikel yang tepat, un atau une."],
  beats: [
    { k: "intro", t: [["Léa ouvre la porte de l'appartement : petit, lumineux, avec une vue sur les toits de Paris.", "Léa opens the door to the flat: small, bright, with a view over the rooftops of Paris.", "Léa membuka pintu apartemen: kecil, terang, dengan pemandangan atap-atap Paris."]] },
    { k: "listen", lesson: "FA3" },
    { k: "check", ask: ["Qu'est-ce qu'il y a dans le sac de {N} ?", "What's in {N}'s bag?", "Apa isi tas {N}?"], opts: [["Des livres", "Books", "Buku"], ["Des clés", "Keys", "Kunci"], ["Un téléphone", "A phone", "Telepon"]], ok: 0,
      why: ["« Ce sont des livres ? — Oui, des livres de français ! »", "“Ce sont des livres ? — Oui, des livres de français !”", "« Ce sont des livres ? — Oui, des livres de français ! »"] },
    { k: "learn" },
    { k: "drill" },
    { k: "talk", t: ["Léa te fait visiter. Nomme les objets avec le bon article.", "Léa shows you around. Name things with the right article.", "Léa mengajakmu berkeliling. Sebutkan benda dengan artikel yang tepat."], nodes: [
      { who: "lea", s: "Voilà la chambre ! Et voilà les clés.", tr: ["", "Here's the bedroom! And here are the keys.", "Ini kamarnya! Dan ini kuncinya."] },
      { by: "lea", ask: ["Remercie Léa et dis que c'est une grande chambre.", "Thank Léa and say it's a big bedroom.", "Berterima kasih dan katakan kamarnya besar."], opts: [
        { s: "Merci ! C'est une grande chambre.", tr: ["", "Thanks! It's a big bedroom.", "Terima kasih! Kamarnya besar."], ok: 1 },
        { s: "Merci ! C'est un grande chambre.", ok: 0, why: ["Chambre est féminin : une chambre.", "Chambre is feminine: une chambre.", "Chambre feminin: une chambre."] },
        { s: "Merci ! C'est des grandes chambres.", ok: 0, why: ["Il n'y a qu'une chambre : singulier, une.", "There's only one bedroom: singular, une.", "Hanya ada satu kamar: tunggal, une."] }] },
      { who: "lea", s: "Il y a un bureau, une table et des étagères.", tr: ["", "There's a desk, a table and some shelves.", "Ada meja kerja, meja, dan beberapa rak."] },
      { by: "lea", pic: "🔑", ask: ["Léa te tend ceci. Qu'est-ce que c'est ?", "Léa hands you this. What is it?", "Léa memberimu ini. Apa ini?"], opts: [
        { s: "C'est une clé.", tr: ["", "It's a key.", "Ini kunci."], ok: 1, re: { who: "lea", s: "Oui, la clé de l'immeuble !", tr: ["", "Yes, the key to the building!", "Ya, kunci gedung!"] } },
        { s: "C'est un clé.", ok: 0, why: ["Clé est féminin : une clé.", "Clé is feminine: une clé.", "Clé feminin: une clé."] },
        { s: "C'est des clé.", ok: 0, why: ["Une seule clé : singulier. Des, c'est pour le pluriel (des clés).", "Just one key: singular. Des is plural (des clés).", "Hanya satu kunci: tunggal. Des untuk jamak (des clés)."] }] },
      { who: "lea", s: "Tu as une valise ?", tr: ["", "Do you have a suitcase?", "Kamu bawa koper?"] },
      { by: "lea", type: ["Réponds : « Oui, une valise et un sac. »", "Answer: “Yes, a suitcase and a bag.”", "Jawab: « Oui, une valise et un sac. »"], a: ["Oui, une valise et un sac", "Une valise et un sac", "Oui, j'ai une valise et un sac"],
        why: ["Valise est féminin (une), sac est masculin (un).", "Valise is feminine (une), sac is masculine (un).", "Valise feminin (une), sac maskulin (un)."],
        re: { who: "lea", s: "Ce sont des livres ?", tr: ["", "Are they books?", "Itu buku?"] } },
      { by: "lea", ask: ["Oui : ce sont des livres de français.", "Yes: they're French books.", "Ya: itu buku bahasa Prancis."], opts: [
        { s: "Oui, des livres de français !", tr: ["", "Yes, French books!", "Ya, buku bahasa Prancis!"], ok: 1, re: { who: "lea", s: "Super ! Bienvenue chez nous, {N} !", tr: ["", "Great! Welcome home, {N}!", "Asyik! Selamat datang di rumah kita, {N}!"] } },
        { s: "Oui, une livres de français !", ok: 0, why: ["Plusieurs livres : des.", "Several books: des.", "Beberapa buku: des."] },
        { s: "Oui, un livre de français !", ok: 0, why: ["Le sac est très lourd : il y a plusieurs livres. Des livres.", "The bag is very heavy: there are several books. Des livres.", "Tasnya berat sekali: ada beberapa buku. Des livres."] }] }] },
    { k: "end", items: ["cles"], stamp: ["Bienvenue à Paris", "Bienvenue à Paris", "Bienvenue à Paris"], xp: 40, prov: "FR-IDF",
      msgs: [{ id: "lea-cafe" }],
      t: ["Premier jour terminé. {N} a une chambre, des clés… et déjà une amie à Paris.", "First day over. {N} has a room, keys… and already a friend in Paris.", "Hari pertama selesai. {N} punya kamar, kunci… dan sudah punya teman di Paris."],
      journal: ["Une grande chambre, des étagères pour mes livres de français, et Léa qui dit « bienvenue chez nous ». Je suis {content|contente} !", "A big bedroom, shelves for my French books, and Léa saying “welcome home”. I'm happy!", "Kamar yang besar, rak untuk buku-buku bahasa Prancisku, dan Léa yang berkata « selamat datang di rumah kita ». Aku senang!"] }
  ] }
]
});
