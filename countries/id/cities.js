/* Fiches ville (Jelajah) : repères pratiques. Les lieux, plats et adresses viennent du catalogue et de spots.js.
   k = province ; w = photo (article Wikipédia) ; near = fiches du catalogue hors province mais à faire depuis la ville ;
   days = durée conseillée ; air = aéroport. Vérifié 12/2026 : revérifier transports et aéroports une fois par an. */
window.CITIES=[
 {id:"jakarta",n:"Jakarta",k:"ID-JK",w:"Jakarta",fr:"La capitale, mégapole du quotidien indonésien",en:"The capital, a megacity of everyday Indonesia",days:"2 j",daysE:"2 d",air:"CGK",airN:"Soekarno-Hatta",season:"Avr.-oct.",seasonE:"Apr.-Oct.",near:["Kota Tua"],
  get:"Train de l'aéroport (Railink) vers le centre, ou taxi Bluebird au comptoir officiel.",getE:"Airport train (Railink) to the centre, or a Bluebird taxi from the official desk.",
  move:"MRT, TransJakarta et applis Grab ou Gojek : évite les heures de pointe, les bouchons sont légendaires.",moveE:"MRT, TransJakarta and the Grab or Gojek apps: avoid rush hour, the traffic jams are legendary."},
 {id:"yogyakarta",n:"Yogyakarta",k:"ID-YO",w:"Yogyakarta",fr:"Capitale culturelle de Java",en:"Java's cultural capital",days:"3 j",daysE:"3 d",air:"YIA",airN:"Yogyakarta International",season:"Avr.-oct.",seasonE:"Apr.-Oct.",near:["Borobudur","Prambanan","Mont Merapi","Plateau de Dieng"],
  get:"L'aéroport YIA est à environ 1 h du centre : prends le train de l'aéroport. Depuis Jakarta, le train arrive à la gare Tugu.",getE:"YIA airport is about 1 h from the centre: take the airport train. From Jakarta, trains arrive at Tugu station.",
  move:"Centre compact : à pied, en becak ou avec Grab et Gojek. Pour Borobudur et Prambanan, un chauffeur à la journée.",moveE:"Compact centre: on foot, by becak or with Grab and Gojek. For Borobudur and Prambanan, hire a driver for the day."},
 {id:"bandung",n:"Bandung",k:"ID-JB",w:"Bandung",fr:"Ville fraîche et créative, entre volcans et thé",en:"A cool, creative city among volcanoes and tea",days:"2 j",daysE:"2 d",air:"—",airN:"Accès en train",season:"Avr.-oct.",seasonE:"Apr.-Oct.",near:[],
  get:"Depuis Jakarta, le train à grande vitesse Whoosh met environ 45 min ; le train classique, plus lent, traverse de beaux paysages.",getE:"From Jakarta, the Whoosh high-speed train takes about 45 min; the slower classic train crosses lovely scenery.",
  move:"Grab et Gojek en ville ; un chauffeur pour le Kawah Putih et les plantations de thé.",moveE:"Grab and Gojek in town; a driver for Kawah Putih and the tea estates."},
 {id:"ubud",n:"Ubud",k:"ID-BA",w:"Ubud",fr:"Le cœur culturel de Bali",en:"Bali's cultural heart",days:"3 j",daysE:"3 d",air:"DPS",airN:"Denpasar (Ngurah Rai)",season:"Avr.-oct.",seasonE:"Apr.-Oct.",near:[],
  get:"Environ 1 h 30 de route depuis l'aéroport de Denpasar, selon la circulation. Pense à la taxe touristique de Bali.",getE:"About 1 h 30 by road from Denpasar airport, depending on traffic. Remember Bali's tourist levy.",
  move:"Peu de transports publics : marche, chauffeur ou scooter (permis international obligatoire).",moveE:"Little public transport: walk, hire a driver or a scooter (international permit required)."},
 {id:"surabaya",n:"Surabaya",k:"ID-JI",w:"Surabaya",fr:"Grand port et porte du Bromo et de l'Ijen",en:"Big port and gateway to Bromo and Ijen",days:"1-2 j",daysE:"1-2 d",air:"SUB",airN:"Juanda",season:"Avr.-oct.",seasonE:"Apr.-Oct.",near:[],
  get:"Aéroport Juanda, ou train depuis Yogyakarta et Jakarta.",getE:"Juanda airport, or the train from Yogyakarta and Jakarta.",
  move:"Grab et Gojek en ville ; pour le Bromo et l'Ijen, une excursion organisée ou un chauffeur.",moveE:"Grab and Gojek in town; for Bromo and Ijen, a tour or a driver."},
 {id:"medan",n:"Medan",k:"ID-SU",w:"Medan",fr:"Carrefour des cultures et porte du lac Toba",en:"A crossroads of cultures and gateway to Lake Toba",days:"1-2 j",daysE:"1-2 d",air:"KNO",airN:"Kualanamu",season:"Pluie possible toute l'année",seasonE:"Rain possible all year",near:[],
  get:"Train de l'aéroport (Railink) jusqu'au centre.",getE:"Airport train (Railink) to the centre.",
  move:"Grab et Gojek en ville. Pour le lac Toba, compte une demi-journée de route.",moveE:"Grab and Gojek in town. For Lake Toba, allow half a day by road."},
 {id:"makassar",n:"Makassar",k:"ID-SN",w:"Makassar",fr:"Grand port de l'Est et porte du pays toraja",en:"Eastern port city and gateway to Toraja country",days:"1-2 j",daysE:"1-2 d",air:"UPG",airN:"Sultan Hasanuddin",season:"Mai-oct.",seasonE:"May-Oct.",near:["Tana Toraja"],
  get:"Aéroport Sultan Hasanuddin, au nord de la ville.",getE:"Sultan Hasanuddin airport, north of the city.",
  move:"Grab et Gojek en ville. Le pays toraja se rejoint en bus de nuit ou en vol intérieur.",moveE:"Grab and Gojek in town. Toraja country is reached by night bus or a domestic flight."}
];
