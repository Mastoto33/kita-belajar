/* Good addresses in France: long-established places (source + month checked). k = region, chk = month of check.
   Written in English (fr = en). Report any closed place so it can be removed. */
(function(){const W=t=>"https://en.wikipedia.org/wiki/"+encodeURI(t.replace(/ /g,"_")),FW=t=>"https://fr.wikipedia.org/wiki/"+encodeURI(t.replace(/ /g,"_"));
const S=(n,type,where,en,wk,fr)=>({n,type,where,en,fr:en,src:"Wikipedia",u:fr?FW(wk):W(wk),chk:"12/2026"});
window.SPOTS=[
 {city:"Paris",k:"FR-IDF",items:[
  {n:"Restaurant Indonesia",type:"Restaurant",where:"12 rue de Vaugirard, 6th",en:"The Indonesian restaurant of the Latin Quarter, opened in 1982 as a cooperative by Indonesian political exiles. Rendang, gado-gado and a taste of home.",fr:"The Indonesian restaurant of the Latin Quarter, opened in 1982 as a cooperative by Indonesian political exiles. Rendang, gado-gado and a taste of home.",src:"Time Out Paris",u:"https://www.timeout.fr/paris/restaurants/indonesia",chk:"12/2026"},
  S("Café de Flore","Café","Saint-Germain-des-Prés, 6th","The legendary café of Sartre and Beauvoir. Expensive, but a hot chocolate on the terrace is a Paris moment.","Café de Flore"),
  S("Bouillon Chartier","Restaurant","Faubourg-Montmartre, 9th","A huge 1896 dining hall serving classic French dishes at low prices. No booking: queue, it moves fast.","Bouillon Chartier"),
  S("Marché d'Aligre","Market","Place d'Aligre, 12th","A lively, cheap market every morning except Monday, with a covered hall and a flea market.","Marché d'Aligre"),
  S("Shakespeare and Company","Bookshop","Facing Notre-Dame, 5th","The famous English-language bookshop by the Seine: perfect for bilingual books.","Shakespeare and Company (bookstore)"),
  S("Berthillon","Ice cream","Île Saint-Louis, 4th","Paris's most famous ice cream since 1954. Try a sorbet and walk along the island's quays.","Berthillon")]},
 {city:"Lyon",k:"FR-ARA",items:[
  S("Les Halles de Lyon Paul Bocuse","Covered market","Part-Dieu","The food lovers' market: cheese, charcuterie, oysters at the counter. Go late morning and eat on site.","Les Halles de Lyon-Paul Bocuse"),
  S("Brasserie Georges","Brasserie","Near Perrache station","One of Europe's biggest brasseries, open since 1836, under an Art Deco ceiling.","Brasserie Georges"),
  S("Musée des Confluences","Museum","Where the Rhône meets the Saône","Science and anthropology in a spectacular glass-and-steel building.","Musée des Confluences")]},
 {city:"Marseille",k:"FR-PAC",items:[
  S("MuCEM","Museum","J4 esplanade, Old Port","The museum of Mediterranean civilisations; the footbridge to Fort Saint-Jean and the roof terrace are free.","Museum of European and Mediterranean Civilisations"),
  S("Le Panier","Neighbourhood","Behind the Old Port","Marseille's oldest district: stairs, street art, small shops and the Vieille Charité.","Le Panier"),
  S("Four des Navettes","Bakery","Near the Abbey of Saint-Victor","Baking orange-blossom 'navette' biscuits since 1781, the oldest bakery in town.","Four des Navettes",1)]},
 {city:"Bordeaux",k:"FR-NAQ",items:[
  S("Marché des Capucins","Market","Capucins district","'The belly of Bordeaux': oysters and white wine at the bar on Sunday morning.","Marché des Capucins",1),
  S("La Cité du Vin","Museum","Bassins à flot","An interactive museum on wine cultures around the world, with a tasting at the top.","La Cité du Vin"),
  S("Miroir d'eau","Public space","Place de la Bourse","The world's largest reflecting pool: the 18th-century façades mirrored in 2 cm of water.","Miroir d'eau")]},
 {city:"Strasbourg",k:"FR-GES",items:[
  S("Maison Kammerzell","Restaurant","Place de la Cathédrale","A carved 15th-century house where you can eat choucroute facing the cathedral.","Maison Kammerzell"),
  S("Christkindelsmärik","Christmas market","Place Broglie and the old town","One of the oldest Christmas markets in Europe (1570): mulled wine, bredele biscuits. Late Nov. to Dec. 24.","Christkindelsmärik"),
  S("La Petite France","Neighbourhood","Grande Île","Half-timbered houses along the canals, the old tanners' district.","Petite France (Strasbourg)")]},
 {city:"Lille",k:"FR-HDF",items:[
  S("Méert","Pâtisserie","Rue Esquermoise","Since 1761, famous for its vanilla-filled waffles. The tea room is a jewel.","Méert"),
  S("Vieille Bourse","Market, monument","Grand-Place","A Flemish Renaissance courtyard full of second-hand booksellers and chess players.","Vieille Bourse (Lille)"),
  S("Braderie de Lille","Flea market","The whole city centre","Europe's largest flea market, the first weekend of September: mussels and fries everywhere.","Braderie de Lille")]}];
})();
window.SPOTXYC={"Paris":[2.3522,48.8566],"Lyon":[4.8357,45.764],"Marseille":[5.3698,43.2965],"Bordeaux":[-0.5792,44.8378],"Strasbourg":[7.7521,48.5734],"Lille":[3.0573,50.6292]};

/* Before you go: an Indonesian travelling to France. Written in English (French fields copied). */
window.TIPS=[
 {id:"visa",ic:"plane",ge:"Visa and entry",sube:"Schengen visa, 90 days",facts:[["90 d","max. in 180 d","90 d","max. in 180 d"],["€90","visa fee (adult)","€90","visa fee (adult)"],["15 d","min. before trip","15 d","min. before trip"]],items:[
  {te:"Apply for a Schengen short-stay visa",en:"Indonesian passport holders need a visa for France. Fill in the form on France-Visas, then book an appointment at the TLScontact centre (Jakarta, Surabaya, Denpasar). Apply between 6 months and 15 days before the trip; in spring and summer, apply early.",src:"France-Visas",u:"https://france-visas.gouv.fr/en/web/france-visas/indonesie"},
  {te:"Prepare the documents",en:"Passport valid 3 months after your return, bank statements, flight and hotel bookings (or an invitation letter), proof of employment or studies, and travel insurance covering at least €30,000 of medical costs.",src:"Service-Public.fr",u:"https://www.service-public.gouv.fr/particuliers/vosdroits/F16146?lang=en"},
  {te:"At the border: the new EES system",en:"Since October 2025, the EU Entry/Exit System records your fingerprints and photo at your first entry instead of stamping the passport. Allow extra time at the airport.",src:"European Commission",u:"https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/smart-borders/entry-exit-system_en"},
  {te:"Overseas France needs its own visa",en:"La Réunion, the Antilles, French Guiana and Mayotte are not in the Schengen area: your visa must be issued for them specifically.",src:"France-Visas",u:"https://france-visas.gouv.fr/en/faq"}]},
 {id:"money",ic:"cards",ge:"Money",sube:"Euro, cards",facts:[["EUR","euro","EUR","euro"],["Card","almost everywhere","Card","almost everywhere"],["Tip","optional","Tip","optional"]],items:[
  {te:"Cards work almost everywhere",en:"Contactless payment is accepted in shops, cafés and the metro. Bring a Visa or Mastercard with low foreign fees (or Wise/Revolut) and a little cash for markets.",src:"Wise",u:"https://wise.com/"},
  {te:"Service is included",en:"Restaurant prices already include service. Leaving a few euros for good service is nice, not required. Tap water ('une carafe d'eau') is free."
  ,src:"France.fr",u:"https://www.france.fr/en/"}]},
 {id:"move",ic:"target",ge:"Getting around",sube:"Train, metro",facts:[["TGV","300 km/h","TGV","300 km/h"],["Navigo","Paris pass","Navigo","Paris pass"]],items:[
  {te:"Book trains early on SNCF Connect",en:"High-speed TGV and cheap OUIGO trains link Paris to Lyon (2 h), Marseille (3 h) and Bordeaux (2 h). Prices rise close to the date.",src:"SNCF Connect",u:"https://www.sncf-connect.com/en-en/"},
  {te:"In Paris, use the metro and buses",en:"Buy tickets on the Bonjour RATP or IDF Mobilités app, or a weekly Navigo Découverte pass (bring a passport photo). Watch your phone and bag in the metro.",src:"RATP",u:"https://www.ratp.fr/en"}]},
 {id:"health",ic:"mend",ge:"Health and safety",sube:"Insurance, 112",facts:[["112","emergency","112","emergency"],["15","ambulance","15","ambulance"]],items:[
  {te:"Keep your insurance papers with you",en:"Medical care is excellent but expensive for visitors. Pharmacies (green cross) give good advice for small problems.",src:"Service-Public.fr",u:"https://www.service-public.gouv.fr/particuliers/vosdroits/F16146?lang=en"},
  {te:"Register with the Indonesian Embassy",en:"Indonesians abroad can report their stay through the Peduli WNI portal; the embassy is on rue Cortambert in Paris (16th).",src:"Wikipedia",u:"https://en.wikipedia.org/wiki/Embassy_of_Indonesia,_Paris"}]},
 {id:"onsite",ic:"phone",ge:"On the ground",sube:"Data, plugs, habits",facts:[["230 V","plugs C/E","230 V","C/E plugs"],["eSIM","or local SIM","eSIM","or local SIM"]],items:[
  {te:"Your plugs fit (almost)",en:"France uses 230 V and type C/E sockets. Most Indonesian round two-pin plugs fit; a chunky Schuko-only plug may need a small adapter.",src:"World Standards",u:"https://www.worldstandards.eu/electricity/plugs-and-sockets/"},
  {te:"Say 'Bonjour' first",en:"Always start with 'Bonjour' (or 'Bonsoir' in the evening) before asking anything in a shop: it is the key to a friendly answer. Shops often close on Sundays.",src:"France.fr",u:"https://www.france.fr/en/"}]}];
window.TIPS.forEach(g=>{g.g=g.ge;g.sub=g.sube;g.items.forEach(x=>{x.t=x.te;x.fr=x.en;x.chk="12/2026";});});
window.TIPLINKS={
 "visa:0":[["Apply on France-Visas","Apply on France-Visas","https://france-visas.gouv.fr/en/web/france-visas/indonesie","do"],["TLScontact Indonesia","TLScontact Indonesia","https://www.tlscontact.com/","do"]],
 "visa:2":[["About the EES","About the EES","https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/smart-borders/entry-exit-system_en","ex"]],
 "move:0":[["SNCF Connect","SNCF Connect","https://www.sncf-connect.com/en-en/","do"]],
 "move:1":[["RATP (Paris transport)","RATP (Paris transport)","https://www.ratp.fr/en","ex"]],
 "health:1":[["Peduli WNI","Peduli WNI","https://peduliwni.kemlu.go.id/","do"]]};
