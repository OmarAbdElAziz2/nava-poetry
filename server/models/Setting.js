'use strict';
const { mongoose } = require('../db');
const SettingSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  value: { type: mongoose.Schema.Types.Mixed }
}, { timestamps: true });
module.exports = mongoose.models.Setting || mongoose.model('Setting', SettingSchema);
