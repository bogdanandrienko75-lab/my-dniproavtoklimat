const express = require('express');
const router = express.Router();
const db = require('../models');

// GET /api/products - list with basic filters
router.get('/', async (req, res) => {
  const { category, brand, condition, transport_type, q, price_min, price_max } = req.query;
  const where = {};
  if (category) where['$category.slug$'] = category;
  if (brand) where.brand = brand;
  if (condition) where.condition = condition;
  if (transport_type) where.transport_type = transport_type;
  if (q) where.title = { [db.Sequelize.Op.iLike]: `%${q}%` };

  const products = await db.Product.findAll({
    where,
    include: [{ model: db.Category, as: 'category' }],
    limit: 100
  });
  res.json(products);
});

// GET /api/products/:slug
router.get('/:slug', async (req, res) => {
  const product = await db.Product.findOne({ where: { slug: req.params.slug }, include: [{ model: db.Category, as: 'category' }] });
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
});

module.exports = router;
