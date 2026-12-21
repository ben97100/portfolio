// Mini-CTF du portfolio : des flags sont cachés sur le site, les visiteurs les soumettent ici.
// Le serveur ne connaît que l'empreinte SHA-256 de chaque flag : même en lisant ce dépôt,
// on ne peut pas les deviner.
const crypto = require('crypto');
const express = require('express');
const { rateLimit } = require('express-rate-limit');
const Solve = require('../models/Solve');
const FLAGS = require('../data/flags.json');

const router = express.Router();
const PSEUDO_VALIDE = /^[A-Za-z0-9_-]{3,20}$/;

const empreinte = (valeur) => crypto.createHash('sha256').update(valeur).digest();

// Comparaison en temps constant : le temps de réponse ne révèle rien sur le flag.
function trouverFlag(proposition) {
  const recu = empreinte(proposition);
  return FLAGS.find((f) => crypto.timingSafeEqual(recu, Buffer.from(f.sha256, 'hex'))) || null;
}

// 20 tentatives par 15 minutes et par IP : le bruteforce n'a aucune chance.
const limiteSoumission = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-8', legacyHeaders: false });

router.get('/flags', (req, res) => {
  // Liste publique : noms et indices, jamais les flags.
  res.json(FLAGS.map(({ id, fr, en, indiceFr, indiceEn }) => ({ id, fr, en, indiceFr, indiceEn })));
});

router.post('/submit', limiteSoumission, async (req, res, next) => {
  try {
    const { flag, pseudo } = req.body || {};
    if (typeof flag !== 'string' || flag.length > 100) return res.status(400).json({ error: 'Invalid flag' });
    if (typeof pseudo !== 'string' || !PSEUDO_VALIDE.test(pseudo)) {
      return res.status(400).json({ error: 'Invalid pseudo' });
    }

    const trouve = trouverFlag(flag.trim());
    if (!trouve) return res.status(200).json({ ok: false });

    let nouveau = true;
    try {
      await Solve.create({ pseudo, flagId: trouve.id });
    } catch (err) {
      if (err.code !== 11000) throw err; // 11000 : déjà validé par cet agent
      nouveau = false;
    }
    const total = await Solve.countDocuments({ pseudo });
    return res.status(200).json({ ok: true, nouveau, flag: { id: trouve.id, fr: trouve.fr, en: trouve.en }, total, sur: FLAGS.length });
  } catch (err) {
    return next(err);
  }
});

router.get('/scoreboard', async (req, res, next) => {
  try {
    const agents = await Solve.aggregate([
      { $group: { _id: '$pseudo', flags: { $sum: 1 }, dernier: { $max: '$createdAt' } } },
      { $sort: { flags: -1, dernier: 1 } },
      { $limit: 10 },
    ]);
    const parFlag = await Solve.aggregate([{ $group: { _id: '$flagId', trouves: { $sum: 1 } } }]);
    res.json({
      sur: FLAGS.length,
      agents: agents.map((a) => ({ pseudo: a._id, flags: a.flags, dernier: a.dernier })),
      flags: FLAGS.map((f) => ({ id: f.id, fr: f.fr, en: f.en, trouves: parFlag.find((p) => p._id === f.id)?.trouves || 0 })),
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
