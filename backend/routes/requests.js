const express = require('express');
const router = express.Router();
const db = require('../models');
const email = require('../utils/email');
const telegram = require('../utils/telegram');

router.post('/', async (req, res) => {
  const { name, phone, city, comment, item_type, item_title } = req.body;
  try {
    const r = await db.Request.create({ name, phone, city, comment, item_type, item_title });
    // send notifications
    email.sendRequestNotification(r).catch(console.error);
    telegram.sendRequestNotification(r).catch(console.error);
    res.json({ success: true, message: 'Дякуємо! Ваша заявка прийнята. Ми зв\'яжемося з вами найближчим часом.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Помилка сервера' });
  }
});

module.exports = router;
