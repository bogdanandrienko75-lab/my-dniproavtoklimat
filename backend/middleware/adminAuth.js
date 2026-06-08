module.exports = (req, res, next) => {
  // Простая защита админки через заголовок x-admin-token
  const token = req.headers['x-admin-token'] || req.query.admin_token;
  if (!process.env.ADMIN_TOKEN) return res.status(403).json({ error: 'Admin token not configured' });
  if (!token || token !== process.env.ADMIN_TOKEN) return res.status(401).json({ error: 'Unauthorized' });
  next();
};
