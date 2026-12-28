/* Aventure française · Chapitre 2 « Première sortie à Paris » (pilote V2).
   Données seulement. Les séquences FR01, FR03 et FR04 (aventures/fr/seq.js) portent la théorie et les exercices.
   Narration : [français, anglais, indonésien]. Traductions des répliques : [—, anglais, indonésien].
   Les textes indonésiens sont à faire relire par une locutrice native. */
KBADV.add({
course: "fr", id: "fr-c2",
title: ["Première sortie à Paris", "First outing in Paris", "Jalan-jalan pertama di Paris"],
city: { k: "paris", n: "Paris", lon: 2.35, lat: 48.86, prov: "FR-IDF" },
after: ["{N} sait se présenter, commander et payer. Un message de Hugo attend : et si on allait un jour à Rouen ?",
  "{N} can introduce {himself|herself}, order and pay. A message from Hugo is waiting: how about a trip to Rouen one day?",
  "{N} bisa memperkenalkan diri, memesan, dan membayar. Ada pesan dari Hugo: bagaimana kalau kapan-kapan pergi ke Rouen?"],
alias: {},
npcs: {
  lucas: { n: "Lucas", voice: "antoine", look: { s: 0, c: "#2B4A9B" },
    role: ["Un étudiant lyonnais, habitué du café", "A student from Lyon, a café regular", "Mahasiswa dari Lyon, pelanggan tetap kafe"],
    bio: ["Il étudie à Paris et apprend l'indonésien. Quand il entend parler de Yogyakarta, il pose mille questions.",
      "He studies in Paris and is learning Indonesian. When he hears about Yogyakarta, he asks a thousand questions.",
      "Dia kuliah di Paris dan belajar bahasa Indonesia. Kalau mendengar tentang Yogyakarta, dia bertanya banyak sekali."],
    likes: [["l'Indonésie", "Indonesia", "Indonesia"], ["les croissants", "croissants", "croissant"]],
    says: { s: "Bonjour, je m'appelle Lucas.", tr: ["", "Hi, my name is Lucas.", "Halo, nama saya Lucas."] } },
  serveur: { n: ["Le serveur", "The waiter", "Pelayan"], voice: "girard", look: { s: 0, c: "#1F2A44" },
    role: ["Café du coin", "Corner café", "Kafe di sudut jalan"],
    bio: ["Rapide, poli, un peu pressé : il attend que tu commandes.", "Quick, polite, a bit hurried: he's waiting for your order.", "Cepat, sopan, agak terburu-buru: dia menunggu pesananmu."],
    says: { s: "Vous désirez ?", tr: ["", "What would you like?", "Mau pesan apa?"] } },
  vendeuse: { n: ["La libraire", "The bookseller", "Penjual buku"], voice: "lea", look: { s: 2, c: "#7A5A82" },
    role: ["Librairie de la rue", "The local bookshop", "Toko buku di jalan itu"],
    bio: ["Elle conseille toujours un livre de plus que prévu.", "She always recommends one more book than you planned.", "Dia selalu menyarankan satu buku lagi."],
    says: { s: "Il coûte douze euros.", tr: ["", "It costs twelve euros.", "Harganya dua belas euro."] } }
},
items: {
  livre: { ic: "book", n: ["Un livre de poche", "A paperback", "Buku saku"], d: ["Douze euros, ton premier achat à Paris.", "Twelve euros, your first purchase in Paris.", "Dua belas euro, belanjaan pertamamu di Paris."] }
},
msgs: {},
scenes: [
/* ---------- 1. Lucas (FR01) ---------- */
{ id: "fr2-lucas", vig: "immeuble", npcs: ["lucas"], min: 12,
  place: ["Le café du coin", "The corner café", "Kafe di sudut jalan"], day: ["Jour 2, 9 h", "Day 2, 9 a.m.", "Hari 2, pukul 09.00"],
  title: ["Une rencontre au café", "Meeting someone at the café", "Kenalan di kafe"],
  teaser: ["À la table d'à côté, un garçon remarque ton livre en indonésien.", "At the next table, a guy notices your Indonesian book.", "Di meja sebelah, seorang pemuda melihat bukumu yang berbahasa Indonesia."],
  goal: ["Donner ton prénom et demander celui de quelqu'un.", "Give your name and ask someone else's.", "Menyebutkan nama dan menanyakan nama orang lain."],
  key: { s: "Comment tu t'appelles ?", tr: ["", "What's your name?", "Siapa namamu?"] },
  beats: [
    { k: "intro", t: [["Premier matin à Paris. Léa est partie travailler. {N} s'installe au café du coin avec un livre. À la table voisine, un garçon lit le titre… en indonésien.", "First morning in Paris. Léa has left for work. {N} sits at the corner café with a book. At the next table, a guy reads the title… in Indonesian.", "Pagi pertama di Paris. Léa sudah berangkat kerja. {N} duduk di kafe dengan sebuah buku. Di meja sebelah, seorang pemuda membaca judulnya… dalam bahasa Indonesia."]] },
    { k: "meet", who: "lucas" },
    { k: "seq", id: "FR01" },
    { k: "talk", t: ["Lucas se présente. Réponds-lui.", "Lucas introduces himself. Answer him.", "Lucas memperkenalkan diri. Jawablah."], nodes: [
      { who: "lucas", s: "Bonjour, je m'appelle Lucas. Et toi, comment tu t'appelles ?", tr: ["", "Hi, my name is Lucas. And you, what's your name?", "Halo, nama saya Lucas. Kalau kamu, siapa namamu?"] },
      { by: "lucas", ask: ["Donne ton prénom.", "Give your name.", "Sebutkan namamu."], opts: [
        { s: "Je m'appelle {N}.", tr: ["", "My name is {N}.", "Nama saya {N}."], ok: 1, why: ["Pour ton propre prénom : je m'appelle.", "For your own name: je m'appelle.", "Untuk nama sendiri: je m'appelle."] },
        { s: "Je t'appelles {N}.", ok: 0, why: ["Je va avec m'appelle.", "Je goes with m'appelle.", "Je berpasangan dengan m'appelle."] },
        { s: "Tu t'appelles {N}.", ok: 0, why: ["Tu t'appelles parle de l'autre personne. Pour toi : je m'appelle.", "Tu t'appelles is about the other person. For yourself: je m'appelle.", "Tu t'appelles untuk orang lain. Untuk dirimu: je m'appelle."] }] }] },
    { k: "end", friends: ["lucas"], xp: 20,
      journal: ["Au café, un Lyonnais qui apprend l'indonésien ! On a parlé dans les deux langues. Moi : « Je m'appelle {N}. »", "At the café, a guy from Lyon who's learning Indonesian! We talked in both languages. Me: “Je m'appelle {N}.”", "Di kafe, ada orang Lyon yang belajar bahasa Indonesia! Kami bicara dalam dua bahasa. Saya: « Je m'appelle {N}. »"] }
  ] },
/* ---------- 2. Commander (FR03) ---------- */
{ id: "fr2-commande", vig: "immeuble", npcs: ["serveur", "lucas"], min: 12,
  place: ["Le café du coin", "The corner café", "Kafe di sudut jalan"], day: ["Jour 2, 9 h 15", "Day 2, 9:15 a.m.", "Hari 2, pukul 09.15"],
  title: ["Commander poliment", "Ordering politely", "Memesan dengan sopan"],
  teaser: ["Le serveur arrive. En France, la politesse fait toute la différence.", "The waiter comes over. In France, politeness makes all the difference.", "Pelayan datang. Di Prancis, kesopanan sangat penting."],
  goal: ["Commander une boisson avec politesse et dire ta préférence.", "Order a drink politely and say what you prefer.", "Memesan minuman dengan sopan dan menyampaikan pilihan."],
  key: { s: "Je voudrais un thé sans sucre, s'il vous plaît.", tr: ["", "I'd like a tea without sugar, please.", "Saya ingin satu teh tanpa gula."] },
  beats: [
    { k: "intro", t: [["Lucas lève la main : « Monsieur, s'il vous plaît ! » Le serveur s'approche, carnet en main.", "Lucas raises his hand: “Monsieur, s'il vous plaît!” The waiter comes over, notepad in hand.", "Lucas mengangkat tangan: « Monsieur, s'il vous plaît! » Pelayan datang membawa buku catatan."]] },
    { k: "meet", who: "serveur" },
    { k: "seq", id: "FR03" },
    { k: "talk", t: ["À ton tour de commander.", "Your turn to order.", "Giliranmu memesan."], nodes: [
      { who: "serveur", s: "Vous désirez ?", tr: ["", "What would you like?", "Mau pesan apa?"] },
      { by: "serveur", ask: ["Commande un thé sans sucre, poliment.", "Order a tea without sugar, politely.", "Pesan teh tanpa gula dengan sopan."], opts: [
        { s: "Je voudrais un thé sans sucre, s'il vous plaît.", tr: ["", "I'd like a tea without sugar, please.", "Saya ingin satu teh tanpa gula."], ok: 1, set: "polite", why: ["Je voudrais et s'il vous plaît : la demande est polie.", "Je voudrais and s'il vous plaît: a polite request.", "Je voudrais dan s'il vous plaît: permintaan yang sopan."] },
        { s: "Je veux un thé sans sucre.", tr: ["", "I want a tea without sugar.", "Saya mau teh tanpa gula."], ok: 2, why: ["Compris, mais je veux est plus direct et peut sembler trop sec au café.", "Understood, but je veux is more direct and can sound too blunt in a café.", "Dimengerti, tapi je veux lebih langsung dan bisa terdengar terlalu tegas di kafe."] },
        { s: "Je voudrais une thé sans sucre.", ok: 0, why: ["Thé va avec un : un thé.", "Thé goes with un: un thé.", "Gunakan un sebelum thé."] }] }] },
    { k: "end", xp: 20,
      journal: ["« Je voudrais » et « s'il vous plaît » : au café, ces deux formules changent tout.", "“Je voudrais” and “s'il vous plaît”: in a café, these two phrases change everything.", "« Je voudrais » dan « s'il vous plaît »: di kafe, dua ungkapan ini sangat berpengaruh."] }
  ] },
/* ---------- 3. La librairie (FR04) ---------- */
{ id: "fr2-livre", vig: "immeuble", npcs: ["vendeuse"], min: 12,
  place: ["La librairie de la rue", "The local bookshop", "Toko buku di jalan itu"], day: ["Jour 2, 11 h", "Day 2, 11 a.m.", "Hari 2, pukul 11.00"],
  title: ["Combien ça coûte ?", "How much is it?", "Berapa harganya?"],
  teaser: ["Un livre de poche dans la vitrine. Mais combien coûte-t-il ?", "A paperback in the window. But how much is it?", "Sebuah buku saku di etalase. Berapa harganya?"],
  goal: ["Demander un prix et comprendre un montant en euros.", "Ask a price and understand an amount in euros.", "Menanyakan harga dan memahami jumlah dalam euro."],
  key: { s: "Combien coûte ce livre ?", tr: ["", "How much is this book?", "Berapa harga buku ini?"] },
  beats: [
    { k: "intro", t: [["Lucas conseille une librairie au bout de la rue. Dans la vitrine, un roman de poche. Pas d'étiquette.", "Lucas recommends a bookshop at the end of the street. In the window, a paperback novel. No price tag.", "Lucas menyarankan toko buku di ujung jalan. Di etalase ada novel saku. Tidak ada label harga."]] },
    { k: "meet", who: "vendeuse" },
    { k: "seq", id: "FR04" },
    { k: "talk", t: ["Demande le prix.", "Ask the price.", "Tanyakan harganya."], nodes: [
      { by: "vendeuse", ask: ["Demande combien coûte ce livre.", "Ask how much this book costs.", "Tanyakan harga buku ini."], opts: [
        { s: "Combien coûte ce livre ?", tr: ["", "How much is this book?", "Berapa harga buku ini?"], ok: 1, why: ["Ce se place avant livre.", "Ce goes before livre.", "Ce diletakkan sebelum livre."], re: { who: "vendeuse", s: "Il coûte douze euros.", tr: ["", "It costs twelve euros.", "Harganya dua belas euro."] } },
        { s: "Combien coûte cette livre ?", ok: 0, why: ["Livre est masculin : ce livre. Cette va avec un nom féminin, comme carte.", "Livre is masculine: ce livre. Cette goes with a feminine noun, like carte.", "Livre maskulin: ce livre. Cette untuk kata benda feminin, seperti carte."] },
        { s: "Où est ce livre ?", ok: 0, why: ["Où demande un lieu. Pour un prix : combien.", "Où asks for a place. For a price: combien.", "Où untuk lokasi. Untuk harga: combien."] }] },
      { by: "vendeuse", ask: ["Combien paies-tu ?", "How much do you pay?", "Berapa yang kamu bayar?"], opts: [
        { s: "12 €", ok: 1, why: ["Douze vaut 12.", "Douze is 12.", "Douze berarti dua belas."] },
        { s: "2 €", ok: 0, why: ["Deux vaut 2. Ici : douze.", "Deux is 2. Here: douze.", "Deux = 2. Di sini: douze."] },
        { s: "20 €", ok: 0, why: ["Vingt vaut 20. Ici : douze.", "Vingt is 20. Here: douze.", "Vingt = 20. Di sini: douze."] }] },
      { me: "Merci, au revoir !", tr: ["", "Thank you, goodbye!", "Terima kasih, sampai jumpa!"] }] },
    { k: "end", items: ["livre"], xp: 30,
      journal: ["Douze euros, pas deux, pas vingt. Mon premier livre acheté en français.", "Twelve euros, not two, not twenty. My first book bought in French.", "Dua belas euro, bukan dua, bukan dua puluh. Buku pertama yang saya beli dalam bahasa Prancis."] }
  ] },
/* ---------- 4. Mission finale (facultative) ---------- */
{ id: "fr2-mission", vig: "immeuble", npcs: ["lucas", "serveur"], min: 10, optional: 1,
  place: ["Le café du coin", "The corner café", "Kafe di sudut jalan"], day: ["Jour 2, 17 h", "Day 2, 5 p.m.", "Hari 2, pukul 17.00"],
  title: ["Retrouver Lucas au café", "Meeting Lucas at the café", "Bertemu Lucas di kafe"],
  teaser: ["Mission libre : tout ce que tu as appris aujourd'hui, sans modèle.", "Free mission: everything you learned today, with no model.", "Misi bebas: semua yang kamu pelajari hari ini, tanpa contoh."],
  goal: ["Te présenter, chercher un lieu, commander et demander un prix.", "Introduce yourself, find a place, order and ask a price.", "Memperkenalkan diri, mencari tempat, memesan, dan menanyakan harga."],
  beats: [
    { k: "mission", id: "FRM1" },
    { k: "end", stamp: ["Première sortie", "Première sortie", "Première sortie"], xp: 30,
      t: ["Ta première sortie en autonomie est réussie. Le soir, un message de Hugo : « La Normandie, tu connais ? » Lyon, la ville de Lucas, ce sera pour plus tard.", "Your first outing on your own is done. In the evening, a message from Hugo: “Do you know Normandy?” Lyon, Lucas's city, will be for later.", "Jalan-jalan pertamamu sendiri sudah selesai. Malamnya ada pesan dari Hugo: « Kamu tahu Normandia? » Lyon, kota asal Lucas, nanti saja."],
      journal: ["Deuxième jour à Paris, première sortie en autonomie. Hugo me parle déjà de la Normandie !", "Day two in Paris, first outing on my own. Hugo is already telling me about Normandy!", "Hari kedua di Paris, jalan-jalan pertama sendiri. Hugo sudah bercerita tentang Normandia!"] }
  ] }
]
});
