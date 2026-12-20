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
  github: String
});

module.exports = mongoose.model('Project', ProjectSchema);
