/* Aventure française · Chapitre 4 « Un dimanche à Rouen » : raconter au passé (leçons FA25 à FA28).
   Données seulement (format : docs/aventure.md). Narration : [français, anglais, indonésien]. Répliques : [—, anglais, indonésien].
   Chronologie : lundi matin (FA25), retour en arrière dimanche soir (FA26), lundi soir (FA27 puis FA28).
   Les textes indonésiens sont à faire relire par une locutrice native. */
KBADV.add({
course: "fr", id: "fr-c4",
title: ["Un dimanche à Rouen", "A Sunday in Rouen", "Hari Minggu di Rouen"],
city: { k: "paris", n: "Paris", lon: 2.35, lat: 48.86, prov: "FR-IDF" },
after: ["Tu sais arriver, t'installer, organiser et raconter : le niveau A1 est derrière toi. Une agence de voyages de Lyon cherche quelqu'un pour un stage.",
  "You can arrive, settle in, organise and tell a story: level A1 is behind you. A travel agency in Lyon is looking for an intern.",
  "Kamu bisa tiba, menetap, mengatur rencana, dan bercerita: tingkat A1 selesai. Sebuah agen perjalanan di Lyon mencari peserta magang."],
alias: { "Léa": "lea", "Hugo": "hugo", "M. Petit": "petit" },
npcs: {},
items: {
  parapluie: { ic: "flag", n: ["Un parapluie sec", "A dry umbrella", "Payung yang kering"], d: ["Il a voyagé jusqu'à Rouen pour rien : il a fait beau.", "It went all the way to Rouen for nothing: the weather was fine.", "Ikut sampai ke Rouen tanpa dipakai: cuacanya cerah."] },
  photorouen: { ic: "camera", n: ["Le Gros-Horloge en photo", "A photo of the Gros-Horloge", "Foto Gros-Horloge"], d: ["Hugo et toi sous l'horloge dorée de Rouen.", "Hugo and you under Rouen's gilded clock.", "Hugo dan kamu di bawah jam emas di Rouen."] }
},
msgs: {},
scenes: [
/* ---------- 1. Lundi matin (FA25) ---------- */
{ id: "fr4-lundi", vig: "immeuble", lesson: "FA25", from: "FA24", npcs: ["lea"], min: 14,
  place: ["La colocation, à Paris", "The flatshare in Paris", "Apartemen bersama di Paris"], day: ["Lundi, 8 h", "Monday, 8 a.m.", "Senin, pukul 08.00"],
  title: ["Alors, Rouen ?", "So, how was Rouen?", "Jadi, bagaimana Rouen?"],
  teaser: ["Léa veut tout savoir. Hier est fini : il faut le raconter au passé.", "Léa wants to know everything. Yesterday is over: you have to tell it in the past.", "Léa ingin tahu semuanya. Kemarin sudah lewat: ceritakan dalam bentuk lampau."],
  goal: ["Raconter ce que tu as fait avec avoir et le participe passé.", "Say what you did, with avoir and the past participle.", "Menceritakan yang sudah dilakukan dengan avoir dan participe passé."],
  key: { s: "On a pris le train.", tr: ["", "We took the train.", "Kami naik kereta."] },
  beats: [
    { k: "intro", t: [["Lundi matin. Le parapluie est encore dans l'entrée, parfaitement sec. Léa pose deux bols sur la table et te regarde : elle attend le récit.", "Monday morning. The umbrella is still in the hall, perfectly dry. Léa puts two bowls on the table and looks at you: she's waiting for the story.", "Senin pagi. Payung masih di pintu masuk, kering sekali. Léa meletakkan dua mangkuk di meja dan menatapmu: dia menunggu cerita."]] },
    { k: "learn", lesson: "FA25" },
    { k: "drill" },
    { k: "listen", lesson: "FA25" },
    { k: "check", ask: ["« J'ai pris mon parapluie pour rien. » Que s'est-il passé ?", "“J'ai pris mon parapluie pour rien.” What happened?", "« J'ai pris mon parapluie pour rien. » Apa yang terjadi?"],
      opts: [["Il a plu toute la journée", "It rained all day", "Hujan seharian"], ["Il a fait beau : le parapluie n'a pas servi", "The weather was fine: the umbrella wasn't needed", "Cuaca cerah: payungnya tidak dipakai"], ["Le parapluie est resté à Rouen", "The umbrella stayed in Rouen", "Payungnya tertinggal di Rouen"]], ok: 1,
      why: ["Pour rien = sans utilité. Il a fait beau.", "Pour rien = for nothing. The weather was fine.", "Pour rien = sia-sia. Cuacanya cerah."] },
    { k: "talk", t: ["Léa verse le café. C'est à toi de raconter.", "Léa pours the coffee. Now you tell the story.", "Léa menuang kopi. Sekarang giliranmu bercerita."], nodes: [
      { who: "lea", s: "Alors, dimanche, vous avez pris quel train ?", tr: ["", "So, which train did you take on Sunday?", "Jadi, hari Minggu kalian naik kereta yang mana?"] },
      { by: "lea", ask: ["Réponds : c'était hier.", "Answer: it was yesterday.", "Jawab: itu kemarin."], opts: [
        { s: "On prend le train de 10 h 30.", tr: ["", "We're taking the 10:30 train.", "Kami naik kereta pukul 10.30 (sekarang)."], ok: 0, re: { s: "Maintenant ? Vous repartez ?", tr: ["", "Now? You're leaving again?", "Sekarang? Kalian berangkat lagi?"] }, why: ["On prend est au présent : Léa croit que vous repartez. Hier : on a pris.", "On prend is present tense: Léa thinks you're off again. Yesterday: on a pris.", "On prend bentuk sekarang. Untuk kemarin: on a pris."] },
        { s: "On a pris le train de 10 h 30.", tr: ["", "We took the 10:30 train.", "Kami naik kereta pukul 10.30."], ok: 1, why: ["A + pris : l'action est terminée.", "A + pris: the action is finished.", "A + pris: tindakan sudah selesai."] },
        { s: "On a prendu le train de 10 h 30.", ok: 0, re: { s: "« Prendu » ? Ah, vous avez pris le train !", tr: ["", "“Prendu”? Oh, you took the train!", "« Prendu »? Oh, kalian naik kereta!"] }, why: ["Le participe de prendre est irrégulier : pris.", "The past participle of prendre is irregular: pris.", "Participe passé dari prendre tidak beraturan: pris."] }] },
      { who: "lea", s: "Et vous avez vu la cathédrale ?", tr: ["", "And did you see the cathedral?", "Dan kalian melihat katedralnya?"] },
      { by: "lea", ask: ["Dis que vous avez visité la cathédrale.", "Say you visited the cathedral.", "Katakan bahwa kalian mengunjungi katedral."], opts: [
        { s: "Oui, on va visiter la cathédrale.", tr: ["", "Yes, we're going to visit the cathedral.", "Ya, kami akan mengunjungi katedral."], ok: 0, re: { s: "Vous y retournez ?", tr: ["", "You're going back?", "Kalian kembali ke sana?"] }, why: ["On va visiter parle du futur proche. Hier : on a visité.", "On va visiter is about the near future. Yesterday: on a visité.", "On va visiter untuk rencana. Kemarin: on a visité."] },
        { s: "Oui, on visité la cathédrale.", ok: 0, re: { s: "Pardon ? Vous… quoi ?", tr: ["", "Sorry? You… what?", "Maaf? Kalian… apa?"] }, why: ["Il manque avoir : on a visité.", "Avoir is missing: on a visité.", "Avoir belum ada: on a visité."] },
        { s: "Oui, on a visité la cathédrale.", tr: ["", "Yes, we visited the cathedral.", "Ya, kami mengunjungi katedral."], ok: 1, why: ["A + visité : passé composé avec avoir.", "A + visité: passé composé with avoir.", "A + visité: passé composé dengan avoir."] }] },
      { who: "lea", s: "Et il a plu ?", tr: ["", "And did it rain?", "Hujan tidak?"] },
      { by: "lea", ask: ["Il a fait beau. Dis-le avec humour.", "The weather was fine. Say so with a smile.", "Cuacanya cerah. Katakan dengan humor."], opts: [
        { s: "Non, j'ai pris mon parapluie pour rien !", tr: ["", "No, I took my umbrella for nothing!", "Tidak, saya membawa payung sia-sia!"], ok: 1, set: "parapluie", why: ["Pour rien : sans utilité. Léa a compris la plaisanterie.", "Pour rien: for nothing. Léa got the joke.", "Pour rien: sia-sia. Léa mengerti leluconnya."], re: { who: "lea", s: "Ha ha ! C'est toujours comme ça.", tr: ["", "Ha ha! It's always like that.", "Haha! Selalu begitu."] } },
        { s: "Oui, il a plu toute la journée.", tr: ["", "Yes, it rained all day.", "Ya, hujan seharian."], ok: 0, re: { s: "Mais ton parapluie est sec !", tr: ["", "But your umbrella is dry!", "Tapi payungmu kering!"] }, why: ["La phrase est correcte, mais elle dit le contraire : il a fait beau.", "The sentence is correct, but it says the opposite: the weather was fine.", "Kalimatnya benar, tetapi artinya sebaliknya: cuacanya cerah."] }] },
      { who: "lea", s: "Raconte encore ! Vous avez fait quoi d'autre ?", tr: ["", "Tell me more! What else did you do?", "Cerita lagi! Apa lagi yang kalian lakukan?"] },
      { by: "lea", free: ["Écris deux choses que vous avez faites à Rouen (visiter, voir, manger, boire…).", "Write two things you did in Rouen (visiter, voir, manger, boire…).", "Tulis dua hal yang kalian lakukan di Rouen (visiter, voir, manger, boire…)."],
        need: [{ n: 2, l: ["deux actions au passé composé", "two actions in the passé composé", "dua tindakan dalam passé composé"], re: "\\b(j'ai|on a|nous avons|hugo a|il a) (bien |beaucoup |aussi |tout )?(visite|vu|mange|bu|pris|achete|marche|parle|aime|adore|trouve|regarde|fait|dessine|choisi|goute|decouvert|voyage|ecoute|commence|fini)\\b|\\bet (visite|vu|mange|bu|pris|achete|marche|regarde|fait|goute|decouvert)\\b",
          hint: ["Chaque action : on a (ou j'ai) + participe. Par exemple : on a mangé… et on a vu…", "Each action: on a (or j'ai) + past participle. For example: on a mangé… et on a vu…", "Setiap tindakan: on a (atau j'ai) + participe. Contoh: on a mangé… et on a vu…"], say: { s: "Oui… et quoi d'autre ?", tr: ["", "Yes… and what else?", "Ya… dan apa lagi?"] } }],
        bad: [
          { re: "\\b(prendu|voiru|buvu|boiru|voye)\\b", say: { s: "Hmm, je crois que je comprends…", tr: ["", "Hmm, I think I understand…", "Hmm, saya rasa saya mengerti…"] }, why: ["Ces participes sont irréguliers : prendre → pris, voir → vu, boire → bu.", "These participles are irregular: prendre → pris, voir → vu, boire → bu.", "Participe tidak beraturan: prendre → pris, voir → vu, boire → bu."] },
          { re: "\\b(on|nous|je) (visite|visitons|mange|mangeons|voit|voyons|boit|buvons|prend|prenons|prends|vois|bois)\\b|\\bon va\\b", say: { s: "Maintenant, ou hier ?", tr: ["", "Now, or yesterday?", "Sekarang atau kemarin?"] }, why: ["C'est du présent ou du futur. Hier : on a visité, on a mangé, on a vu.", "That's present or future. Yesterday: on a visité, on a mangé, on a vu.", "Itu bentuk sekarang atau rencana. Kemarin: on a visité, on a mangé, on a vu."] }],
        soft: [{ raw: 1, re: "\\b(ai|a|avons) (visite|mange|achete|marche|regarde|aime|adore|goute)( |$|[.,!])", why: ["le participe des verbes en -er prend un accent : visité, mangé.", "the past participle of -er verbs takes an accent: visité, mangé.", "participe verba -er memakai aksen: visité, mangé."] }],
        model: "On a mangé dans une crêperie et on a vu le Gros-Horloge.", tr: ["", "We ate in a crêperie and we saw the Gros-Horloge.", "Kami makan di crêperie dan melihat Gros-Horloge."],
        re: { s: "Quelle chance ! Moi aussi, je veux y aller.", tr: ["", "Lucky you! I want to go there too.", "Beruntung! Saya juga mau ke sana."] } }] },
    { k: "end", items: ["parapluie"], xp: 25,
      journal: ["Pour raconter dimanche, tout passe par avoir : on a pris, on a visité, on a vu. Et j'ai pris mon parapluie pour rien.", "To tell Sunday's story, everything goes through avoir: on a pris, on a visité, on a vu. And I took my umbrella for nothing.", "Untuk menceritakan hari Minggu, semuanya memakai avoir: on a pris, on a visité, on a vu. Dan payungnya sia-sia."],
      keep: [
        { s: "On a pris le train de 10 h 30.", tr: ["", "We took the 10:30 train.", "Kami naik kereta pukul 10.30."], c: ["À Léa, lundi matin.", "To Léa, on Monday morning.", "Kepada Léa, Senin pagi."] },
        { s: "J'ai pris mon parapluie pour rien !", tr: ["", "I took my umbrella for nothing!", "Saya membawa payung sia-sia!"], c: ["Quand il a fait beau toute la journée.", "When the weather stayed fine all day.", "Ketika cuaca cerah seharian."] }] }
  ] },
/* ---------- 2. Retour en arrière : dimanche soir (FA26) ---------- */
{ id: "fr4-retour", vig: "immeuble", lesson: "FA26", from: "FA25", npcs: ["lea", "hugo"], min: 14,
  place: ["Gare Saint-Lazare, Paris", "Saint-Lazare station, Paris", "Stasiun Saint-Lazare, Paris"], day: ["Retour en arrière : dimanche, 20 h", "Flashback: Sunday, 8 p.m.", "Kilas balik: Minggu, pukul 20.00"],
  title: ["Le train du retour", "The train home", "Kereta pulang"],
  teaser: ["La veille au soir : le train a du retard, et Léa appelle.", "The evening before: the train is late, and Léa calls.", "Malam sebelumnya: kereta terlambat, dan Léa menelepon."],
  goal: ["Raconter un trajet avec être, en accordant le participe.", "Tell the story of a trip with être, making the participle agree.", "Menceritakan perjalanan dengan être dan menyesuaikan participe."],
  key: { s: "Nous sommes partis à 18 h 30.", tr: ["", "We left at 6:30 pm.", "Kami berangkat pukul 18.30."] },
  beats: [
    { k: "intro", t: [["Revenons un peu en arrière : la veille, dimanche soir. Le train de Rouen entre enfin en gare Saint-Lazare. Ton téléphone sonne.", "Let's go back a little: the day before, Sunday evening. The Rouen train finally pulls into Saint-Lazare. Your phone rings.", "Mari mundur sebentar: sehari sebelumnya, Minggu malam. Kereta dari Rouen akhirnya tiba di Saint-Lazare. Teleponmu berdering."]] },
    { k: "learn", lesson: "FA26" },
    { k: "drill" },
    { k: "listen", lesson: "FA26" },
    { k: "check", ask: ["Pourquoi dit-on « je suis restée ici et j'ai dessiné » avec deux verbes différents, être puis avoir ?", "Why does Léa say “je suis restée ici et j'ai dessiné”, with être and then avoir?", "Mengapa Léa berkata « je suis restée ici et j'ai dessiné », dengan être lalu avoir?"],
      opts: [["Parce que Léa est une femme", "Because Léa is a woman", "Karena Léa perempuan"], ["Parce que rester se conjugue avec être, et dessiner avec avoir", "Because rester takes être and dessiner takes avoir", "Karena rester memakai être, dan dessiner memakai avoir"], ["Parce que dessiner est au présent", "Because dessiner is in the present", "Karena dessiner bentuk sekarang"]], ok: 1,
      why: ["C'est le verbe qui choisit. Le -e de restée, lui, vient du fait que Léa est une femme.", "The verb decides. The -e in restée is there because Léa is a woman.", "Verbanya yang menentukan. Huruf -e pada restée karena Léa perempuan."] },
    { k: "talk", t: ["Le quai est plein de monde. Tu décroches.", "The platform is crowded. You pick up.", "Peron penuh orang. Kamu mengangkat telepon."], nodes: [
      { who: "lea", s: "Allô ? Vous êtes rentrés ?", tr: ["", "Hello? Are you back?", "Halo? Kalian sudah pulang?"] },
      { by: "lea", ask: ["Dis que vous êtes à la gare depuis une minute.", "Say you've just got to the station.", "Katakan kalian baru saja tiba di stasiun."], opts: [
        { s: "Nous avons arrivé à Saint-Lazare.", ok: 0, re: { s: "Ça coupe un peu… vous êtes arrivés ?", tr: ["", "You're breaking up… you've arrived?", "Suaranya putus-putus… kalian sudah tiba?"] }, why: ["Arriver se conjugue avec être : nous sommes arrivés.", "Arriver takes être: nous sommes arrivés.", "Arriver memakai être: nous sommes arrivés."] },
        { s: "Nous sommes arrivés à Saint-Lazare.", tr: ["", "We've arrived at Saint-Lazare.", "Kami sudah tiba di Saint-Lazare."], ok: 1, why: ["Être + arrivés, avec -s : vous êtes deux.", "Être + arrivés, with -s: there are two of you.", "Être + arrivés, dengan -s: kalian berdua."] },
        { s: "Nous arrivons à Saint-Lazare demain.", tr: ["", "We arrive at Saint-Lazare tomorrow.", "Kami tiba di Saint-Lazare besok."], ok: 0, re: { s: "Demain ? Vous dormez à Rouen ?", tr: ["", "Tomorrow? Are you sleeping in Rouen?", "Besok? Kalian menginap di Rouen?"] }, why: ["Demain parle du futur. Vous y êtes déjà : nous sommes arrivés.", "Demain is about the future. You're already there: nous sommes arrivés.", "Demain untuk masa depan. Kalian sudah tiba: nous sommes arrivés."] }] },
      { who: "lea", s: "Et Hugo, il est avec toi ?", tr: ["", "And Hugo, is he with you?", "Hugo bersamamu?"] },
      { by: "lea", ask: ["Hugo est déjà sur son vélo, vers chez lui.", "Hugo is already on his bike, heading home.", "Hugo sudah bersepeda pulang."], opts: [
        { s: "Non, il est rentré chez lui à vélo.", tr: ["", "No, he went home by bike.", "Tidak, dia pulang naik sepeda."], ok: 1, why: ["Rentrer avec être. Hugo est un homme : rentré, sans -e.", "Rentrer with être. Hugo is a man: rentré, no -e.", "Rentrer dengan être. Hugo laki-laki: rentré tanpa -e."] },
        { s: "Non, il a rentré chez lui à vélo.", ok: 0, re: { s: "Il a rentré… quoi ? Son vélo ?", tr: ["", "He brought in… what? His bike?", "Dia memasukkan… apa? Sepedanya?"] }, why: ["Avec avoir, rentrer veut dire mettre quelque chose à l'intérieur : il a rentré son vélo. Pour une personne qui revient : il est rentré.", "With avoir, rentrer means to bring something in: il a rentré son vélo. For a person coming back: il est rentré.", "Dengan avoir, rentrer berarti memasukkan sesuatu. Untuk orang yang pulang: il est rentré."] },
        { s: "Non, il est rentrée chez lui à vélo.", ok: 0, re: { s: "À vélo ? Il est courageux !", tr: ["", "By bike? He's brave!", "Naik sepeda? Hebat!"] }, why: ["Léa a compris, car on n'entend pas la différence. À l'écrit : il est rentré, sans -e.", "Léa understood, because you can't hear the difference. In writing: il est rentré, no -e.", "Léa mengerti karena bunyinya sama. Dalam tulisan: il est rentré, tanpa -e."] }] },
      { who: "lea", s: "Il est tard ! Qu'est-ce qui s'est passé ?", tr: ["", "It's late! What happened?", "Sudah malam! Apa yang terjadi?"] },
      { by: "lea", free: ["Explique à Léa : votre départ de Rouen à 18 h 30, et le problème du train.", "Explain to Léa: you left Rouen at 6:30 pm, and what went wrong with the train.", "Jelaskan kepada Léa: kalian berangkat dari Rouen pukul 18.30, dan masalah keretanya."],
        need: [
          { l: ["le départ, avec partir au passé", "the departure, with partir in the past", "keberangkatan, dengan partir bentuk lampau"], re: "\\b(sommes|est) partis?\\b", hint: ["Partir se conjugue avec être : nous sommes partis.", "Partir takes être: nous sommes partis.", "Partir memakai être: nous sommes partis."], say: { s: "Vous êtes partis quand ?", tr: ["", "When did you leave?", "Kapan kalian berangkat?"] } },
          { l: ["l'heure du départ", "the departure time", "jam berangkat"], re: "\\b18 ?(h|:|heures?) ?30\\b|\\bdix-huit heures trente\\b|\\b(six|6) heures et demie\\b", hint: ["L'heure : à 18 h 30.", "The time: à 18 h 30.", "Jamnya: à 18 h 30."], say: { s: "À quelle heure ?", tr: ["", "What time?", "Jam berapa?"] } },
          { l: ["le retard du train", "the train being late", "keterlambatan kereta"], re: "\\bretard\\b", hint: ["Le problème : le train est arrivé en retard.", "The problem: le train est arrivé en retard.", "Masalahnya: le train est arrivé en retard."], say: { s: "Et pourquoi si tard ?", tr: ["", "And why so late?", "Kenapa terlambat sekali?"] } }],
        bad: [{ re: "\\b(avons|a) parti", say: { s: "Vous… êtes partis, c'est ça ?", tr: ["", "You… left, is that it?", "Kalian… berangkat, begitu?"] }, why: ["Partir se conjugue avec être : nous sommes partis.", "Partir takes être: nous sommes partis.", "Partir memakai être: nous sommes partis."] }],
        soft: [
          { re: "\\bsommes parti\\b(?!e?s)", why: ["vous êtes deux : partis prend un -s.", "there are two of you: partis takes an -s.", "kalian berdua: partis memakai -s."] },
          { re: "\\btrain a arrive\\b", why: ["arriver se conjugue avec être : le train est arrivé.", "arriver takes être: le train est arrivé.", "arriver memakai être: le train est arrivé."] }],
        model: "Nous sommes partis à 18 h 30, mais le train est arrivé en retard.", tr: ["", "We left at 6:30 pm, but the train arrived late.", "Kami berangkat pukul 18.30, tetapi keretanya terlambat."],
        re: { s: "Je comprends. À tout de suite !", tr: ["", "I see. See you in a minute!", "Oh, begitu. Sampai nanti!"] } }] },
    { k: "end", xp: 25,
      journal: ["Partir, arriver, rentrer, rester : le voyage se raconte avec être. Le train est arrivé en retard, et Léa est restée éveillée pour nous attendre.", "Partir, arriver, rentrer, rester: a journey is told with être. The train was late, and Léa stayed up to wait for us.", "Partir, arriver, rentrer, rester: perjalanan diceritakan dengan être. Keretanya terlambat, dan Léa menunggu kami."],
      keep: [
        { s: "Nous sommes partis à 18 h 30.", tr: ["", "We left at 6:30 pm.", "Kami berangkat pukul 18.30."], c: ["Au téléphone, sur le quai de Saint-Lazare.", "On the phone, on the platform at Saint-Lazare.", "Di telepon, di peron Saint-Lazare."] },
        { s: "Le train est arrivé en retard.", tr: ["", "The train arrived late.", "Keretanya terlambat."], c: ["Pour expliquer pourquoi vous rentrez tard.", "To explain why you're home late.", "Untuk menjelaskan mengapa pulang terlambat."] }] }
  ] },
/* ---------- 3. Lundi soir : le message de Hugo (FA27) ---------- */
{ id: "fr4-message", vig: "immeuble", lesson: "FA27", from: "FA26", npcs: ["hugo", "lea"], min: 12,
  place: ["La colocation, à Paris", "The flatshare in Paris", "Apartemen bersama di Paris"], day: ["Lundi, 19 h", "Monday, 7 p.m.", "Senin, pukul 19.00"],
  title: ["Tu fais quoi ?", "What are you up to?", "Sedang apa?"],
  teaser: ["Hugo a faim. Dis-lui ce que tu viens de faire et ce que tu es en train de faire.", "Hugo is hungry. Tell him what you've just done and what you're doing.", "Hugo lapar. Katakan apa yang baru saja dan sedang kamu lakukan."],
  goal: ["Situer une action : juste avant, maintenant, juste après.", "Place an action in time: just before, now, just after.", "Menempatkan tindakan dalam waktu: baru saja, sedang, akan."],
  key: { s: "Je viens de rentrer.", tr: ["", "I've just got home.", "Saya baru saja pulang."] },
  beats: [
    { k: "intro", t: [["Retour au lundi. Tu rentres des cours, et ton sac de Rouen est toujours fermé au milieu de la chambre. Le téléphone vibre : Hugo.", "Back to Monday. You get home from class, and your bag from Rouen is still packed in the middle of the room. Your phone buzzes: Hugo.", "Kembali ke hari Senin. Kamu pulang dari kuliah, dan tas dari Rouen masih tertutup di tengah kamar. Telepon bergetar: Hugo."]] },
    { k: "learn", lesson: "FA27" },
    { k: "drill" },
    { k: "listen", lesson: "FA27" },
    { k: "talk", nodes: [
      { who: "hugo", s: "Salut ! Tu es où ? Encore en cours ?", tr: ["", "Hi! Where are you? Still in class?", "Hai! Kamu di mana? Masih kuliah?"] },
      { by: "hugo", ask: ["Tu es à la maison depuis deux minutes.", "You got home two minutes ago.", "Kamu sampai di rumah dua menit yang lalu."], opts: [
        { s: "Je vais rentrer.", tr: ["", "I'm going to go home.", "Saya akan pulang."], ok: 0, re: { s: "Ah, tu es encore dehors ?", tr: ["", "Oh, you're still out?", "Oh, kamu masih di luar?"] }, why: ["Je vais rentrer : ce n'est pas encore fait. C'est fait depuis deux minutes : je viens de rentrer.", "Je vais rentrer: it hasn't happened yet. You got in two minutes ago: je viens de rentrer.", "Je vais rentrer: belum terjadi. Sudah dua menit: je viens de rentrer."] },
        { s: "Je viens de rentrer.", tr: ["", "I've just got home.", "Saya baru saja pulang."], ok: 1, why: ["Venir de + infinitif : c'est tout récent.", "Venir de + infinitive: it has only just happened.", "Venir de + infinitif: baru saja terjadi."] },
        { s: "Je viens rentrer.", ok: 0, re: { s: "Tu viens… où ?", tr: ["", "You're coming… where?", "Kamu datang… ke mana?"] }, why: ["Il manque de : je viens de rentrer.", "De is missing: je viens de rentrer.", "Kata de belum ada: je viens de rentrer."] }] },
      { who: "hugo", s: "Et là, tu fais quoi ?", tr: ["", "And what are you doing right now?", "Sekarang sedang apa?"] },
      { by: "hugo", free: ["Le sac est ouvert et tes vêtements sont partout. Dis à Hugo ce que tu es en train de faire.", "The bag is open and your clothes are everywhere. Tell Hugo what you're in the middle of doing.", "Tas terbuka dan pakaianmu berserakan. Katakan kepada Hugo apa yang sedang kamu lakukan."],
        need: [
          { l: ["une action en cours", "an action in progress", "tindakan yang sedang berlangsung"], re: "\\bje suis en train (de |d')[a-z]+", hint: ["Je suis en train de + infinitif.", "Je suis en train de + infinitive.", "Je suis en train de + infinitif."], say: { s: "Tu fais ça maintenant ?", tr: ["", "You're doing that now?", "Itu sekarang?"] } },
          { l: ["le sac ou les vêtements", "the bag or the clothes", "tas atau pakaian"], re: "\\b(sac|vetements|affaires|valise|chambre)\\b", hint: ["Défaire mon sac, ranger mes vêtements…", "Défaire mon sac (unpack my bag), ranger mes vêtements (put my clothes away)…", "Défaire mon sac (membongkar tas), ranger mes vêtements (merapikan pakaian)…"], say: { s: "Quoi exactement ?", tr: ["", "What exactly?", "Apa tepatnya?"] } }],
        bad: [{ re: "\\bje viens de\\b", say: { s: "C'est déjà fini ? Alors viens !", tr: ["", "Already finished? Then come over!", "Sudah selesai? Kalau begitu, ayo!"] }, why: ["Je viens de : c'est fini. Pour une action en cours : je suis en train de.", "Je viens de: it's finished. For something in progress: je suis en train de.", "Je viens de: sudah selesai. Untuk yang sedang berlangsung: je suis en train de."] }],
        model: "Je suis en train de défaire mon sac.", tr: ["", "I'm unpacking my bag.", "Saya sedang membongkar tas."],
        re: { s: "Encore ? Laisse ton sac ! On mange une pizza ?", tr: ["", "Still? Leave your bag! Shall we have a pizza?", "Masih? Tinggalkan tasmu! Makan piza, yuk?"] } },
      { by: "hugo", ask: ["Accepte. Tu pars avec Léa dans quelques minutes.", "Accept. You're leaving with Léa in a few minutes.", "Terima. Kamu berangkat dengan Léa beberapa menit lagi."], opts: [
        { s: "D'accord, on va partir dans cinq minutes.", tr: ["", "OK, we're going to leave in five minutes.", "Baik, kami akan berangkat lima menit lagi."], ok: 1, why: ["Aller + infinitif : c'est pour bientôt.", "Aller + infinitive: it's about to happen.", "Aller + infinitif: sebentar lagi."], re: { who: "hugo", s: "Super, je vais réserver une table !", tr: ["", "Great, I'm going to book a table!", "Asyik, saya akan memesan meja!"] } },
        { s: "D'accord, on vient de partir dans cinq minutes.", ok: 0, re: { s: "Vous êtes déjà partis, ou pas ?", tr: ["", "Have you left already or not?", "Sudah berangkat atau belum?"] }, why: ["Venir de = c'est fait. Dans cinq minutes = pas encore. Il faut on va partir.", "Venir de = it's done. Dans cinq minutes = not yet. You need on va partir.", "Venir de = sudah. Dans cinq minutes = belum. Pakai on va partir."] }] }] },
    { k: "end", xp: 20,
      journal: ["Je viens de rentrer, je suis en train de défaire mon sac, on va manger une pizza : juste avant, maintenant, juste après.", "I've just got home, I'm unpacking my bag, we're going to have a pizza: just before, now, just after.", "Baru saja pulang, sedang membongkar tas, akan makan piza: sebelum, sekarang, sesudah."],
      keep: [
        { s: "Je viens de rentrer.", tr: ["", "I've just got home.", "Saya baru saja pulang."], c: ["À Hugo, qui te cherche.", "To Hugo, who's looking for you.", "Kepada Hugo yang mencarimu."] },
        { s: "Je suis en train de défaire mon sac.", tr: ["", "I'm unpacking my bag.", "Saya sedang membongkar tas."], c: ["Pour dire ce que tu fais en ce moment même.", "To say what you're doing at this very moment.", "Untuk mengatakan yang sedang dilakukan saat ini."] }] }
  ] },
/* ---------- 4. La pizzeria : raconter dans l'ordre (FA28) ---------- */
{ id: "fr4-pizza", vig: "warung", lesson: "FA28", from: "FA27", npcs: ["lea", "hugo", "petit"], min: 15,
  place: ["La pizzeria du quartier", "The local pizzeria", "Restoran piza di dekat rumah"], day: ["Lundi, 20 h", "Monday, 8 p.m.", "Senin, pukul 20.00"],
  title: ["Le récit de la pizzeria", "The story at the pizzeria", "Cerita di restoran piza"],
  teaser: ["Trois amis, trois pizzas, et une histoire à raconter dans l'ordre.", "Three friends, three pizzas and a story to tell in order.", "Tiga teman, tiga piza, dan satu cerita untuk disampaikan secara berurutan."],
  goal: ["Raconter un week-end dans l'ordre et donner ton impression.", "Tell the story of a weekend in order and give your impression.", "Menceritakan akhir pekan secara berurutan dan memberi kesan."],
  key: { s: "C'était super !", tr: ["", "It was great!", "Menyenangkan sekali!"] },
  beats: [
    { k: "intro", t: [["Hugo a gardé la table du fond. Léa sort son carnet de dessins, commande une margherita et pose la question que tout le monde attend.", "Hugo has kept the table at the back. Léa takes out her sketchbook, orders a margherita and asks the question everyone's waiting for.", "Hugo sudah menjaga meja di belakang. Léa mengeluarkan buku gambarnya, memesan margherita, dan mengajukan pertanyaan yang ditunggu."]] },
    { k: "learn", lesson: "FA28" },
    { k: "drill" },
    { k: "listen", lesson: "FA28" },
    { k: "check", ask: ["Dans le récit de Léa, qu'est-ce qui vient en premier samedi ?", "In Léa's story, what comes first on Saturday?", "Dalam cerita Léa, apa yang pertama terjadi hari Sabtu?"],
      opts: [["Le cinéma", "The cinema", "Bioskop"], ["Le café avec une amie", "Coffee with a friend", "Minum kopi dengan teman"], ["Les légumes au marché", "Vegetables at the market", "Sayuran di pasar"]], ok: 2,
      why: ["D'abord les légumes, ensuite le café, après le cinéma.", "D'abord the vegetables, ensuite coffee, après the cinema.", "D'abord sayuran, ensuite kopi, après bioskop."] },
    { k: "talk", t: ["Hugo mange déjà. C'est toi qui racontes.", "Hugo is already eating. You're the storyteller.", "Hugo sudah makan. Kamu yang bercerita."], nodes: [
      { who: "lea", s: "Et vous, Rouen, c'était bien ?", tr: ["", "And you two, was Rouen good?", "Dan kalian, Rouen bagus?"] },
      { by: "lea", ask: ["Donne ton impression : hier, c'est fini.", "Give your impression: yesterday is over.", "Beri kesanmu: itu kemarin."], opts: [
        { s: "C'est super !", tr: ["", "It's great!", "Menyenangkan!"], ok: 2, why: ["Compris. Mais pour un moment terminé, on dit c'était super.", "Understood. But for something that's over, say c'était super.", "Dimengerti. Tetapi untuk yang sudah selesai: c'était super."] },
        { s: "C'était super !", tr: ["", "It was great!", "Menyenangkan sekali!"], ok: 1, set: "super", why: ["C'était : ton impression sur un moment passé.", "C'était: your impression of a past moment.", "C'était: kesan tentang momen lampau."] },
        { s: "Ça va être super !", tr: ["", "It's going to be great!", "Pasti menyenangkan!"], ok: 0, re: { s: "Mais… vous y êtes déjà allés !", tr: ["", "But… you've already been!", "Tapi… kalian sudah ke sana!"] }, why: ["Ça va être parle du futur. Hier : c'était.", "Ça va être is about the future. Yesterday: c'était.", "Ça va être untuk masa depan. Kemarin: c'était."] }] },
      { who: "lea", s: "Raconte-moi tout, dans l'ordre !", tr: ["", "Tell me everything, in order!", "Ceritakan semuanya, berurutan!"] },
      { by: "lea", free: ["Raconte votre dimanche à Rouen dans l'ordre, puis donne ton impression.", "Tell the story of your Sunday in Rouen in order, then give your impression.", "Ceritakan hari Minggu kalian di Rouen secara berurutan, lalu beri kesanmu."],
        need: [
          { n: 2, l: ["deux mots pour l'ordre", "two words for the order", "dua kata urutan"], re: "\\b(d'abord|ensuite|puis|apres|enfin|a la fin)\\b", hint: ["D'abord…, ensuite…, puis…, enfin…", "D'abord (first)…, ensuite (then)…, enfin (finally)…", "D'abord (pertama)…, ensuite (kemudian)…, enfin (akhirnya)…"], say: { s: "Attends, je suis perdue. Quoi en premier ?", tr: ["", "Wait, I'm lost. What came first?", "Tunggu, saya bingung. Apa yang pertama?"] } },
          { n: 2, l: ["deux actions au passé", "two actions in the past", "dua tindakan lampau"], re: "\\b(j'ai|on a|nous avons|hugo a|il a) (visite|vu|mange|bu|pris|achete|marche|parle|regarde|fait|goute|decouvert)\\b|\\b(nous sommes|on est|je suis|hugo est|il est) (alles?|allee?s?|rentres?|rentree?s?|partis?|partie?s?|arrives?|arrivee?s?|montes?|montee?s?|restes?|restee?s?)\\b", hint: ["Avoir ou être + participe : nous avons visité, nous sommes rentrés.", "Avoir or être + participle: nous avons visité, nous sommes rentrés.", "Avoir atau être + participe: nous avons visité, nous sommes rentrés."], say: { s: "Et vous avez fait quoi ?", tr: ["", "And what did you do?", "Dan apa yang kalian lakukan?"] } },
          { l: ["ton impression", "your impression", "kesanmu"], re: "\\bc'etait [a-z]+|\\b(j'ai|on a|nous avons) (bien |beaucoup )?(aime|adore)\\b", hint: ["Ton impression : c'était beau, c'était long, c'était super…", "Your impression: c'était beau, c'était long, c'était super…", "Kesanmu: c'était beau, c'était long, c'était super…"], say: { s: "Et tu as aimé ?", tr: ["", "And did you like it?", "Kamu suka?"] } }],
        soft: [
          { re: "\\b(nous avons|on a) (alle|rentre|parti|arrive|reste)", why: ["aller, rentrer, partir, arriver et rester se conjuguent avec être.", "aller, rentrer, partir, arriver and rester take être.", "aller, rentrer, partir, arriver, dan rester memakai être."] },
          { raw: 1, re: "\\b(ai|a|avons) (visite|mange|achete|marche|regarde|aime|adore|goute)( |$|[.,!])", why: ["le participe des verbes en -er prend un accent : visité, mangé.", "the past participle of -er verbs takes an accent: visité, mangé.", "participe verba -er memakai aksen: visité, mangé."] }],
        model: "D'abord, nous avons visité la cathédrale, ensuite nous avons mangé dans une crêperie. C'était super !", tr: ["", "First we visited the cathedral, then we ate in a crêperie. It was great!", "Pertama, kami mengunjungi katedral, lalu makan di crêperie. Menyenangkan sekali!"],
        re: { s: "La prochaine fois, je viens avec vous !", tr: ["", "Next time, I'm coming with you!", "Lain kali saya ikut kalian!"] } }] },
    /* ---- refaire sans aide : un autre voyage, un autre interlocuteur (vous) ---- */
    { k: "intro", solo: 1, t: [["Une semaine plus tard. Samedi, tu es allé{|e} à Versailles avec Léa : le train, le château, les jardins, un peu de pluie. Dans l'escalier, M. Petit, ancien professeur d'histoire, veut tout savoir.", "A week later. On Saturday you went to Versailles with Léa: the train, the palace, the gardens, a little rain. On the stairs, M. Petit, a retired history teacher, wants to hear all about it.", "Seminggu kemudian. Hari Sabtu kamu ke Versailles dengan Léa: kereta, istana, taman, sedikit hujan. Di tangga, M. Petit, pensiunan guru sejarah, ingin tahu semuanya."]] },
    { k: "talk", solo: 1, nodes: [
      { who: "petit", s: "Bonjour ! Vous êtes sortis samedi ?", tr: ["", "Hello! Did you go out on Saturday?", "Selamat pagi! Kalian pergi hari Sabtu?"] },
      { by: "petit", free: ["Réponds à M. Petit : où vous êtes allés, Léa et toi.", "Answer M. Petit: where you and Léa went.", "Jawab M. Petit: ke mana kamu dan Léa pergi."],
        need: [
          { l: ["aller au passé", "aller in the past", "aller bentuk lampau"], re: "\\b(sommes|est|suis) alle(e|s|es)?\\b", hint: ["Aller se conjugue avec être.", "Aller takes être.", "Aller memakai être."], say: { s: "Vous allez, ou vous êtes allés ?", tr: ["", "Are you going, or did you go?", "Akan pergi atau sudah pergi?"] } },
          { l: ["le lieu", "the place", "tempatnya"], re: "\\b(versailles|chateau)\\b", hint: ["Le lieu : à Versailles.", "The place: à Versailles.", "Tempatnya: à Versailles."], say: { s: "Où donc ?", tr: ["", "Where to?", "Ke mana?"] } }],
        bad: [{ re: "\\b(avons|a|ai) alle", say: { s: "Vous êtes allés… oui, où ?", tr: ["", "You went… yes, where?", "Kalian pergi… ya, ke mana?"] }, why: ["Aller se conjugue avec être : nous sommes allés.", "Aller takes être: nous sommes allés.", "Aller memakai être: nous sommes allés."] }],
        model: "Oui, nous sommes allés à Versailles.", re: { s: "Ah, Versailles ! Racontez-moi !", tr: ["", "Ah, Versailles! Tell me about it!", "Ah, Versailles! Ceritakan!"] } },
      { by: "petit", free: ["Raconte la journée dans l'ordre et donne ton impression.", "Tell him about the day in order and give your impression.", "Ceritakan hari itu secara berurutan dan beri kesanmu."],
        need: [
          { n: 2, l: ["deux mots pour l'ordre", "two words for the order", "dua kata urutan"], re: "\\b(d'abord|ensuite|puis|apres|enfin|a la fin)\\b", hint: ["Commence par d'abord, continue avec ensuite ou puis.", "Start with d'abord, carry on with ensuite or puis.", "Mulai dengan d'abord, lanjutkan dengan ensuite atau puis."], say: { s: "Et dans quel ordre ?", tr: ["", "And in what order?", "Urutannya bagaimana?"] } },
          { n: 2, l: ["deux actions au passé", "two actions in the past", "dua tindakan lampau"], re: "\\b(j'ai|on a|nous avons|lea a|il a|elle a) (visite|vu|mange|bu|pris|achete|marche|parle|regarde|fait|goute|decouvert|plu|dessine)\\b|\\b(nous sommes|on est|je suis|lea est|elle est) (alle|rentre|parti|arrive|monte|reste|entre|sorti)(e|s|es)?\\b", hint: ["Avoir ou être + participe passé.", "Avoir or être + past participle.", "Avoir atau être + participe passé."], say: { s: "Qu'est-ce que vous avez fait ?", tr: ["", "What did you do?", "Apa yang kalian lakukan?"] } },
          { l: ["ton impression", "your impression", "kesanmu"], re: "\\bc'etait [a-z]+|\\b(j'ai|on a|nous avons) (bien |beaucoup )?(aime|adore)\\b", hint: ["C'était + adjectif.", "C'était + adjective.", "C'était + kata sifat."], say: { s: "Et ça vous a plu ?", tr: ["", "And did you like it?", "Anda suka?"] } }],
        model: "D'abord, nous avons visité le château, ensuite nous avons marché dans les jardins. C'était magnifique !",
        re: { s: "Bravo ! Vous racontez très bien.", tr: ["", "Well done! You tell a story very well.", "Bagus! Anda bercerita dengan sangat baik."] } }] },
    { k: "end", items: ["photorouen"], stamp: ["Un récit à soi", "A story of your own", "Cerita sendiri"], xp: 35,
      t: ["Léa dessine sur la nappe en papier : deux silhouettes sous une horloge, un parapluie fermé. En bas, elle écrit la date.", "Léa draws on the paper tablecloth: two figures under a clock, a closed umbrella. At the bottom, she writes the date.", "Léa menggambar di taplak kertas: dua sosok di bawah jam, payung yang tertutup. Di bawahnya dia menulis tanggal."],
      journal: ["D'abord la cathédrale, ensuite la crêperie, enfin le train. Ce soir, j'ai raconté une journée entière en français, et ils ont ri au bon moment.", "First the cathedral, then the crêperie, finally the train. Tonight I told the story of a whole day in French, and they laughed at the right moment.", "Pertama katedral, lalu crêperie, akhirnya kereta. Malam ini saya menceritakan satu hari penuh dalam bahasa Prancis, dan mereka tertawa di saat yang tepat."],
      keep: [
        { s: "D'abord, nous avons visité la cathédrale, ensuite nous avons mangé dans une crêperie.", tr: ["", "First we visited the cathedral, then we ate in a crêperie.", "Pertama, kami mengunjungi katedral, lalu makan di crêperie."], c: ["Pour raconter une journée dans l'ordre.", "To tell the story of a day in order.", "Untuk menceritakan satu hari secara berurutan."] },
        { s: "C'était super !", tr: ["", "It was great!", "Menyenangkan sekali!"], c: ["Ton impression, à la fin du récit.", "Your impression, at the end of the story.", "Kesanmu di akhir cerita."] }] }
  ] }
]
});
