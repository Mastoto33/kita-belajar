/* Aventure française · l'itinéraire du personnage (Ayu par défaut), carte du Carnet.
   L'histoire suit son autonomie croissante : accueillie par Léa, elle finit par organiser son propre voyage. */
KBADV.route({ course: "fr",
  stops: [
    { k: "paris", n: "Paris", lon: 2.35, lat: 48.86, prov: "FR-IDF", ch: ["fr-c1", "fr-c2"],
      t: ["Arriver, s'installer, se présenter, commander, payer.", "Arrive, settle in, introduce yourself, order, pay.", "Tiba, menetap, memperkenalkan diri, memesan, membayar."] },
    { k: "lyon", n: "Lyon", lon: 4.84, lat: 45.76, prov: "FR-ARA", ch: [],
      t: ["Le week-end chez les parents de Léa : la famille, les repas.", "A weekend at Léa's parents': family and meals.", "Akhir pekan di rumah orang tua Léa: keluarga dan makanan."] },
    { k: "marseille", n: "Marseille", lon: 5.37, lat: 43.3, prov: "FR-PAC", ch: [],
      t: ["Le train, le Vieux-Port, demander des horaires.", "The train, the Old Port, asking for timetables.", "Kereta, Pelabuhan Tua, menanyakan jadwal."] },
    { k: "saintmalo", n: "Saint-Malo", lon: -2.0, lat: 48.65, prov: "FR-BRE", ch: [],
      t: ["La Bretagne et le Mont-Saint-Michel : la météo, les marées.", "Brittany and Mont-Saint-Michel: weather and tides.", "Bretagne dan Mont-Saint-Michel: cuaca dan pasang surut."] },
    { k: "strasbourg", n: "Strasbourg", lon: 7.75, lat: 48.58, prov: "FR-GES", ch: [],
      t: ["Le marché de Noël : faire des achats, raconter son année.", "The Christmas market: shopping and telling about your year.", "Pasar Natal: berbelanja dan bercerita tentang tahunmu."] }
  ] });
