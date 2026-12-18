'use strict';
const { mongoose } = require('../db');
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  phone: String
}, { timestamps: true });
module.exports = mongoose.models.User || mongoose.model('User', UserSchema);
