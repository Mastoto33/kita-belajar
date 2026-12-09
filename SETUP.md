# Mettre Kita Belajar en ligne

## 1. Publier le site (GitHub Pages, gratuit)

1. Le dépôt doit être **public** pour utiliser GitHub Pages avec un compte gratuit : **Settings › General › Danger Zone › Change visibility › Public**.
2. **Settings › Pages** › *Build and deployment* › Source : **Deploy from a branch**, branche **main**, dossier **/ (root)** › **Save**.
3. Une à deux minutes plus tard, l'appli est en ligne sur `https://mastoto33.github.io/kita-belajar/`.
4. Ouvre cette adresse sur le téléphone et installe l'appli (voir le README).

Sans aller plus loin, tout fonctionne : la progression est gardée dans le navigateur de chaque appareil. Pense à l'exporter de temps en temps (onglet Moi › Sauvegarde).

## 2. Les comptes (projet Supabase « Kita-belajar »)

L'appli s'ouvre sur un écran de connexion : e-mail et mot de passe, ou lien envoyé par e-mail. Chaque compte garde sa propre progression, retrouvée sur tous ses appareils. Un lien discret permet aussi de continuer sans compte.

`config.js` pointe vers le projet Supabase dédié `uvphyumfhhydnduyfmrd` (séparé de ZCENE). Réglages faits une fois dans ce projet :

1. **SQL Editor** › **New query** : coller `supabase/schema.sql`, puis **Run**. La table `learn_state` apparaît dans **Table Editor**.
2. **Authentication › URL Configuration** : **Site URL** et **Redirect URLs** = `https://mastoto33.github.io/kita-belajar/`.
3. Ouvrir l'appli, **Créer un compte**, confirmer l'e-mail avec le lien reçu, puis se connecter.

Rappel : le service d'e-mail fourni par Supabase n'envoie qu'un petit volume. Pour un usage plus large, branche un vrai service d'envoi (Brevo, Resend) dans **Authentication › Emails › SMTP Settings**. **Ne communique jamais la clé `service_role`.**
