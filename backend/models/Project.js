const mongoose = require('mongoose');

const LangSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true }
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  tags: [String],
  category: String,
  cover: String,
  fr: LangSchema,
  en: LangSchema,
  link: String,
  github: String
});

module.exports = mongoose.model('Project', ProjectSchema);
