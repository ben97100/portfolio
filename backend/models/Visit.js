const mongoose = require('mongoose');

// Compteur de visites anonyme : un document par jour, aucun identifiant de visiteur.
const VisitSchema = new mongoose.Schema({
  jour: { type: String, required: true, unique: true }, // AAAA-MM-JJ
  total: { type: Number, default: 0 },
});

module.exports = mongoose.model('Visit', VisitSchema);
