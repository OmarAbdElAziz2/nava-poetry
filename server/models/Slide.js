'use strict';
const { mongoose } = require('../db');
const SlideSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  image: String, art: String, kicker: String, title: String,
  subtitle: String, price: Number, href: String,
  order: { type: Number, default: 0 }
}, { timestamps: true });
module.exports = mongoose.models.Slide || mongoose.model('Slide', SlideSchema);
