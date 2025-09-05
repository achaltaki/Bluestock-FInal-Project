const mongoose = require('mongoose');

const newListedIpoSchema = new mongoose.Schema({
  name: String,
  logo: String,
  ipoPrice: String,
  listingPrice: String,
  listingGain: String,
  listingDate: String,
  cmp: String,
  currentReturn: String,
});

module.exports = mongoose.model('NewListedIpo', newListedIpoSchema);
