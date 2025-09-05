// brokers.routes.js
const express = require('express');
const router = express.Router();
const Broker = require('../models/brokers');

// GET all brokers
router.get('/', async (req, res) => {
  const brokers = await Broker.find();
  res.json(brokers);
});

// POST new broker
router.post('/', async (req, res) => {
  const broker = new Broker(req.body);
  await broker.save();
  res.status(201).json(broker);
});

module.exports = router;
