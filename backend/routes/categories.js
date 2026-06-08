const express = require('express');
const router = express.Router();
const db = require('../models');

router.get('/', async (req, res) => {
  const cats = await db.Category.findAll();
  res.json(cats);
});

module.exports = router;
