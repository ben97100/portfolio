# 🎵 Benoit Maillot Portfolio

Portfolio interactif développeur & DJ créé avec React.

## ✨ Fonctionnalités

- 🗺️ Carte interactive avec Leaflet
- 🎵 Audio Player avec visualiseur
- 💻 Terminal interactif
- 🌍 Multilingue FR/EN
- 📱 Responsive
- 📧 Formulaire de contact (EmailJS)

## 🛠️ Stack

- React 19
- Vite 7
- Leaflet
- EmailJS

## 🚀 Installation

```bash
cd frontend
npm install
npm run dev
```

## 📦 Build

```bash
npm run build
```

Le dossier `dist/` est prêt à être déployé sur Vercel/Netlify.

## 📝 Configuration

### EmailJS (pour le formulaire de contact)

1. Crée un compte sur [emailjs.com](https://www.emailjs.com/)
2. Modifie `src/componants/Contact/Contact.jsx` avec tes clés

### Données personnelles

Modifie les fichiers dans `src/data/` :
- `contact.js` - Réseaux sociaux, email
- `experiences.js` - Tes expériences
- `projects.js` - Tes projets
- `skills.js` - Tes compétences
