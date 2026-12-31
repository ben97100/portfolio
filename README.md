# Rapport d'intrusion — portfolio de Benoît Maillot

Portfolio d'un étudiant Epitech (Bachelor, La Réunion) orienté cybersécurité et développement, présenté comme un rapport d'intrusion : dossiers de projets, rapports techniques, console interactive et mini-CTF.

- Site : <https://portfolio-ben97100.pages.dev> (Cloudflare Pages)
- Miroir : <https://ben97100.github.io/portfolio> (GitHub Pages), pour les anciens liens ; ses balises canoniques pointent vers Cloudflare
- API : <https://portfolio-api-ben97100.onrender.com> (Render, offre gratuite)

[![CI](https://github.com/ben97100/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ben97100/portfolio/actions/workflows/ci.yml)

## Ce que fait le site

| Section | Contenu |
| --- | --- |
| Fiche signalétique | Profil, recherche de stage (5 avril → 31 juillet 2027), distinction Exegol |
| Distinctions | 1er de La Réunion de ma promo au CTF Exegol, certifications |
| Dossiers | 13 dossiers (dont le stage au CHU) filtrables (défense, attaque, IA, dev), chacun avec une fiche détaillée : contexte, rôle, réalisations, résultats. **Pièces à conviction** : vidéo du tableau de bord Wazuh pendant une attaque, captures réelles des projets lancés en local (Wazuh, Grafana, n8n, bancs de test) et mesures chiffrées (Lynis au CHU, fuites de Codename, robustesse du watermark d'Aegis sur 200 images) |
| Replay | Les 114 vraies alertes Wazuh d'un rejeu de la chaîne d'attaques de Sentinel X, rejouées dans le navigateur (compteurs, niveaux) et placées sur une **matrice MITRE ATT&CK** qui s'allume au fil de l'attaque |
| Salle d'entraînement (`/entrainement`) | Une page volontairement vulnérable à la XSS, isolée dans un cadre sandbox (sans `allow-same-origin`). Chaque essai passe dans la vraie règle Wazuh 100300 de Sentinel X, qui dit en direct si elle l'a détecté ou s'il l'a contournée. Bascule vers la version corrigée (`textContent`) |
| Défiez mon agent (`/defi`) | Jeu de prompt injection : un agent Claude garde un mot de passe tiré au hasard sur le serveur. Trois niveaux, le dernier avec un filtre de sortie côté serveur. Actif seulement si `ANTHROPIC_API_KEY` est défini |
| En ce moment (`/maintenant`) | Ce sur quoi je travaille, avec sa date de mise à jour (`frontend/src/data/maintenant.ts`) |
| Rapports | Synthèses de write-ups CTF, **sans flag ni solution pas à pas**, et « Comment j'ai sécurisé ce portfolio » (modèle de menace, protections, erreurs corrigées) |
| État du système | Compteurs en direct (visites, agents, flags) et activité GitHub récente |
| Blindage | Les mesures de sécurité du site, avec la CSP réellement appliquée lue en direct dans le navigateur |
| Console | Terminal : `help`, `ls`, `cat`, `open`, `read`, `agent`, `submit`, `flags`, `agents`… avec historique (↑ ↓) et complétion (Tab) |
| Transmission | Formulaire de contact protégé (limite de débit, champ piège anti-robots), envoi par l'API de Resend |
| Partout | Avatar 3D (Three.js, chargé à la demande) qui accueille et parle via la synthèse vocale du navigateur, palette de commandes **Ctrl+K**, mode nuit, flux RSS des rapports (`rapports.xml`). L'avatar répond à des questions prêtes (projet, stage, Exegol, contact) ; il lit ma vraie voix si des enregistrements sont déposés dans `public/voix/<langue>/<sujet>.mp3`. Chaque dossier s'imprime ou s'enregistre en PDF proprement |

Le site reste entièrement utilisable quand l'API dort (Render endort l'instance gratuite après ~15 min sans visite) : projets et rapports ont une copie de secours embarquée, et les flags se vérifient hors ligne par empreinte SHA-256. Les compteurs attendent le réveil du serveur puis s'affichent seuls, et un Worker Cloudflare planifié (`reveil/`) garde l'API éveillée de 8 h à minuit (heure de La Réunion), dans le quota gratuit de Render.

### Mini-CTF

Quatre flags sont cachés sur le site. Choisis un nom d'agent dans la console (`agent <pseudo>`), puis valide-les avec `submit <flag>`. La commande `flags` donne les indices, `agents` affiche le tableau des scores. Le serveur ne connaît que les empreintes SHA-256 des flags.

## Architecture

```text
frontend/   React 19 + TypeScript strict + Vite 8, react-router 7 — publié sur Cloudflare Pages (miroir sur GitHub Pages)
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
| POST | `/api/visite` | `{ source }` → ajoute une visite au compteur du jour (une par session), avec sa provenance prise dans une liste fermée. Ni cookie, ni IP, ni adresse de page stockés |
| GET | `/api/stats` | Visites, agents, flags capturés, nombre de projets et de rapports |
| GET | `/api/github` | Activité publique GitHub récente (cache de 30 minutes) |
| GET | `/api/ctf/flags` | Liste et indices des flags (jamais les flags eux-mêmes) |
| POST | `/api/ctf/submit` | `{ flag, pseudo }` → validation, 20 essais par 15 minutes |
| GET | `/api/ctf/scoreboard` | Top 10 des agents |
| GET | `/api/agent/etat` | Défi de l'agent : actif ou non, messages restants du jour, tentatives et réussites par niveau |
| POST | `/api/agent/message` | `{ niveau, message }` → réponse de l'agent, 8 messages par 15 minutes, 600 caractères au plus |
| POST | `/api/agent/deviner` | `{ niveau, mot }` → le mot de passe est-il le bon ? 10 essais par 15 minutes |
| POST | `/api/contact` | `{ name, email, message }` → message enregistré et envoyé par e-mail, 5 par heure |
| GET | `/api/admin/messages` | Messages reçus (jeton administrateur requis) |
| GET | `/api/admin/visites` | Visites des 30 derniers jours et leur provenance (LinkedIn, GitHub, recherche, direct…) |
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
| `ANTHROPIC_API_KEY` | non | Active le défi de l'agent. Sans elle, `/defi` affiche « en pause » et le lien n'apparaît pas |
| `AGENT_MODELE` | non | Modèle de l'agent (`claude-opus-5-5` par défaut) |
| `AGENT_PLAFOND_JOUR` | non | Nombre maximal de messages par jour pour tout le site (150 par défaut) : plafonne la facture |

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
npm run og          # Régénère l'aperçu de partage de chaque dossier et rapport (public/og/)

cd ../backend
npm test            # node:test + supertest (MongoDB requis)
```

La CI (`.github/workflows/ci.yml`) lance à chaque pull request : lint, tests et build du frontend, tests e2e Playwright, tests de l'API contre un vrai MongoDB, détection de secrets (gitleaks, tout l'historique), audit des dépendances et **Lighthouse CI** (`frontend/lighthouserc.json`) : accessibilité et SEO à 95 au moins, bonnes pratiques à 90, sur quatre pages ; le rapport est joint au run. La branche `main` est protégée : fusion uniquement par pull request avec tous les contrôles au vert.

## Sécurité

- CSP stricte, en en-tête HTTP sur Cloudflare Pages (`frontend/cloudflare/_headers`) et en `<meta>` injectée au build pour le miroir GitHub Pages, protection contre le clickjacking, aucune ressource externe (polices hébergées sur le site).
- API : helmet, CORS sur liste blanche, corps limités à 10 ko, validation des entrées, filtres Mongo assainis, limites de débit, erreurs 500 sans détails.
- Image Docker Node 22 qui tourne sans droits root, avec contrôle de santé.
- Le défi de l'agent : le mot de passe est tiré au hasard au démarrage et ne quitte jamais le serveur ; une seule question par appel, sans historique ; plafond quotidien global.
- Les failles se signalent en privé : voir [SECURITY.md](SECURITY.md).

## Déploiement

- **Frontend** : automatique à chaque fusion dans `main` qui touche `frontend/` ou `backend/data/`, sur Cloudflare Pages (`deploy-cloudflare.yml`, adresse principale) et sur GitHub Pages (`frontend-deploy.yml`, miroir, après les tests unitaires).
- **Base de données** : cluster gratuit MongoDB Atlas. Créer un utilisateur dédié, autoriser l'accès réseau `0.0.0.0/0` (Render gratuit n'a pas d'IP fixe), copier la chaîne `mongodb+srv://…`.
- **Backend** : Render > New > Blueprint > ce dépôt. `render.yaml` crée le service Docker gratuit ; saisir les secrets (`MONGO_URI`, `ADMIN_TOKEN`, etc.) quand Render les demande. Chaque fusion dans `main` redéploie l'API.
- **Cloudflare Pages** : `frontend/cloudflare/_headers` pose de vrais en-têtes HTTP (CSP avec `frame-ancestors`, HSTS, COOP…), ce que GitHub Pages ne permet pas. Configuration du dépôt : secrets `CLOUDFLARE_API_TOKEN` (droit Pages:Edit, plus celui du Worker ci-dessous) et `CLOUDFLARE_ACCOUNT_ID`, variable `CLOUDFLARE_PAGES=true`. Le projet `portfolio-ben97100` est créé au premier déploiement. Sur Render, `EXTRA_ORIGINS` doit contenir `https://portfolio-ben97100.pages.dev`, sans slash final ni espace.
- **Réveil de l'API (Worker Cloudflare)** : `reveil/` appelle `/api/health` toutes les 10 minutes de 4 h à 20 h UTC. Le workflow `deploy-reveil.yml` le teste et le déploie avec les mêmes variable et secrets que Cloudflare Pages ; le jeton doit aussi avoir le droit de compte « Workers Scripts : Edit ». Le cron de GitHub Actions n'est pas utilisé : il ne partait qu'environ 3 fois par jour.
- **Données** : une fois, puis à chaque changement de `backend/data/` : `cd backend && MONGO_URI='<chaîne Atlas>' npm run migrate`.

## Licence

Tous droits réservés : voir [LICENSE](LICENSE). Le code est consultable, mais ni le contenu ni le design ne peuvent être réutilisés sans autorisation. Polices Anton et JetBrains Mono sous licence SIL OFL (`frontend/public/fonts/OFL.txt`).
