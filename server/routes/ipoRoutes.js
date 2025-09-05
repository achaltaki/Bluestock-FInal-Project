const express = require('express');
const router = express.Router();
const Ipo = require('../models/Ipo'); // Adjust the path to your model as needed

// GET all IPOs
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const ipos = await Ipo.find(filter);
    res.json(ipos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// GET IPO by ID
router.get('/:id', async (req, res) => {
  try {
    const ipo = await Ipo.findById(req.params.id);
    if (!ipo) return res.status(404).json({ message: 'IPO not found' });
    res.json(ipo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST (Create a new IPO)
router.post('/', async (req, res) => {
  try {
    const ipo = new Ipo(req.body);
    const savedIpo = await ipo.save();
    res.status(201).json(savedIpo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT (Update IPO)
router.put('/:id', async (req, res) => {
  try {
    const updatedIpo = await Ipo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updatedIpo) return res.status(404).json({ message: 'IPO not found' });
    res.json(updatedIpo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE IPO
router.delete('/:id', async (req, res) => {
  try {
    const deletedIpo = await Ipo.findByIdAndDelete(req.params.id);
    if (!deletedIpo) return res.status(404).json({ message: 'IPO not found' });
    res.json({ message: 'IPO deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
