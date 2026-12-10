# Kita Belajar : identité « la fenêtre »

**Idée** : l'appli est un hub, et chaque pays est une porte. Le symbole est une arche, une fenêtre.
- Avant le choix de la langue, l'arche est vide, au trait gris chaud. On y voit seulement l'horizon et un soleil.
- Une fois la langue choisie, le paysage du pays apparaît dans l'arche et reste mémorisé dans le profil.
  - Indonésien : ciel rosé, volcan merah, soleil or, rizières vertes.
  - Français : ciel bleu pâle, toits bleus, soleil rouge.
- Un futur pays = une nouvelle arche. Sur l'écran du hub, les pays à venir sont des arches en pointillés.

## Fichiers

| Fichier | Usage |
| --- | --- |
| `kb-fenetre-neutre.svg`, `kb-fenetre-id.svg`, `kb-fenetre-fr.svg` | Symbole sur fond clair |
| `kb-fenetre-*-sombre.svg` | Symbole sur fond sombre |
| `favicon.svg` | Onglet du navigateur : arche, soleil et horizon seulement (lisible à 16 px), rouge plus clair en mode sombre |
| `favicon-32.png` | Repli PNG du favicon |
| `kb-icone.svg`, `icon-192.png`, `icon-512.png` | Icône d'appli (arche Indonésie sur fond beige) |
| `kb-icone-maskable.svg`, `icon-maskable-512.png`, `apple-touch-icon.png` | Icône avec marge de sécurité (Android adaptatif, iOS) |

Le viewBox des symboles est serré autour de l'arche (106 × 126) : fixer la hauteur, la largeur suit.

## Nom

`kita belajar` en minuscules, Outfit Bold. « kita » à l'encre ; « belajar » en gris (neutre), en merah (cours d'indonésien) ou en bleu (cours de français). En mode sombre : gris #9A9389, rouge #E0625B, bleu #7F9BE6.
Le symbole se place à gauche du nom, à la hauteur des lettres capitales et des jambages réunis.

## Couleurs

| Rôle | Clair | Sombre |
| --- | --- | --- |
| Trait neutre | #8A8378 | #9A9389 |
| Merah (volcan, trait Indonésie) | #A8322E | #C4443E |
| Ciel Indonésie | #F8E6E2 | #3B2220 |
| Or (soleil Indonésie) | #C79A3B | #C79A3B |
| Vert (rizières) | #3E7A5A | #3E7A5A |
| Bleu (toits, trait France) | #2B4A9B | #4A6BC4 |
| Ciel France | #E4EAF6 | #1B2440 |
| Rouge (soleil France) | #C8323B | #C8323B |
| Fond | #F7F4EE | #131211 |

## Mouvement

Au choix d'un pays, l'arche touchée s'agrandit jusqu'à remplir l'écran, comme une porte qu'on franchit, puis le contenu du pays apparaît. Le paysage peut se dessiner trait par trait à la première ouverture. Tout est coupé si le téléphone demande de réduire les animations.

## Ce qu'on évite

- Les drapeaux seuls pour désigner une langue (le français n'est pas que la France) : l'arche porte le pays, le libellé porte la langue.
- Le noir plein pour le symbole : le trait gris suffit en neutre.
