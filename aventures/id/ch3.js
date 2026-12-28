/* Aventure indonésienne · Chapitre 3 « L'invitation à Kota Tua » : kami ou kita (leçon J8).
   Données seulement (format : docs/aventure.md). Les répliques n'emploient que le vocabulaire des leçons J1 à J8
   et quelques formules expliquées sur place. Narration : [français, anglais, indonésien]. Répliques : [français, anglais].
   Indonésien à faire relire par une locutrice native. */
(function () {
const NOUS = "\\b(kami|(aku|saya) dan (dewi|raka|teman(-teman| teman)?)|(dewi|raka) dan (aku|saya))\\b";
KBADV.add({
course: "id", id: "id-c3",
title: ["L'invitation à Kota Tua", "The invitation to Kota Tua", "Ajakan ke Kota Tua"],
city: { k: "jakarta", n: "Jakarta", lon: 106.85, lat: -6.2, prov: "ID-JK" },
after: ["Lucas fait maintenant partie du groupe. Bientôt, Dewi et lui préparent un week-end à Bandung.",
  "Lucas is now part of the group. Soon, he and Dewi will be planning a weekend in Bandung.",
  "Lucas sekarang bagian dari kelompok. Sebentar lagi, dia dan Dewi merencanakan akhir pekan di Bandung."],
alias: { "Lucas": "me", "Raka": "raka", "Bu Sari": "sari", "Dewi": "dewi" },
npcs: {
  raka: { n: "Raka", voice: "raka", look: { s: 0, c: "#E07A2E" },
    role: ["L'autre locataire du kos", "The other lodger at the kos", "Penghuni kos yang lain"],
    bio: ["Il habite au premier étage du kos et organise toujours une sortie. Avec lui, on se dit tout de suite aku et kamu.",
      "He lives on the first floor of the kos and is always planning an outing. With him, it's aku and kamu straight away.",
      "Dia tinggal di lantai dua kos dan selalu merencanakan jalan-jalan. Dengannya langsung pakai aku dan kamu."],
    likes: [["les sorties entre amis", "outings with friends", "jalan-jalan dengan teman"], ["Kota Tua, le soir", "Kota Tua in the evening", "Kota Tua di malam hari"]],
    says: { s: "Mau ikut?", tr: ["Tu veux venir ?", "Want to come?"] },
    mem: [{ if: "kita_ok", t: ["Il t'a fait entrer dans le groupe d'un seul mot : kita.", "He brought you into the group with a single word: kita.", "Dia mengajakmu masuk kelompok dengan satu kata: kita."] }] }
},
items: {
  kotatua: { ic: "camera", n: ["Une photo de Kota Tua", "A photo of Kota Tua", "Foto Kota Tua"], d: ["Raka, Dewi et toi, place Fatahillah, le soir.", "Raka, Dewi and you on Fatahillah Square in the evening.", "Raka, Dewi, dan kamu di Lapangan Fatahillah, malam hari."] }
},
msgs: {},
scenes: [
{ id: "id3-kotatua", vig: "kos", lesson: "J8", from: "J7", npcs: ["raka", "sari", "dewi"], min: 15,
  place: ["La cuisine du kos, Tebet", "The kos kitchen, Tebet", "Dapur kos, Tebet"], day: ["Deuxième semaine, 7 h 30", "Second week, 7:30 a.m.", "Minggu kedua, pukul 07.30"],
  title: ["L'invitation à Kota Tua", "The invitation to Kota Tua", "Ajakan ke Kota Tua"],
  teaser: ["Raka prépare une sortie. En fais-tu partie ? Un seul petit mot le dit.", "Raka is planning an outing. Are you part of it? One tiny word tells you.", "Raka merencanakan jalan-jalan. Apakah kamu ikut? Satu kata kecil menjawabnya."],
  goal: ["Choisir entre kami et kita pour dire qui vient et qui ne vient pas.", "Choose between kami and kita to say who's coming and who isn't.", "Memilih kami atau kita untuk menyatakan siapa yang ikut."],
  key: { s: "Mau ikut?", tr: ["Tu veux venir ?", "Want to come?"] },
  beats: [
    { k: "intro", t: [["Odeur de riz à la coco dans la cuisine commune. Un jeune homme, casque de scooter sous le bras, te fait signe de t'asseoir.", "The smell of coconut rice in the shared kitchen. A young man with a scooter helmet under his arm waves at you to sit down.", "Aroma nasi uduk di dapur bersama. Seorang pemuda dengan helm di tangan mengajakmu duduk."]] },
    { k: "meet", who: "raka" },
    { k: "check", pre: 1, say: { who: "raka", s: "Lucas, nanti malam kami mau ke Kota Tua. Mau ikut?", tr: ["Lucas, ce soir on va à Kota Tua. Tu veux venir ?", "Lucas, we're going to Kota Tua tonight. Want to come?"] },
      ask: ["Écoute Raka. Au moment où il parle, qui fait déjà partie du groupe ?", "Listen to Raka. As he speaks, who is already in the group?", "Dengarkan Raka. Saat dia berbicara, siapa yang sudah ikut?"],
      opts: [["Raka et ses amis, sans toi", "Raka and his friends, not you", "Raka dan teman-temannya, tanpa kamu"], ["Raka, ses amis et toi", "Raka, his friends and you", "Raka, teman-temannya, dan kamu"], ["Raka et Bu Sari", "Raka and Bu Sari", "Raka dan Bu Sari"]], ok: 0,
      why: ["Raka dit kami : « nous », sans la personne à qui il parle. C'est pour ça qu'il ajoute Mau ikut ? pour t'inviter.", "Raka says kami: “we”, without the person he's talking to. That's why he adds Mau ikut? to invite you.", "Raka memakai kami: tanpa lawan bicara. Karena itu dia menambahkan Mau ikut? untuk mengajakmu."],
      miss: ["Réécoute la fin : Mau ikut ? Si Raka t'invite, c'est que tu n'es pas encore dans le groupe.", "Listen to the end again: Mau ikut? If Raka is inviting you, you're not in the group yet.", "Dengarkan lagi akhirnya: Mau ikut? Kalau Raka mengajakmu, berarti kamu belum ikut."] },
    { k: "learn", lesson: "J8" },
    { k: "drill" },
    { k: "listen", lesson: "J8" },
    { k: "check", ask: ["À la fin, Raka passe de kami à kita. Pourquoi ?", "At the end, Raka switches from kami to kita. Why?", "Di akhir, Raka beralih dari kami ke kita. Mengapa?"],
      opts: [["Parce qu'il est plus poli avec toi", "Because he's being more polite to you", "Karena dia lebih sopan kepadamu"], ["Parce que tu viens : tu fais partie du « nous »", "Because you're coming: you're part of the “we”", "Karena kamu ikut: kamu bagian dari « kita »"], ["Parce que Bu Sari vient aussi", "Because Bu Sari is coming too", "Karena Bu Sari juga ikut"]], ok: 1,
      why: ["Tu as accepté : le « nous » de Raka t'inclut maintenant. Kita, c'est nous, toi compris.", "You said yes: Raka's “we” now includes you. Kita is us, including you.", "Kamu setuju: sekarang kamu termasuk. Kita mencakup lawan bicara."] },
    { k: "talk", t: ["Raka attend ta réponse, une cuillère à la main.", "Raka is waiting for your answer, spoon in hand.", "Raka menunggu jawabanmu sambil memegang sendok."], nodes: [
      { who: "raka", hide: 1, s: "Kami mau ke Kota Tua. Mau ikut?", tr: ["On va à Kota Tua. Tu veux venir ?", "We're going to Kota Tua. Want to come?"] },
      { by: "raka", ask: ["Tu acceptes, et tu voudrais emmener Dewi.", "You accept, and you'd like to bring Dewi.", "Kamu setuju dan ingin mengajak Dewi."], opts: [
        { s: "Mau! Dewi boleh ikut?", tr: ["Oui, je veux bien ! Dewi peut venir ?", "Yes, I'd love to! Can Dewi come?"], ok: 1, why: ["Mau répond à Mau ikut ?, et boleh demande la permission.", "Mau answers Mau ikut?, and boleh asks permission.", "Mau menjawab Mau ikut?, dan boleh meminta izin."], re: { who: "raka", s: "Boleh!", tr: ["Bien sûr !", "Of course!"] } },
        { s: "Kami mau ikut!", tr: ["Nous voulons venir (sans toi) !", "We want to come (without you)!"], ok: 0, re: { s: "Kami? Kamu dan siapa?", tr: ["« Nous » ? Toi et qui ?", "“We”? You and who?"] }, why: ["Tu réponds pour toi : un simple Mau ! suffit. Kami voudrait dire toi et d'autres personnes que Raka ne voit pas.", "You're answering for yourself: a simple Mau! is enough. Kami would mean you and other people Raka can't see.", "Kamu menjawab untuk diri sendiri: cukup Mau! Kami berarti kamu dan orang lain."] },
        { s: "Tidak mau.", tr: ["Je ne veux pas.", "I don't want to."], ok: 0, re: { s: "Yah… tidak mau ikut?", tr: ["Oh… tu ne veux pas venir ?", "Aw… you don't want to come?"] }, why: ["Là, tu refuses, et sans détour. Pour accepter : Mau !", "That's a refusal, and a blunt one. To accept: Mau!", "Itu penolakan yang terlalu langsung. Untuk menerima: Mau!"] }] },
      { by: "raka", ask: ["Raka vient, toi aussi, Dewi aussi. Dis à Raka que vous y allez tous ensemble : « Jadi, ___ pergi bersama! »", "Raka's coming, so are you, so is Dewi. Tell Raka you're all going together: “Jadi, ___ pergi bersama!”", "Raka, kamu, dan Dewi ikut. Katakan kepada Raka: « Jadi, ___ pergi bersama! »"], opts: [
        { s: "Jadi, kami pergi bersama!", tr: ["Alors, nous y allons ensemble (sans toi) !", "So we're going together (without you)!"], ok: 0, re: { s: "Tanpa aku?", tr: ["Sans moi ?", "Without me?"] }, why: ["Tu parles à Raka, et il vient. Kami le laisse de côté, d'où sa tête ! Pour l'inclure : kita.", "You're talking to Raka, and he's coming. Kami leaves him out, hence the look on his face! To include him: kita.", "Kamu berbicara kepada Raka, dan dia ikut. Kami tidak mencakup dia. Pakai kita."] },
        { s: "Jadi, kita pergi bersama!", tr: ["Alors, on y va tous ensemble !", "So we're all going together!"], ok: 1, set: "kita_ok", why: ["Raka vient : le « nous » qui l'inclut est kita.", "Raka's coming: the “we” that includes him is kita.", "Raka ikut: pakai kita."], re: { who: "raka", s: "Ya, kita semua! Sampai nanti malam, Bro!", tr: ["Oui, nous tous ! À ce soir, mec !", "Yes, all of us! See you tonight, bro!"] } },
        { s: "Jadi, mereka pergi bersama!", tr: ["Alors, ils y vont ensemble !", "So they're going together!"], ok: 0, re: { s: "Mereka? Kamu tidak ikut?", tr: ["« Ils » ? Tu ne viens pas ?", "“They”? Aren't you coming?"] }, why: ["Mereka parle des autres, sans toi ni Raka. Vous venez tous les deux : kita.", "Mereka is about other people, not you or Raka. You're both coming: kita.", "Mereka untuk orang lain. Kalian berdua ikut: kita."] }] },
      { note: ["Bu Sari passe la tête à la porte de la cuisine. Elle, ce soir, elle reste à la maison.", "Bu Sari pops her head round the kitchen door. She's staying home tonight.", "Bu Sari muncul di pintu dapur. Malam ini dia tinggal di rumah."] },
      { who: "sari", s: "Mas Lucas mau ke mana?", tr: ["Vous allez où, Lucas ?", "Where are you going, Lucas?"] },
      { by: "sari", free: ["Écris ta réponse à Bu Sari : tes amis et toi, vous voulez aller à Kota Tua.", "Write your answer to Bu Sari: you and your friends want to go to Kota Tua.", "Tulis jawabanmu kepada Bu Sari: kamu dan teman-temanmu mau ke Kota Tua."],
        need: [
          { l: ["un « nous » qui convient", "the right “we”", "« kami » atau « kita » yang tepat"], re: NOUS, hint: ["Bu Sari ne vient pas. Le « nous » qui laisse de côté la personne à qui tu parles est kami.", "Bu Sari isn't coming. The “we” that leaves out the person you're talking to is kami.", "Bu Sari tidak ikut. Pakai kami, yang tidak mencakup lawan bicara."], say: { s: "Siapa yang pergi?", tr: ["Qui y va ?", "Who's going?"] } },
          { l: ["l'envie d'y aller", "wanting to go", "keinginan pergi"], re: "\\b(mau|pergi|ingin|akan)\\b", hint: ["Mau ke = vouloir aller à. Place mau après le sujet.", "Mau ke = want to go to. Put mau after the subject.", "Mau ke: letakkan mau setelah subjek."], say: { s: "Mau apa, Mas?", tr: ["Vous voulez faire quoi ?", "You want to do what?"] } },
          { l: ["le lieu", "the place", "tempatnya"], re: "\\bkota tua\\b", hint: ["Le lieu se dit ke Kota Tua.", "The place is ke Kota Tua.", "Tempatnya: ke Kota Tua."], say: { s: "Ke mana?", tr: ["Où ça ?", "Where to?"] } }],
        bad: [{ re: "\\bkita\\b", say: { s: "Kita? Saya juga ikut?", tr: ["« Nous » ? Je viens aussi ?", "“We”? Am I coming too?"] }, why: ["Kita inclut Bu Sari : elle croit que tu l'invites ! Elle reste à la maison, alors choisis l'autre « nous ».", "Kita includes Bu Sari: she thinks you're inviting her! She's staying home, so use the other “we”.", "Kita mencakup Bu Sari: dia mengira kamu mengajaknya. Pakai kami."] }],
        soft: [{ no: 1, re: "\\b(bu|ibu)\\b", why: ["avec Bu Sari, ajoute Bu à la fin, c'est plus respectueux.", "with Bu Sari, add Bu at the end, it's more respectful.", "kepada Bu Sari, tambahkan Bu di akhir agar lebih sopan."] }, { re: "\\bdi kota tua\\b", why: ["pour aller quelque part, on dit ke Kota Tua ; di sert quand on y est déjà.", "to go somewhere, say ke Kota Tua; di is for when you're already there.", "untuk tujuan pakai ke Kota Tua; di untuk lokasi."] }],
        model: "Kami mau ke Kota Tua, Bu.", tr: ["Nous voulons aller à Kota Tua, madame.", "We want to go to Kota Tua, ma'am."],
        re: { s: "Oh, bagus! Hati-hati, ya.", tr: ["Oh, très bien ! Soyez prudents.", "Oh, nice! Be careful."] } }] },
    /* ---- refaire sans aide : le lendemain, une autre sortie, d'autres personnes ---- */
    { k: "intro", solo: 1, t: [["Le lendemain. Dewi propose à son tour une sortie : le Monas. Raka, lui, travaille. Deux messages arrivent sur ton téléphone. À toi de voir qui vient et qui ne vient pas.", "The next day. Now Dewi suggests an outing: the Monas. Raka has to work. Two messages arrive on your phone. It's up to you to work out who's coming and who isn't.", "Keesokan harinya. Sekarang Dewi mengajak ke Monas. Raka harus bekerja. Dua pesan masuk ke ponselmu. Perhatikan siapa yang ikut dan siapa yang tidak."]] },
    { k: "talk", solo: 1, nodes: [
      { who: "dewi", s: "Lucas, aku mau ke Monas besok. Mau ikut?", tr: ["Lucas, je veux aller au Monas demain. Tu veux venir ?", "Lucas, I want to go to the Monas tomorrow. Want to come?"] },
      { by: "dewi", free: ["Réponds à Dewi : tu acceptes, et vous y allez ensemble.", "Answer Dewi: you accept, and you're going together.", "Jawab Dewi: kamu setuju, dan kalian pergi bersama."],
        need: [
          { l: ["un « nous » qui convient", "the right “we”", "« kami » atau « kita » yang tepat"], re: "\\bkita\\b", hint: ["Dewi vient avec toi, et c'est à elle que tu écris. Quel « nous » inclut la personne à qui on parle ?", "Dewi's coming with you, and you're writing to her. Which “we” includes the person you're talking to?", "Dewi ikut, dan kamu menulis kepadanya. Kata mana yang mencakup lawan bicara?"], say: { s: "Siapa yang pergi?", tr: ["Qui y va ?", "Who's going?"] } },
          { l: ["l'action ou le lieu", "the action or the place", "kegiatan atau tempat"], re: "\\b(pergi|ke monas|bersama|jalan)\\b", hint: ["Dis que vous y allez ensemble : pergi bersama.", "Say you're going together: pergi bersama.", "Katakan kalian pergi bersama."], say: { s: "Jadi… mau?", tr: ["Alors… tu veux bien ?", "So… do you want to?"] } }],
        bad: [{ re: "\\bkami\\b", say: { s: "Kami? Tanpa aku?", tr: ["« Nous » ? Sans moi ?", "“We”? Without me?"] }, why: ["Tu écris à Dewi, et elle vient : kami la laisse de côté.", "You're writing to Dewi, and she's coming: kami leaves her out.", "Kamu menulis kepada Dewi, dan dia ikut: kami tidak mencakup dia."] }],
        model: "Mau! Kita pergi bersama.", re: { s: "Asyik! Sampai besok!", tr: ["Super ! À demain !", "Great! See you tomorrow!"] } },
      { who: "raka", s: "Bro, besok kamu mau ke mana?", tr: ["Mec, tu vas où demain ?", "Bro, where are you going tomorrow?"] },
      { by: "raka", free: ["Raka travaille demain. Dis-lui où vous allez, Dewi et toi.", "Raka is working tomorrow. Tell him where you and Dewi are going.", "Raka bekerja besok. Beri tahu dia ke mana kamu dan Dewi pergi."],
        need: [
          { l: ["un « nous » qui convient", "the right “we”", "« kami » atau « kita » yang tepat"], re: NOUS, hint: ["Raka ne vient pas : le « nous » qui le laisse de côté est l'autre.", "Raka isn't coming: use the “we” that leaves him out.", "Raka tidak ikut: pakai kata yang tidak mencakup dia."], say: { s: "Kamu dan siapa?", tr: ["Toi et qui ?", "You and who?"] } },
          { l: ["le lieu", "the place", "tempatnya"], re: "\\bmonas\\b", hint: ["Le lieu : ke Monas.", "The place: ke Monas.", "Tempatnya: ke Monas."], say: { s: "Ke mana?", tr: ["Où ça ?", "Where to?"] } }],
        bad: [{ re: "\\bkita\\b", say: { s: "Kita? Aku kerja besok!", tr: ["« Nous » ? Moi, je travaille demain !", "“We”? I'm working tomorrow!"] }, why: ["Kita inclut Raka, alors qu'il travaille.", "Kita includes Raka, but he's working.", "Kita mencakup Raka, padahal dia bekerja."] }],
        model: "Kami mau ke Monas.", re: { s: "Oke! Sampai nanti!", tr: ["OK ! À plus tard !", "OK! See you later!"] } }] },
    { k: "end", friends: ["raka"], items: ["kotatua"], stamp: ["Kita semua", "Kita semua", "Kita semua"], xp: 30,
      t: ["Le soir, la place Fatahillah s'allume. Raka présente Lucas à ses amis : « Ini Lucas. » Personne ne dit plus kami en le regardant.", "In the evening, Fatahillah Square lights up. Raka introduces Lucas to his friends: “Ini Lucas.” Nobody looks at him and says kami any more.", "Malamnya, Lapangan Fatahillah terang. Raka memperkenalkan Lucas kepada teman-temannya: « Ini Lucas. » Tidak ada lagi yang berkata kami kepadanya."],
      journal: ["Ce matin, Raka disait kami et je n'étais pas dans le groupe. Ce soir, il dit kita. Un mot, et je suis des leurs.", "This morning Raka said kami and I wasn't in the group. Tonight he says kita. One word, and I'm one of them.", "Tadi pagi Raka berkata kami dan saya belum ikut. Malam ini dia berkata kita. Satu kata, dan saya bagian dari mereka."],
      keep: [
        { s: "Kita pergi bersama!", tr: ["On y va tous ensemble !", "We're all going together!"], c: ["Dit à Raka, qui vient avec toi.", "Said to Raka, who's coming with you.", "Dikatakan kepada Raka, yang ikut."] },
        { s: "Kami mau ke Kota Tua, Bu.", tr: ["Nous voulons aller à Kota Tua, madame.", "We want to go to Kota Tua, ma'am."], c: ["Dit à Bu Sari, qui reste à la maison.", "Said to Bu Sari, who's staying home.", "Dikatakan kepada Bu Sari, yang tinggal di rumah."] }] }
  ] }
]
});
})();
