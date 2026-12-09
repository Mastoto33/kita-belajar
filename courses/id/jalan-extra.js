/* Jalan Bahasa · questions de compréhension (comp) et notes allégées (5 au plus, le reste dans more).
   Chargé après les fichiers des semaines. Contenu original. */
(function(){
const X={
1:{m:[2,6],c:[
 ["Où se passe la scène ?",["À l'aéroport de Jakarta","Dans un hôtel","Dans un taxi"],0,"Lucas passe le contrôle des passeports."],
 ["D'où vient Lucas ?",["De Lyon, en France","De Paris","Des Pays-Bas"],0,"« Saya dari Prancis, dari Lyon. »"],
 ["Que demande l'agente à la ligne 3 ?",["Son passeport","Son billet","Son adresse"],0,"Paspor, Pak?"]]},
2:{m:[2,6],c:[
 ["Comment va Lucas ?",["Bien, mais fatigué","Très mal","Il est malade"],0,"« Baik juga, tapi capek. » capek = fatigué."],
 ["Qui est Rina ?",["Une amie de Dewi","La sœur de Dewi","La chauffeuse"],0,"« ini Rina, teman saya »."],
 ["Que répond Lucas au compliment sur son indonésien ?",["Qu'il en parle juste un peu","Qu'il est bilingue","Qu'il ne comprend rien"],0,"« sedikit-sedikit saja » : la modestie est attendue."]]},
3:{m:[1,5],c:[
 ["Qu'est-ce que Monas ?",["Le Monument national","Un centre commercial","Une mosquée"],0,"« Monas, Monumen Nasional »."],
 ["Que donne Dewi à Lucas ?",["De l'eau minérale","Un café","Un plan de la ville"],0,"« Ini air mineral, untuk kamu. »"],
 ["Selon Dewi, Jakarta est…",["toujours embouteillée","toujours calme","rarement chaude"],0,"« Ya, selalu! » macet = embouteillé."]]},
4:{m:[3],c:[
 ["Comment Lucas trouve-t-il la chambre ?",["Propre mais petite","Grande et chère","Sale mais grande"],0,"« bersih, tapi kecil »."],
 ["Où est la salle de bain ?",["Là-bas, à l'arrière","Dans la chambre","À l'étage"],0,"« Di sana, di belakang. »"],
 ["Y a-t-il de l'eau chaude ?",["Non","Oui","Seulement le soir"],0,"« Tidak ada. » Ce n'est pas Paris !"]]},
5:{m:[4],c:[
 ["Combien coûte une bouteille d'eau ?",["4 000 roupies","8 000 roupies","10 000 roupies"],0,"« Satu botol empat ribu. »"],
 ["Qu'achète Lucas en plus de l'eau ?",["Un régime de bananes","Du riz","Des cigarettes"],0,"« satu sisir » = un régime."],
 ["Combien le vendeur lui rend-il ?",["2 000 roupies","8 000 roupies","Rien"],0,"20 000 − 18 000 = dua ribu."]]},
6:{m:[3,4],c:[
 ["Pak Joko pense d'abord que Lucas est…",["Néerlandais","Français","Australien"],0,"« Mas orang Belanda? »"],
 ["Où habite Lucas en France ?",["À Lyon","À Paris","À Marseille"],0,"« Saya tinggal di Lyon. »"],
 ["Pourquoi Lucas n'est-il pas « un bule ordinaire » ?",["Il aime la cuisine indonésienne","Il habite à Jakarta depuis longtemps","Il parle javanais"],0,"Nasi goreng, sate, rendang…"]]},
7:{m:[5],c:[
 ["Qui appelle Lucas ?",["Dewi","Bu Sari","Pak Joko"],0,"Après sa première semaine."],
 ["Que dit Lucas de sa chambre ?",["Petite mais propre","Grande et chaude","Chère"],0,"« kecil, tapi bersih »."],
 ["Que reproche Lucas à Jakarta ?",["Les embouteillages","La cuisine","Le bruit des voisins"],0,"« selalu macet »."]]},
8:{m:[1,6],c:[
 ["À quel étage habite Raka ?",["Au deuxième","Au rez-de-chaussée","Au troisième"],0,"« di lantai dua »."],
 ["Pourquoi Bu Sari ne mange-t-elle pas ?",["Elle a déjà mangé","Elle n'a pas faim","Elle jeûne"],0,"« Saya sudah. »"],
 ["Où Raka veut-il aller ce soir ?",["À Kota Tua","À Monas","Au cinéma"],0,"« nanti malam kami mau ke Kota Tua »."],
 ["Pourquoi Raka dit-il finalement « kita » ?",["Lucas et Dewi viennent avec eux","Il parle à Bu Sari","Il parle de lui seul"],0,"kita inclut l'interlocuteur."]]},
9:{m:[1,6],c:[
 ["Qui est Pak Hadi ?",["Le mari de Bu Sari","Son fils aîné","Son voisin"],0,"« suami saya »."],
 ["Où vit Dimas, l'aîné ?",["À Surabaya","À Jakarta","À Bandung"],0,"« tinggal di Surabaya »."],
 ["Que fait Ayu ?",["Elle étudie à l'université","Elle travaille dans un bureau","Elle est au lycée"],0,"« masih kuliah »."],
 ["Pourquoi Lucas proteste-t-il à la fin ?",["Sa sœur est encore au lycée","Raka a insulté sa sœur","Il n'a pas de sœur"],0,"« Dia masih SMA! »"]]},
10:{m:[5],c:[
 ["Que fait Lucas comme travail ?",["Technicien, depuis chez lui","Programmeur dans une startup","Guide touristique"],0,"Il télétravaille pour une entreprise française."],
 ["Combien de temps met Raka pour aller au bureau quand ça bouchonne ?",["Deux heures","Une heure","Trente minutes"],0,"« kalau macet dua jam »."],
 ["Que fait Dewi maintenant ?",["Elle est guide touristique","Elle est encore étudiante","Elle est programmeuse"],0,"« pemandu wisata »."]]},
11:{m:[5],c:[
 ["Combien coûte la chambre par mois ?",["1 750 000 roupies","1 800 000 roupies","750 000 roupies"],0,"« Satu juta tujuh ratus lima puluh ribu »."],
 ["Qu'est-ce qui est compris dans le loyer ?",["L'électricité, l'eau et le wifi","L'électricité seulement","Rien"],0,"« listrik dan air. Wifi juga »."],
 ["Pourquoi Bu Sari demande-t-elle l'âge de Lucas ?",["Elle pense à sa fille Ayu","Pour le contrat","Par politesse administrative"],0,"« Ayu dua puluh tiga tahun… »"]]},
12:{m:[5],c:[
 ["Que veut acheter Lucas ?",["Une carte SIM avec 20 Go","Un téléphone","Un chargeur"],0,"« Dua puluh giga »."],
 ["Pourquoi ne peut-il pas l'acheter tout de suite ?",["Son passeport est resté au kos","Il n'a pas d'argent","Le magasin ferme"],0,"Il faut le passeport original."],
 ["Que propose Lucas à la place ?",["Une photo de son passeport","Sa carte bancaire","Le passeport de Dewi"],0,"« Ada foto paspor di HP saya. » Refusé."]]},
13:{m:[1],c:[
 ["Qui sont Ratna et Bayu ?",["Des collègues de bureau de Dewi","Des cousins de Dewi","Des voisins de Lucas"],0,"« teman-teman aku dari kantor »."],
 ["Que commande Lucas ?",["Un café glacé au lait","Un thé chaud","Un jus d'avocat"],0,"Es kopi susu."],
 ["Pourquoi Ratna dit-il que Lucas est « comme un Jakartanais » ?",["Il commande avec peu de sucre, comme un habitué","Il parle en gaul","Il arrive en retard"],0,"« Sedikit saja » : il sait commander."]]},
14:{m:[4],c:[
 ["À qui écrit Lucas ?",["À sa petite sœur Chloé","À sa mère","À Dewi"],0,"Pour s'entraîner en indonésien."],
 ["Combien coûte son kos ?",["Deux millions par mois","Un million par mois","Deux millions par an"],0,"« dua juta sebulan » (arrondi !)."],
 ["Que fait-il souvent avec Raka ?",["Boire un café","Faire du sport","Cuisiner"],0,"ngopi = boire un café."]]},
15:{m:[2],c:[
 ["Combien de portions commandent-ils ?",["Deux","Une","Trois"],0,"« dua porsi »."],
 ["Dewi veut son nasi goreng…",["très épicé, avec un œuf","pas épicé","sans œuf"],0,"« pedas sekali… pakai telur »."],
 ["Mereka makan di mana?",["Di sini, di warung","Di rumah","Di kantor"],0,"« Makan di sini, Pak. » Pas à emporter."]]},
16:{m:[4],c:[
 ["Combien de poissons achète Bu Sari ?",["Cinq","Quatre","Huit"],0,"« Lima ekor »."],
 ["Qu'est-ce qui surprend Lucas ?",["Les œufs se vendent au kilo","Le poisson est vivant","Le marché ouvre à 6 h"],0,"« Telur dijual per kilo? »"],
 ["Setengah kilo telur, kira-kira berapa butir?",["Delapan","Lima","Dua belas"],0,"« Kira-kira delapan butir »."]]},
17:{m:[0],c:[
 ["Que cherche Lucas ?",["Une chemise batik bleue","Un sarong rouge","Un sac"],0,"Kemeja batik, yang biru."],
 ["Quel est le premier prix annoncé ?",["250 000 roupies","200 000 roupies","170 000 roupies"],0,"Dua ratus lima puluh ribu."],
 ["Comment Dewi obtient-elle le meilleur prix ?",["En en prenant deux","En partant","En payant en euros"],0,"« Seratus lima puluh, kami ambil dua. »"],
 ["Harga terakhirnya berapa per kemeja?",["Seratus lima puluh ribu","Seratus dua puluh ribu","Seratus tujuh puluh ribu"],0,"La vendeuse accepte : « Ya sudah, boleh. »"]]},
18:{m:[1],c:[
 ["Lucas a-t-il déjà mangé ?",["Non, il a très faim","Oui, il n'a plus faim","Il ne dit pas"],0,"« Belum. Aku lapar banget. »"],
 ["Que veut dire « gue » ?",["aku, moi","kamu, toi","dia, il"],0,"Gue = aku ; lo = kamu."],
 ["Pourquoi le saté n'est-il pas trop épicé ?",["Le sambal est servi à part","Raka l'a demandé sans piment","C'est du saté sucré"],0,"« Sambalnya terpisah. »"]]},
19:{m:[3],c:[
 ["Quel goût a le sayur asem selon Lucas ?",["Acide mais frais","Trop salé","Sucré"],0,"« asam, tapi segar »."],
 ["Pourquoi Lucas refuse-t-il d'abord d'en reprendre ?",["Il est rassasié","Il n'aime pas","C'est trop épicé"],0,"« Saya sudah kenyang. »"],
 ["Lucas makan berapa piring akhirnya?",["Sedikit lebih dari satu piring","Satu piring saja","Tiga piring"],0,"Il cède : « sedikit lagi »."]]},
20:{m:[5],c:[
 ["Où sont le savon et le shampoing ?",["Au rayon numéro 3","Près de la caisse","Il n'y en a pas"],0,"« di rak nomor tiga »."],
 ["Pourquoi Lucas refuse-t-il le sac plastique ?",["Il a apporté son sac","Il est payant","Il n'a pas beaucoup d'achats"],0,"« saya bawa tas »."],
 ["Lucas bayar pakai apa?",["QRIS","Tunai","Kartu kredit"],0,"« QRIS saja »."]]},
21:{m:[4],c:[
 ["Que veut cuisiner Lucas ?",["Une omelette française","Un nasi goreng","Une soupe"],0,"Omelet Prancis."],
 ["De combien d'œufs a-t-il besoin ?",["Dix","Huit","Cinq"],0,"« sepuluh butir telur »."],
 ["Pourquoi Dewi trouve-t-elle Lucas gentil ?",["Il prévoit un plat épicé pour elle","Il paie le restaurant","Il l'invite à Lyon"],0,"« ada yang pedas untuk kamu »."]]},
22:{m:[3],c:[
 ["Où vont Dewi et Lucas ?",["À Bandung, en train rapide","À Bogor, en bus","À Yogyakarta, en avion"],0,"Kereta cepat ke Bandung."],
 ["« Setengah delapan », c'est…",["7 h 30","8 h 30","8 h 15"],0,"La demie AVANT huit heures."],
 ["Combien dure le trajet ?",["Quarante minutes","Quatre heures","Une heure et demie"],0,"« cuma empat puluh menit »."]]},
23:{m:[3],c:[
 ["Pourquoi Dewi va-t-elle à Bandung ?",["C'est l'anniversaire de sa mère","Pour le travail","Pour un mariage"],0,"« ibuku ulang tahun »."],
 ["Quelle est la date ?",["Le samedi 14 décembre","Le vendredi 4 décembre","Le dimanche 14 novembre"],0,"Tanggal empat belas Desember."],
 ["Kenapa Lucas tidak bisa berangkat hari Jumat sore?",["Dia kerja sampai jam lima","Dia sakit","Keretanya penuh"],0,"Ils prendront le train du soir."]]},
24:{m:[4],c:[
 ["Que cherche Lucas ?",["Son portefeuille","Son billet","Son téléphone"],0,"« mencari dompet saya »."],
 ["Où était le portefeuille ?",["Sur la table","Dans son sac","Sous le lit"],0,"« di atas meja »."],
 ["Qu'est-ce que Lucas avait oublié ?",["Un cadeau pour la mère de Dewi","Son passeport","De payer le loyer"],0,"Bu Sari a déjà emballé un kue lapis."]]},
25:{m:[5],c:[
 ["Pourquoi Lucas s'excuse-t-il ?",["Il est en retard","Il a perdu les billets","Il s'est trompé de gare"],0,"« Maaf, aku terlambat! »"],
 ["Quelles sont leurs places ?",["Voiture 5, sièges 7A et 7B","Voiture 7, sièges 5A et 5B","Voiture 3, sièges 8A et 8B"],0,"Gerbong lima, kursi 7A dan 7B."],
 ["Jam berapa mereka tiba di Bandung?",["Jam tujuh lewat empat puluh","Jam delapan kurang seperempat","Jam tujuh tepat"],0,"Selon le contrôleur."]]},
26:{m:[3],c:[
 ["Comment Dewi s'annonce-t-elle en arrivant ?",["« Punten ! »","« Permisi ! »","« Assalamualaikum ! »"],0,"Formule sundanaise."],
 ["Que veut dire « kok repot-repot » ?",["Il ne fallait pas vous donner cette peine","C'est trop lourd","C'est trop cher"],0,"Réponse polie à un cadeau."],
 ["Pourquoi la mère de Dewi est-elle surprise à la fin ?",["Lucas dit merci en sundanais","Lucas parle javanais","Lucas connaît sa date d'anniversaire"],0,"« Hatur nuhun » = merci en sundanais."]]},
27:{m:[3],c:[
 ["Quel temps fait-il le matin ?",["Le ciel est couvert","Il fait beau","Il pleut fort"],0,"« Mendung » = nuageux, couvert."],
 ["S'il pleut, où iront-ils ?",["Au musée Asie-Afrique","À Lembang quand même","Au cinéma"],0,"« ke museum Asia Afrika saja »."],
 ["Jaket siapa yang Lucas pakai?",["Jaket ayah Dewi","Jaket Dewi","Jaket Lucas sendiri"],0,"« pakai jaket ayahku »."]]},
28:{m:[3],c:[
 ["Où est Lucas quand il écrit ?",["Dans le train du retour","À Lembang","Chez la mère de Dewi"],0,"« Sekarang aku sedang di kereta. »"],
 ["Quel temps faisait-il dans la journée ?",["Couvert le matin, beau à midi","Pluie toute la journée","Beau le matin, pluie à midi"],0,"« Tadi pagi mendung, tapi siangnya cerah. »"],
 ["À quelle heure arrivent-ils ?",["7 h 45","8 h 15","8 h 45"],0,"jam delapan kurang seperempat."]]},
29:{m:[1,4],c:[
 ["Combien de temps à pied jusqu'à Prawirotaman ?",["Environ trente minutes","Cinq minutes","Plus d'une heure"],0,"« kira-kira tiga puluh menit »."],
 ["Que faut-il faire au feu rouge ?",["Tourner à gauche","Tourner à droite","Continuer tout droit"],0,"« Di lampu merah, belok kiri. »"],
 ["Prawirotaman ada di mana?",["Di belakang masjid","Di depan stasiun","Di sebelah kiri masjid"],0,"Le repère : la mosquée, à droite."]]},
30:{m:[0,5],c:[
 ["Pour combien de jours Lucas loue-t-il le scooter ?",["Trois jours","Une semaine","Une journée"],0,"« untuk tiga hari »."],
 ["Combien coûte la location par jour ?",["70 000 roupies","700 000 roupies","17 000 roupies"],0,"Tujuh puluh ribu sehari."],
 ["Apa yang tidak boleh Lucas lakukan?",["Ngebut","Pakai helm","Isi bensin"],0,"« Jangan ngebut! » = ne roule pas vite."]]},
31:{m:[],c:[
 ["Que vend le monsieur ?",["Des bakpia","Des cartes postales","Des batiks"],0,"« berjualan bakpia »."],
 ["Qu'est-ce que le lesehan ?",["Manger assis sur une natte","Un marché de nuit","Une danse javanaise"],0,"« makan sambil duduk di tikar »."],
 ["Kenapa Lucas khawatir di akhir?",["Dia harus berbicara bahasa Jawa","Dia tidak punya uang","Warungnya tutup"],0,"Il apprend à peine l'indonésien !"]]},
32:{m:[4],c:[
 ["Quelles sont les deux interdictions lues par Lucas ?",["Fumer et porter un short","Manger et photographier","Parler fort et courir"],0,"Dilarang merokok, dilarang memakai celana pendek."],
 ["Avec quoi faut-il montrer quelque chose ?",["Le pouce","L'index","Le menton"],0,"« Pakai jempol. »"],
 ["Boleh memotret di Kraton?",["Boleh, tapi tanpa flash","Tidak boleh sama sekali","Boleh, dengan flash"],0,"« tolong jangan pakai flash »."]]},
33:{m:[3],c:[
 ["Qu'a de particulier le pendopo ?",["Il n'a pas de murs","Il est à l'étage","Il est tout petit"],0,"Pour laisser entrer le vent."],
 ["Où est la salle de bain ?",["Dehors, à côté de la cuisine","Dans la chambre","Au centre de la cour"],0,"« Di luar, di samping dapur. »"],
 ["Apa yang ada di antara pohon mangga dan pagar?",["Kolam ikan","Dapur","Kamar tidur"],0,"Un bassin à poissons."]]},
34:{m:[5],c:[
 ["À quelle heure se lève le soleil ?",["5 h","3 h","6 h 30"],0,"« jam lima pagi »."],
 ["Pourquoi faut-il réserver ?",["Le nombre de visiteurs est limité","C'est moins cher en ligne","Le guide l'exige"],0,"« jumlah pengunjung dibatasi »."],
 ["Setelah candi, mereka akan…",["sarapan di desa, lalu kembali ke Jogja","tidur di hotel","naik ke bukit lagi"],0,"Le plan parfait de Dewi."]]},
35:{m:[3],c:[
 ["À qui écrit Lucas ?",["À Bu Sari","À Dewi","À sa sœur"],0,"Une carte postale."],
 ["Que fait-il un peu chaque jour ?",["Il apprend le javanais","Il fait du yoga","Il cuisine"],0,"« belajar bahasa Jawa sedikit »."],
 ["Lucas pulang ke Jakarta naik apa?",["Kereta","Pesawat","Bus"],0,"« Hari Senin… naik kereta »."]]},
36:{m:[3,5],c:[
 ["Avec quoi dessine-t-on le batik tulis ?",["Avec de la cire chaude","Avec de la peinture","Avec un feutre"],0,"malam = cire à batik."],
 ["Que se passe-t-il quand Lucas utilise le canting ?",["La cire coule","Le tissu brûle","Le canting se casse"],0,"« lilinnya menetes »."],
 ["Pourquoi le batik tulis est-il cher ?",["Il est fait à la main, donc imparfait","Il est fait en soie","Il vient du palais"],0,"Les imperfections prouvent le travail manuel."],
 ["Lucas harus membeli batiknya?",["Tidak, dia boleh membawanya pulang","Ya, harganya mahal","Ya, setengah harga"],0,"« Tidak usah membeli. »"]]},
37:{m:[5],c:[
 ["Pour qui Lucas cherche-t-il un cadeau ?",["Pour Bu Sari","Pour Dewi","Pour sa sœur"],0,"Elle aime cuisiner."],
 ["Pourquoi Lucas n'entend-il pas Dewi ?",["Le marché est très bruyant","La batterie est faible","Il est au deuxième étage"],0,"« Di sini ramai sekali! »"],
 ["Lucas membeli berapa botol jamu?",["Dua","Satu","Tiga"],0,"Une pour lui, une pour Bu Sari."],
 ["Dewi menjemput Lucas jam berapa?",["Jam empat","Jam dua","Jam lima"],0,"« jam empat di pintu depan »."]]},
38:{m:[4],c:[
 ["Qu'enseigne Bu Ratih ?",["Le javanais pour débutants","L'indonésien","Le batik"],0,"« bahasa Jawa untuk pemula »."],
 ["Qu'est-ce que Lucas n'a pas compris ?",["S'il faut dessiner ou écrire","Le nom de la prof","L'heure du cours"],0,"« Kita menggambar atau menulis? »"],
 ["Qu'apprend Lucas sur « Mas » et « Mbak » ?",["Ils viennent du javanais","Ils viennent du sundanais","Ce sont des mots néerlandais"],0,"berasal dari bahasa Jawa."],
 ["Kenapa Lucas mau pulang lebih awal?",["Dia menginap di Kotagede","Dia sakit","Dia tidak suka teh"],0,"C'est loin."]]},
39:{m:[3,5],c:[
 ["À quelle heure se lève Pak Harjo ?",["4 h 30","5 h 30","7 h"],0,"jam setengah lima."],
 ["Combien de fois par semaine va-t-il au marché ?",["Deux fois","Tous les jours","Une fois"],0,"Le mardi et le vendredi."],
 ["Hari Minggu, Pak Harjo kadang-kadang…",["bersepeda ke sawah dengan cucunya","pergi ke pasar","mengajar di sekolah"],0,"kadang-kadang = parfois."]]},
40:{m:[4],c:[
 ["Combien de nuits sont-ils restés chez Pak Harjo ?",["Trois","Deux","Cinq"],0,"« tiga malam »."],
 ["Pourquoi Lucas écrit-il « makan » et pas « memakan » ?",["Makan et minum se passent de me-","C'est une faute","C'est du gaul"],0,"Dewi confirme : « kamu benar »."],
 ["Ulasan Lucas memberi berapa bintang?",["Lima","Empat","Tiga"],0,"Lima bintang."]]},
41:{m:[3],c:[
 ["Que fait Lucas quand Raka écrit ?",["Il rédige un rapport pour le travail","Il regarde le foot","Il dort"],0,"« Lagi nulis laporan »."],
 ["Qui a réservé le billet de train ?",["Dewi","Raka","Lucas"],0,"« Dewi yang ngambil »."],
 ["Siapa yang akan bayar kopi hari Senin?",["Raka","Lucas","Bu Sari"],0,"« Gue yang traktir! »"]]},
42:{m:[5],c:[
 ["Où est Lucas ?",["Dans le train de nuit","À Kotagede","Au kos"],0,"Il relit son carnet."],
 ["Qu'est-ce qui le réveille chaque matin ?",["Le coq","L'appel à la prière","Son réveil"],0,"ayam jago membangunkan aku."],
 ["Apa yang Lucas tunggu-tunggu?",["Ngopi sama Raka","Makan sayur asem","Pergi ke Bali"],0,"« nggak sabar » = avoir hâte."]]},
43:{m:[4,5],c:[
 ["Qui est Pak Agus ?",["Le loueur de jeeps de Bromo","Le patron de Dewi","Un hôtelier"],0,"Dewi réserve une jeep."],
 ["À quelle heure le chauffeur viendra-t-il ?",["3 h du matin","5 h du matin","3 h de l'après-midi"],0,"« jam tiga pagi »."],
 ["Harga jip sudah termasuk apa?",["Bensin","Makan pagi","Tiket masuk"],0,"Un million deux cent mille, essence comprise."]]},
44:{m:[5],c:[
 ["Combien d'euros change Lucas ?",["200","100","350"],0,"Dua ratus euro."],
 ["Quel est le taux du jour ?",["17 500 roupies pour un euro","15 000 roupies","3 500 000 roupies"],0,"tujuh belas ribu lima ratus."],
 ["Sopir menunggu sampai jam berapa?",["Jam tiga","Jam dua","Jam empat"],0,"Il faut se dépêcher."]]},
45:{m:[3],c:[
 ["Pourquoi faut-il une veste épaisse ?",["Il fait très froid dehors","Il va pleuvoir","Pour la photo"],0,"« Di luar dingin sekali. »"],
 ["Que loue Raka ?",["Une veste noire et une lampe torche","Un appareil photo","Une jeep"],0,"jaket hitam + senter."],
 ["Kenapa Lucas harus menyimpan baterai di saku?",["Dingin membuat baterai cepat habis","Supaya tidak hilang","Karena tasnya kecil"],0,"Le froid vide les batteries."]]},
46:{m:[5,6],c:[
 ["Quel volcan fume ?",["Le Bromo","Le Semeru","Le Merapi"],0,"gunung yang berasap."],
 ["Quel est le plus haut sommet de Java ?",["Le Semeru","Le Bromo","Le Mont Blanc"],0,"3 676 m."],
 ["Menurut Lucas, pemandangannya…",["lebih indah daripada di Instagram","sama indahnya dengan di Instagram","kurang indah"],0,"Et Dewi le trouve charmeur."]]},
47:{m:[4,5],c:[
 ["Que portent les mineurs ?",["Du soufre, plus de 70 kg","Des touristes","De l'eau"],0,"penambang belerang."],
 ["Qu'est-ce que le phénomène au fond du cratère ?",["Une flamme bleue","De la lave rouge","Une cascade"],0,"api biru."],
 ["Kenapa mereka harus pakai masker?",["Asap belerangnya berbahaya","Udaranya dingin","Ada banyak debu"],0,"La fumée de soufre est dangereuse."]]},
48:{m:[2],c:[
 ["Comment se sent Lucas ?",["Très fatigué mais satisfait","Malade et déçu","En pleine forme"],0,"« Capek sekali, tapi… puas »."],
 ["Qu'est-ce qui a failli faire vomir Lucas ?",["L'odeur du soufre","La route en jeep","Le petit déjeuner"],0,"« bau belerangnya »."],
 ["Raka paling suka apa?",["Lautan pasir di Bromo","Api biru di Ijen","Sarapan di Banyuwangi"],0,"« seperti di planet lain »."],
 ["Que rêve de faire Lucas un jour ?",["Travailler comme Dewi","Vivre à Banyuwangi","Gravir le Semeru"],0,"Devenir guide, comme elle."]]},
49:{m:[4],c:[
 ["Pour qui Dewi écrit-elle ce texte ?",["Pour son agence","Pour Lucas","Pour Instagram"],0,"Un compte rendu de voyage."],
 ["Combien de clients Dewi a-t-elle guidés ?",["Deux","Trois","Un"],0,"dua tamu : Lucas et Raka."],
 ["Apa catatan Dewi tentang Lucas?",["Dia terlalu sering foto-foto","Dia selalu terlambat","Dia tidak suka belerang"],0,"Une petite pique affectueuse."]]},
50:{m:[4,6],c:[
 ["Pourquoi Lucas ne vient-il pas déjeuner ?",["Il ne se sent pas bien","Il dort encore","Il travaille"],0,"« kurang enak badan »."],
 ["Quels symptômes a-t-il ?",["Mal de tête, gorge, fièvre, toux, rhume","Mal au ventre seulement","Mal au dos et aux pieds"],0,"pusing, tenggorokan sakit, demam, batuk, pilek."],
 ["Menurut Raka, Lucas kena apa?",["Masuk angin","Radang tenggorokan","Sakit perut"],0,"Et il propose un kerokan."],
 ["Que décide Dewi ?",["Aller à la clinique","Faire un kerokan","Annuler le voyage"],0,"« kita ke klinik saja »."]]},
51:{m:[2,4,7],c:[
 ["Depuis quand Lucas est-il malade ?",["Depuis hier soir","Depuis une semaine","Depuis ce matin"],0,"« Sejak kemarin malam »."],
 ["Quel est le diagnostic ?",["Une angine","Une grippe","Une intoxication"],0,"radang tenggorokan."],
 ["Suhu Lucas berapa?",["38,5 derajat","37,5 derajat","39 derajat"],0,"tiga puluh delapan koma lima."],
 ["Que conseille le médecin ?",["Se reposer deux ou trois jours et boire beaucoup d'eau","Prendre l'avion jeudi","Manger épicé"],0,"Sebaiknya Anda istirahat."]]},
52:{m:[0,6],c:[
 ["Combien de fois par jour prendre l'antibiotique ?",["Trois fois, après le repas","Une fois, avant de dormir","Deux fois, avant le repas"],0,"tiga kali sehari, sesudah makan."],
 ["Quand prendre le médicament contre la fièvre ?",["Seulement en cas de fièvre","Chaque matin","Avec le sirop"],0,"kalau demam saja."],
 ["Sirup obat batuk diminum kapan?",["Sebelum tidur","Sesudah makan","Pagi-pagi"],0,"Une cuillère à soupe."],
 ["Que répond la pharmacienne à l'idée de Raka ?",["Le gingembre oui, mais l'antibiotique quand même","Le jamu remplace les médicaments","Le gingembre est interdit"],0,"tetap diminum."]]},
53:{m:[4],c:[
 ["Pourquoi Raka est-il trempé ?",["Il a été pris sous la pluie","Il est tombé dans une rivière","Il s'est douché habillé"],0,"kehujanan."],
 ["Pourquoi a-t-il raté son train ?",["Il s'est endormi au café","Il s'est perdu","Le train est parti en avance"],0,"ketiduran di warung kopi."],
 ["Apa yang terjadi di stasiun?",["Raka kecopetan","Raka ketemu Dewi","Raka membeli tiket baru"],0,"Il s'est fait voler son portefeuille."]]},
54:{m:[4],c:[
 ["Qu'est-ce que le rawon ?",["Un plat de Surabaya au bouillon noir","Une boisson sucrée","Un dessert"],0,"masakan khas Surabaya."],
 ["Pourquoi Lucas n'aime-t-il pas son thé glacé ?",["Il est trop sucré","Il est trop chaud","Il est trop fort"],0,"kemanisan."],
 ["Kenapa kemeja batik Lucas kebesaran?",["Lucas kurusan setelah sakit","Ukurannya salah","Kemejanya punya Raka"],0,"Il a maigri."]]},
55:{m:[3,5],c:[
 ["À qui Lucas écrit-il ?",["À Ibu Sinta, sa responsable","À Mbak Ratna","Au médecin"],0,"Un e-mail formel."],
 ["Pendant combien de jours n'a-t-il pas pu travailler ?",["Du lundi au mercredi","Toute la semaine","Une seule journée"],0,"dari hari Senin sampai hari Rabu."],
 ["Kenapa Dewi tidak suka « gara-gara »?",["Itu bahasa lisan","Itu kasar","Itu bahasa Jawa"],0,"Trop oral pour un mail."],
 ["Quelle conséquence pour la réunion de mardi ?",["Elle est reportée","Elle est annulée","Lucas y assiste en ligne"],0,"diundur."]]},
56:{m:[5],c:[
 ["Où sont-ils ?",["Sur le pont Suramadu","Sur un ferry","À l'aéroport"],0,"Ils traversent le détroit de Madura."],
 ["Que veut manger Lucas ?",["Du vrai saté de Madura","Du rawon","Des nouilles instantanées"],0,"sate Madura yang asli."],
 ["Apa yang akan mereka lihat nanti?",["Karapan sapi","Api biru","Matahari terbit"],0,"Les courses de taureaux."]]},
57:{m:[1,6],c:[
 ["Où se passe le cours de yoga ?",["Dans un pavillon face aux rizières","Sur la plage","Dans une salle de sport"],0,"Ubud, 7 h."],
 ["Quel est le problème de Lucas ?",["Il n'arrive pas à toucher ses pieds","Il a mal au dos","Il est en retard"],0,"« tidak bisa menyentuh kaki »."],
 ["Kenapa guru yoga menegur Lucas?",["Dia bicara di kelas","Dia tertidur","Dia tidak pakai matras"],0,"« Jangan bicara, ya. »"],
 ["Raka paling suka bagian apa?",["Berbaring dan beristirahat","Angkat tangan","Tarik napas"],0,"Le repos final."]]},
58:{m:[3,4],c:[
 ["Que prépare Bu Made ?",["Les offrandes canang sari","Le déjeuner","Une cérémonie de mariage"],0,"canang sari."],
 ["Quelles fleurs Lucas doit-il passer ?",["Les rouges, blanches et jaunes","Seulement les blanches","Les bleues"],0,"merah, putih, dan kuning."],
 ["Kenapa Pak Made perlu diantar ke pura?",["Mobilnya rusak","Dia sakit","Dia tidak tahu jalannya"],0,"« Mobil saya rusak. »"]]},
59:{m:[3,5],c:[
 ["Que veut faire Lucas demain matin ?",["Gravir le mont Batur","Faire du rafting","Aller au temple"],0,"mendaki Gunung Batur."],
 ["Pourquoi Pak Made l'accompagne-t-il ?",["Il ne faut pas y aller seul","Lucas ne connaît pas la route","Il veut faire des photos"],0,"« jangan sendirian »."],
 ["Di puncak, Lucas tidak boleh…",["mendekati kawah","mengikuti jalan setapak","menghubungi Pak Made"],0,"Le sol est chaud."]]},
60:{m:[3,4],c:[
 ["Quelle activité ont-ils faite ?",["Du rafting","De la plongée","Du vélo"],0,"arung jeram."],
 ["Qu'est-ce qui a déçu Raka ?",["Le déjeuner, le riz était froid","La rivière","Le guide"],0,"« Nasinya dingin. »"],
 ["Kenapa Lucas lelah?",["Perjalanan dua jam ke sana","Arung jeramnya terlalu lama","Dia kurang tidur"],0,"« sangat melelahkan »."]]},
61:{m:[2,4],c:[
 ["Que prête Pak Made à Lucas ?",["Un sarong et une écharpe","Un appareil photo","Des sandales"],0,"kamen dan selendang."],
 ["À quelle condition Lucas peut-il entrer ?",["Être respectueux et ne pas s'asseoir plus haut que le prêtre","Payer un billet","Venir le matin"],0,"asal sopan…"],
 ["Lucas minta izin kepada siapa untuk memotret?",["Kepala desa","Pendeta","Bu Made"],0,"L'homme en blanc."],
 ["Que lui demande le chef du village ?",["Pas de flash et ne pas gêner les fidèles","De ne prendre qu'une photo","De payer une donation"],0,"jangan pakai flash…"]]},
62:{m:[3,5],c:[
 ["Depuis quand Komang joue-t-il ?",["Depuis ses sept ans","Depuis un an","Depuis hier"],0,"« Sejak umur tujuh tahun »."],
 ["Komang latihan berapa kali seminggu?",["Tiga kali","Sekali","Setiap hari"],0,"tiga kali seminggu."],
 ["Quel est le score final ?",["21 à 8 pour Komang","21 à 8 pour Lucas","Match nul"],0,"Lucas « kalah telak »."]]},
63:{m:[5],c:[
 ["Où va Pak Made ?",["Au marché","Au temple","À Denpasar"],0,"Il laisse une liste."],
 ["Que doit nettoyer Lucas avant dix heures ?",["Le bassin à poissons","La cuisine","La voiture"],0,"kolam ikan."],
 ["Kenapa Lucas tidak boleh mendekati anjing tetangga?",["Anjingnya agak galak","Anjingnya sakit","Anjingnya kecil"],0,"galak = méchant."]]},
64:{m:[3,5],c:[
 ["Qui a fabriqué l'ogoh-ogoh ?",["Les jeunes du quartier","Un artiste de Denpasar","Pak Made"],0,"anak-anak muda banjar."],
 ["En quoi est faite sa structure ?",["En bambou, recouvert de papier","En bois massif","En plastique"],0,"dibuat dari bambu."],
 ["Ogoh-ogohnya diapakan?",["Diarak, lalu dibakar","Disimpan di pura","Dijual"],0,"Pour chasser les mauvais esprits."],
 ["Que se passe-t-il à Nyepi ?",["L'île se tait, l'aéroport ferme","On fait la fête toute la nuit","On va à la plage"],0,"Semua penerbangan dibatalkan."]]},
65:{m:[4,5],c:[
 ["Combien de nuits Lucas a-t-il réservées ?",["Deux","Trois","Une"],0,"« Dua malam, dekat pantai. »"],
 ["Où vont-ils trouver le matériel de snorkeling ?",["Ils le loueront sur place","Raka l'apporte","Ils l'achètent à Ubud"],0,"« bisa kita sewa di sana »."],
 ["Apa yang belum Lucas lakukan?",["Mengisi baterai kamera","Memesan homestay","Membawa kamera"],0,"« baterainya belum kuisi »."]]},
66:{m:[2,4],c:[
 ["Pourquoi sont-ils en retard ?",["Lucas s'est rendormi","Le bateau est parti tôt","Raka a perdu la clé"],0,"tertidur lagi."],
 ["Où Lucas croit-il avoir oublié son portefeuille ?",["Au warung, la veille au soir","Dans le bateau","À Ubud"],0,"tertinggal di warung."],
 ["Dompetnya ditemukan di mana?",["Di dapur warung","Di kamar Lucas","Di perahu"],0,"terbawa ke dapur."]]},
67:{m:[4,5],c:[
 ["Selon Lucas, quel est le plus beau paysage ?",["Les rizières de Jatiluwih","Les falaises de Nusa Penida","Le mont Batur"],0,"sawah Jatiluwih."],
 ["Que reproche Lucas à Nusa Penida ?",["Les pires routes","La foule","Le prix"],0,"jalannya terburuk."],
 ["Makanan yang paling sering Lucas makan?",["Nasi jinggo","Babi guling","Sate lilit"],0,"Le moins cher."]]},
68:{m:[4],c:[
 ["Qui se marie ?",["Wayan, le neveu de Pak Made","Komang","Le fils de Bu Sari"],0,"keponakan saya."],
 ["Quelle fête tombe le même jour ?",["Galungan","Nyepi","Le Nouvel An"],0,"Selamat Hari Raya Galungan."],
 ["Kapan Lucas kembali ke Jakarta?",["Minggu depan","Besok","Tahun depan"],0,"« minggu depan »."]]},
69:{m:[4],c:[
 ["Quel défaut a le roi ?",["Il est orgueilleux","Il est avare","Il est paresseux"],0,"sombong."],
 ["Que fait le roi pour combattre Indra ?",["Il empoisonne la rivière","Il brûle la forêt","Il s'enfuit"],0,"meracuni sungai."],
 ["Mata air itu sekarang menjadi apa?",["Pura Tirta Empul","Danau Batur","Pantai Amed"],0,"Un temple de purification."]]},
70:{m:[4,5],c:[
 ["Où est Lucas quand il écrit ?",["De retour à Jakarta","Encore à Ubud","À l'aéroport"],0,"« sudah tiba di Jakarta »."],
 ["Qu'est-ce que Lucas a oublié à Ubud ?",["Ses lunettes","Son portefeuille","Son appareil photo"],0,"kacamata."],
 ["Foto pernikahan Wayan dikirim lewat apa?",["Email","Pos","WhatsApp"],0,"« sudah saya kirim lewat email »."]]},
};
Object.keys(X).forEach(n=>{const L=LESSONS["J"+n];if(!L)return;const x=X[n];
  if(x.c)L.comp=x.c;
  if(x.m&&x.m.length){const out=new Set(x.m);L.more=(L.notes||[]).filter((_,i)=>out.has(i)).map(o=>({t:o.t,h:o.h,c:o.c}));L.notes=(L.notes||[]).filter((_,i)=>!out.has(i));}
});
})();
