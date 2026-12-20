/* Aventure indonésienne · Chapitre 2 « Hari pertama » (pilote V2).
   Données seulement. Les séquences ID01, ID03 et ID04 (aventures/id/seq.js) portent la théorie et les exercices ;
   les répliques interactives n'utilisent que des phrases de ces séquences ou des leçons J1 à J5.
   Narration : [français, anglais, indonésien]. Traductions des répliques : [français, anglais]. */
KBADV.add({
course: "id", id: "id-c2",
title: ["Premier jour à Jakarta", "First day in Jakarta", "Hari pertama di Jakarta"],
city: { k: "jakarta", n: "Jakarta", lon: 106.85, lat: -6.2, prov: "ID-JK" },
after: ["Lucas sait se présenter, commander et payer. Le week-end prochain, Dewi l'emmène à Bandung, chez sa famille : le chapitre 3 est en cours d'écriture.",
  "Lucas can introduce himself, order and pay. Next weekend, Dewi takes him to Bandung, to her family: chapter 3 is being written.",
  "Lucas bisa memperkenalkan diri, memesan, dan membayar. Akhir pekan depan, Dewi mengajaknya ke Bandung, ke rumah keluarganya: bab 3 sedang ditulis."],
alias: { "Lucas": "me" },
npcs: {
  ayu: { n: "Ayu", voice: "sari", look: { s: 1, c: "#C8102E" },
    role: ["Ta voisine de chambre au kos", "Your neighbour at the kos", "Tetangga kamarmu di kos"],
    bio: ["Étudiante de Yogyakarta, en stage à Jakarta pour six mois. Elle loue la chambre voisine chez Bu Sari et connaît tous les warungs du quartier.",
      "A student from Yogyakarta, interning in Jakarta for six months. She rents the room next door at Bu Sari's and knows every warung in the area.",
      "Mahasiswi dari Yogyakarta yang magang di Jakarta selama enam bulan. Dia menyewa kamar sebelah di kos Bu Sari dan kenal semua warung di sekitar."],
    likes: [["le thé sans sucre", "unsweetened tea", "teh tanpa gula"], ["Yogyakarta, sa ville", "Yogyakarta, her hometown", "Yogyakarta, kota asalnya"]],
    says: { s: "Halo, nama saya Ayu.", tr: ["Bonjour, je m'appelle Ayu.", "Hi, my name is Ayu."] } },
  ibu: { n: "Bu Tini", voice: "other", look: { s: 2, c: "#E07A2E" },
    role: ["Elle tient le warung du coin", "She runs the corner warung", "Pemilik warung di ujung jalan"],
    bio: ["Son warung ouvre à 6 h. Thé, café, riz frit : elle se souvient de la commande de chaque habitué.",
      "Her warung opens at 6 a.m. Tea, coffee, fried rice: she remembers every regular's order.",
      "Warungnya buka pukul 06.00. Teh, kopi, nasi goreng: dia ingat pesanan setiap pelanggan tetap."],
    likes: [["les habitués", "her regulars", "pelanggan tetap"]],
    says: { s: "Mau pesan apa?", tr: ["Qu'aimeriez-vous commander ?", "What would you like to order?"] },
    mem: [{ if: "nosugar", t: ["Elle sait que tu prends ton café sans sucre.", "She knows you take your coffee without sugar.", "Dia tahu kamu minum kopi tanpa gula."] }] }
},
items: {
  gelas: { ic: "star", n: ["Le verre du warung", "The warung glass", "Gelas warung"], d: ["Bu Tini t'a dit de revenir demain.", "Bu Tini told you to come back tomorrow.", "Bu Tini menyuruhmu datang lagi besok."] }
},
msgs: {},
scenes: [
/* ---------- 1. La voisine (ID01) ---------- */
{ id: "id2-ayu", vig: "kos", npcs: ["ayu"], min: 12,
  place: ["Le kos de Bu Sari, Tebet", "Bu Sari's kos, Tebet", "Kos Bu Sari, Tebet"], day: ["Jour 2, 7 h", "Day 2, 7 a.m.", "Hari 2, pukul 07.00"],
  title: ["Une voisine au kos", "A neighbour at the kos", "Tetangga di kos"],
  teaser: ["Premier matin. Dans le couloir, une jeune femme te salue.", "First morning. In the corridor, a young woman greets you.", "Pagi pertama. Di lorong, seorang perempuan muda menyapamu."],
  goal: ["Donner ton prénom et demander celui de quelqu'un.", "Give your name and ask someone else's.", "Menyebutkan nama dan menanyakan nama orang lain."],
  key: { s: "Siapa nama kamu?", tr: ["Comment t'appelles-tu ?", "What's your name?"] },
  beats: [
    { k: "intro", t: [["Premier matin à Jakarta. Le coq du voisin a sonné à 5 h. Dans le couloir du kos, la porte d'à côté s'ouvre.", "First morning in Jakarta. The neighbour's rooster went off at 5 a.m. In the kos corridor, the next door opens.", "Pagi pertama di Jakarta. Ayam tetangga berkokok pukul 05.00. Di lorong kos, pintu sebelah terbuka."]] },
    { k: "meet", who: "ayu" },
    { k: "seq", id: "ID01" },
    { k: "talk", t: ["Ayu te parle. Réponds-lui.", "Ayu speaks to you. Answer her.", "Ayu berbicara kepadamu. Jawablah."], nodes: [
      { who: "ayu", s: "Halo, nama saya Ayu. Siapa nama kamu?", tr: ["Bonjour, je m'appelle Ayu. Comment t'appelles-tu ?", "Hi, my name is Ayu. What's your name?"] },
      { by: "ayu", ask: ["Donne ton prénom.", "Give your name.", "Sebutkan namamu."], opts: [
        { s: "Nama saya Lucas.", tr: ["Je m'appelle Lucas.", "My name is Lucas."], ok: 1, why: ["Le nom possédé vient en premier : nama saya.", "What is owned comes first: nama saya.", "Yang dimiliki di depan: nama saya."] },
        { s: "Saya nama Lucas.", ok: 0, why: ["Commence par ce qui est possédé, puis indique à qui cela appartient : nama saya.", "Start with what is owned, then say whose it is: nama saya.", "Mulai dengan yang dimiliki: nama saya."] },
        { s: "Siapa nama kamu?", ok: 0, why: ["C'est la question d'Ayu. Toi, donne ton prénom.", "That's Ayu's question. You give your name.", "Itu pertanyaan Ayu. Kamu sebutkan namamu."] }] }] },
    { k: "end", friends: ["ayu"], xp: 20,
      t: ["Ayu connaît un warung juste au coin de la rue. Elle propose d'y prendre le petit-déjeuner.", "Ayu knows a warung just round the corner. She suggests having breakfast there.", "Ayu tahu warung di ujung jalan. Dia mengajak sarapan di sana."],
      journal: ["Ma voisine s'appelle Ayu. Elle vient de Yogyakarta. Nama saya Lucas : elle a compris du premier coup !", "My neighbour is called Ayu. She's from Yogyakarta. Nama saya Lucas: she understood straight away!", "Tetangga saya bernama Ayu. Dia dari Yogyakarta. Nama saya Lucas: dia langsung mengerti!"] }
  ] },
/* ---------- 2. Le warung (ID03) ---------- */
{ id: "id2-warung", vig: "kos", npcs: ["ayu", "ibu"], min: 12,
  place: ["Le warung de Bu Tini", "Bu Tini's warung", "Warung Bu Tini"], day: ["Jour 2, 7 h 30", "Day 2, 7:30 a.m.", "Hari 2, pukul 07.30"],
  title: ["Commander au warung", "Ordering at the warung", "Memesan di warung"],
  teaser: ["Trois tables, une bouilloire, et Bu Tini qui attend ta commande.", "Three tables, a kettle, and Bu Tini waiting for your order.", "Tiga meja, satu ketel, dan Bu Tini menunggu pesananmu."],
  goal: ["Commander une boisson et préciser une préférence.", "Order a drink and say how you like it.", "Memesan minuman dan menyebutkan pilihan."],
  key: { s: "Saya mau pesan teh tanpa gula, Bu.", tr: ["Je voudrais un thé sans sucre, madame.", "I'd like a tea without sugar, ma'am."] },
  beats: [
    { k: "intro", t: [["Le warung de Bu Tini : trois tables en plastique, une bouilloire qui chante et une odeur de café. Ayu commande sans même regarder le menu.", "Bu Tini's warung: three plastic tables, a singing kettle and the smell of coffee. Ayu orders without even looking at the menu.", "Warung Bu Tini: tiga meja plastik, ketel yang bersiul, dan aroma kopi. Ayu memesan tanpa melihat menu."]] },
    { k: "meet", who: "ibu" },
    { k: "seq", id: "ID03" },
    { k: "talk", t: ["À ton tour de commander.", "Your turn to order.", "Giliranmu memesan."], nodes: [
      { who: "ibu", s: "Mau pesan apa?", tr: ["Qu'aimeriez-vous commander ?", "What would you like to order?"] },
      { by: "ibu", ask: ["Commande un café sans sucre.", "Order a coffee without sugar.", "Pesan kopi tanpa gula."], opts: [
        { s: "Saya mau pesan kopi tanpa gula, Bu.", tr: ["Je voudrais un café sans sucre, madame.", "I'd like a coffee without sugar, ma'am."], ok: 1, set: "nosugar", why: ["Kopi, puis tanpa gula pour exclure le sucre ; Bu rend la demande respectueuse.", "Kopi, then tanpa gula to leave out sugar; Bu makes it respectful.", "Kopi, lalu tanpa gula; Bu membuatnya sopan."] },
        { s: "Saya mau pesan kopi dengan gula, Bu.", ok: 0, why: ["Dengan ajoute un ingrédient. Pour l'exclure : tanpa.", "Dengan adds an ingredient. To leave it out: tanpa.", "Dengan menambah. Untuk tidak memakai: tanpa."] },
        { s: "Saya mau pesan teh tanpa gula, Bu.", ok: 0, why: ["Teh, c'est le thé. Tu veux un café : kopi.", "Teh is tea. You want coffee: kopi.", "Teh itu teh. Kamu mau kopi."] }] }] },
    { k: "end", friends: ["ibu"], xp: 20,
      journal: ["Mon premier café commandé en indonésien : kopi tanpa gula. Bu Tini a souri.", "My first coffee ordered in Indonesian: kopi tanpa gula. Bu Tini smiled.", "Kopi pertama yang saya pesan dalam bahasa Indonesia: kopi tanpa gula. Bu Tini tersenyum."] }
  ] },
/* ---------- 3. Le prix (J5 + ID04) ---------- */
{ id: "id2-harga", vig: "kos", lesson: "J5", npcs: ["ibu"], min: 15,
  place: ["Le warung de Bu Tini", "Bu Tini's warung", "Warung Bu Tini"], day: ["Jour 2, 8 h", "Day 2, 8 a.m.", "Hari 2, pukul 08.00"],
  title: ["Combien ça coûte ?", "How much is it?", "Berapa harganya?"],
  teaser: ["L'heure de payer. Des milliers de roupies… mais combien exactement ?", "Time to pay. Thousands of rupiah… but how many exactly?", "Waktunya membayar. Ribuan rupiah… tapi berapa tepatnya?"],
  goal: ["Demander un prix et reconnaître un montant en milliers de roupies.", "Ask a price and recognise an amount in thousands of rupiah.", "Menanyakan harga dan mengenali jumlah dalam ribuan rupiah."],
  key: { s: "Berapa harga kopi ini?", tr: ["Combien coûte ce café ?", "How much is this coffee?"] },
  beats: [
    { k: "intro", t: [["Ayu file au bureau. Lucas reste finir son café. Avant de partir, il faut payer : sur le mur, aucun prix affiché.", "Ayu rushes off to work. Lucas stays to finish his coffee. Before leaving he has to pay: no prices on the wall.", "Ayu buru-buru ke kantor. Lucas menghabiskan kopinya. Sebelum pergi, dia harus membayar: tidak ada daftar harga."]] },
    { k: "listen", t: ["Écoute d'abord la leçon 5 : on y demande des prix.", "First listen to lesson 5: people ask about prices.", "Dengarkan dulu pelajaran 5: orang menanyakan harga."] },
    { k: "seq", id: "ID04" },
    { k: "talk", t: ["Demande le prix à Bu Tini.", "Ask Bu Tini the price.", "Tanyakan harganya kepada Bu Tini."], nodes: [
      { by: "ibu", ask: ["Demande combien coûte ce café.", "Ask how much this coffee costs.", "Tanyakan harga kopi ini."], opts: [
        { s: "Berapa harga kopi ini?", tr: ["Combien coûte ce café ?", "How much is this coffee?"], ok: 1, why: ["Harga kopi ini : ini se place après le nom.", "Harga kopi ini: ini goes after the noun.", "Harga kopi ini: ini sesudah kata benda."], re: { who: "ibu", s: "Lima belas ribu rupiah.", tr: ["Quinze mille roupies.", "Fifteen thousand rupiah."] } },
        { s: "Berapa harga ini kopi?", ok: 0, why: ["Ini suit le nom pour montrer l'objet : kopi ini.", "Ini follows the noun: kopi ini.", "Ini sesudah kata benda: kopi ini."] },
        { s: "Di mana kopi ini?", ok: 0, why: ["Di mana demande une position. Pour un prix : berapa harga.", "Di mana asks for a position. For a price: berapa harga.", "Di mana untuk posisi. Untuk harga: berapa harga."] }] },
      { by: "ibu", ask: ["Quel montant donnes-tu ?", "How much do you give?", "Berapa yang kamu bayar?"], opts: [
        { s: "15 000", ok: 1, why: ["Lima belas vaut quinze, ribu multiplie par mille.", "Lima belas is fifteen, ribu multiplies by a thousand.", "Lima belas = lima belas, ribu = ribu."] },
        { s: "50 000", ok: 0, why: ["Lima puluh donnerait 50 000. Ici : lima belas.", "Lima puluh would be 50,000. Here: lima belas.", "Lima puluh = 50.000. Di sini: lima belas."] },
        { s: "5 000", ok: 0, why: ["Lis tout ce qui précède ribu avant de multiplier par mille.", "Read everything before ribu before multiplying by a thousand.", "Baca semua sebelum ribu."] }] },
      { me: "Terima kasih, Bu.", tr: ["Merci, madame.", "Thank you, ma'am."] }] },
    { k: "end", items: ["gelas"], xp: 30,
      journal: ["Lima belas ribu rupiah pour un café : j'ai compté juste, sans sortir mon téléphone.", "Lima belas ribu rupiah for a coffee: I counted right, without getting my phone out.", "Lima belas ribu rupiah untuk kopi: saya menghitung dengan benar tanpa ponsel."] }
  ] },
/* ---------- 4. Mission finale (facultative) ---------- */
{ id: "id2-kafe", vig: "kos", npcs: ["ayu", "ibu"], min: 10, optional: 1,
  place: ["Un café de Tebet", "A café in Tebet", "Sebuah kafe di Tebet"], day: ["Jour 2, le soir", "Day 2, evening", "Hari 2, malam"],
  title: ["Un premier rendez-vous au café", "A first meet-up at the café", "Pertemuan pertama di kafe"],
  teaser: ["Mission libre : tout ce que tu as appris aujourd'hui, sans modèle.", "Free mission: everything you learned today, with no model.", "Misi bebas: semua yang kamu pelajari hari ini, tanpa contoh."],
  goal: ["Te présenter, chercher un lieu, commander et demander un prix.", "Introduce yourself, find a place, order and ask a price.", "Memperkenalkan diri, mencari tempat, memesan, dan menanyakan harga."],
  beats: [
    { k: "mission", id: "IDM1" },
    { k: "end", stamp: ["Hari pertama", "Hari pertama", "Hari pertama"], xp: 30,
      t: ["Fin de la première journée. Le soir, sur le toit du kos, Ayu parle de Yogyakarta. Lucas se promet d'y aller.", "End of the first day. In the evening, on the kos roof, Ayu talks about Yogyakarta. Lucas promises himself he'll go.", "Hari pertama selesai. Malamnya, di atap kos, Ayu bercerita tentang Yogyakarta. Lucas berjanji akan ke sana."],
      journal: ["Deuxième jour, et je me débrouille déjà seul au café. Demain, j'apprends à compter plus loin que lima puluh.", "Day two, and I already manage on my own at the café. Tomorrow I'll learn to count beyond lima puluh.", "Hari kedua, dan saya sudah bisa sendiri di kafe. Besok saya belajar menghitung lebih dari lima puluh."] }
  ] }
]
});
