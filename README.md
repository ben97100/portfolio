# Rapport d'intrusion — portfolio de Benoît Maillot

Portfolio d'un étudiant Epitech (Bachelor, La Réunion) orienté cybersécurité et développement, présenté comme un rapport d'intrusion : dossiers de projets, rapports techniques, console interactive et mini-CTF.

- Site : <https://ben97100.github.io/portfolio>
- API : <https://portfolio-api-ben97100.onrender.com> (Render, offre gratuite)

[![CI](https://github.com/ben97100/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ben97100/portfolio/actions/workflows/ci.yml)

## Ce que fait le site

| Section | Contenu |
| --- | --- |
| Fiche signalétique | Profil, recherche de stage (5 avril → 31 juillet 2027), distinction Exegol |
| Distinctions | 1er de La Réunion de ma promo au CTF Exegol, certifications |
| Dossiers | 13 dossiers (dont le stage au CHU) filtrables (défense, attaque, IA, dev), chacun avec une fiche détaillée : contexte, rôle, réalisations, résultats. **Pièces à conviction** : vidéo du tableau de bord Wazuh pendant une attaque, captures réelles des projets lancés en local (Wazuh, Grafana, n8n, bancs de test) et mesures chiffrées (Lynis au CHU, fuites de Codename, robustesse du watermark d'Aegis sur 200 images) |
| Replay | Les 114 vraies alertes Wazuh d'un rejeu de la chaîne d'attaques de Sentinel X, rejouées dans le navigateur (compteurs, niveaux, techniques MITRE ATT&CK) |
| Rapports | Synthèses de write-ups CTF, **sans flag ni solution pas à pas** |
| État du système | Compteurs en direct (visites, agents, flags) et activité GitHub récente |
| Blindage | Les mesures de sécurité du site, avec la CSP réellement appliquée lue en direct dans le navigateur |
| Console | Terminal : `help`, `ls`, `cat`, `open`, `read`, `agent`, `submit`, `flags`, `agents`… avec historique (↑ ↓) et complétion (Tab) |
| Transmission | Formulaire de contact protégé (limite de débit, champ piège anti-robots), envoi par l'API de Resend |
| Partout | Avatar 3D (Three.js, chargé à la demande) qui accueille et parle via la synthèse vocale du navigateur, palette de commandes **Ctrl+K**, mode nuit, flux RSS des rapports (`rapports.xml`) |

Le site reste entièrement utilisable quand l'API dort (Render endort l'instance gratuite après ~15 min sans visite) : projets et rapports ont une copie de secours embarquée, et les flags se vérifient hors ligne par empreinte SHA-256. Les compteurs attendent le réveil du serveur puis s'affichent seuls, et le workflow `reveil-api.yml` garde l'API éveillée de 8 h à minuit (heure de La Réunion), dans le quota gratuit de Render.

### Mini-CTF

Quatre flags sont cachés sur le site. Choisis un nom d'agent dans la console (`agent <pseudo>`), puis valide-les avec `submit <flag>`. La commande `flags` donne les indices, `agents` affiche le tableau des scores. Le serveur ne connaît que les empreintes SHA-256 des flags.

## Architecture

```text
frontend/   React 19 + TypeScript strict + Vite 8, react-router 7 — publié sur GitHub Pages
backend/    Express 5 + Mongoose 9 (MongoDB) — conteneur Docker sur Render, base MongoDB Atlas
docs/       maquette du design
```

## Démarrer en local

Prérequis : Node 22, Docker (pour MongoDB).

```bash
# Base de données
docker run -d --name mongo-portfolio -p 27017:27017 mongo:7

# API (port 5000)
cd backend
npm ci
MONGO_URI=mongodb://localhost:27017/portfolio npm run migrate   # charge projets et rapports
MONGO_URI=mongodb://localhost:27017/portfolio npm start

# Site (port 5173)
cd ../frontend
npm ci
VITE_API_URL=http://localhost:5000 npm run dev
```

Ou en une commande : `docker compose up --build` (site sur le port 5174, API sur le port 3001).

## API

Toutes les routes sont sous `/api`. Elles sont limitées à 300 requêtes par 15 minutes et par IP, avec des limites plus strictes sur les routes d'écriture.

| Méthode | Route | Rôle |
| --- | --- | --- |
| GET | `/api/health` | État du serveur et de la base |
| GET | `/api/projects`, `/api/projects/:id` | Projets (FR/EN, détails) |
| GET | `/api/skills` | Compétences |
| GET | `/api/posts`, `/api/posts/:id` | Rapports techniques (la liste n'inclut pas le contenu) |
| POST | `/api/visite` | Ajoute une visite au compteur du jour (une par session), sans cookie ni IP stockée |
| GET | `/api/stats` | Visites, agents, flags capturés, nombre de projets et de rapports |
| GET | `/api/github` | Activité publique GitHub récente (cache de 30 minutes) |
| GET | `/api/ctf/flags` | Liste et indices des flags (jamais les flags eux-mêmes) |
| POST | `/api/ctf/submit` | `{ flag, pseudo }` → validation, 20 essais par 15 minutes |
| GET | `/api/ctf/scoreboard` | Top 10 des agents |
| POST | `/api/contact` | `{ name, email, message }` → message enregistré et envoyé par e-mail, 5 par heure |
| GET | `/api/admin/messages` | Messages reçus (jeton administrateur requis) |
| PATCH | `/api/admin/messages/:id/lu` | Marquer un message comme lu |

### Variables d'environnement du backend

| Variable | Obligatoire | Rôle |
| --- | --- | --- |
| `MONGO_URI` | oui | Chaîne de connexion MongoDB |
| `PORT` | non | Port d'écoute (5000 par défaut) |
| `ADMIN_TOKEN` | non | Jeton des routes `/api/admin` : 32 caractères minimum, sinon ces routes répondent 404 |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | non | Envoi des messages par l'API de Resend vers `CONTACT_EMAIL` (l'adresse du compte Resend). Seule option sur l'offre gratuite de Render, qui bloque le SMTP |
| `EMAIL_USER`, `EMAIL_PASS` | non | Envoi SMTP par Gmail (mot de passe d'application), pour un hébergeur qui autorise le SMTP. Sans aucune de ces variables, les messages sont seulement enregistrés |
| `GITHUB_USER` | non | Compte dont on affiche l'activité (`ben97100` par défaut) |
| `GITHUB_TOKEN` | non | Jeton en lecture seule, pour relever la limite de l'API GitHub |
| `EXTRA_ORIGINS` | non | Origines CORS supplémentaires, séparées par des virgules |

Côté frontend, une seule variable : `VITE_API_URL`.

### Lire les messages reçus

```bash
# Générer le jeton une fois, puis le coller dans Render > Environment > ADMIN_TOKEN
openssl rand -hex 32

curl -H "Authorization: Bearer <jeton>" https://portfolio-api-ben97100.onrender.com/api/admin/messages
```

## Tests et qualité

```bash
cd frontend
npm run typecheck   # TypeScript en mode strict
npm run lint        # ESLint + typescript-eslint (React, hooks, accessibilité jsx-a11y)
npm test            # Vitest + Testing Library
npm run test:e2e    # Playwright sur le site construit, bureau et mobile, API coupée

cd ../backend
npm test            # node:test + supertest (MongoDB requis)
```

La CI (`.github/workflows/ci.yml`) lance à chaque pull request : lint, tests et build du frontend, tests e2e Playwright, tests de l'API contre un vrai MongoDB, détection de secrets (gitleaks, tout l'historique) et audit des dépendances. La branche `main` est protégée : fusion uniquement par pull request avec tous les contrôles au vert.

## Sécurité

- CSP stricte injectée au build (GitHub Pages ne permet pas d'en-têtes HTTP), protection contre le clickjacking, aucune ressource externe (polices hébergées sur le site).
- API : helmet, CORS sur liste blanche, corps limités à 10 ko, validation des entrées, filtres Mongo assainis, limites de débit, erreurs 500 sans détails.
- Image Docker Node 22 qui tourne sans droits root, avec contrôle de santé.
- Les failles se signalent en privé : voir [SECURITY.md](SECURITY.md).

## Déploiement

- **Frontend** : automatique à chaque fusion dans `main` (`frontend-deploy.yml`), après les tests.
- **Base de données** : cluster gratuit MongoDB Atlas. Créer un utilisateur dédié, autoriser l'accès réseau `0.0.0.0/0` (Render gratuit n'a pas d'IP fixe), copier la chaîne `mongodb+srv://…`.
- **Backend** : Render > New > Blueprint > ce dépôt. `render.yaml` crée le service Docker gratuit ; saisir les secrets (`MONGO_URI`, `ADMIN_TOKEN`, etc.) quand Render les demande. Chaque fusion dans `main` redéploie l'API.
- **Données** : une fois, puis à chaque changement de `backend/data/` : `cd backend && MONGO_URI='<chaîne Atlas>' npm run migrate`.

## Licence

Tous droits réservés : voir [LICENSE](LICENSE). Le code est consultable, mais ni le contenu ni le design ne peuvent être réutilisés sans autorisation. Polices Anton et JetBrains Mono sous licence SIL OFL (`frontend/public/fonts/OFL.txt`).
