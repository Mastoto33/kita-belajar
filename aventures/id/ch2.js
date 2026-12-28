/* Aventure indonésienne · Chapitre 2 « Première sortie à Jakarta » (pilote V2).
   Données seulement. Les séquences ID01, ID03 et ID04 (aventures/id/seq.js) portent la théorie et les exercices ;
   les répliques interactives n'utilisent que des phrases de ces séquences ou des leçons J1 à J5.
   Narration : [français, anglais, indonésien]. Traductions des répliques : [français, anglais]. */
KBADV.add({
course: "id", id: "id-c2",
title: ["Première sortie à Jakarta", "First outing in Jakarta", "Jalan-jalan pertama di Jakarta"],
city: { k: "jakarta", n: "Jakarta", lon: 106.85, lat: -6.2, prov: "ID-JK" },
after: ["Lucas sait se présenter, commander et payer. À la pension, l'autre locataire prépare déjà une sortie en groupe.",
  "Lucas can introduce himself, order and pay. At the boarding house, the other lodger is already planning a group outing.",
  "Lucas bisa memperkenalkan diri, memesan, dan membayar. Di kos, penghuni lain sudah merencanakan jalan-jalan bersama."],
alias: { "Lucas": "me" },
npcs: {
  ayu: { n: "Ayu", voice: "sari", look: { s: 1, c: "#C8102E" },
    role: ["La fille de Bu Sari", "Bu Sari's daughter", "Anak Bu Sari"],
    bio: ["La plus jeune fille de Bu Sari, étudiante à Jakarta. Elle aide sa mère au kos et connaît tous les warungs du quartier.",
      "Bu Sari's youngest daughter, a student in Jakarta. She helps her mother at the kos and knows every warung in the area.",
      "Anak bungsu Bu Sari, mahasiswi di Jakarta. Dia membantu ibunya di kos dan kenal semua warung di sekitar."],
    likes: [["le thé sans sucre", "unsweetened tea", "teh tanpa gula"], ["Tebet, son quartier", "Tebet, her neighbourhood", "Tebet, lingkungannya"]],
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
/* ---------- 1. Ayu, la fille de Bu Sari (ID01) ; même personnage que dans les leçons (Minggu 2) ---------- */
{ id: "id2-ayu", vig: "kos", npcs: ["ayu"], min: 12,
  place: ["Le kos de Bu Sari, Tebet", "Bu Sari's kos, Tebet", "Kos Bu Sari, Tebet"], day: ["Jour 2, 7 h", "Day 2, 7 a.m.", "Hari 2, pukul 07.00"],
  title: ["La fille de Bu Sari", "Bu Sari's daughter", "Anak Bu Sari"],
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
      journal: ["La fille de Bu Sari s'appelle Ayu. J'ai dit « Nama saya Lucas », et elle connaît déjà un warung au coin de la rue.", "Bu Sari's daughter is called Ayu. I said “Nama saya Lucas”, and she already knows a warung round the corner.", "Anak Bu Sari bernama Ayu. Saya bilang « Nama saya Lucas », dan dia sudah tahu warung di ujung jalan."] }
  ] },
/* ---------- 2. Le warung (ID03) ---------- */
{ id: "id2-warung", vig: "kos", npcs: ["ayu", "ibu"], min: 12,
  place: ["Le warung de Bu Tini", "Bu Tini's warung", "Warung Bu Tini"], day: ["Jour 2, 7 h 30", "Day 2, 7:30 a.m.", "Hari 2, pukul 07.30"],
  title: ["Commander au warung", "Ordering at the warung", "Memesan di warung"],
  teaser: ["Trois tables, une bouilloire, et Bu Tini qui attend ta commande.", "Three tables, a kettle, and Bu Tini waiting for your order.", "Tiga meja, satu ketel, dan Bu Tini menunggu pesananmu."],
  goal: ["Commander une boisson et préciser une préférence.", "Order a drink and say how you like it.", "Memesan minuman dan menyebutkan pilihan."],
  key: { s: "Saya mau pesan kopi tanpa gula, Bu.", tr: ["Je voudrais un café sans sucre, madame.", "I'd like a coffee without sugar, ma'am."] },
  beats: [
    { k: "intro", t: [["Le warung de Bu Tini : trois tables en plastique, une bouilloire qui chante et une odeur de café. Ayu commande son thé sans sucre sans même regarder le menu. Écoute bien sa phrase : toi, le matin, tu prends un café.", "Bu Tini's warung: three plastic tables, a singing kettle and the smell of coffee. Ayu orders her unsweetened tea without even looking at the menu. Listen to her sentence: you have coffee in the morning.", "Warung Bu Tini: tiga meja plastik, ketel yang bersiul, dan aroma kopi. Ayu memesan teh tanpa gula tanpa melihat menu. Dengarkan kalimatnya: kalau kamu, pagi hari minum kopi."]] },
    { k: "meet", who: "ibu" },
    { k: "seq", id: "ID03" },
    { k: "talk", t: ["Bu Tini se tourne vers toi. Reprends la phrase d'Ayu et change la boisson.", "Bu Tini turns to you. Reuse Ayu's sentence and change the drink.", "Bu Tini menoleh kepadamu. Pakai kalimat Ayu dan ganti minumannya."], nodes: [
      { who: "ibu", s: "Mau pesan apa?", tr: ["Qu'aimeriez-vous commander ?", "What would you like to order?"] },
      { by: "ibu", ask: ["Commande un café sans sucre.", "Order a coffee without sugar.", "Pesan kopi tanpa gula."], opts: [
        { s: "Saya mau pesan kopi tanpa gula, Bu.", tr: ["Je voudrais un café sans sucre, madame.", "I'd like a coffee without sugar, ma'am."], ok: 1, set: "nosugar", why: ["Kopi, puis tanpa gula pour exclure le sucre ; Bu rend la demande respectueuse.", "Kopi, then tanpa gula to leave out sugar; Bu makes it respectful.", "Kopi, lalu tanpa gula; Bu membuatnya sopan."] },
        { s: "Saya mau pesan kopi dengan gula, Bu.", ok: 0, why: ["Dengan ajoute un ingrédient. Pour l'exclure : tanpa.", "Dengan adds an ingredient. To leave it out: tanpa.", "Dengan menambah. Untuk tidak memakai: tanpa."] },
        { s: "Saya mau pesan teh tanpa gula, Bu.", ok: 0, why: ["Teh, c'est le thé d'Ayu. Toi, tu veux un café : remplace teh par kopi.", "Teh is Ayu's tea. You want coffee: replace teh with kopi.", "Teh itu minuman Ayu. Kamu mau kopi: ganti teh dengan kopi."] }] }] },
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
    { k: "intro", t: [["Ayu file en cours, à la fac. Lucas reste finir son café. Avant de partir, il faut payer : sur le mur, aucun prix affiché.", "Ayu rushes off to class. Lucas stays to finish his coffee. Before leaving he has to pay: no prices on the wall.", "Ayu buru-buru ke kampus. Lucas menghabiskan kopinya. Sebelum pergi, dia harus membayar: tidak ada daftar harga."]] },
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
      journal: ["Lima belas ribu rupiah pour un café. Quinze mille : maintenant, j'entends ribu et je pense aux milliers.", "Lima belas ribu rupiah for a coffee. Fifteen thousand: now when I hear ribu, I think in thousands.", "Lima belas ribu rupiah untuk segelas kopi. Sekarang, kalau mendengar ribu, saya langsung ingat angkanya."] }
  ] },
/* ---------- 4. Mission finale (facultative) ---------- */
{ id: "id2-kafe", vig: "kos", npcs: ["ayu", "ibu"], min: 10, optional: 1,
  place: ["Un café de Tebet", "A café in Tebet", "Sebuah kafe di Tebet"], day: ["Jour 2, le soir", "Day 2, evening", "Hari 2, malam"],
  title: ["Un premier rendez-vous au café", "A first meet-up at the café", "Pertemuan pertama di kafe"],
  teaser: ["Mission libre : tout ce que tu as appris aujourd'hui, sans modèle.", "Free mission: everything you learned today, with no model.", "Misi bebas: semua yang kamu pelajari hari ini, tanpa contoh."],
  goal: ["Te présenter, chercher un lieu, commander et demander un prix.", "Introduce yourself, find a place, order and ask a price.", "Memperkenalkan diri, mencari tempat, memesan, dan menanyakan harga."],
  beats: [
    { k: "mission", id: "IDM1" },
    { k: "end", stamp: ["Sudah bisa sendiri", "Sudah bisa sendiri", "Sudah bisa sendiri"], xp: 30,
      t: ["Ta première sortie en autonomie est réussie. Le soir, sur le toit du kos, Bu Sari et Ayu montrent à Lucas les lumières de Jakarta.", "Your first outing on your own is done. In the evening, on the kos roof, Bu Sari and Ayu show Lucas the lights of Jakarta.", "Jalan-jalan pertamamu sendiri sudah selesai. Malamnya, di atap kos, Bu Sari dan Ayu menunjukkan lampu-lampu Jakarta kepada Lucas."],
      journal: ["Deuxième jour à Jakarta, première sortie en autonomie. Demain, j'apprends à compter plus loin que lima puluh.", "Day two in Jakarta, first outing on my own. Tomorrow I'll learn to count beyond lima puluh.", "Hari kedua di Jakarta, jalan-jalan pertama sendiri. Besok saya belajar menghitung lebih dari lima puluh."] }
  ] }
]
});
