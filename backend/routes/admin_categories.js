const express = require('express');
const router = express.Router();
const db = require('../models');
const adminAuth = require('../middleware/adminAuth');

router.use(adminAuth);

router.get('/', async (req, res) => {
  const cats = await db.Category.findAll();
  res.json(cats);
});

router.post('/', async (req, res) => {
  try {
    const c = await db.Category.create(req.body);
    res.json(c);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await db.Category.update(req.body, { where: { id } });
    const c = await db.Category.findByPk(id);
    res.json(c);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await db.Category.destroy({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
