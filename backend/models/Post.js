const mongoose = require('mongoose');

const PostContentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  summary: { type: String, required: true },
  content: { type: String, required: true }
}, { _id: false });

const PostSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  date: String,
  author: String,
  cover: String,
  tags: [String],
  fr: PostContentSchema,
  en: PostContentSchema
});

module.exports = mongoose.model('Post', PostSchema);
