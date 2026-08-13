const mongoose = require('mongoose');

const LocationSchema = new mongoose.Schema({
  city: { type: String, required: true },
  state: { type: String },
  country: { type: String, required: true },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Location', LocationSchema);
