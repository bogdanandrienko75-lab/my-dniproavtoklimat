const express = require('express');
const router = express.Router();
const db = require('../models');
const adminAuth = require('../middleware/adminAuth');
const upload = require('../utils/upload');

router.use(adminAuth);

router.get('/', async (req, res) => {
  const services = await db.Service.findAll();
  res.json(services);
});

router.post('/', upload.single('image'), async (req, res) => {
  try {
    const body = req.body;
    if (req.file) body.image = `/uploads/${req.file.filename}`;
    const s = await db.Service.create(body);
    res.json(s);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const id = req.params.id;
    const body = req.body;
    if (req.file) body.image = `/uploads/${req.file.filename}`;
    await db.Service.update(body, { where: { id } });
    const s = await db.Service.findByPk(id);
    res.json(s);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await db.Service.destroy({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
