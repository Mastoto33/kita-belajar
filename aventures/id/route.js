/* Aventure indonésienne · l'itinéraire de Lucas (carte du Carnet).
   Une étape se débloque quand on commence son premier chapitre ; les étapes sans chapitre sont « à venir ».
   L'histoire suit l'autonomie croissante de Lucas : accueilli par Dewi, il finit par guider ses propres amis. */
KBADV.route({ course: "id",
  stops: [
    { k: "jakarta", n: "Jakarta", lon: 106.85, lat: -6.2, prov: "ID-JK", ch: ["id-c1", "id-c2"],
      t: ["Arriver, se loger, se présenter, commander, payer.", "Arrive, find a room, introduce yourself, order, pay.", "Tiba, mencari kamar, memperkenalkan diri, memesan, membayar."] },
    { k: "bandung", n: "Bandung", lon: 107.61, lat: -6.91, prov: "ID-JB", ch: [],
      t: ["Le week-end dans la famille de Dewi : parler de soi et des siens.", "A weekend with Dewi's family: talking about yourself and your family.", "Akhir pekan bersama keluarga Dewi: bercerita tentang diri dan keluarga."] },
    { k: "yogyakarta", n: "Yogyakarta", lon: 110.37, lat: -7.8, prov: "ID-YO", ch: [],
      t: ["Chez Ayu : le batik, les temples, demander son chemin en ville.", "At Ayu's: batik, temples, asking the way in town.", "Di rumah Ayu: batik, candi, menanyakan jalan di kota."] },
    { k: "karimunjawa", n: "Karimunjawa", lon: 110.43, lat: -5.85, prov: "ID-JT", ch: [],
      t: ["Les îles : réserver un bateau, parler de la météo.", "The islands: booking a boat, talking about the weather.", "Kepulauan: memesan kapal, membicarakan cuaca."] },
    { k: "bromo", n: "Bromo", lon: 112.95, lat: -7.94, prov: "ID-JI", ch: [],
      t: ["Le lever de soleil sur le volcan : horaires, transports, imprévus.", "Sunrise over the volcano: times, transport, surprises.", "Matahari terbit di gunung: jadwal, transportasi, kejutan."] },
    { k: "bali", n: "Bali", lon: 115.03, lat: -8.16, prov: "ID-BA", ch: [],
      t: ["Le nord de Bali : Lucas guide à son tour des amis français.", "North Bali: Lucas now guides French friends himself.", "Bali utara: kini Lucas memandu teman-teman Prancisnya."] }
  ] });
