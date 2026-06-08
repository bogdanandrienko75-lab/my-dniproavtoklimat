const express = require('express');
const router = express.Router();
const db = require('../models');

// Public settings endpoint (read-only)
router.get('/', async (req, res) => {
  try {
    const items = await db.Setting.findAll();
    const obj = {};
    items.forEach(i => { obj[i.key] = i.value; });
    res.json(obj);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
