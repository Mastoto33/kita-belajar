# Premier échange, fil de l'aventure et Mon carnet

Trois étapes, un même fil : ce que l'élève dit dans une scène devient une page qu'il peut relire, réécouter et réemployer.

## Fichiers
| Fichier | Rôle |
|---|---|
| `aventures/<id\|fr>/carnet.js` | Contenu : `prologue`, `evening`, `pages[scène]`, `trans.scenes`, `trans.stops`. Tout est écrit en français, anglais et indonésien. |
| `engine/prologue.js` | Premier échange, route `#debut`. |
| `engine/aventure.js` | Reprise sur Mon voyage, salutation du soir, leçon utile, transitions, conseils de fin de scène. |
| `engine/carnet.js` | Mon carnet : Journal, Rencontres, Phrases, Objets, Personnage. |
| `engine/trait.js` | Dessins au trait (SVG), avec le personnage de l'élève. |
| `engine/carnet.css` | Mise en page de l'ensemble. |

## Étape 1 : le premier échange
- Un profil neuf reçoit `P.adv.pro = { st: "open" }`. L'accueil ouvre alors `#debut`. Un ancien profil n'a pas ce champ et ne voit jamais cet écran de lui-même.
- États : `open`, `done`, `skip`. Ouvrir le Programme, le choix du niveau ou n'importe quelle autre page passe le premier échange. Un lien direct utilisé avant la création du profil est ouvert tout de suite.
- Aucun XP, aucune leçon, aucune scène validée. Un mot rejoint les mots rencontrés.
- Le matin n'est pas rejoué dans la scène « La veille du départ » : `evening` y demande la salutation du soir.
- Rejouer l'échange depuis le Carnet n'enregistre rien.

## Étape 2 : le fil
- Mon voyage a une seule action principale : la scène en cours, ou la leçon à faire si l'élève suit le Programme.
- Une leçon ouverte depuis une scène ou une page garde le chemin du retour (`P.adv.ret`), et la scène garde sa position.
- `trans.scenes` : deux écrans courts, une seule fois (`P.adv.trs`), quand la scène change de ville. `trans.stops` : une phrase sur Mon voyage quand le Programme change de ville. Ne rien y dévoiler de la suite.

## Étape 3 : Mon carnet
Une page : `{ theme, npc, lesson?, s, tr, alt: [{ if, s, tr }], point, past, rule, v }`.
- `s` est une phrase réellement dite dans la scène, contrôlée par `tools/carnet.mjs`. `alt` donne la phrase choisie selon la réponse de l'élève.
- `v` est la variante « Essayer sans aide » : `{ ask, s: "[Berapa] harga teh ini?", also, hint, re, more }`. Le mot entre crochets est à écrire. `also` liste d'autres réponses entières acceptées.
- Résultats dans `P.adv.album[scène]` : `free` (seul), `hint` (avec un indice), `fixed` (après correction). Ils ne donnent pas d'XP et ne modifient pas la page.
- Note : `album[scène].note`, datée par `nt`. Favoris : `P.adv.fav["p:scène" | "w:mot"] = { on, t }`. Entre deux appareils, la modification la plus récente l'emporte, y compris un effacement.
- Tout est rangé dans `P.adv`, donc séparé par profil et par langue apprise.

## Adresses
`#me`, `#me/page/<scène>`, `#me/amis/<personnage>`, `#me/phrases/<toutes|favoris|mots>`, `#me/objets/<objet>`, `#me/perso`, `#bilan` (Mes progrès), `#debut`.
Les anciennes adresses `#journal`, `#friends` et `#dico` ouvrent l'onglet correspondant. `#stats` et `#been` ne changent pas.

## Retiré
Le village (maisons, drapeaux, compteurs) n'existe plus à l'écran. Il était calculé à partir des leçons : aucune donnée n'est perdue, et les unités terminées alimentent toujours le trajet, le passeport et les tampons.

## Tests
`node tools/carnet.mjs [captures]`, avec `ONLY="premier échange"`, `ONLY=prologue`, `ONLY=carnet`, `ONLY=pages`, `ONLY=lien` ou `ONLY=fusion`, et `DEVICE=telephone|pc`. `node tools/aventure.mjs` joue toute l'histoire avec ses transitions.

## Ajouter une scène
1. Écrire la scène (docs/aventure.md). 2. Ajouter sa page dans `carnet.js`, en français, anglais et indonésien. 3. Ajouter `trans.scenes` si la ville change. 4. Lancer `ONLY=pages node tools/carnet.mjs`.
