/* Aventure française · l'itinéraire du personnage (Ayu par défaut), carte du Carnet, calé sur le Programme En route :
   A1 unités 1-3 Paris, 4 Normandie, 5 retour à Paris ; A2 Lyon, les Alpes, Marseille, la Provence, Bordeaux. */
KBADV.route({ course: "fr",
  stops: [
    { k: "paris", lp: "r", u: [201, 202, 203, 205], n: "Paris", lon: 2.35, lat: 48.86, prov: "FR-IDF", ch: ["fr-c1", "fr-c2", "fr-c3", "fr-c4"],
      t: ["Arriver, s'installer, se présenter, commander, payer.", "Arrive, settle in, introduce yourself, order, pay.", "Tiba, menetap, memperkenalkan diri, memesan, membayar."] },
    { k: "normandie", lp: "l", u: [204], n: "Rouen", lon: 1.1, lat: 49.44, prov: "FR-NOR", ch: [],
      t: ["Le week-end en Normandie, puis le retour à Paris pour le raconter au passé composé.", "A weekend in Normandy, then back in Paris to tell the story in the past.", "Akhir pekan di Normandia, lalu kembali ke Paris untuk menceritakannya dalam passé composé."] },
    { k: "lyon", u: [206], n: "Lyon", lon: 4.84, lat: 45.76, prov: "FR-ARA", ch: [],
      t: ["Le stage à l'agence : raconter au passé, chercher un logement.", "The internship at the agency: talking about the past, finding a flat.", "Magang di agen perjalanan: bercerita tentang masa lalu, mencari tempat tinggal."] },
    { k: "alpes", lp: "r", u: [207], n: "Annecy", lon: 6.13, lat: 45.9, prov: "FR-ARA", ch: [],
      t: ["Les Alpes : souvenirs d'enfance, une chute à ski, la pharmacie.", "The Alps: childhood memories, a ski fall, the pharmacy.", "Pegunungan Alpen: kenangan masa kecil, jatuh saat bermain ski, apotek."] },
    { k: "marseille", lp: "b", u: [208], n: "Marseille", lon: 5.37, lat: 43.3, prov: "FR-PAC", ch: [],
      t: ["Le Vieux-Port : faire des projets, donner son avis.", "The Old Port: making plans, giving your opinion.", "Pelabuhan Tua: membuat rencana, menyampaikan pendapat."] },
    { k: "provence", u: [209], n: "Avignon", lon: 4.81, lat: 43.95, prov: "FR-PAC", ch: [],
      t: ["La Provence : raconter une histoire, écrire un e-mail formel.", "Provence: telling a story, writing a formal e-mail.", "Provence: bercerita, menulis e-mail resmi."] },
    { k: "bordeaux", u: [210], n: "Bordeaux", lon: -0.58, lat: 44.84, prov: "FR-NAQ", ch: [],
      t: ["L'entretien d'embauche et le DELF A2 : le bilan de l'année.", "The job interview and the DELF A2: looking back on the year.", "Wawancara kerja dan DELF A2: menengok kembali tahun ini."] }
  ] });
