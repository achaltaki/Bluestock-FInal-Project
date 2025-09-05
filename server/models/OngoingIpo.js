// models/OngoingIpo.js
const mongoose = require('mongoose');

const OngoingIpoSchema = new mongoose.Schema({
  name: String,
  logo: String,
  priceBand: String,
  openDate: String,
  closeDate: String,
  issueSize: String,
  issueType: String,
  listingDate: String
});

module.exports = mongoose.model('OngoingIpo', OngoingIpoSchema);
