'use strict';
const { mongoose } = require('../db');
const PoetSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  full: String,
  era: String,
  years: String,
  portrait: String,
  note: String
}, { timestamps: true });
module.exports = mongoose.models.Poet || mongoose.model('Poet', PoetSchema);
