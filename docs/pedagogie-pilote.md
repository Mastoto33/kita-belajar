# Refonte pédagogique — lot A1.1 (pilote)
Ce lot applique le parcours du document [parcours-cible](parcours-cible.md) sans remplacer les identifiants historiques ni modifier la validation. Il cible les unités 201 (français, FA1–FA6) et 101 (indonésien, J1–J7).

## Progression
| Français | Indonésien |
| --- | --- |
| FA1 — saluer, se présenter, registre | J1 — saluer, se présenter, origine |
| FA2 — être, pronoms, identité | J2 — demander des nouvelles, présenter |
| FA3 — noms, genre et articles | J3 — ini/itu, apa, présence |
| FA4 — avoir, âge, négation | J4 — décrire, localiser, négation |
| FA5 — épeler, nombres, origine | J5 — nombres, prix, achat |
| FA6 — mission d'accueil à l'hôtel | J6 — nationalité, bukan/tidak, goûts |
| | J7 — réinvestissement de la semaine |

Chaque leçon comporte un objectif observable, une fiche « à retenir » avec deux exemples sonores et une difficulté expliquée, trois exercices actifs corrigés et une tâche communicative ouverte avec critères d'auto-évaluation et un modèle révélé à la demande. Les 39 exercices utilisent les types KBX existants (saisie, phrase à construire, écoute), avec les mêmes jetons et indices dans les trois interfaces. L'écoute utilise la synthèse vocale existante (voix de l'appareil) ; la production libre n'est pas notée automatiquement. L'ancienne théorie, les dialogues, la révision, le vocabulaire et les évaluations demeurent accessibles. Le plan et le lexique de référence en français, ainsi que les traductions libres en indonésien, sont repliables.

## Contrat technique
- Données pédagogiques nouvelles dans `engine/pedagogie.js`, en français, anglais et indonésien ; aucun fichier généré des leçons n'est modifié.
- Historique des exercices nouveaux sous `pact0` à `pact2` ; ne pas réordonner ces questions ni leurs jetons, ne pas réutiliser ces clés pour d'autres exercices.
- Aucun changement des validations, scores historiques, identifiants de leçons, mots SRS, cartes, synchronisation ou données de profil.
- La traduction prudente de FA1–FA6 préparée dans la PR #45 est réutilisée (contrôle atomique de chaque source, aucun changement des indices de bonne réponse). La PR #45 ne doit pas être fusionnée séparément sans réconciliation. Pour la suite du cours, l'explication en anglais reste affichée comme telle.
- `node tools/check-pedagogie.mjs` valide les données, les réponses, la stabilité interlangue et la compatibilité des traductions. Le smoke test couvre les vraies questions et l'interface indonésienne.

## Suite proposée
1. Faire relire/tester FA1–FA6 et J1–J7 avec des apprenants débutants ; relever durée, blocages, erreurs et compréhension des consignes. Vérifier les formulations indonésiennes avec un locuteur natif ou un enseignant.
2. Étendre le même contrat aux autres unités A1, avec des rappels espacés et des missions intégratives à chaque fin d'unité.
3. Réviser A2 : progression des temps, situations de vie, production guidée et compréhension de documents (français) ; progression des affixes, interactions et narrations (indonésien).
4. Consolider B1/B2 par compétences ; ne pas présenter les niveaux non écrits comme disponibles. Définir les évaluations communicatives avant d'ajouter les nouvelles leçons.

Le lot est un pilote éditorial : il ne constitue pas encore la refonte exhaustive du parcours ni une certification de niveau.
