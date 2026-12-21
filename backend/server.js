// API du portfolio « Rapport d'intrusion ».
// Rôles : contenus (projets, rapports techniques, compétences), mini-CTF avec tableau des agents,
// formulaire de contact avec boîte de réception admin, statistiques anonymes et activité GitHub.
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('./db');

const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Post = require('./models/Post');

// Neutralise les opérateurs MongoDB ($gt, $ne…) glissés dans les filtres : bloque l'injection NoSQL.
mongoose.set('sanitizeFilter', true);

connectDB();

const app = express();
const port = process.env.PORT || 5000;

// Derrière le proxy de Fly.io : nécessaire pour que les limites de débit voient la vraie IP.
app.set('trust proxy', 1);
app.disable('x-powered-by');

// En-têtes de sécurité (HSTS, nosniff, frameguard, CSP stricte : l'API ne sert que du JSON).
app.use(helmet({
  contentSecurityPolicy: { directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] } },
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:4173',
  'https://ben97100.github.io',
  // Site de ben97100/portfolio, servi via le domaine personnalisé kazops.me (HTTP tant que le certificat n'est pas émis).
  'https://kazops.me',
  'http://kazops.me',
  'https://friendly-umbrella-92v9jz6.pages.github.io',
  ...(process.env.EXTRA_ORIGINS ? process.env.EXTRA_ORIGINS.split(',') : []),
];

app.use(cors({
  origin(origin, callback) {
    // Requêtes sans origine (curl, tests, sonde de santé) : autorisées.
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(null, false);
  },
  methods: ['GET', 'POST'],
}));

// Corps de requête limités : évite d'épuiser la mémoire avec un envoi géant.
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));

// Un des flags du mini-CTF voyage dans les en-têtes : visible dans l'onglet Réseau du navigateur.
app.use('/api', (req, res, next) => {
  res.set('X-Rapport-Flag', 'flag{les_en_tetes_parlent}');
  next();
});

// 300 requêtes / 15 min / IP sur toute l'API : freine l'aspiration massive et les abus.
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-8', legacyHeaders: false }));

// Identifiant de projet ou d'article : lettres minuscules, chiffres et tirets uniquement.
const ID_VALIDE = /^[a-z0-9-]{1,64}$/;

app.get('/', (req, res) => res.json({ service: 'portfolio-api', docs: 'https://github.com/ben97100/portfolio#api' }));

// Sonde de santé : sert aussi à réveiller le serveur Fly.io avant les autres requêtes.
app.get('/api/health', (req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'up' : 'down' });
});

app.get('/api/projects', async (req, res, next) => {
  try {
    res.json(await Project.find().sort({ _id: 1 }).lean()); // ordre du fichier projects.json
  } catch (err) {
    next(err);
  }
});

app.get('/api/projects/:id', async (req, res, next) => {
  try {
    if (!ID_VALIDE.test(req.params.id)) return res.status(404).json({ error: 'Not found' });
    const project = await Project.findOne({ id: req.params.id }).lean();
    return project ? res.json(project) : res.status(404).json({ error: 'Not found' });
  } catch (err) {
    return next(err);
  }
});

app.get('/api/skills', async (req, res, next) => {
  try {
    res.json(await Skill.find().lean());
  } catch (err) {
    next(err);
  }
});

// Rapports techniques (synthèses de write-ups), du plus récent au plus ancien.
app.get('/api/posts', async (req, res, next) => {
  try {
    // La liste n'envoie pas le contenu complet : plus léger, et le contenu est chargé à l'ouverture.
    res.json(await Post.find().sort({ date: -1 }).select('-fr.content -en.content').lean());
  } catch (err) {
    next(err);
  }
});

app.get('/api/posts/:id', async (req, res, next) => {
  try {
    if (!ID_VALIDE.test(req.params.id)) return res.status(404).json({ error: 'Not found' });
    const post = await Post.findOne({ id: req.params.id }).lean();
    return post ? res.json(post) : res.status(404).json({ error: 'Not found' });
  } catch (err) {
    return next(err);
  }
});

app.use('/api/ctf', require('./routes/ctf'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api', require('./routes/stats'));

// Toute autre route : 404 en JSON, sans détail interne.
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// Erreurs inattendues : journalisées côté serveur, jamais renvoyées au visiteur.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Server error' : 'Bad request' });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
  });
}

module.exports = app;
