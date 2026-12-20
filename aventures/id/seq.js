/* Aventure indonésienne · séquences pilotes ID01 à ID04 (cahier des charges V2, annexe, chapitre 05).
   Contenu repris tel quel du dossier pédagogique ; aides en français (langue d'aide du parcours).
   Activités : A compréhension (choix), B saisie courte, C reconstruction, D production guidée,
   E variante inédite réservée à la révision. Dans a, chaque entrée est une variante acceptée. */
KBADV.seq({ id: "ID01", course: "id", lesson: "J1",
  skill: "Se présenter à une rencontre",
  goal: "Je peux donner mon prénom et demander celui de quelqu'un.",
  scene: [["ayu", "Halo, nama saya Ayu. Siapa nama kamu?", "Bonjour, je m'appelle Ayu. Comment t'appelles-tu ?"], ["me", "Nama saya Lucas.", "Je m'appelle Lucas."]],
  memo: "Dans nama saya, le nom possédé vient en premier. Nama signifie « nom » et saya « je » ou « moi » selon la construction. On dit aussi teman saya pour « mon ami ». Dans Nama saya Ayu, aucun verbe équivalent à « être » n'est nécessaire. Entre jeunes qui se tutoient, kamu convient. L'abréviation namamu signifie aussi « ton nom ».",
  ex: [["Nama saya Ayu.", "Je m'appelle Ayu."], ["teman saya", "mon ami"]],
  hint: "Commence par ce qui est possédé, puis indique à qui cela appartient.",
  words: [["nama", "nom"], ["saya", "je, moi (neutre)"], ["kamu", "tu, toi"], ["siapa", "qui"], ["teman", "ami"]],
  A: { q: "Qui pose la question ?", opts: ["Lucas", "Ayu", "Les deux"], a: 1, why: "Ayu donne son prénom avant de demander celui de Lucas." },
  B: { q: "Complète « Nama ___ Lucas » pour donner ton propre prénom.", pre: "Nama", post: "Lucas.", a: ["saya"], why: "Après nama, saya indique que c'est mon prénom." },
  C: { q: "Remets en ordre « kamu / Siapa / nama ».", blocks: ["kamu", "Siapa", "nama"], a: ["Siapa nama kamu?"], why: "Siapa demande l'identité de la personne." },
  D: { q: "Présente-toi comme Nina avec nama.", a: ["Nama saya Nina.", "Nama aku Nina.", "Namaku Nina."], why: "Saya est un choix neutre. Aku et -ku sont familiers." },
  E: { q: "À un camarade, demande son prénom avec siapa.", a: ["Siapa nama kamu?", "Siapa namamu?", "Nama kamu siapa?", "Namamu siapa?"], why: "La question peut commencer ou finir par siapa." } });

KBADV.seq({ id: "ID02", course: "id",
  skill: "Demander où se trouve un lieu",
  goal: "Je peux demander où sont les toilettes et comprendre une indication simple.",
  scene: [["me", "Permisi, di mana toilet?", "Excusez-moi, où sont les toilettes ?"], ["petugas", "Di sebelah kiri, dekat pintu.", "Sur la gauche, près de la porte."]],
  memo: "Di mana demande une position. Di sebelah kiri signifie « sur la gauche » et di sebelah kanan « sur la droite ». Dans di sini et di sana, la préposition di s'écrit séparément. Compare Di mana Ayu? (« Où est Ayu ? ») et Ke mana Ayu pergi? (« Où va Ayu ? »). Ke introduit une destination.",
  ex: [["Di mana Ayu?", "Où est Ayu ?"], ["Ke mana Ayu pergi?", "Où va Ayu ?"]],
  hint: "Cherches-tu une position ou une destination ?",
  words: [["di mana", "où (position)"], ["ke mana", "où (destination)"], ["di sebelah kiri", "sur la gauche"], ["di sebelah kanan", "sur la droite"], ["dekat", "près de"], ["pintu", "porte"], ["pintu keluar", "sortie"]],
  A: { q: "De quel côté sont les toilettes ?", opts: ["À droite", "À gauche", "En face"], a: 1, why: "Kiri indique la gauche." },
  B: { q: "Complète « ___ mana toilet? » pour demander une position.", post: "mana toilet?", a: ["Di"], why: "Di mana demande où se trouve quelque chose." },
  C: { q: "Assemble « kanan / Di / sebelah ».", blocks: ["kanan", "Di", "sebelah"], a: ["Di sebelah kanan."], why: "Kanan remplace kiri pour changer de côté." },
  D: { q: "Demande où est la gare, stasiun, avec di mana.", a: ["Di mana stasiun?", "Stasiun di mana?", "Permisi, di mana stasiun?", "Di mana stasiunnya?"], why: "Le lieu peut précéder ou suivre di mana." },
  E: { q: "Demande où est la sortie, pintu keluar.", a: ["Di mana pintu keluar?", "Pintu keluar di mana?", "Permisi, di mana pintu keluar?", "Di mana pintu keluarnya?"], why: "Pintu keluar forme un groupe qui signifie « sortie »." } });

KBADV.seq({ id: "ID03", course: "id",
  skill: "Commander une boisson",
  goal: "Je peux commander une boisson et préciser une préférence.",
  scene: [["ibu", "Mau pesan apa?", "Qu'aimeriez-vous commander ?"], ["me", "Saya mau pesan teh tanpa gula, Bu.", "Je voudrais commander un thé sans sucre, madame."]],
  memo: "Saya mau pesan introduit une commande courante à l'oral. Mau exprime le souhait, pesan l'action de commander. Le verbe garde la même forme dans saya mau pesan et kami mau pesan (« nous voulons commander », sans l'interlocuteur). Tanpa retire un ingrédient, dengan en ajoute un. Bu et Pak permettent de s'adresser respectueusement à une femme ou à un homme dans cette scène.",
  ex: [["Saya mau pesan teh tanpa gula.", "Je voudrais commander un thé sans sucre."], ["kopi dengan susu", "un café avec du lait"]],
  hint: "Repère si l'ingrédient est souhaité ou exclu.",
  words: [["mau", "vouloir"], ["pesan", "commander"], ["teh", "thé"], ["kopi", "café"], ["gula", "sucre"], ["susu", "lait"], ["tanpa", "sans"], ["dengan", "avec"]],
  A: { q: "Que contient la commande ?", opts: ["Un café", "Un thé sans sucre", "Un thé sucré"], a: 1, why: "Teh désigne le thé et tanpa gula exclut le sucre." },
  B: { q: "Complète « kopi ___ susu » pour un café sans lait.", pre: "kopi", post: "susu", a: ["tanpa"], why: "Tanpa signifie sans." },
  C: { q: "Assemble « teh / mau / Saya / pesan ».", blocks: ["teh", "mau", "Saya", "pesan"], a: ["Saya mau pesan teh."], why: "Le souhait précède l'action, puis vient la boisson." },
  D: { q: "Commande un café sans sucre avec saya et pesan.", a: ["Saya mau pesan kopi tanpa gula.", "Saya pesan kopi tanpa gula.", "Saya ingin pesan kopi tanpa gula."], why: "Kopi désigne la boisson et tanpa gula précise la préférence." },
  E: { q: "Commande un thé avec du lait avec saya et dengan.", a: ["Saya mau pesan teh dengan susu.", "Saya pesan teh dengan susu.", "Saya mau teh dengan susu."], why: "Dengan susu ajoute du lait." } });

KBADV.seq({ id: "ID04", course: "id", lesson: "J5",
  skill: "Demander et comprendre un prix",
  goal: "Je peux demander un prix et reconnaître un montant en milliers de roupies.",
  scene: [["me", "Berapa harga kopi ini?", "Combien coûte ce café ?"], ["ibu", "Lima belas ribu rupiah.", "Quinze mille roupies."]],
  memo: "Berapa interroge sur une quantité. Harga signifie « prix » et ini suit le nom pour montrer l'objet. Lima belas vaut quinze, lima puluh cinquante. Ribu multiplie le groupe précédent par mille. Compare lima belas ribu (15 000) et lima puluh ribu (50 000).",
  ex: [["lima belas ribu", "15 000"], ["lima puluh ribu", "50 000"]],
  hint: "Lis tout ce qui précède ribu avant de multiplier par mille.",
  words: [["berapa", "combien"], ["harga", "prix"], ["ini", "ce, ceci"], ["ribu", "mille"], ["lima belas", "quinze"], ["lima puluh", "cinquante"], ["rupiah", "roupie"]],
  A: { q: "Quel prix est annoncé ?", opts: ["50 000", "15 000", "5 000"], a: 1, why: "Lima belas vaut quinze." },
  B: { q: "Complète « dua puluh ___ rupiah » pour 20 000 roupies.", pre: "dua puluh", post: "rupiah", a: ["ribu"], why: "Dua puluh vaut vingt, puis ribu indique les milliers." },
  C: { q: "Assemble « ini / harga / Berapa / teh ».", blocks: ["ini", "harga", "Berapa", "teh"], a: ["Berapa harga teh ini?"], why: "Ini se place après teh." },
  D: { q: "Demande le prix de ce livre, buku, avec harga et ini.", a: ["Berapa harga buku ini?", "Harga buku ini berapa?"], why: "Harga buku ini désigne le prix de ce livre." },
  E: { q: "Écris 50 000 roupies en toutes lettres, avec la devise.", a: ["Lima puluh ribu rupiah."], why: "Puluh indique les dizaines. Belas donnerait ici 15 000." } });

/* Mission finale (facultative) : une réplique à la fois, modèle après la tentative, autoévaluation. */
KBADV.mission({ id: "IDM1", course: "id",
  title: "Un premier rendez-vous au café", intro: "Tu rencontres Ayu, puis tu commandes au comptoir. Réponds en indonésien.",
  lines: [
    { who: "ayu", s: "Halo, siapa namamu?", ask: "Donne ton prénom.", model: "Nama saya Léa.", seq: "ID01", tip: "Remplace Léa par ton prénom." },
    { who: "ayu", s: "Kamu sedang mencari apa?", ask: "Demande où est le café, kafe.", model: "Di mana kafe?", seq: "ID02", tip: "Di mana demande une position." },
    { who: "ibu", s: "Mau pesan apa?", ask: "Demande un thé sans sucre.", model: "Saya mau pesan teh tanpa gula.", seq: "ID03", tip: "Sans se dit tanpa." },
    { who: "ibu", s: "Ada lagi?", ask: "Demande le prix de ce thé.", model: "Berapa harga teh ini?", seq: "ID04", tip: "Place ini après teh." }],
  variant: { title: "Variante : au kiosque", intro: "Au kiosque, présente-toi, cherche la gare, commande un café sans lait et demande son prix.",
    lines: [
      { who: "ibu", s: "Halo, siapa namamu?", ask: "Donne ton prénom.", model: "Nama saya Léa.", seq: "ID01", tip: "Remplace Léa par ton prénom." },
      { who: "ibu", s: "Kamu sedang mencari apa?", ask: "Cherche la gare, stasiun.", model: "Di mana stasiun?", seq: "ID02", tip: "Di mana demande une position." },
      { who: "ibu", s: "Mau pesan apa?", ask: "Commande un café sans lait.", model: "Saya mau pesan kopi tanpa susu.", seq: "ID03", tip: "Sans se dit tanpa." },
      { who: "ibu", s: "Ada lagi?", ask: "Demande le prix de ce café.", model: "Berapa harga kopi ini?", seq: "ID04", tip: "Ini suit le nom pour montrer l'objet." }] } });
