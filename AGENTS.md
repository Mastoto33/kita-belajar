# Kita Belajar — guide de reprise (Claude, ChatGPT et autres contributeurs)

## Objectif
Apprentissage du français et du bahasa Indonesia, avec théorie structurée, pratique, immersion culturelle et progression ludique. Préserver le récit de Lucas/Ayu, l'identité visuelle, les cartes, le carnet, les révisions espacées et le village. Ne pas remplacer le moteur ni les contenus existants dans une refonte globale.

## Collaboration sûre
- Relire les derniers commits et PR avant tout travail. Une branche distincte par chantier, aucune écriture directe sur main ; PR brouillon, tests puis validation explicite du propriétaire avant fusion.
- Utiliser des commits petits et réversibles ; ne pas écraser le travail d'un autre agent, ne pas forcer une branche, ne pas supprimer un contenu ou une fonctionnalité sans accord.
- La publication GitHub Pages est documentée sur main. Ne pas toucher à sa configuration, aux workflows de déploiement, aux comptes ou à Supabase sans accord spécifique.
- Pour chaque PR : expliquer les changements, les fichiers touchés, les risques, les tests réellement exécutés et les limites. Signaler toute dette pédagogique ou linguistique restante.

## Architecture actuelle (base e35d25d, lots 1–2)
- Application web sans framework : index.html (styles et structure), app.js (moteur et écrans).
- Indonésien : 154 leçons A1–B2, format Jalan ; français : 59 leçons A1–A2, A1 par point de langue (gram), A2 format Jalan. Les formats peuvent coexister.
- Sources courses/id et courses/fr ; fichiers dist générés par scripts/build-lessons.mjs, ne pas éditer à la main. Préserver identifiants de leçons et unités ; pour toute migration explicite, voir MIGR et migrateProfile.
- Données pays dans countries/id et countries/fr. Traductions dans i18n ; distinguer langue interface, langue cible, langue des explications. Le français utilise actuellement des explications en anglais ; l'interface indonésienne ne suffit pas à traduire les cours.
- Les profils résident dans localStorage (kita-belajar-v1), synchronisés facultativement via Supabase. Ne pas changer le format de stockage, réinitialiser ou supprimer la progression. Ne jamais utiliser un compte ou des données de production pour les tests.
- Les quatre sections visibles : Aventure (accueil ; Programme, Mémo et Cours avec un prof en sous-rubriques), Réviser, Découvrir, Carnet. Des rubriques ont été masquées volontairement sans suppression.
- Aventure (RPG narratif) : moteur engine/aventure.js sans scène, chapitres en données dans aventures/<langue>/chN.js, format dans docs/aventure.md. Une scène s'appuie sur une leçon existante, sans recopier son contenu ; état dans P.adv. Test : node tools/aventure.mjs.
- Mémo : écran dans engine/memo.js, rangement par thème dans courses/<langue>/memo.js (renvois vers les notes et étapes des leçons, aucun texte de règle recopié). Fiches visuelles résumées, une par point A1 indonésien, dans courses/id/fiches.js (format en tête du fichier ; contenu tiré des leçons, à relire par une personne indonésienne avant toute fusion). Test : ONLY=memo node tools/smoke.mjs.
- Service worker : augmenter V dans sw.js si un fichier applicatif change ; ne pas supprimer le mode hors connexion.

## Tests attendus
- node scripts/check-content.mjs (213 leçons, cohérence des données, dist et cache)
- node tools/smoke.mjs [dossier-captures] (Playwright, deux cours sur téléphone/tablette/PC, profil ancien)
- node tools/reviser.mjs [dossier-captures] (Réviser : dose du jour, six aspects, mots mis de côté)
- node scripts/check-sw-version.mjs origin/main
- GitHub Actions « Tests » pour les PR ; pas de fusion en cas d'échec. Les tests isolent les requêtes externes, dont Supabase. Un succès de CI ne certifie pas l'authentification, la qualité des contenus ou l'audio : prévoir des vérifications séparées.
- Tester comme un nouvel apprenant : démarrage, leçon, erreurs, interruption/reprise, changement de langue, petit écran, navigation libre. Les récompenses ne doivent pas être confondues avec la compétence acquise.

## Priorités suivantes
1. Stabilisation des bilans et validation de la progression (sans invalider l'historique).
2. Localisation des explications pour les Indonésiens apprenant le français ; commencer par une unité pilote, revue par des locuteurs.
3. Clarifier la numérotation et le parcours français sans renommer les identifiants internes.
4. Appliquer le modèle pédagogique commun progressivement (objectifs, règle, contexte, pratique, production, bilan et révision).
5. Tests utilisateurs et amélioration du mobile. Ne pas étendre le périmètre avant d'avoir validé les parcours pilotes.
