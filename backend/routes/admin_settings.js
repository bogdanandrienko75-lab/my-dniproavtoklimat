const express = require('express');
const router = express.Router();
const db = require('../models');
const adminAuth = require('../middleware/adminAuth');

router.use(adminAuth);

// GET all settings as key:value
router.get('/', async (req, res) => {
  const items = await db.Setting.findAll();
  const obj = {};
  items.forEach(i => { obj[i.key] = i.value; });
  res.json(obj);
});

// PUT update multiple settings
router.put('/', async (req, res) => {
  try {
    const keys = Object.keys(req.body || {});
    for (const k of keys) {
      const [item, created] = await db.Setting.findOrCreate({ where: { key: k }, defaults: { value: req.body[k] } });
      if (!created) await item.update({ value: req.body[k] });
    }
    const items = await db.Setting.findAll();
    const obj = {};
    items.forEach(i => { obj[i.key] = i.value; });
    res.json(obj);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
