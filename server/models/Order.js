'use strict';
const { mongoose } = require('../db');
const ItemSchema = new mongoose.Schema({
  slug: String, title: String, price: Number, qty: Number
}, { _id: false });
const OrderSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, index: true },
  customer: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    city: { type: String, required: true },
    address: { type: String, required: true },
    postal: { type: String, default: '' }
  },
  items: { type: [ItemSchema], required: true },
  shipping: { type: Number, default: 0 },
  total: { type: Number, required: true },
  payment: { type: String, default: 'پرداخت در محل' },
  delivery: { type: String, default: 'پست پیشتاز' },
  note: { type: String, default: '' },
  status: { type: String, enum: ['pending', 'shipped', 'delivered', 'canceled'], default: 'pending', index: true }
}, { timestamps: true });
module.exports = mongoose.models.Order || mongoose.model('Order', OrderSchema);
