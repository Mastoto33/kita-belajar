# Mettre Kita Belajar en ligne

## 1. Publier le site (GitHub Pages, gratuit)

1. Le dépôt doit être **public** pour utiliser GitHub Pages avec un compte gratuit : **Settings › General › Danger Zone › Change visibility › Public**.
2. **Settings › Pages** › *Build and deployment* › Source : **Deploy from a branch**, branche **main**, dossier **/ (root)** › **Save**.
3. Une à deux minutes plus tard, l'appli est en ligne sur `https://mastoto33.github.io/kita-belajar/`.
4. Ouvre cette adresse sur le téléphone et installe l'appli (voir le README).

Sans aller plus loin, tout fonctionne : la progression est gardée dans le navigateur de chaque appareil. Pense à l'exporter de temps en temps (onglet Moi › Sauvegarde).

## 2. Activer les comptes (10 minutes)

L'appli s'ouvre sur un écran de connexion : e-mail et mot de passe, ou lien envoyé par e-mail, comme ZCENE. Chaque compte garde sa propre progression, retrouvée sur tous ses appareils. Un lien discret permet aussi de continuer sans compte.

`config.js` pointe déjà vers le projet Supabase de ZCENE. Il reste à créer la table de Kita Belajar et à autoriser l'adresse du site :

1. Dans Supabase, ouvre le projet de ZCENE › **SQL Editor** › **New query**.
2. Colle tout le contenu de `supabase/schema.sql`, puis **Run**. La table `learn_state` apparaît dans **Table Editor**, à côté de celles de ZCENE, sans les toucher.
3. **Authentication › URL Configuration › Redirect URLs** : ajoute `https://mastoto33.github.io/kita-belajar/` (garde celle de ZCENE).
4. Ouvre l'appli, choisis **Créer un compte**, confirme ton e-mail avec le lien reçu, puis connecte-toi.

Les comptes sont partagés avec ZCENE (même projet Supabase) : un compte ZCENE existant se connecte directement à Kita Belajar avec le même e-mail et le même mot de passe, et chaque appli garde ses données dans sa propre table.

Rappel : le service d'e-mail fourni par Supabase n'envoie qu'un petit volume. Pour un usage plus large, branche un vrai service d'envoi (Brevo, Resend) dans **Authentication › Emails › SMTP Settings**. **Ne communique jamais la clé `service_role`.**
