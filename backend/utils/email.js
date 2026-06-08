const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

exports.sendRequestNotification = async (request) => {
  if (!process.env.ADMIN_EMAIL) return;
  const html = `Нова заявка:<br/>Ім'я: ${request.name}<br/>Телефон: ${request.phone}<br/>Місто: ${request.city}<br/>Товар/Послуга: ${request.item_title || ''}<br/>Коментар: ${request.comment || ''}`;
  await transporter.sendMail({ from: process.env.SMTP_USER, to: process.env.ADMIN_EMAIL, subject: 'Нова заявка з сайту', html });
};
