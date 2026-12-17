# Kita Belajar

*Kita belajar* : « on apprend ensemble ». Une appli web installable pour apprendre deux langues avec le même moteur :

- 🇮🇩 **Bahasa Indonesia** (A1 → A2) pour les francophones, interface en français. Leçons tirées des cours BIPA A1 et A2.
- 🇫🇷 **Français** (A1) pour les anglophones, interface en anglais.

Chaque personne se connecte avec son compte (e-mail et mot de passe, ou lien par e-mail), choisit sa langue et retrouve sa progression sur tous ses appareils.

## Ce que fait l'appli

L'appli est organisée en cinq onglets (les noms sont dans la langue apprise) :

- **Accueil** (*Beranda*) : objectif du jour en XP, série de jours 🔥, niveau, la leçon à reprendre, les mots à réviser et les erreurs à corriger, l'activité de la semaine.
- **Parcours** (*Jalur*) : niveaux, unités, leçons, récaps et tests. Tout est ouvert, rien n'est bloqué.
- **Réviser** (*Ulang*) :
  - *révision espacée du vocabulaire* : chaque mot vu dans une leçon entre dans une boîte de Leitner et revient après 1, 2, 4, 8, 16, 32, 64 jours ; un mot raté repart au début. Trois types de cartes : reconnaître le sens, retrouver le mot, comprendre à l'oreille ;
  - *carnet d'erreurs* : toute question ratée dans une leçon ou un test y arrive et y reste jusqu'à ce qu'elle soit réussie.
- **Progrès** (*Kemajuan*) : XP, niveau, séries, temps d'étude, taux de réussite, carte d'activité sur 16 semaines, état du vocabulaire, avancement par unité, scores des tests, badges.
- **Moi** (*Saya*) : prénom, objectif quotidien, audio lent, thème clair ou sombre, profils, compte et synchronisation, export et import de la progression.

Une leçon suit 8 étapes, avec une barre de progression en haut, les questions présentées une à une et un bouton *Continuer* en bas d'écran après chaque bonne réponse, puis un défi plus exigeant (phrases à reconstruire, mots à écrire de mémoire) et un bilan (XP, réussite, temps, mots ajoutés aux révisions). Étapes : Mulai (objectifs, échauffement) · Dengar (dialogues audio, texte caché) · Baca (lecture) · Kosakata (vocabulaire et cartes) · Aturan (grammaire, prononciation) · Latihan (texte à trous, expression orale et écrite) · Kuis · Selesai (« je sais… », devoirs).

Tests : *tes akhir unit*, *kuis kilat* et *ujian akhir* pour l'indonésien ; récaps et mini-tests en 3 parties (écoute, lecture, langue) pour le français.

L'audio utilise la synthèse vocale de l'appareil (voix indonésienne ou française à installer si besoin).

## Installer sur smartphone

- **Android (Chrome)** : ouvrir le site, puis le bouton « Installer l'appli » de l'accueil, ou menu ⋮ › *Installer l'application*.
- **iPhone / iPad (Safari)** : bouton *Partager* › *Sur l'écran d'accueil*.

Une fois ouverte, l'appli marche sans réseau.

## Structure

- `index.html` : la coquille et le style (charte minimaliste blanc et beige ; rouge et blanc pour l’indonésien, bleu-blanc-rouge pour le français).
- `app.js` : le moteur (profils, leçons, tests, révisions, statistiques, badges, synchronisation).
- `courses/id/*.js`, `courses/fr/*.js` : le contenu des cours. Format d'une question : `[question, [options], index de la bonne réponse, explication]`.
- `sw.js`, `site.webmanifest`, icônes : l'appli installable et hors ligne.
- `config.js` : clés publiques Supabase (vides = sans compte).
- `supabase/schema.sql` : la table de synchronisation.
- `SETUP.md` : mise en ligne et comptes.

## Ajouter une leçon

1. Indonésien : le parcours unique est Jalan Bahasa (`courses/id/jalan-wNN.js`, leçons `J<num>`, `kind:"jalan"`). `jalan-extra.js` ajoute les questions de compréhension, `jalan-bipa.js` les notions de l'ancien Atelier BIPA (fusionné en décembre 2026). Une nouvelle leçon : `LESSONS["J113"] = {...}` dans un fichier `jalan-wNN.js`.
2. Ajouter l'unité dans `COURSES.id.units` et son numéro dans le niveau voulu (`COURSES.id.levels`), dans `app.js`.
3. Ajouter le fichier dans `COURSES.id.files` (app.js) et dans `CORE` (sw.js), puis augmenter la version `V` de `sw.js`.

Pour le français, le principe est le même : les titres prévus sont déjà listés dans `COURSES.fr.units` et apparaissent comme « bientôt » tant que la leçon n'existe pas.

## Tests

À lancer avant chaque PR (ils tournent aussi tout seuls sur GitHub, action « Tests ») :

- `node scripts/check-content.mjs` : contrôle toutes les leçons des deux langues (champs obligatoires, bonne réponse parmi les options, unités, test de placement, traductions anglaises de l'indonésien), vérifie que les leçons préparées (`courses/*/dist`) correspondent aux sources et que les fichiers du cache hors ligne existent. `--all` affiche toutes les alertes, `--strict` les rend bloquantes.
- `node tools/smoke.mjs [dossier-captures]` : tests de bout en bout avec Playwright. Indonésien et français, sur téléphone et PC : choix de la langue, entrée sans compte, première leçon jouée jusqu'au bout, Réviser, Mémo, Carnet, Découvrir. Plus un profil ancien (leçons disparues) et des adresses inconnues. Plus les six types d'exercices, Mes erreurs, un bilan d'unité et le personnage de l'élève (`ONLY=exercices` pour ne lancer que ce scénario).
- `node scripts/check-sw-version.mjs origin/main` : rappelle d'augmenter `V` dans `sw.js` quand un fichier de l'appli change.

Format des leçons, types d'exercices, bilans et points de langue : `docs/format-lecon.md` (moteur : `engine/exercices.js`, référentiels : `courses/<langue>/points.js`).

Leçons remplacées : ajouter la correspondance ancien → nouvel identifiant dans `MIGR` (app.js, juste avant `loadCourse`) pour que la progression suive.

