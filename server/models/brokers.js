// brokers.model.js
const mongoose = require('mongoose');

const brokerSchema = new mongoose.Schema({
  name: String,
  logoUrl: String,
  rating: Number,
  reviews: String,      // e.g., "15K"
  accounts: String,     // e.g., "50.2K"
  charges: {
    accountOpening: String,
    maintenance: String,
    deliveryBrokerage: String,
    intradayBrokerage: String
  },
  offerings: {
    equity: Boolean,
    commodity: Boolean,
    currency: Boolean,
    futures: Boolean,
    options: Boolean
  },
  openAccountLink: String,
  learnMoreLink: String
});

module.exports = mongoose.model('Broker', brokerSchema);
