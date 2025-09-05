// models/Ipo.js
const mongoose = require('mongoose');

const ipoSchema = new mongoose.Schema({
  name: String,
  priceBand: String,
  openDate: String,
  closeDate: String,
  issueSize: String,
  issueType: String,
  listingDate: String,
  logo: String,
  status: {
    type: String,
    enum: ['Upcoming', 'Ongoing', 'New Listed'],
   
    required: true
  }
});

module.exports = mongoose.model('TotalIpo', ipoSchema);
