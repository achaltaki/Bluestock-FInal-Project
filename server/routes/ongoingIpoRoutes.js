const express = require('express');
const router = express.Router();
const OngoingIpo = require('../models/OngoingIpo');

// GET all ongoing IPOs
router.get('/', async (req, res) => {
  try {
    const ipos = await OngoingIpo.find();
    res.json(ipos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new ongoing IPO
router.post('/', async (req, res) => {
  try {
    const newIpo = new OngoingIpo(req.body);
    await newIpo.save();
    res.status(201).json(newIpo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
