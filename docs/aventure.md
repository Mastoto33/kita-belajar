# Aventure : format des chapitres et des scènes

L'aventure transforme le parcours en RPG narratif : chaque **scène** est une mission jouée autour d'une
**leçon existante**. Le moteur (`engine/aventure.js`) ne contient aucune histoire ; les chapitres sont des
fichiers de données (`aventures/<langue>/chN.js`) qui appellent `KBADV.add({...})`.

## Principes

- **Rien n'est recopié** : la compréhension (dialogue), la théorie (`KBPED.lessons`), les mots et les
  exercices (`pact`) viennent de la leçon citée par `lesson`. Le chapitre n'ajoute que la narration, les
  personnages et les répliques interactives, qui n'utilisent que des structures vues dans la leçon (ou
  avant) ; un mot nouveau est toujours traduit.
- **Rien ne bloque l'apprentissage** : une mauvaise réponse est expliquée, on réessaie ; un choix « de
  caractère » (`ok:2`) change la réaction des personnages, jamais la suite des cours. Les cours restent tous
  ouverts dans le Programme ; seule l'histoire se débloque scène après scène.
- **Progression** : une scène terminée marque la leçon comme faite (score = réponses justes du premier
  coup), ajoute ses mots à Réviser, envoie les erreurs dans « Mes erreurs » (réf. `A|scène|étape|nœud`).
  XP : 10 par réponse juste du premier coup, 5 sinon, une fois par question.
- **État** : `P.adv = {v, done, pos, flags, met, friends, items, stamps, xp, msgs, log}`, dans le profil de la
  langue apprise. Fusion entre appareils : `advMerge` (union). Les tampons de l'histoire sont séparés des
  lieux visités en vrai (`P.been`).

## Textes

- Narration et consignes : triplet `[français, anglais, indonésien]` (langue de l'interface).
- Répliques : `s` = phrase dans la langue apprise ; `tr` = `[français, anglais]` pour l'indonésien,
  `[anglais, indonésien]` pour le français (langue des explications).
- `{N}` = prénom du héros (Lucas en indonésien ; personnage de l'élève, Ayu par défaut, en français),
  `{masculin|féminin}` = accord selon le héros.

## Chapitre

```js
KBADV.add({
  course: "id", id: "id-c1", title: [fr, en, id], after: [fr, en, id],   // texte quand le chapitre est fini
  alias: { "Bu Sari": "sari", "Lucas": "me" },   // noms des locuteurs des leçons → clés des personnages
  npcs:  { sari: { n, voice, look:{s,c}, role, bio, likes:[[fr,en,id]], says:{s,tr}, mem:[{if, t}] } },
  items: { kunci: { n:[fr,en,id], d:[fr,en,id], ic:"key" } },             // souvenirs (Carnet)
  msgs:  { "sari-1": { from:"sari", s, tr, re:[{s,tr}] } },                // messages des personnages
  scenes: [ ... ]
});
```

`mem` : souvenirs qu'un personnage garde de tes choix (affichés dans sa fiche Amis si le drapeau `if` est posé).

## Scène

```js
{ id, vig, place:[…], day:[…], title:[…], teaser:[…], goal:[…]?, min, lesson:"J4", npcs:["sari"],
  beats: [ { k:"intro" }, { k:"meet" }, { k:"listen" }, { k:"check" }, { k:"learn" }, { k:"drill" }, { k:"talk" }, { k:"end" } ] }
```

| Étape   | Rôle | Champs principaux |
|---------|------|-------------------|
| `intro` | Explorer : situation, message reçu | `t`, `phone:{from,s,tr}` |
| `meet`  | Rencontrer : portrait du personnage | `who`, `t` |
| `listen`| Comprendre : dialogue de la leçon réplique par réplique | `t`, `lines` (sinon dialogue de la leçon) |
| `check` | Question de compréhension (langue des explications) | `q`, `opts`, `a`, `why`, `miss` |
| `learn` | Apprendre : objectif, règle, exemples, piège, mots | `t`, `words` (ajouts traduits) |
| `drill` | S'entraîner : exercices `pact` de la leçon | `t` |
| `talk`  | Agir : dialogue à choix | `t`, `nodes` (voir ci-dessous) |
| `end`   | Souvenir : récompenses et suite | `friends`, `items`, `stamp`, `journal`, `msgs`, `prov`, `xp`, `t` |

Nœuds de `talk` : `{who,s,tr}` (réplique d'un personnage), `{me}` (le héros dit le dernier choix),
`{note}` (aparté), `{opts:[{s,tr,ok,why,re,set}], by, ask, pic}` (choix : `ok:1` juste, `0` faux et
expliqué, `2` juste mais avec un autre ton ; `re` = réaction, `set` = drapeau), `{type, a, why, re}`
(phrase à écrire). Tout nœud accepte `if:"drapeau"` ou `if:"!drapeau"`.

## Ajouter un chapitre

1. Créer `aventures/<langue>/chN.js` (données seules) et l'ajouter dans `index.html` (après le chapitre
   précédent) et dans `CORE` de `sw.js` (avec une nouvelle version `V`).
2. Choisir les leçons dans l'ordre du Programme ; ne jamais inventer de règle : la théorie vient de la leçon.
3. Faire relire les répliques par un locuteur natif.
4. `node tools/aventure.mjs` doit jouer tout le chapitre (il utilise `KBADV.peek` pour connaître la réponse
   attendue) ; `node tools/smoke.mjs` reste vert.

## Séquences (cahier des charges V2)

`KBADV.seq({ id, course, lesson, skill, goal, scene, memo, ex, hint, words, A, B, C, D, E })` dans `aventures/<code>/seq.js`. Une scène l'appelle avec le temps `{ k: "seq", id: "ID02" }`. Six étapes : situation (A, choix mélangés, bonne réponse gardée par son numéro), à retenir (règle, exemples à la demande, mots ajoutés au dictionnaire), B saisie courte (`pre`/`post` autour du champ), C blocs à remettre en ordre, D production guidée, bilan « Ce que je sais faire ».

- 1re erreur : indice (`hint`). 2e erreur : solution et explication (`why`), marquée « Avec aide ». « Voir une réponse possible » donne la solution à tout moment, marquée aussi.
- Normalisation par `KBX.match` (NFC, casse, espaces, apostrophes, ponctuation finale). Un accent oublié est signalé sans pénalité (le modèle s'affiche, on corrige). `a/à` et `ou/où` ne sont jamais confondus.
- D : une réponse inconnue n'est pas déclarée fausse : « Ta phrase peut être correcte. Compare-la au modèle. »
- Les aides sont en français pour le cours d'indonésien, en indonésien pour le cours de français.
- Une erreur ou une aide envoie `S|<id>` dans Réviser : c'est la variante E (jamais vue) qui revient, en saisie.
- `P.adv.sqx[id] = { done, free, aided }`.

## Missions

`KBADV.mission({ id, course, title, intro, lines: [{ who, s, ask, model, tip, seq }], variant })`, temps `{ k: "mission", id }`. Une réplique à la fois ; le modèle s'affiche après la tentative ; l'élève s'autoévalue (« J'ai exprimé cette idée » / « Je veux la retravailler », qui envoie la séquence liée dans Réviser). Le texte tapé n'est jamais enregistré. Après une révision, l'accueil propose la variante (`av-variant`). `P.adv.mis[id] = { done, rev, vdone }`.

## Phrase-clé, dictionnaire, carte

- `key: { s, tr }` sur une scène : la phrase que la scène fait acquérir, affichée sur l'accueil et à l'ouverture.
- `P.adv.dict[mot] = { tr, sq, sc, t }` : mots collectés, rangés par lieu (route `#dico`).
- `KBADV.route({ course, stops: [{ k, n, lon, lat, prov, ch: [ids de chapitres], t }] })` dans `aventures/<code>/route.js` : villes de l'histoire sur la carte du Carnet (visitée, en cours, à débloquer, bientôt). Ce sont des étapes fictives, distinctes des lieux réellement visités.

## Fil de l'histoire

- Lucas (indonésien) : Jakarta (arrivée, kos, premier jour) → Bandung (famille de Dewi) → Yogyakarta (chez Ayu) → Karimunjawa (îles) → Bromo (volcan) → Bali, où il guide à son tour des amis français. Il passe d'accueilli à guide.
- Ayu (français) : Paris (arrivée, colocation, premier jour) → Lyon (parents de Léa) → Marseille → Saint-Malo → Strasbourg (marché de Noël, bilan de son année). Elle passe d'accueillie à organisatrice de son propre voyage.
- Les personnages se croisent : Ayu est la voisine de Lucas à Jakarta, Lucas le voisin d'Ayu à Paris. Seuls les chapitres 1 et 2 de chaque langue sont écrits.
