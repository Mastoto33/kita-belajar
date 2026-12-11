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

## 3. Si personne n'arrive à s'inscrire ou à se connecter

L'appli elle-même fonctionne (testée le 11/12/2026). Les blocages viennent des réglages du projet Supabase, à faire une seule fois.

### Inscription par e-mail

Le service d'e-mail fourni par Supabase n'envoie qu'aux membres de l'équipe du projet, à 2 e-mails par heure. Toute autre adresse ne reçoit jamais le lien de confirmation, donc le compte reste bloqué.

- **Solution rapide** : **Authentication › Sign In / Providers › Email** : décocher **Confirm email** › **Save**. On peut alors créer un compte et se connecter tout de suite, sans e-mail.
- **Solution durable** : brancher un service d'envoi gratuit (Brevo : 300 e-mails/jour) dans **Authentication › Emails › SMTP Settings**, puis recocher **Confirm email**.
- Les comptes déjà créés et jamais confirmés : **Authentication › Users** › le compte › **Confirm email** (ou le supprimer et recommencer).

### Connexion Google

1. **Google Cloud Console** (console.cloud.google.com) › nouveau projet « Kita Belajar ».
2. **APIs & Services › OAuth consent screen** (ou « Google Auth Platform ») : type **External**, nom de l'appli, e-mail de contact ; puis **Publish app** (en mode « Testing », seuls les comptes ajoutés comme testeurs peuvent se connecter).
3. **Credentials › Create credentials › OAuth client ID** › type **Web application** :
   - Authorized JavaScript origins : `https://mastoto33.github.io`
   - Authorized redirect URIs : `https://uvphyumfhhydnduyfmrd.supabase.co/auth/v1/callback`
4. Copier le **Client ID** et le **Client secret**.
5. Supabase › **Authentication › Sign In / Providers › Google** : activer, coller Client ID et Client secret › **Save**.
6. Supabase › **Authentication › URL Configuration** : Site URL `https://mastoto33.github.io/kita-belajar/`, et dans Redirect URLs ajouter aussi `https://mastoto33.github.io/kita-belajar/**`.

L'appli vérifie maintenant si Google est activé avant d'y envoyer l'utilisateur, et affiche le vrai message d'erreur du serveur au lieu d'une page blanche.
