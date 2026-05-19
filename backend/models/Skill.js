const mongoose = require('mongoose');

const LangDescSchema = new mongoose.Schema({
  desc: { type: String, required: true }
}, { _id: false });

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  icon: String,
  color: String,
  en: LangDescSchema,
  fr: LangDescSchema
});

module.exports = mongoose.model('Skill', SkillSchema);
