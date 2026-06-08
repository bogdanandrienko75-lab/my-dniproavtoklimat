const TelegramBot = require('node-telegram-bot-api');
const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;
let bot = null;
if (token) bot = new TelegramBot(token);

exports.sendRequestNotification = async (request) => {
  if (!bot || !chatId) return;
  const text = `Нова заявка:\nІм'я: ${request.name}\nТелефон: ${request.phone}\nМісто: ${request.city}\nТовар/Послуга: ${request.item_title || ''}\nКоментар: ${request.comment || ''}`;
  await bot.sendMessage(chatId, text);
};
