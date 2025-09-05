const express = require('express');
const router = express.Router();
const NewListedIpo = require('../models/NewListedIpo');

// Get all new listed IPOs
router.get('/', async (req, res) => {
  try {
    const ipos = await NewListedIpo.find();
    res.json(ipos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new IPO
router.post('/', async (req, res) => {
  try {
    const newIpo = new NewListedIpo(req.body);
    await newIpo.save();
    res.status(201).json(newIpo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
