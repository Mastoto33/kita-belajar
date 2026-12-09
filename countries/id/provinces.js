/* Provinces d'Indonésie : fiche de base pour les 38, fiche complète pour Java (région pilote).
   Chiffres de population et de superficie : estimations BPS (Badan Pusat Statistik) 2023, arrondies.
   Format d'une fiche complète :
   pop, area, lang, vig (vignette), units (unités de Jalan Bahasa liées), lead (accroche),
   notes [{t,h}], culture [[nom, explication]], phrases [[langue régionale, traduction]], places [[lieu, conseil]] */
window.ISLANDS=[
  ["sumatra","Sumatra",["ID-AC","ID-SU","ID-SB","ID-RI","ID-KR","ID-JA","ID-BE","ID-SS","ID-BB","ID-LA"]],
  ["jawa","Jawa",["ID-JK","ID-BT","ID-JB","ID-JT","ID-YO","ID-JI"]],
  ["kalimantan","Kalimantan",["ID-KB","ID-KT","ID-KS","ID-KI","ID-KU"]],
  ["sulawesi","Sulawesi",["ID-SA","ID-GO","ID-ST","ID-SR","ID-SN","ID-SG"]],
  ["nusa","Bali · Nusa Tenggara",["ID-BA","ID-NB","ID-NT"]],
  ["maluku","Maluku",["ID-MA","ID-MU"]],
  ["papua","Papua",["ID-PA","ID-PB","ID-PD","ID-PS","ID-PT","ID-PE"]]
];
window.PROV={
"ID-AC":{n:"Aceh",cap:"Banda Aceh"},
"ID-SU":{n:"Sumatera Utara",cap:"Medan"},
"ID-SB":{n:"Sumatera Barat",cap:"Padang"},
"ID-RI":{n:"Riau",cap:"Pekanbaru"},
"ID-KR":{n:"Kepulauan Riau",cap:"Tanjung Pinang"},
"ID-JA":{n:"Jambi",cap:"Jambi"},
"ID-BE":{n:"Bengkulu",cap:"Bengkulu"},
"ID-SS":{n:"Sumatera Selatan",cap:"Palembang"},
"ID-BB":{n:"Kepulauan Bangka Belitung",cap:"Pangkal Pinang"},
"ID-LA":{n:"Lampung",cap:"Bandar Lampung"},
"ID-KB":{n:"Kalimantan Barat",cap:"Pontianak"},
"ID-KT":{n:"Kalimantan Tengah",cap:"Palangka Raya"},
"ID-KS":{n:"Kalimantan Selatan",cap:"Banjarbaru"},
"ID-KI":{n:"Kalimantan Timur",cap:"Samarinda"},
"ID-KU":{n:"Kalimantan Utara",cap:"Tanjung Selor"},
"ID-SA":{n:"Sulawesi Utara",cap:"Manado"},
"ID-GO":{n:"Gorontalo",cap:"Gorontalo"},
"ID-ST":{n:"Sulawesi Tengah",cap:"Palu"},
"ID-SR":{n:"Sulawesi Barat",cap:"Mamuju"},
"ID-SN":{n:"Sulawesi Selatan",cap:"Makassar"},
"ID-SG":{n:"Sulawesi Tenggara",cap:"Kendari"},
"ID-BA":{n:"Bali",cap:"Denpasar",units:[109,110]},
"ID-NB":{n:"Nusa Tenggara Barat",cap:"Mataram"},
"ID-NT":{n:"Nusa Tenggara Timur",cap:"Kupang"},
"ID-MA":{n:"Maluku",cap:"Ambon"},
"ID-MU":{n:"Maluku Utara",cap:"Sofifi"},
"ID-PA":{n:"Papua",cap:"Jayapura"},
"ID-PB":{n:"Papua Barat",cap:"Manokwari"},
"ID-PD":{n:"Papua Barat Daya",cap:"Sorong",since:2022},
"ID-PS":{n:"Papua Selatan",cap:"Merauke",since:2022},
"ID-PT":{n:"Papua Tengah",cap:"Nabire",since:2022},
"ID-PE":{n:"Papua Pegunungan",cap:"Wamena",since:2022},

"ID-JK":{n:"DKI Jakarta",cap:"Jakarta",pop:"10,7 M",area:"661 km²",lang:"Betawi",vig:"jakarta",units:[101],
  lead:"La mégapole de l'archipel : 10 millions d'habitants intra-muros, plus de 30 millions avec sa banlieue (Jabodetabek). Tout le pays s'y croise.",
  notes:[
    {t:"Une capitale qui déménage",h:"Depuis la loi de 2022, la capitale doit partir à <b>Nusantara</b>, à Kalimantan Est. Le transfert se fait par étapes : Jakarta reste pour l'instant le cœur politique et économique."},
    {t:"Les Betawi, peuple de Jakarta",h:"Les <b>Betawi</b> sont les descendants des populations mêlées de l'ancienne Batavia (Javanais, Sundanais, Malais, Balinais, Chinois, Arabes…). Leur parler colore l'indonésien familier de la capitale."},
    {t:"Batavia, la ville néerlandaise",h:"La VOC fonde <b>Batavia</b> en 1619 sur les ruines de Jayakarta. La vieille ville, <b>Kota Tua</b>, garde l'ancien hôtel de ville, aujourd'hui musée."},
    {t:"Le parler jakartanais",h:"À Jakarta on entend <i>gue</i> (je) et <i>lu</i> (tu) entre amis, <i>nggak</i> pour « non ». C'est l'indonésien des séries et des réseaux sociaux, à éviter dans un cadre formel."}
  ],
  culture:[["Ondel-ondel","Grandes marionnettes portées, gardiennes du quartier, qui défilent aux fêtes betawi."],["Kerak telor","Galette de riz gluant à l'œuf et à la noix de coco grillée, vendue sur les braseros des fêtes."],["Gambang kromong","Orchestre où se mêlent instruments chinois et gamelan."],["Monas","Le Monument national, haut de 132 m, coiffé d'une flamme dorée, symbole de l'indépendance."]],
  phrases:[["Ape kabar?","Comment ça va ? (betawi)"],["Aye","Je, moi (betawi, poli)"],["Kagak","Non (betawi)"]],
  places:[["Kota Tua","Viens tôt le matin, avant la chaleur, et loue un vélo coloré sur la place Fatahillah."],["Monas","Le sommet est souvent complet le week-end : préfère un jour de semaine."],["Kepulauan Seribu","Les « Mille Îles » au large, à une ou deux heures de bateau, pour une journée de plage."]]},

"ID-BT":{n:"Banten",cap:"Serang",pop:"12,3 M",area:"9 663 km²",lang:"Sunda, Jawa Banten",vig:"pantai",
  lead:"La pointe ouest de Java, entre le détroit de la Sonde et Jakarta : ancien sultanat marchand, côte sauvage et dernier refuge du rhinocéros de Java.",
  notes:[
    {t:"Le sultanat de Banten",h:"Aux XVIᵉ et XVIIᵉ siècles, Banten est un grand port du poivre, qui attire Portugais, Anglais et Néerlandais. La mosquée de <b>Banten Lama</b> en garde la mémoire."},
    {t:"Les Baduy",h:"Dans les collines du sud vivent les <b>Baduy</b>, une communauté sundanaise qui refuse une partie de la modernité. Les Baduy « de l'intérieur » se déplacent à pied, sans véhicule."},
    {t:"Ujung Kulon",h:"Le parc national d'<b>Ujung Kulon</b>, classé à l'UNESCO, abrite les derniers rhinocéros de Java, moins d'une centaine d'individus."}
  ],
  culture:[["Debus","Art martial et spectacle d'invulnérabilité, lié aux confréries soufies."],["Rampak bedug","Grands tambours de mosquée joués en rythme par des dizaines de percussionnistes."],["Sate bandeng","Poisson-lait désarêté, assaisonné puis grillé dans sa peau."]],
  phrases:[["Hatur nuhun","Merci (sundanais)"],["Wilujeng sumping","Bienvenue (sundanais)"]],
  places:[["Banten Lama","Le minaret de la grande mosquée se visite ; habille-toi épaules et genoux couverts."],["Ujung Kulon","Les rhinocéros ne se montrent pas : on y va pour la forêt, les plages désertes et les excursions en bateau."],["Anyer","Plages proches de Jakarta, avec vue sur l'Anak Krakatau par temps clair."]]},

"ID-JB":{n:"Jawa Barat",cap:"Bandung",pop:"49,9 M",area:"35 378 km²",lang:"Sunda",vig:"bandung",units:[104],
  lead:"La terre des Sundanais : volcans, plantations de thé et la province la plus peuplée du pays, avec près de 50 millions d'habitants.",
  notes:[
    {t:"Les Sundanais",h:"Le deuxième peuple d'Indonésie après les Javanais. Le <b>sundanais</b> (basa Sunda) a ses propres niveaux de politesse, comme le javanais."},
    {t:"Bandung, la « Paris de Java »",h:"Surnom hérité de l'époque coloniale, pour ses boulevards et son architecture Art déco. La ville est aujourd'hui une capitale étudiante et créative."},
    {t:"La conférence de Bandung",h:"En 1955, Bandung accueille la <b>conférence afro-asiatique</b> voulue par Soekarno : 29 pays nouvellement indépendants s'y réunissent. C'est l'acte de naissance du mouvement des non-alignés."},
    {t:"Volcans et thé",h:"Autour de Bandung, le <b>Tangkuban Perahu</b> et le cratère de <b>Kawah Putih</b> dominent des collines couvertes de plantations de thé."}
  ],
  culture:[["Angklung","Instrument en bambou que l'on secoue, inscrit au patrimoine immatériel de l'UNESCO en 2010. Chaque musicien joue une note."],["Wayang golek","Théâtre de marionnettes en bois sculpté, alors que Java Centre joue avec des ombres en cuir."],["Jaipongan","Danse populaire et énergique née dans les années 1970."],["Cuisine sundanaise","Beaucoup de légumes crus (lalapan) avec un sambal, le tout mangé à la main."]],
  phrases:[["Wilujeng enjing","Bonjour, le matin (sundanais)"],["Kumaha damang?","Comment allez-vous ? (sundanais, poli)"],["Hatur nuhun","Merci (sundanais)"]],
  places:[["Kawah Putih","Lac de cratère turquoise : viens tôt, le soufre et la brume montent dans la journée."],["Saung Angklung Udjo","Spectacle d'angklung à Bandung où le public finit par jouer."],["Rancabali","Plantations de thé à perte de vue, à combiner avec Kawah Putih."]]},

"ID-JT":{n:"Jawa Tengah",cap:"Semarang",pop:"37,5 M",area:"32 801 km²",lang:"Jawa",vig:"jogja",units:[105,106],
  lead:"Le cœur historique de Java : Borobudur, les cours royales de Solo et la culture javanaise la plus raffinée.",
  notes:[
    {t:"Borobudur",h:"Construit vers 800 sous la dynastie <b>Shailendra</b>, c'est le plus grand monument bouddhique du monde. Le pèlerin monte en spirale, de la vie terrestre jusqu'aux stupas du sommet."},
    {t:"Solo, l'autre ville royale",h:"<b>Surakarta</b> (Solo) abrite deux cours royales, le Kasunanan et le Mangkunegaran. Avec Yogyakarta, c'est le foyer de la culture de cour javanaise."},
    {t:"Le javanais et ses registres",h:"On ne parle pas de la même façon à un ami (<i>ngoko</i>) et à une personne âgée ou importante (<i>krama</i>). Même les mots de base changent : « manger » se dit <i>mangan</i> ou <i>dhahar</i>."},
    {t:"Le batik",h:"Solo et Pekalongan sont deux capitales du batik. Le batik indonésien est inscrit au patrimoine immatériel de l'UNESCO depuis 2009, et le 2 octobre est le <b>Hari Batik Nasional</b>."}
  ],
  culture:[["Wayang kulit","Théâtre d'ombres en cuir, accompagné de gamelan, qui peut durer toute une nuit (UNESCO, 2003)."],["Gamelan","Orchestre de métallophones et de gongs, au cœur des cérémonies et du théâtre."],["Batik","Tissu teint à la réserve de cire ; chaque motif a un sens et parfois un rang."],["Dieng","Plateau volcanique où se trouvent parmi les plus anciens temples hindous de Java."]],
  phrases:[["Sugeng enjing","Bonjour, le matin (javanais poli)"],["Matur nuwun","Merci (javanais poli)"],["Pripun kabaripun?","Comment allez-vous ? (javanais poli)"]],
  places:[["Borobudur","Les places pour monter sur le monument sont limitées : réserve en ligne, et viens au lever du soleil."],["Plateau de Dieng","À 2 000 m d'altitude, prévois une veste : les nuits sont froides."],["Solo","Visite un atelier de batik et le marché Klewer, moins touristique qu'à Yogyakarta."]]},

"ID-YO":{n:"DI Yogyakarta",cap:"Yogyakarta",pop:"3,7 M",area:"3 133 km²",lang:"Jawa",vig:"becak",units:[105,106],
  lead:"La plus petite province de Java, et sans doute la plus attachante : un sultan, des étudiants venus de tout le pays et le temple de Prambanan.",
  notes:[
    {t:"Une monarchie dans la république",h:"Le <b>sultan</b> de Yogyakarta est aussi gouverneur de la province, sans élection. C'est le seul cas en Indonésie, reconnu par une loi de 2012 qui fait de Yogyakarta une <i>Daerah Istimewa</i>, une « région spéciale »."},
    {t:"Capitale de la révolution",h:"De 1946 à 1949, pendant la guerre d'indépendance contre les Pays-Bas, Yogyakarta est la capitale de la jeune république. Le sultan Hamengkubuwono IX soutient Soekarno."},
    {t:"Kota Pelajar",h:"On l'appelle la « ville des étudiants » : l'université <b>Gadjah Mada</b> (UGM), l'une des plus anciennes du pays, attire des jeunes de tout l'archipel."},
    {t:"Prambanan",h:"Le grand ensemble hindou de <b>Prambanan</b>, du IXᵉ siècle, est consacré à Shiva, Vishnu et Brahma. Il se trouve juste à la limite entre Yogyakarta et Java Centre."},
    {t:"Le Merapi",h:"Au nord de la ville, le <b>Merapi</b> est l'un des volcans les plus actifs du pays. Son éruption de 2010 a fait plus de 300 morts."}
  ],
  culture:[["Kraton","Le palais du sultan, encore habité, avec ses pavillons, ses musiques et ses serviteurs en costume."],["Gudeg","Le plat de la ville : jeune jacquier mijoté longuement dans du lait de coco et du sucre de palme."],["Malioboro","La grande rue commerçante, entre batik, artisans et becak."],["Ramayana","Ballet joué en plein air devant Prambanan, les soirs de saison sèche."]],
  phrases:[["Sugeng rawuh","Bienvenue (javanais poli)"],["Matur nuwun","Merci (javanais poli)"],["Monggo","Je vous en prie, allez-y"]],
  places:[["Kraton et Taman Sari","Le kraton ferme en début d'après-midi : commence par là, puis le château d'eau de Taman Sari à pied."],["Prambanan","Au coucher du soleil, puis le ballet Ramayana le soir."],["Merapi","Tour en jeep au lever du soleil côté Kaliurang, uniquement si le niveau d'alerte le permet."],["Malioboro","Le soir, mange au lesehan, assis par terre sur des nattes."]]},

"ID-JI":{n:"Jawa Timur",cap:"Surabaya",pop:"41,4 M",area:"47 800 km²",lang:"Jawa, Madura",vig:"bromo",units:[107,108],
  lead:"Volcans spectaculaires, la deuxième ville du pays et l'île de Madura : Java Est est la porte vers Bali.",
  notes:[
    {t:"Majapahit",h:"Le grand empire hindou-bouddhiste de <b>Majapahit</b> (1293 à vers 1500) avait sa capitale à Trowulan, près de Mojokerto. Il est souvent présenté comme le premier à unifier l'archipel."},
    {t:"Surabaya, « ville des héros »",h:"Le <b>10 novembre 1945</b>, Surabaya se soulève contre les troupes britanniques et néerlandaises. Cette date est devenue le <b>Hari Pahlawan</b>, le jour des Héros."},
    {t:"Madura",h:"Reliée à Surabaya par le pont <b>Suramadu</b> (5,4 km), l'île de Madura a sa propre langue, le madurais, et ses courses de taureaux, le <i>karapan sapi</i>."},
    {t:"Bromo et Ijen",h:"Le <b>Bromo</b> fume au milieu d'une mer de sable ; l'<b>Ijen</b> est connu pour ses flammes bleues de soufre et ses porteurs qui remontent le minerai à dos d'homme."}
  ],
  culture:[["Reog Ponorogo","Danse masquée au masque de tigre et de plumes de paon, qui peut peser plus de 50 kg."],["Karapan sapi","Courses de taureaux attelés à Madura."],["Rawon","Soupe de bœuf noire, colorée par la noix de keluak."],["Kasada","Chaque année, la communauté tengger jette des offrandes dans le cratère du Bromo."]],
  phrases:[["Matur suwun","Merci (javanais de l'Est)"],["Sakalangkong","Merci (madurais)"],["Rek!","Hé ! (interjection typique de Surabaya)"]],
  places:[["Bromo","Départ vers 3 h du matin pour le lever du soleil à Penanjakan ; il fait froid, prends une polaire."],["Ijen","Les flammes bleues ne se voient que de nuit, avec un guide et un masque à gaz."],["Surabaya","La maison de Sampoerna et le vieux quartier arabe autour de la mosquée Ampel."]]}
};
