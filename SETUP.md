# Mettre Kita Belajar en ligne

## 1. Publier le site (GitHub Pages, gratuit)

1. Le dépôt doit être **public** pour utiliser GitHub Pages avec un compte gratuit : **Settings › General › Danger Zone › Change visibility › Public**.
2. **Settings › Pages** › *Build and deployment* › Source : **Deploy from a branch**, branche **main**, dossier **/ (root)** › **Save**.
3. Une à deux minutes plus tard, l'appli est en ligne sur `https://mastoto33.github.io/kita-belajar/`.
4. Ouvre cette adresse sur le téléphone et installe l'appli (voir le README).

Sans aller plus loin, tout fonctionne : la progression est gardée dans le navigateur de chaque appareil. Pense à l'exporter de temps en temps (onglet Moi › Sauvegarde).

## 2. Synchroniser la progression entre appareils (optionnel, 10 minutes)

Avec un compte, la progression se retrouve sur le téléphone, la tablette et l'ordinateur. Connexion par lien envoyé par e-mail, sans mot de passe.

Le plus simple est de réutiliser le projet Supabase de ZCENE : la table de Kita Belajar s'ajoute à côté, sans toucher aux autres.

1. Dans Supabase, ouvre le projet › **SQL Editor** › **New query**.
2. Colle tout le contenu de `supabase/schema.sql`, puis **Run**. La table `learn_state` apparaît dans **Table Editor**.
3. **Authentication › URL Configuration › Redirect URLs** : ajoute `https://mastoto33.github.io/kita-belajar/`.
4. **Project Settings › API** : copie le *Project URL* et la clé *anon public*, et colle-les dans `config.js` (ou envoie-les à Claude). Ces deux valeurs sont publiques par conception. **Ne communique jamais la clé `service_role`.**
5. Ouvre l'appli › **Moi** › *Compte et synchronisation* › entre ton e-mail › ouvre le lien reçu **sur le même appareil**.

Chaque compte garde ses propres profils. Pour deux personnes sur deux téléphones : un compte chacun.

Rappel : le service d'e-mail fourni par Supabase n'envoie qu'un petit volume. Pour un usage plus large, branche un vrai service d'envoi (Brevo, Resend) dans **Authentication › Emails › SMTP Settings**.
