# Format de leçon commun · Kita Belajar 1.0

Ce document fixe ce qu'est une leçon complète, pour le français et pour l'indonésien.
Il est la référence des lots 4 à 8. `scripts/check-content.mjs` en applique les règles.
Validé par Antoine le 16/12/2026 (choix du lot 3).

## 1. Principes

- **Une leçon = un point de langue principal.** Elle peut en revoir d'autres, mais elle en enseigne un à fond.
- **La théorie avant la pratique.** Jamais de question sur une notion qui n'a pas encore été expliquée.
- **Mieux vaut moins d'exercices, mais variés et corrigés.** Une leçon n'est pas complète parce qu'elle est longue.
- **Une seule structure pour les deux langues.** Le contenu, lui, suit la progression propre à chaque langue.
- **Pas de contenu inventé.** Toute règle, tout exemple et toute traduction sont vérifiés. Le français est relu par Antoine, l'indonésien par sa compagne.

## 2. Déroulé d'une leçon

| Étape | Contenu | Obligatoire |
|---|---|---|
| 1. Objectif et mots | `goal` (une phrase « Je peux… »), `cando` (2 ou 3 savoir-faire), `words` (6 à 15 mots) | oui |
| 2. Étapes de cours (2 à 4) | pour chaque étape : `rule` (règle courte), `table` (tableau), `note` (« À noter », facultatif), `ex` (exercice corrigé) | oui |
| 3. Histoire | `story` : dialogue du fil rouge où le personnage de l'élève (`@`) emploie le point de la leçon | oui (sauf leçon de révision) |
| 4. Compréhension | `comp` : 3 à 5 questions sur l'histoire | oui si histoire |
| 5. Bilan | `bilan` : 8 à 12 questions qui reprennent toutes les étapes | oui |
| 6. Culture | `culture` : [titre, texte], un fait vérifié | facultatif |

Une leçon est **validée à 80 %** au bilan. En dessous, l'élève peut la refaire ; ses erreurs partent dans Réviser.

Types de leçon : `g` grammaire, `v` vocabulaire, `m` mission (mise en situation), `r` révision.
Chaque unité compte des leçons `g` et `v`, et se termine par une mission ou une révision.

### Lecture en trois séances

Découvrir (situation, dialogue, l'essentiel de la règle, compréhension), Comprendre (mots, règles, exemples, pièges),
Retenir (exercices, production, bilan). Unités concernées : `SX_PILOT` dans `app.js` (indonésien 101 à 103, français 201 à 210).
`node tools/seance.mjs` affiche tous les écrans de ces leçons ; `ONLY=ecrans` pour ce seul contrôle.

## 3. Champs d'une leçon

| Champ | Rôle |
|---|---|
| `num`, `unit`, `level` | numéro, unité (FR 2xx, ID 1xx), niveau CECRL (`A1`, `A2`) |
| `type` | `g`, `v`, `m` ou `r` |
| `title`, `en` | titre dans la langue apprise, titre anglais |
| `min` | durée estimée (20 à 30 minutes) |
| `goal`, `cando`, `words` | voir le déroulé |
| `steps` | `[{t, en, rule, table, note, ex}]` |
| `story` | `{t, sit, lines:[[qui, texte, traduction]]}`, `qui = "@"` pour le personnage de l'élève |
| `comp`, `bilan` | listes de questions (voir §4) |
| `culture` | facultatif |

Les explications du cours de français sont en anglais (public indonésien et anglophone) ;
celles du cours d'indonésien sont en français, avec la traduction anglaise dans `courses/id/en/`.

Le rattachement aux **points de langue** est dans `courses/<langue>/points.js` (§6), pas dans la leçon.

## 4. Les questions

Format historique, inchangé : `"énoncé|bonne réponse|mauvaise|mauvaise§explication"`.
Les réponses sont mélangées une fois au chargement.

Ajouts du lot 3 (les questions existantes restent valables telles quelles) :

**Explication par mauvaise réponse.** `~` après une mauvaise réponse donne sa correction propre :
`"Je ___ français.|suis|es~Avec je, on dit suis. Es va avec tu.|est§Être : je suis."`

**Types d'exercices.** Un préfixe en tête de l'énoncé choisit le type. Sans préfixe, c'est un QCM.

| Préfixe | Type | Écriture | Ce que fait l'élève |
|---|---|---|---|
| (aucun) | QCM | `énoncé\|bonne\|mauvaise…` | choisit une réponse |
| `T:` | texte à trous tapé | `T:Je ___ français.\|suis\|es~…` | tape le mot ; la 1re réponse est attendue, les variantes acceptées s'écrivent `suis/variante` |
| `R:` | phrase à reconstruire | `R:Traduis : I am French.\|Je suis français.` | remet les mots dans l'ordre (mots mélangés par l'appli) |
| `A:` | association | `A:Associe.\|bonjour=hello\|merci=thank you\|au revoir=goodbye` | relie 3 à 5 paires |
| `E:` | écoute | `E:Comment s'appelle-t-elle ?>>Je m'appelle Léa.\|Léa\|Lucie\|Lina` | écoute la phrase placée après `>>` (voix de l'appareil), puis répond à la question placée avant ; sans `>>`, la consigne est « Écoute, puis réponds » |
| `X:` | transformation | `X:Mets à la forme négative : Je suis fatigué.\|Je ne suis pas fatigué.` | tape la phrase transformée |

**Correction des réponses tapées** (`T:`, `X:`) : majuscules, espaces en trop et apostrophes (`'` ou `’`) ne comptent pas.
Un accent oublié est **accepté mais signalé** (« Bonne réponse. Attention à l'accent : *été* »).
Une mauvaise réponse prévue (`~`) affiche son explication ; sinon l'appli affiche la bonne réponse et l'explication générale (`§`).

**Pas de gabarit** `{…}` dans les questions : Réviser les affiche hors de la leçon.

### 4 bis. Bilans A2 : `courses/fr/bilan-uNNN.js`

Les 35 bilans A2 sont écrits à part, avec une explication par langue d'interface :

```
B("F36",`
0 T:Je ne mange ___ de viande.|plus|pas
fr  explication en français
en  explanation in English
id  penjelasan dalam bahasa Indonesia
`)
```

- le nombre en tête renvoie à l'étape de la règle (`F36.0` pour l'étape d'une autre leçon, dans les révisions) ;
- au moins 3 productions (`T:`, `R:`, `X:`) et une écoute (`E:`) par bilan ;
- une réponse donnée toujours à la même place ne doit jamais valider un bilan : `KBX.order` équilibre l'affichage
  et `scripts/check-content.mjs` bloque tout bilan ou quiz prévisible, dans les deux langues.

**Explications.** `engine/explications.js` complète les corrections courtes : phrase entière, réplique du dialogue qui
contient la réponse, puis règle de l'étape concernée. Une explication écrite à la main est toujours prioritaire.

**Trois niveaux de réussite.** Scène jouée (`st.scene`), leçon validée par son bilan (`st.done`, jour dans `st.v`),
notion réutilisée sans aide un autre jour (`st.solo`). Les leçons validées avant cette version gardent leur état.

## 5. Critères de qualité d'une leçon

1. La règle est exacte et vérifiée (référence citée dans la PR si elle n'est pas évidente).
2. Chaque étape a une règle **et** un exercice ; l'exercice porte sur la règle de l'étape.
3. **Au moins 2 types d'exercices** dans la leçon (QCM + un autre).
4. **Chaque erreur est expliquée** : une explication générale (`§`) ou une explication par mauvaise réponse (`~`).
5. Le bilan reprend chaque étape.
6. L'histoire emploie le point de la leçon et reste dans le fil rouge.
7. La leçon est rattachée à au moins un point de langue.

Le validateur signale les critères 3, 4 et 7. Ce sont des **alertes** tant que les leçons existantes
n'ont pas été reprises (lots 4 et 5), puis des erreurs bloquantes (`--strict`).

## 6. Points de langue

Fichiers `courses/fr/points.js` et `courses/id/points.js` :

```js
P("fr.etre-present", "A1", "conj", ["Être au présent", "Être in the present", "Kata kerja être (kala kini)"], ["FA2"]);
```

- identifiant stable `langue.nom` (jamais renommé : il sert au suivi des compétences) ;
- niveau, catégorie (`gram` grammaire, `conj` conjugaison, `lex` vocabulaire, `com` savoir-faire de communication) ;
- titre en français, anglais et indonésien ;
- leçons qui l'enseignent (la première est la leçon principale).

Le validateur vérifie : identifiants uniques, leçons existantes, chaque point enseigné,
chaque leçon des niveaux A1-A2 rattachée à au moins un point.

## 7. Bilans d'unité et de niveau

- **Bilan d'unité** : environ 20 questions, les 4 compétences (comprendre à l'écrit, à l'oral, écrire, vocabulaire et grammaire).
- **Bilan de niveau** : environ 40 questions.
- Chaque question porte le point de langue qu'elle évalue ; le résultat est détaillé par point et par compétence.
- **Réussi à 70 %.** Les points sous 70 % sont proposés en révision.

Le contenu des bilans est écrit aux lots 4 et 5 ; le lot 3 fournit le moteur.

## 8. Le personnage de l'élève

- Dans les textes : `{N}` = prénom du personnage, `{masculin|féminin}` = accord selon son genre, `@` = réplique du personnage.
- Sans compagnon créé, le personnage s'appelle **Alex**, accordé au masculin.
- Les dialogues indonésiens pas encore convertis gardent Lucas jusqu'au lot 5.
