// Formulaire de contact : le message est d'abord enregistré (jamais perdu), puis envoyé
// par e-mail si EMAIL_USER et EMAIL_PASS sont configurés.
const express = require('express');
const nodemailer = require('nodemailer');
const { rateLimit } = require('express-rate-limit');
const Message = require('../models/Message');

const router = express.Router();
const EMAIL_VALIDE = /^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[a-z]{2,24}$/i;

// 5 messages par heure et par IP au maximum (anti-spam).
const limiteContact = rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: 'draft-8', legacyHeaders: false });

function envoyerEmail({ name, email, message }) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return Promise.resolve(false);
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
  // L'expéditeur est toujours le compte du site : l'adresse du visiteur va dans replyTo.
  return transporter
    .sendMail({ from: process.env.EMAIL_USER, to: process.env.EMAIL_USER, replyTo: email, subject: `Portfolio : message de ${name}`, text: message })
    .then(() => true)
    .catch((err) => {
      console.error('Contact mail failed:', err.message);
      return false;
    });
}

router.post('/', limiteContact, async (req, res, next) => {
  try {
    const { name, email, message, website } = req.body || {};

    // Champ piège invisible pour les humains : rempli = robot. On répond « ok » sans rien faire.
    if (website) return res.status(201).json({ ok: true });

    const valide =
      typeof name === 'string' && name.trim().length > 0 && name.length <= 100 && !/[\r\n]/.test(name) &&
      typeof email === 'string' && email.length <= 254 && EMAIL_VALIDE.test(email) &&
      typeof message === 'string' && message.trim().length >= 10 && message.length <= 5000;
    if (!valide) return res.status(400).json({ error: 'Invalid input' });

    const enregistre = await Message.create({ name: name.trim(), email, message: message.trim() });
    const envoye = await envoyerEmail(enregistre);
    if (envoye) await Message.updateOne({ _id: enregistre._id }, { emailEnvoye: true });

    return res.status(201).json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
