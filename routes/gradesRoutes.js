const express = require('express');
const Grades = require('../models/Grades');
const router = express.Router();

// POST /api/grades - Add grades
router.post('/', async (req, res) => {
  try {
    const grades = new Grades(req.body);
    await grades.save();
    res.status(201).json(grades);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/grades - Get all grades
router.get('/', async (req, res) => {
  try {
    const grades = await Grades.find();
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;