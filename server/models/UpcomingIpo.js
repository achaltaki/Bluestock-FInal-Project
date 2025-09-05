const mongoose = require('mongoose');

const ipoSchema = new mongoose.Schema({
  name: String,
  priceBand: String,
  openDate: String,
  closeDate: String,
  issueSize: String,
  issueType: String,
  listingDate: String
}, { timestamps: true });

module.exports = mongoose.model('Ipo', ipoSchema);
