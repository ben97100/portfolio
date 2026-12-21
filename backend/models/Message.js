const mongoose = require('mongoose');

// Message reçu par le formulaire de contact. Jamais d'adresse IP stockée.
const MessageSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, maxlength: 254 },
  message: { type: String, required: true, maxlength: 5000 },
  emailEnvoye: { type: Boolean, default: false },
  lu: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Message', MessageSchema);
