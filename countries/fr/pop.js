/* French pop culture: music and trends. Original texts; each trend cites its source and date.
   Written in English (fr = en). w = English Wikipedia article (free photo if any). */
window.POP={
music:[
 {g:"Legends",ge:"Legends",items:[
  {n:"Édith Piaf",y:"1935-1963",s:"Chanson",song:"La Vie en rose",w:"Édith Piaf",en:"The 'little sparrow' of Paris: a huge voice in a tiny body. 'La Vie en rose' is still the song the whole world hears as 'France'."},
  {n:"Serge Gainsbourg",y:"1958-1991",s:"Chanson, pop",song:"La Javanaise",w:"Serge Gainsbourg",en:"Poet, provocateur and genius of wordplay: he mixed chanson with jazz, reggae and funk. 'La Javanaise' is a lesson in French sounds."},
  {n:"Johnny Hallyday",y:"1960-2017",s:"Rock",song:"Que je t'aime",w:"Johnny Hallyday",en:"France's rock'n'roll idol for almost sixty years; a million people lined the Champs-Élysées at his funeral in 2017."},
  {n:"Daft Punk",y:"1993-2021",s:"Electro",song:"One More Time",w:"Daft Punk",en:"Two Parisians in robot helmets who took 'French touch' electronic music around the world."}]},
 {g:"Chanson and pop",ge:"Chanson and pop",items:[
  {n:"Stromae",y:"since 2009",s:"Pop, electro",song:"Alors on danse",w:"Stromae",en:"Belgian, adored in France: dark lyrics on dance beats. Great to learn French with, he articulates every word."},
  {n:"Angèle",y:"since 2018",s:"Pop",song:"Balance ton quoi",w:"Angèle (singer)",en:"Witty, light pop with feminist lyrics; she sang at the closing ceremony of the Paris 2024 Olympics."},
  {n:"Zaz",y:"since 2010",s:"Chanson, jazz",song:"Je veux",w:"Zaz (singer)",en:"A husky voice and street-jazz energy; very popular with people learning French abroad."},
  {n:"Theodora",y:"since 2023",s:"Pop, rap",song:"melodrama",w:"Theodora (singer)",en:"The breakout of 2025-2026: the most-streamed female artist in France on Spotify in 2026, with 'melodrama' (with Disiz) the year's top song."}]},
 {g:"Rap, France's number one genre",ge:"Rap, France's number one genre",items:[
  {n:"Jul",y:"since 2013",s:"Rap",song:"Tchikita",w:"Jul (rapper)",en:"The Marseille rapper who releases albums at an incredible pace; most-streamed artist in France on Spotify for the seventh year in a row in 2026."},
  {n:"Aya Nakamura",y:"since 2014",s:"Pop urbaine",song:"Djadja",w:"Aya Nakamura",en:"The most-streamed French-speaking woman in the world, with her own slang; she sang with the Republican Guard at the 2024 Olympic opening."},
  {n:"Ninho",y:"since 2013",s:"Rap",song:"Jefe",w:"Ninho",en:"The record holder for certified singles in France: melodic rap from the Paris suburbs."},
  {n:"Gims",y:"since 2004",s:"Pop, rap",song:"Bella",w:"Gims",en:"Former member of Sexion d'Assaut, now a stadium star whose hits mix rap, pop and rumba."}]},
 {g:"Overseas sounds",ge:"Overseas sounds",items:[
  {n:"Kassav'",y:"since 1979",s:"Zouk",song:"Zouk-la sé sèl médikaman nou ni",w:"Kassav'",en:"The Guadeloupe and Martinique band that invented zouk and made Creole music dance across Africa and the world."},
  {n:"Danyèl Waro",y:"since 1970s",s:"Maloya",song:"Batarsité",w:"Danyèl Waro",en:"The great voice of maloya, La Réunion's music born from slavery, sung in Creole and listed by UNESCO."}]}],
trends:[
 {t:"Swimming in the Seine",d:"2025",c:"debat",w:"Seine",en:"After a century-long ban and a big clean-up for the Olympics, Parisians can swim in the Seine again at three supervised spots each summer.",src:"Paris.fr",u:"https://www.paris.fr/en/pages/everything-you-need-to-know-about-swimming-in-the-seine-35645"},
 {t:"The Louvre jewel heist",d:"2025",c:"debat",w:"Louvre",en:"In October 2025, thieves on a furniture lift took crown jewels from the Galerie d'Apollon in just a few minutes. The story fascinated France and the world.",src:"Al Jazeera",u:"https://www.aljazeera.com/news/2025/10/19/four-minute-heist-at-the-louvre-how-priceless-jewels-were-stolen-in-france"},
 {t:"'For sure', the Macron remix",d:"2026",c:"net",en:"The president's English 'For sure' with a strong French accent at Davos became a meme remixed all over French TikTok.",src:"Takema Studio",u:"https://www.takema-studio.com/marques/top-10-trends-tiktok-de-fevrier-2026-le-guide-pour-percer-en-france"},
 {t:"Crookies and Dubai chocolate",d:"2024-2026",c:"food",en:"Paris bakeries invented the 'crookie' (croissant + cookie), and pistachio 'Dubai chocolate' bars caused queues and shortages.",src:"Euronews",u:"https://www.euronews.com/2024/11/19/dubai-chocolate-is-taking-europe-by-storm-but-is-it-worth-the-hype"},
 {t:"'I don't wanna be French'",d:"2025",c:"net",en:"Foreigners joked on TikTok about French habits (strikes, bureaucracy, bread); the French answered with self-mockery.",src:"Euronews",u:"https://www.euronews.com/culture/2025/03/31/i-dont-wanna-be-french-whats-with-the-viral-anti-french-trend-on-tiktok"},
 {t:"Rap rules the charts",d:"2026",c:"mode",en:"Jul, Ninho, Werenoi, Gims and PLK lead Spotify France in 2026: rap is the music of French youth, from Marseille to the Paris suburbs.",src:"L'Éclaireur Fnac",u:"https://leclaireur.fnac.com/article/703022-spotify-wrapped-qui-sont-les-artistes-les-plus-ecoutes-de-2026/"}
]};
window.POP.music.forEach(g=>g.items.forEach(x=>{if(!x.fr)x.fr=x.en;}));window.POP.trends.forEach(x=>{if(!x.fr)x.fr=x.en;});
