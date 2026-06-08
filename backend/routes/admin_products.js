const express = require('express');
const router = express.Router();
const db = require('../models');
const adminAuth = require('../middleware/adminAuth');
const upload = require('../utils/upload');

router.use(adminAuth);

router.get('/', async (req, res) => {
  const products = await db.Product.findAll({ include: [{ model: db.Category, as: 'category' }] });
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const p = await db.Product.findByPk(req.params.id, { include: [{ model: db.Category, as: 'category' }] });
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

router.post('/', upload.array('images', 10), async (req, res) => {
  try {
    const body = req.body;
    const images = (req.files || []).map(f => `/uploads/${f.filename}`);
    body.images = images;
    const p = await db.Product.create(body);
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', upload.array('images', 10), async (req, res) => {
  try {
    const id = req.params.id;
    const body = req.body;
    if (req.files && req.files.length) {
      const images = (req.files || []).map(f => `/uploads/${f.filename}`);
      body.images = images;
    }
    await db.Product.update(body, { where: { id } });
    const p = await db.Product.findByPk(id);
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await db.Product.destroy({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
