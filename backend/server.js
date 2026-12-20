const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const nodemailer = require('nodemailer');
const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('./db');

// Import Mongoose Models
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Post = require('./models/Post');

// Neutralise les opérateurs MongoDB ($gt, $ne…) glissés dans les filtres : bloque l'injection NoSQL.
mongoose.set('sanitizeFilter', true);

// Connect to Database
connectDB();

const app = express();
const port = process.env.PORT || 5000;

// Derrière le proxy de Fly.io : nécessaire pour que la limite de débit voie la vraie IP du visiteur.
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
  'https://ben97100.github.io',
  'https://friendly-umbrella-92v9jz6.pages.github.io',
  ...(process.env.EXTRA_ORIGINS ? process.env.EXTRA_ORIGINS.split(',') : []),
];

app.use(cors({
  origin(origin, callback) {
    // Requêtes sans origine (curl, tests, santé du serveur) : autorisées, l'API est en lecture seule.
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(null, false);
  },
  methods: ['GET', 'POST'],
}));

// Corps de requête limités : évite d'épuiser la mémoire avec un envoi géant.
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));

// 300 requêtes / 15 min / IP sur toute l'API : freine l'aspiration massive et les abus.
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-8', legacyHeaders: false }));

// Identifiant de projet ou d'article : lettres minuscules, chiffres et tirets uniquement.
const ID_VALIDE = /^[a-z0-9-]{1,64}$/;

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

// --- API Routes using MongoDB ---

// GET all projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ _id: 1 }); // ordre du fichier projects.json
    res.json(projects);
  } catch (err) {
    console.error("Error fetching projects:", err);
    res.status(500).send('Server error');
  }
});

// GET a single project by ID
app.get('/api/projects/:id', async (req, res) => {
  try {
    if (!ID_VALIDE.test(req.params.id)) return res.status(404).send('Project not found');
    const project = await Project.findOne({ id: req.params.id });
    if (project) {
      res.json(project);
    } else {
      res.status(404).send('Project not found');
    }
  } catch (err) {
    console.error("Error fetching project:", err);
    res.status(500).send('Server error');
  }
});

// GET all skills
app.get('/api/skills', async (req, res) => {
  try {
    const skills = await Skill.find();
    res.json(skills);
  } catch (err) {
    console.error("Error fetching skills:", err);
    res.status(500).send('Server error');
  }
});

// GET all posts
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await Post.find().sort({ date: -1 }); // Sort by date descending
    res.json(posts);
  } catch (err) {
    console.error("Error fetching posts:", err);
    res.status(500).send('Server error');
  }
});

// GET a single post by ID
app.get('/api/posts/:id', async (req, res) => {
  try {
    if (!ID_VALIDE.test(req.params.id)) return res.status(404).send('Post not found');
    const post = await Post.findOne({ id: req.params.id });
    if (post) {
      res.json(post);
    } else {
      res.status(404).send('Post not found');
    }
  } catch (err) {
    console.error("Error fetching post:", err);
    res.status(500).send('Server error');
  }
});

// Formulaire de contact : 5 messages par heure et par IP au maximum (anti-spam).
const contactLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: 'draft-8', legacyHeaders: false });
const EMAIL_VALIDE = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[a-z]{2,24}$/i;

app.post('/api/contact', contactLimiter, (req, res) => {
  const { name, email, message, website } = req.body || {};

  // Champ piège invisible pour les humains : s'il est rempli, c'est un robot. On répond « ok » sans rien envoyer.
  if (website) return res.status(200).send('Message sent successfully!');

  const champsValides =
    typeof name === 'string' && name.trim().length > 0 && name.length <= 100 && !/[\r\n]/.test(name) &&
    typeof email === 'string' && EMAIL_VALIDE.test(email) &&
    typeof message === 'string' && message.trim().length > 0 && message.length <= 5000;
  if (!champsValides) return res.status(400).send('Invalid input.');

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  // L'expéditeur est toujours le compte du site : on n'usurpe jamais l'adresse du visiteur, elle va dans replyTo.
  transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `Portfolio : message de ${name.trim()}`,
    text: message,
  }, (error) => {
    if (error) {
      console.error('Contact mail failed:', error.message);
      return res.status(500).send('Something went wrong.');
    }
    return res.status(200).send('Message sent successfully!');
  });
});

// Toute autre route : 404 en JSON, sans détail interne.
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// Erreurs inattendues : on journalise côté serveur, on ne renvoie jamais la pile au visiteur.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Server error' : 'Bad request' });
});

// Only start the server if this file is run directly
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
  });
}

module.exports = app;
