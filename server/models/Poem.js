'use strict';
const { mongoose } = require('../db');
const PoemSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  cat: { type: String, required: true, index: true },
  poet: { type: String, required: true, index: true },
  lines: { type: [String], default: [] },
  likes: { type: Number, default: 0 },
  date: { type: String, default: '' }
}, { timestamps: true });
module.exports = mongoose.models.Poem || mongoose.model('Poem', PoemSchema);
