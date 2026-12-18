'use strict';
const { mongoose } = require('../db');
const PoemCategorySchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  order: { type: Number, default: 0 },
  desc: String
}, { timestamps: true });
module.exports = mongoose.models.PoemCategory || mongoose.model('PoemCategory', PoemCategorySchema);
