# SUKOZEN — Site vitrine

Site vitrine de **SUKOZEN**, réseau de distributeurs automatiques de produits asiatiques
ouverts 24h/24 (nems, samoussas, raviolis, nouilles, épicerie, snacks et boissons).

🌐 **Site en ligne :** https://sukozen.fr

## 📄 Pages

| Fichier | Description |
|---------|-------------|
| `index.html` | Page d'accueil (concept, produits, fonctionnement, FAQ, contact) |
| `franchise.html` | Page recrutement de franchisés |
| `localisation.html` | Carte et liste des distributeurs (« Où nous trouver ») |
| `mentions-legales.html` | Mentions légales et RGPD |

## 🗂️ Structure

```
.
├── index.html
├── franchise.html
├── localisation.html
├── mentions-legales.html
├── styles.css            # Feuille de style globale
├── script.js             # Menu, animations, formulaires
├── emailjs-config.js     # Configuration EmailJS (clés à renseigner)
├── favicon.svg
├── sitemap.xml           # Plan du site pour Google
├── robots.txt
├── Image/                # Visuels produits + machine (PNG + WebP)
└── google…​.html          # Fichier de vérification Google Search Console
```

## 🛠️ Technologies

- HTML5 / CSS3 / JavaScript (sans framework)
- Polices : Baloo 2 + Nunito Sans (Google Fonts)
- Images optimisées en WebP (avec fallback PNG)
- SEO : données structurées JSON-LD, Open Graph, sitemap, canonical
- Formulaires : [EmailJS](https://www.emailjs.com/)
- Carte : OpenStreetMap (embed sans clé API)

## 🎨 Identité

- Orange `#E8983A` · Vert `#4E9B2E` · Crème `#F7F3E8`

## 🚀 Déploiement

Site statique — tous les fichiers sont à uploader à la racine de l'hébergement
(OVH). Aucune étape de build n'est nécessaire.

## ⚙️ Configuration EmailJS

Renseigner les identifiants dans `emailjs-config.js`. Voir `EMAILJS_SETUP.md`
pour le guide pas à pas.
