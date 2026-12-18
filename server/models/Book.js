'use strict';
const { mongoose } = require('../db');
const BookSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true },
  poetSlug: { type: String, required: true, index: true },
  price: { type: Number, required: true, min: 0 },
  oldPrice: { type: Number, default: 0 },
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  reviews: { type: Number, default: 0 },
  sold: { type: Number, default: 0 },
  pages: { type: Number, default: 0 },
  year: { type: Number, default: 1403 },
  binding: { type: String, default: 'شمیز' },
  stock: { type: Number, default: 0 },
  badge: { type: String, default: '' },
  image: { type: String, required: true },
  accent: { type: String, default: '#c9a227' },
  blurb: String,
  order: { type: Number, default: 99 }
}, { timestamps: true });
BookSchema.index({ title: 'text', blurb: 'text' });
module.exports = mongoose.models.Book || mongoose.model('Book', BookSchema);
