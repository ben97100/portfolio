// Statistiques publiques du site (« état du système ») et activité GitHub récente.
// Les visites sont comptées de façon anonyme : un compteur par jour, aucune IP, aucun cookie.
const express = require('express');
const { rateLimit } = require('express-rate-limit');
const Visit = require('../models/Visit');
const Solve = require('../models/Solve');
const Project = require('../models/Project');
const Post = require('../models/Post');

const router = express.Router();
const GITHUB_USER = process.env.GITHUB_USER || 'ben97100';
const CACHE_GITHUB_MS = 30 * 60 * 1000;
let cacheGithub = { quand: 0, donnees: null };

const aujourdhui = () => new Date().toISOString().slice(0, 10);
const SOURCES = new Set(['direct', 'linkedin', 'github', 'google', 'epitech', 'autre']);

router.post('/visite', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-8', legacyHeaders: false }), async (req, res, next) => {
  try {
    // Liste fermée : toute autre valeur devient « autre », rien d'arbitraire n'est stocké.
    const source = SOURCES.has(req.body?.source) ? req.body.source : 'autre';
    await Visit.updateOne({ jour: aujourdhui() }, { $inc: { total: 1, [`sources.${source}`]: 1 } }, { upsert: true });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

router.get('/stats', async (req, res, next) => {
  try {
    const depuis = new Date(Date.now() - 29 * 86400000).toISOString().slice(0, 10);
    const [total, recentes, flags, agents, projets, rapports] = await Promise.all([
      Visit.aggregate([{ $group: { _id: null, n: { $sum: '$total' } } }]),
      Visit.aggregate([{ $match: { jour: { $gte: depuis } } }, { $group: { _id: null, n: { $sum: '$total' } } }]),
      Solve.countDocuments(),
      Solve.distinct('pseudo'),
      Project.countDocuments(),
      Post.countDocuments(),
    ]);
    res.json({
      visites: total[0]?.n || 0,
      visites30j: recentes[0]?.n || 0,
      flagsTrouves: flags,
      agents: agents.length,
      projets,
      rapports,
    });
  } catch (err) {
    next(err);
  }
});

// Relais vers l'API publique de GitHub, mis en cache 30 minutes : le site affiche l'activité
// récente sans exposer de jeton et sans dépasser la limite de requêtes de GitHub.
async function lireActiviteGithub() {
  const entetes = { 'User-Agent': 'portfolio-api', Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) entetes.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const rep = await fetch(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=50`, { headers: entetes, signal: AbortSignal.timeout(5000) });
  if (!rep.ok) throw new Error(`GitHub ${rep.status}`);
  const evenements = await rep.json();
  return evenements
    .filter((e) => ['PushEvent', 'CreateEvent', 'PullRequestEvent', 'ReleaseEvent'].includes(e.type))
    .slice(0, 8)
    .map((e) => ({
      type: e.type.replace('Event', '').toLowerCase(),
      depot: e.repo?.name,
      commits: e.payload?.commits?.length || e.payload?.size || 0,
      date: e.created_at,
    }));
}

router.get('/github', async (req, res) => {
  if (cacheGithub.donnees && Date.now() - cacheGithub.quand < CACHE_GITHUB_MS) return res.json(cacheGithub.donnees);
  try {
    cacheGithub = { quand: Date.now(), donnees: await lireActiviteGithub() };
    return res.json(cacheGithub.donnees);
  } catch (err) {
    console.error('GitHub activity failed:', err.message);
    // GitHub indisponible : on renvoie la dernière version connue plutôt qu'une erreur.
    return res.json(cacheGithub.donnees || []);
  }
});

router._viderCacheGithub = () => {
  cacheGithub = { quand: 0, donnees: null };
};

module.exports = router;
