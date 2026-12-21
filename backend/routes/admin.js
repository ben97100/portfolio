// Espace admin : lire les messages reçus. Protégé par un jeton secret (variable ADMIN_TOKEN,
// 32 caractères minimum). Sans jeton configuré, l'espace admin est désactivé.
const crypto = require('crypto');
const express = require('express');
const { rateLimit } = require('express-rate-limit');
const Message = require('../models/Message');
const Visit = require('../models/Visit');

const router = express.Router();

// 10 tentatives par 15 minutes : deviner le jeton est impossible en pratique.
router.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-8', legacyHeaders: false }));

router.use((req, res, next) => {
  const attendu = process.env.ADMIN_TOKEN || '';
  if (attendu.length < 32) return res.status(404).json({ error: 'Not found' });

  const recu = (req.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const a = crypto.createHash('sha256').update(recu).digest();
  const b = crypto.createHash('sha256').update(attendu).digest();
  if (!crypto.timingSafeEqual(a, b)) return res.status(401).json({ error: 'Unauthorized' });
  return next();
});

// Provenance des visites sur 30 jours (LinkedIn, GitHub, direct…), réservée à l'administrateur.
router.get('/visites', async (req, res, next) => {
  try {
    const depuis = new Date(Date.now() - 29 * 86400000).toISOString().slice(0, 10);
    const jours = await Visit.find({ jour: { $gte: depuis } }).sort({ jour: -1 }).lean();
    const sources = {};
    for (const j of jours) for (const [cle, n] of Object.entries(j.sources || {})) sources[cle] = (sources[cle] || 0) + n;
    res.json({ total: jours.reduce((n, j) => n + j.total, 0), sources, jours: jours.map(({ jour, total }) => ({ jour, total })) });
  } catch (err) {
    next(err);
  }
});

router.get('/messages', async (req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(100).lean();
    res.json(messages);
  } catch (err) {
    next(err);
  }
});

router.patch('/messages/:id/lu', async (req, res, next) => {
  try {
    if (!/^[a-f0-9]{24}$/.test(req.params.id)) return res.status(404).json({ error: 'Not found' });
    const r = await Message.updateOne({ _id: req.params.id }, { lu: true });
    res.status(r.matchedCount ? 204 : 404).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
