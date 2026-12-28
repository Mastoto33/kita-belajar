/* Aventure française · Chapitre 3 « Le rendez-vous » : organiser une sortie à deux (leçon FA24).
   Données seulement (format : docs/aventure.md). Narration : [français, anglais, indonésien]. Répliques : [—, anglais, indonésien].
   Les textes indonésiens sont à faire relire par une locutrice native. */
KBADV.add({
course: "fr", id: "fr-c3",
title: ["Le rendez-vous", "The meeting", "Janji bertemu"],
city: { k: "paris", n: "Paris", lon: 2.35, lat: 48.86, prov: "FR-IDF" },
after: ["Le train pour Rouen part dimanche à 10 h 30. La suite se raconte au retour, à Paris, au passé composé.",
  "The train to Rouen leaves on Sunday at 10:30. The rest of the story is told back in Paris, in the passé composé.",
  "Kereta ke Rouen berangkat hari Minggu pukul 10.30. Kelanjutannya diceritakan setelah kembali ke Paris, dalam passé composé."],
alias: { "Léa": "lea", "Hugo": "hugo", "M. Petit": "petit" },
npcs: {
  hugo: { n: "Hugo", voice: "hugo", look: { s: 0, c: "#E07A2E" },
    role: ["Un ami de Léa, livreur à vélo", "A friend of Léa's, bike courier", "Teman Léa, kurir sepeda"],
    bio: ["Il traverse Paris à vélo toute la semaine et se lève tard le dimanche. Toujours partant, à condition de connaître l'heure et le lieu.",
      "He cycles across Paris all week and gets up late on Sundays. Always up for it, as long as he knows when and where.",
      "Sepanjang minggu dia bersepeda keliling Paris dan hari Minggu bangun siang. Selalu mau ikut, asal tahu jam dan tempatnya."],
    likes: [["son vélo", "his bike", "sepedanya"], ["les croissants", "croissants", "croissant"]],
    says: { s: "Dimanche, avec plaisir !", tr: ["", "Sunday, I'd love to!", "Hari Minggu, dengan senang hati!"] },
    mem: [{ if: "rdv_libre", t: ["Tu lui as demandé quand il était libre avant de proposer un jour.", "You asked when he was free before suggesting a day.", "Kamu bertanya kapan dia bebas sebelum mengusulkan hari."] }] }
},
items: { trainrouen: { ic: "ticket", n: ["Deux billets pour Rouen", "Two tickets to Rouen", "Dua tiket ke Rouen"], d: ["Dimanche, 10 h 30, gare Saint-Lazare.", "Sunday, 10:30, Saint-Lazare station.", "Hari Minggu, pukul 10.30, stasiun Saint-Lazare."] } },
msgs: {},
scenes: [
{ id: "fr3-rdv", vig: "immeuble", lesson: "FA24", from: "FA23", npcs: ["hugo", "lea"], min: 15,
  place: ["La colocation, à Paris", "The flatshare in Paris", "Apartemen bersama di Paris"], day: ["Jeudi, 19 h", "Thursday, 7 p.m.", "Kamis, pukul 19.00"],
  title: ["Le rendez-vous", "The meeting", "Janji bertemu"],
  teaser: ["Rouen, ça te tente. Mais avec Hugo, il faut trouver le bon jour, la bonne heure et le bon endroit.", "Rouen sounds good. But with Hugo, you need the right day, the right time and the right place.", "Rouen menarik. Tapi dengan Hugo, kamu harus menemukan hari, jam, dan tempat yang tepat."],
  goal: ["Proposer une sortie, t'adapter à la réponse et fixer un rendez-vous clair.", "Suggest an outing, adapt to the answer and set a clear meeting.", "Mengajak jalan-jalan, menyesuaikan dengan jawaban, dan membuat janji yang jelas."],
  key: { s: "Tu es libre quand ?", tr: ["", "When are you free?", "Kapan kamu bebas?"] },
  beats: [
    { k: "intro", t: [["De retour de Normandie, {N} a encore envie de prendre le train. Sur le frigo, Léa a collé une carte postale de Rouen. Hugo n'y est jamais allé.", "Back from Normandy, {N} wants to take the train again. On the fridge, Léa has stuck a postcard of Rouen. Hugo has never been there.", "Sepulang dari Normandia, {N} ingin naik kereta lagi. Di kulkas, Léa menempelkan kartu pos dari Rouen. Hugo belum pernah ke sana."]] },
    { k: "meet", who: "hugo" },
    { k: "learn", lesson: "FA24" },
    { k: "drill" },
    { k: "listen", lesson: "FA24" },
    { k: "check", ask: ["Pourquoi le rendez-vous est-il à 10 h 15, et non à 10 h 30 ?", "Why are they meeting at 10:15 and not at 10:30?", "Mengapa mereka bertemu pukul 10.15, bukan 10.30?"],
      opts: [["Hugo se lève à 10 h 15", "Hugo gets up at 10:15", "Hugo bangun pukul 10.15"], ["La gare ouvre à 10 h 15", "The station opens at 10:15", "Stasiun buka pukul 10.15"], ["Le train part à 10 h 30 : il faut un peu de marge", "The train leaves at 10:30: you need some margin", "Kereta berangkat pukul 10.30: perlu waktu cadangan"]], ok: 2,
      why: ["On se retrouve toujours avant l'heure du train.", "You always meet before the train time.", "Bertemu selalu sebelum jam keberangkatan kereta."] },
    { k: "talk", t: ["À toi. Tu appelles Hugo pour l'inviter à Rouen ce week-end. Il y a plusieurs façons d'y arriver.", "Your turn. You call Hugo to invite him to Rouen this weekend. There are several ways to get there.", "Giliranmu. Kamu menelepon Hugo untuk mengajaknya ke Rouen akhir pekan ini. Ada beberapa cara."], nodes: [
      { who: "hugo", s: "Allô, {N} ? Ça va ?", tr: ["", "Hello, {N}? How are you?", "Halo, {N}? Apa kabar?"] },
      { by: "hugo", ask: ["Propose-lui d'aller à Rouen samedi.", "Suggest going to Rouen on Saturday.", "Ajak dia ke Rouen hari Sabtu."],
        opts: [
          { s: "Ça te dit d'aller à Rouen samedi ?", tr: ["", "Do you fancy going to Rouen on Saturday?", "Mau ke Rouen hari Sabtu?"], ok: 1, why: ["Ça te dit de… ? : une proposition amicale, facile à accepter ou à refuser.", "Ça te dit de…? is a friendly suggestion, easy to accept or decline.", "Ça te dit de… ? adalah ajakan ramah."] },
          { s: "Tu veux aller à Rouen samedi ?", tr: ["", "Do you want to go to Rouen on Saturday?", "Kamu mau ke Rouen hari Sabtu?"], ok: 2, why: ["Ça marche aussi. « Ça te dit de… ? » est un peu plus léger entre amis.", "That works too. “Ça te dit de…?” is a little lighter between friends.", "Ini juga bisa. « Ça te dit de… ? » lebih santai di antara teman."] },
          { s: "Tu dois aller à Rouen samedi.", tr: ["", "You must go to Rouen on Saturday.", "Kamu harus ke Rouen hari Sabtu."], ok: 0, re: { s: "Je dois ? Ah bon, pourquoi ?", tr: ["", "I must? Really, why?", "Harus? Oh ya, kenapa?"] }, why: ["Tu dois exprime une obligation : Hugo croit que tu lui donnes un ordre. Pour proposer : ça te dit de… ? ou tu veux… ?", "Tu dois is an obligation: Hugo thinks you're giving him an order. To suggest: ça te dit de…? or tu veux…?", "Tu dois menyatakan kewajiban. Untuk mengajak: ça te dit de… ? atau tu veux… ?"] }],
        re: { s: "Samedi ? Désolé, je ne peux pas : je travaille.", tr: ["", "Saturday? Sorry, I can't: I'm working.", "Sabtu? Maaf, saya tidak bisa: saya bekerja."] } },
      { by: "hugo", ask: ["Samedi, c'est non. Trouve un autre moment avec lui.", "Saturday is out. Find another time with him.", "Sabtu tidak bisa. Cari waktu lain bersamanya."],
        opts: [
          { s: "D'accord. À samedi !", tr: ["", "OK. See you Saturday!", "Baik. Sampai Sabtu!"], ok: 0, re: { s: "Mais… samedi, je travaille !", tr: ["", "But… I'm working on Saturday!", "Tapi… Sabtu saya bekerja!"] }, why: ["Je ne peux pas = ce n'est pas possible. Il faut proposer un autre jour, ou demander quand il est libre.", "Je ne peux pas = it's not possible. Suggest another day, or ask when he's free.", "Je ne peux pas = tidak bisa. Usulkan hari lain atau tanyakan kapan dia bebas."] },
          { s: "Tu es libre quand ?", tr: ["", "When are you free?", "Kapan kamu bebas?"], ok: 1, set: "rdv_libre", why: ["Une question ouverte : c'est Hugo qui choisit le jour.", "An open question: Hugo picks the day.", "Pertanyaan terbuka: Hugo yang memilih hari."], re: { s: "Dimanche, je suis libre toute la journée !", tr: ["", "On Sunday I'm free all day!", "Hari Minggu saya bebas seharian!"] } },
          { s: "Et dimanche, ça te va ?", tr: ["", "And Sunday, does that suit you?", "Kalau Minggu, bagaimana?"], ok: 2, set: "rdv_dim", why: ["Tu proposes directement un autre jour : efficace. Tu peux aussi demander « Tu es libre quand ? ».", "You suggest another day straight away: efficient. You can also ask “Tu es libre quand ?”.", "Kamu langsung mengusulkan hari lain. Bisa juga bertanya « Tu es libre quand ? »."], re: { s: "Dimanche ? Oui, avec plaisir !", tr: ["", "Sunday? Yes, I'd love to!", "Minggu? Ya, dengan senang hati!"] } }] },
      { who: "hugo", s: "Il y a un train à 10 h 30. Il part de Saint-Lazare.", tr: ["", "There's a train at 10:30. It leaves from Saint-Lazare.", "Ada kereta pukul 10.30. Berangkat dari Saint-Lazare."] },
      { by: "hugo", ask: ["Propose une heure de rendez-vous à la gare.", "Suggest a time to meet at the station.", "Usulkan jam bertemu di stasiun."],
        opts: [
          { s: "On se retrouve à 10 h 45 ?", tr: ["", "Shall we meet at 10:45?", "Kita bertemu pukul 10.45?"], ok: 0, re: { s: "10 h 45 ? Le train sera déjà parti !", tr: ["", "10:45? The train will already have left!", "10.45? Keretanya sudah berangkat!"] }, why: ["Le train part à 10 h 30. Le rendez-vous doit être avant.", "The train leaves at 10:30. You need to meet before that.", "Kereta berangkat pukul 10.30. Janjinya harus sebelum itu."] },
          { s: "On se retrouve à 10 h 30 ?", tr: ["", "Shall we meet at 10:30?", "Kita bertemu pukul 10.30?"], ok: 0, re: { s: "Euh… 10 h 30, c'est l'heure du train !", tr: ["", "Er… 10:30 is the train time!", "Eh… 10.30 itu jam keretanya!"] }, why: ["À 10 h 30, le train part. Garde un quart d'heure pour vous retrouver et aller au quai.", "At 10:30 the train leaves. Allow fifteen minutes to meet and get to the platform.", "Pukul 10.30 kereta berangkat. Sisakan seperempat jam."] },
          { s: "On se retrouve à 10 h 15 ?", tr: ["", "Shall we meet at 10:15?", "Kita bertemu pukul 10.15?"], ok: 1, why: ["Un quart d'heure avant le train : c'est bien calculé.", "Fifteen minutes before the train: well planned.", "Seperempat jam sebelum kereta: pas."], re: { s: "Parfait, on a un quart d'heure pour trouver le quai.", tr: ["", "Perfect, we'll have fifteen minutes to find the platform.", "Sempurna, kita punya seperempat jam untuk mencari peron."] } }] },
      { who: "hugo", s: "Tu m'envoies un message avec tous les détails ? J'oublie tout !", tr: ["", "Will you send me a message with all the details? I forget everything!", "Kirimi saya pesan dengan semua detailnya, ya? Saya pelupa!"] },
      { by: "hugo", free: ["Écris le message à Hugo : il doit savoir quand et où te retrouver.", "Write the message to Hugo: he needs to know when and where to meet you.", "Tulis pesan untuk Hugo: dia harus tahu kapan dan di mana bertemu."],
        need: [
          { l: ["le jour", "the day", "harinya"], re: "\\bdimanche\\b", hint: ["Le jour choisi avec Hugo : dimanche.", "The day you agreed with Hugo: dimanche.", "Hari yang disepakati: dimanche."], say: { s: "C'est quel jour, déjà ?", tr: ["", "What day was it again?", "Hari apa, ya?"] } },
          { l: ["l'heure du rendez-vous", "the meeting time", "jam bertemu"], re: "\\b10 ?(h|:|heures?) ?15\\b|\\bdix heures (et quart|quinze)\\b", hint: ["L'heure s'écrit avec à : à 10 h 15.", "Give the time with à: à 10 h 15.", "Jam ditulis dengan à: à 10 h 15."], say: { s: "D'accord, mais à quelle heure ?", tr: ["", "OK, but what time?", "Baik, tapi jam berapa?"] } },
          { l: ["le lieu", "the place", "tempatnya"], re: "saint[ -]lazare|\\bgare\\b", hint: ["Le lieu : devant la gare Saint-Lazare.", "The place: devant la gare Saint-Lazare.", "Tempatnya: devant la gare Saint-Lazare."], say: { s: "Et on se retrouve où ?", tr: ["", "And where do we meet?", "Dan bertemu di mana?"] } }],
        bad: [
          { re: "\\bsamedi\\b", say: { s: "Samedi ? Je travaille, moi !", tr: ["", "Saturday? I'm working!", "Sabtu? Saya bekerja!"] }, why: ["Hugo travaille samedi. Vous avez choisi dimanche.", "Hugo is working on Saturday. You agreed on Sunday.", "Hugo bekerja hari Sabtu. Kalian memilih hari Minggu."] },
          { re: "\\b10 ?(h|:|heures?) ?30\\b|dix heures (et demie|trente)", say: { s: "10 h 30, c'est le train, non ? Et le rendez-vous ?", tr: ["", "10:30 is the train, isn't it? What about our meeting?", "10.30 itu keretanya, kan? Kalau janjinya?"] }, why: ["10 h 30, c'est l'heure du train. Il manque l'heure du rendez-vous, un quart d'heure avant.", "10:30 is the train time. The meeting time is missing: fifteen minutes earlier.", "10.30 adalah jam kereta. Jam bertemunya belum ada."] }],
        soft: [
          { raw: 1, re: "(^| )a (10|dix)\\b", why: ["devant une heure, à prend un accent : à 10 h 15.", "before a time, à takes an accent: à 10 h 15.", "sebelum jam, à memakai aksen: à 10 h 15."] },
          { re: "\\bon se (retrouvent|retrouvons|retrouves)\\b", why: ["avec on, le verbe est au singulier : on se retrouve.", "with on, the verb is singular: on se retrouve.", "dengan on, verbanya tunggal: on se retrouve."] },
          { re: "\\bdevant de\\b", why: ["devant s'emploie sans de : devant la gare.", "devant takes no de: devant la gare.", "devant tanpa de: devant la gare."] }],
        model: "On se retrouve dimanche à 10 h 15 devant la gare Saint-Lazare.", tr: ["", "We're meeting on Sunday at 10:15 in front of Saint-Lazare station.", "Kita bertemu hari Minggu pukul 10.15 di depan stasiun Saint-Lazare."],
        re: { s: "Noté ! À dimanche !", tr: ["", "Got it! See you Sunday!", "Oke, dicatat! Sampai Minggu!"] } }] },
    /* ---- refaire sans aide : une autre sortie, un autre horaire ---- */
    { k: "intro", solo: 1, t: [["Un autre week-end. Cette fois, c'est Léa qui propose, et l'horaire est différent. Pense à garder un quart d'heure avant le train.", "Another weekend. This time Léa is suggesting the outing, and the time is different. Remember to allow fifteen minutes before the train.", "Akhir pekan lain. Kali ini Léa yang mengajak, dan jamnya berbeda. Ingat, sisakan seperempat jam sebelum kereta."]] },
    { k: "talk", solo: 1, nodes: [
      { who: "lea", s: "Ça te dit d'aller à Versailles samedi ?", tr: ["", "Do you fancy going to Versailles on Saturday?", "Mau ke Versailles hari Sabtu?"] },
      { by: "lea", free: ["Accepte, et demande à quelle heure part le train.", "Accept, and ask what time the train leaves.", "Terima ajakannya, dan tanyakan jam berapa kereta berangkat."],
        need: [
          { l: ["un « oui »", "a “yes”", "jawaban ya"], re: "\\b(oui|avec plaisir|d'accord|bonne idee|super|volontiers|parfait|genial|ca me dit|je veux bien)\\b", hint: ["Pour accepter : Oui, avec plaisir !", "To accept: Oui, avec plaisir !", "Untuk menerima: Oui, avec plaisir !"], say: { s: "Alors, tu viens ou pas ?", tr: ["", "So, are you coming or not?", "Jadi, kamu ikut atau tidak?"] } },
          { l: ["la question sur l'heure", "the question about the time", "pertanyaan tentang jam"], re: "\\b(quelle heure|quand)\\b", hint: ["Pour demander l'heure : à quelle heure ?", "To ask the time: à quelle heure ?", "Untuk bertanya jam: à quelle heure ?"], say: { s: "Super ! Tu as une question pour le train ?", tr: ["", "Great! Any question about the train?", "Asyik! Ada pertanyaan tentang keretanya?"] } }],
        model: "Avec plaisir ! Le train part à quelle heure ?", re: { s: "À 14 h 20, de la gare Montparnasse.", tr: ["", "At 2:20 pm, from Montparnasse station.", "Pukul 14.20, dari stasiun Montparnasse."] } },
      { by: "lea", free: ["Propose à Léa un rendez-vous complet, avec au moins un quart d'heure de marge.", "Suggest a complete meeting to Léa, with at least fifteen minutes to spare.", "Usulkan janji yang lengkap kepada Léa, minimal seperempat jam sebelumnya."],
        need: [
          { l: ["le jour", "the day", "harinya"], re: "\\bsamedi\\b", hint: ["Léa a parlé d'un jour. Lequel ?", "Léa mentioned a day. Which one?", "Léa menyebut hari. Hari apa?"], say: { s: "Quel jour, pardon ?", tr: ["", "Sorry, what day?", "Maaf, hari apa?"] } },
          { l: ["une heure avec de la marge", "a time with some margin", "jam dengan waktu cadangan"], re: "\\b13 ?(h|:|heures?)( ?[0-5]\\d)?\\b|\\b14 ?(h|:|heures?)( ?0[0-5])?(?! ?\\d)\\b|\\b(treize|deux) heures\\b|\\bquatorze heures\\b(?! (dix|quinze|vingt))", hint: ["Le train part à 14 h 20. Un quart d'heure avant, il est 14 h 05 : propose cette heure ou plus tôt.", "The train leaves at 14:20. Fifteen minutes earlier is 14:05: suggest that time or earlier.", "Kereta berangkat pukul 14.20. Seperempat jam sebelumnya pukul 14.05: usulkan jam itu atau lebih awal."], say: { s: "On se retrouve à quelle heure ?", tr: ["", "What time do we meet?", "Kita bertemu jam berapa?"] } },
          { l: ["le lieu", "the place", "tempatnya"], re: "montparnasse|\\bgare\\b", hint: ["Le train part de la gare Montparnasse.", "The train leaves from Montparnasse station.", "Kereta berangkat dari stasiun Montparnasse."], say: { s: "Et où ça ?", tr: ["", "And where?", "Dan di mana?"] } }],
        bad: [{ re: "\\b14 ?(h|:|heures?) ?(0[6-9]|[1-5]\\d)\\b|quatorze heures (dix|quinze|vingt)", say: { s: "C'est trop juste ! Le train part à 14 h 20.", tr: ["", "That's too tight! The train leaves at 2:20.", "Terlalu mepet! Keretanya berangkat pukul 14.20."] }, why: ["Il faut au moins un quart d'heure avant 14 h 20.", "You need at least fifteen minutes before 14:20.", "Perlu minimal seperempat jam sebelum pukul 14.20."] }],
        soft: [{ raw: 1, re: "(^| )a (13|14|treize|quatorze)\\b", why: ["devant une heure, à prend un accent.", "before a time, à takes an accent.", "sebelum jam, à memakai aksen."] }],
        model: "On se retrouve samedi à 14 h devant la gare Montparnasse ?", re: { s: "Parfait ! À samedi !", tr: ["", "Perfect! See you Saturday!", "Sempurna! Sampai Sabtu!"] } }] },
    { k: "end", friends: ["hugo"], items: ["trainrouen"], stamp: ["Rendez-vous pris", "Rendez-vous pris", "Rendez-vous pris"], xp: 30,
      t: ["Hugo répond avec un pouce levé et une photo de parapluie. Dimanche, vous prenez le train tous les deux. Léa, elle, reste dessiner à Paris.", "Hugo replies with a thumbs up and a photo of an umbrella. On Sunday the two of you are taking the train. Léa is staying in Paris to draw.", "Hugo membalas dengan jempol dan foto payung. Hari Minggu kalian berdua naik kereta. Léa tinggal di Paris untuk menggambar."],
      journal: ["Samedi, Hugo travaille ; dimanche, il est libre. Dix heures et quart, devant Saint-Lazare. Mon premier rendez-vous organisé en français.", "Hugo works on Saturday; on Sunday he's free. A quarter past ten, in front of Saint-Lazare. The first meeting I've arranged in French.", "Sabtu Hugo bekerja; Minggu dia bebas. Pukul 10.15 di depan Saint-Lazare. Janji pertama yang saya atur dalam bahasa Prancis."],
      keep: [
        { s: "Ça te dit d'aller à Rouen ?", tr: ["", "Do you fancy going to Rouen?", "Mau ke Rouen?"], c: ["Pour proposer une sortie à Hugo.", "To suggest an outing to Hugo.", "Untuk mengajak Hugo."] },
        { s: "Tu es libre quand ?", tr: ["", "When are you free?", "Kapan kamu bebas?"], c: ["Quand le premier jour ne convient pas.", "When the first day doesn't work.", "Kalau hari pertama tidak cocok."] },
        { s: "On se retrouve dimanche à 10 h 15 devant la gare.", tr: ["", "We're meeting on Sunday at 10:15 in front of the station.", "Kita bertemu hari Minggu pukul 10.15 di depan stasiun."], c: ["Le message envoyé à Hugo : jour, heure, lieu.", "The message sent to Hugo: day, time, place.", "Pesan untuk Hugo: hari, jam, tempat."] }] }
  ] }
]
});
