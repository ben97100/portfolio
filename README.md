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

### Backend (local)

Ouvrir un terminal pour le backend :

```bash
cd backend
npm install
npm start
```

Le backend écoute par défaut sur le port `5000`.

Si vous utilisez MongoDB localement, exportez la variable d'environnement `MONGO_URI` (ex: `mongodb://localhost:27017/portfolio`).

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

## 🔧 Variables d'environnement utiles

- `MONGO_URI` : chaîne de connexion MongoDB (ex: `mongodb://localhost:27017/portfolio`)
- `EMAIL_USER` et `EMAIL_PASS` : identifiants pour l'envoi d'emails (si utilisé)

Crée un fichier `.env` dans le dossier `backend/` contenant au minimum `MONGO_URI`.

## ✅ Tests

Front-end (Vitest + RTL) :

```bash
cd frontend
npx vitest run
```

Back-end (Jest + Supertest) :

```bash
cd backend
npm test
```

> Note : dans le CI GitHub Actions, le workflow `backend-ci.yml` démarre un service MongoDB et utilise la variable `MONGO_URI: mongodb://localhost:27017/testdb`.

## 🛠 Changements récents

- Normalisation des catégories de projets pour corriger le filtrage.
- Masquage de la section `Certifications` si elle est vide (message localisé).
- Ajustements CSS pour `Projects`, `Skills`, et ajout de styles pour `Blog`.
- Tests frontend rendus robustes contre les environnements sans `document`.
- Fermeture propre de la connexion Mongoose dans les tests backend pour éviter que Jest ne bloque en CI.

---

Si vous voulez que je pousse ces changements vers le remote (`git push`), dites-le moi.
