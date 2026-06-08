const express = require('express');
const router = express.Router();
const db = require('../models');

router.get('/', async (req, res) => {
  const services = await db.Service.findAll();
  res.json(services);
});

router.get('/:slug', async (req, res) => {
  const s = await db.Service.findOne({ where: { slug: req.params.slug } });
  if (!s) return res.status(404).json({ message: 'Not found' });
  res.json(s);
});

module.exports = router;
