const mongoose = require('mongoose');

const LangSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true }
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  // Type de dossier affiché sur la fiche : detection, attack, ai-security, ai, web, data
  kind: String,
  // Taille de l'équipe (1 = solo). Absent si inconnu.
  team: Number,
  tags: [String],
  category: String,
  cover: String,
  fr: LangSchema,
  en: LangSchema,
  link: String,
  github: String,
  // Captures d'écran réelles du projet (chemin dans public/, dimensions, légende par langue).
  captures: [{ src: String, video: String, largeur: Number, hauteur: Number, fr: String, en: String, _id: false }],
  // Mesures chiffrées affichées en graphique à barres : { fr: {titre, note}, en: {…}, barres: [...] }.
  mesures: mongoose.Schema.Types.Mixed,
  entreprise: Boolean,
  // Fiche détaillée du dossier : contexte, rôle exact, réalisations et résultats (par langue).
  details: {
    fr: { contexte: String, role: String, realisations: [String], resultats: [String] },
    en: { contexte: String, role: String, realisations: [String], resultats: [String] },
  },
});

module.exports = mongoose.model('Project', ProjectSchema);
