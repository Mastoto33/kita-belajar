/* Aventure indonésienne · l'itinéraire de Lucas (carte du Carnet), calé sur le Programme Jalan Bahasa :
   Minggu 1-3 Jakarta, 4 Bandung, 5-6 Yogyakarta, 7 Bromo et Ijen, 8 Surabaya et Madura, 9-10 Bali.
   Une étape se débloque quand on commence son premier chapitre ; les étapes sans chapitre sont « à venir ». */
KBADV.route({ course: "id",
  stops: [
    { k: "jakarta", u: [101, 102, 103], n: "Jakarta", lon: 106.85, lat: -6.2, prov: "ID-JK", ch: ["id-c1", "id-c2", "id-c3"],
      t: ["Arriver, se loger, se présenter, commander, payer.", "Arrive, find a room, introduce yourself, order, pay.", "Tiba, mencari kamar, memperkenalkan diri, memesan, membayar."] },
    { k: "bandung", lp: "b", u: [104], n: "Bandung", lon: 107.61, lat: -6.91, prov: "ID-JB", ch: [],
      t: ["Le week-end chez la famille de Dewi : se repérer dans le temps.", "A weekend with Dewi's family: talking about time.", "Akhir pekan bersama keluarga Dewi: membicarakan waktu."] },
    { k: "yogyakarta", u: [105, 106], n: "Yogyakarta", lon: 110.37, lat: -7.8, prov: "ID-YO", ch: [],
      t: ["Se déplacer en ville, comprendre des consignes, raconter ses activités.", "Getting around town, understanding instructions, describing your activities.", "Berkeliling kota, memahami petunjuk, menceritakan kegiatan."] },
    { k: "bromo", lp: "b", u: [107], n: "Bromo · Ijen", lon: 112.95, lat: -7.94, prov: "ID-JI", ch: [],
      t: ["Les volcans au lever du soleil : comparer, dire ce qu'on ressent.", "Volcanoes at sunrise: comparing, saying how you feel.", "Gunung berapi saat matahari terbit: membandingkan, mengungkapkan perasaan."] },
    { k: "surabaya", u: [108], n: "Surabaya", lon: 112.75, lat: -7.25, prov: "ID-JI", ch: [],
      t: ["Surabaya et Madura : parler de sa santé et des causes.", "Surabaya and Madura: talking about health and causes.", "Surabaya dan Madura: membicarakan kesehatan dan penyebab."] },
    { k: "bali", u: [109, 110], n: "Bali", lon: 115.26, lat: -8.51, prov: "ID-BA", ch: [],
      t: ["Ubud, les plages et les cérémonies : demander poliment, raconter son voyage.", "Ubud, beaches and ceremonies: asking politely, telling your trip.", "Ubud, pantai, dan upacara: meminta dengan sopan, menceritakan perjalanan."] }
  ] });
