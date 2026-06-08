const express = require('express');
const router = express.Router();
const db = require('../models');
const adminAuth = require('../middleware/adminAuth');

router.use(adminAuth);

router.get('/', async (req, res) => {
  const { status, q, from, to } = req.query;
  const where = {};
  if (status) where.status = status;
  if (q) where[db.Sequelize.Op.or] = [ { name: { [db.Sequelize.Op.iLike]: `%${q}%` } }, { phone: { [db.Sequelize.Op.iLike]: `%${q}%` } } ];
  const requests = await db.Request.findAll({ where, order: [['createdAt','DESC']], limit: 100 });
  res.json(requests);
});

router.get('/:id', async (req, res) => {
  const r = await db.Request.findByPk(req.params.id);
  if (!r) return res.status(404).json({ error: 'Not found' });
  res.json(r);
});

router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await db.Request.update(req.body, { where: { id } });
    const r = await db.Request.findByPk(id);
    res.json(r);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await db.Request.destroy({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
