# Configuration EmailJS - Guide complet

## Qu'est-ce que EmailJS ?
EmailJS est un service gratuit qui te permet d'envoyer des emails directement depuis ton site, sans backend.
- **Gratuit** : 200 emails/mois (plus que suffisant pour un site vitrine)
- **Facile** : Configuration en 5 minutes
- **Sécurisé** : Tes emails arrivent directement dans ta boîte mail

---

## Étape 1 : Créer un compte EmailJS

1. Va sur https://www.emailjs.com/
2. Clique sur **"Sign Up"** (en haut à droite)
3. Crée un compte avec :
   - **Email** : ton adresse email personnelle
   - **Password** : un mot de passe sécurisé
4. **Valide ton email** (vérification par lien)

---

## Étape 2 : Configurer EmailJS pour ta boîte mail

### 2a. Ajouter un Email Service

1. Connecte-toi sur emailjs.com
2. Va dans **"Email Services"** (menu de gauche)
3. Clique sur **"Add Service"**
4. Choisis **"Gmail"** (ou ton fournisseur email)
5. **Connecte ton compte Gmail** :
   - EmailJS va te demander l'accès à ton Gmail
   - Accepte les permissions
6. **Copie le Service ID** (ex: `service_abc123xyz`)
   - Tu auras besoin de cet ID plus tard

---

## Étape 3 : Créer un template d'email pour le Formulaire Contact

1. Va dans **"Email Templates"** (menu de gauche)
2. Clique sur **"Create New Template"**
3. **Remplissez comme ceci :**

**Template 1 : Contact & Candidature (pour contact.html et franchise.html)**

```
Template Name: contact_template

Subject:
Nouveau message de {{from_name}}

Text:
Vous avez reçu un nouveau message depuis votre site SUKOZEN

Nom: {{from_name}}
Email: {{from_email}}
{{#phone}}Téléphone: {{phone}}{{/phone}}
{{#city}}Ville: {{city}}{{/city}}

Message:
{{message}}

---

Répondez à: {{from_email}}
```

**À la fin, tu verras le "Template ID"** (ex: `template_abc123xyz`)
- Copie ce Template ID

---

## Étape 4 : Créer un template pour la Newsletter

1. Clique encore sur **"Create New Template"**
2. **Remplissez comme ceci :**

**Template 2 : Newsletter Inscription**

```
Template Name: newsletter_template

Subject:
Nouvel abonné à la newsletter SUKOZEN

Text:
Nouvel abonné à la newsletter SUKOZEN

Email: {{subscriber_email}}

Vous pouvez ajouter cette adresse à votre liste de diffusion.
```

**Copie ce deuxième Template ID** (ex: `template_xyz789`)

---

## Étape 5 : Récupérer ta Public Key

1. Va dans **"Account"** (menu de gauche)
2. Clique sur l'onglet **"API Keys"**
3. Tu verras ta **"Public Key"** (commence par `pk_...`)
4. **Copie-la** (tu la besoin pour la suite)

---

## Étape 6 : Configurer le site SUKOZEN

1. Ouvre le fichier **`emailjs-config.js`** dans le dossier `C:\Users\jojo3\Desktop\SUKOZEN\`

2. **Remplace les valeurs** par les tiennes :

```javascript
const EMAILJS_CONFIG = {
  serviceID: 'service_abc123xyz',              // ← Ton Service ID
  contactTemplateID: 'template_abc123xyz',     // ← Template Contact ID
  newsletterTemplateID: 'template_xyz789',     // ← Template Newsletter ID
  publicKey: 'pk_abc123xyz789'                 // ← Ta Public Key
};
```

**Où trouver chaque valeur :**
- **Service ID** → Email Services (étape 2a)
- **Template IDs** → Email Templates (étape 3 & 4)
- **Public Key** → Account → API Keys (étape 5)

3. **Enregistre le fichier** (Ctrl+S)

---

## Étape 7 : Tester !

1. Ouvre le site : http://localhost:5500/index.html
2. Va en bas et remplis le formulaire **Contact**
3. Clique sur **"Envoyer le message"**
4. **Vérifie ta boîte mail** → tu dois recevoir l'email ! 📧

---

## Troubleshooting

### "Je ne reçois pas les emails"
1. Vérifie que les **IDs sont correctement copiés** dans `emailjs-config.js`
2. Regarde la **console du navigateur** (F12 → Console) pour les erreurs
3. Vérifie que tu as bien **connecté ton compte Gmail** à EmailJS

### "Erreur lors de l'envoi"
1. Ouvre la console du navigateur (F12)
2. Lis le message d'erreur
3. Vérifie que `publicKey` n'est pas `'PUBLIC_KEY_ICI'`

### "Les emails vont au spam"
- C'est normal au début avec EmailJS
- Marque les emails comme "Pas du spam" dans Gmail
- Après quelques emails, ils iront dans la boîte de réception

---

## C'est fait ! 🎉

Maintenant, chaque fois que quelqu'un :
- ✅ Remplit le **formulaire Contact** → tu reçois un email
- ✅ S'inscrit à la **Newsletter** → tu reçois l'adresse
- ✅ Demande un **dossier Franchise** → tu reçois tous les détails

Les emails arrivent directement dans ta boîte mail personnelle.

---

## Limites gratuites
- **200 emails/mois** (pour un site vitrine, c'est largement suffisant)
- Prévois de checker ta boîte mail régulièrement
- Pas de spam, c'est clean ! 💯
