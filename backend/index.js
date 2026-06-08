require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./models');

const productsRouter = require('./routes/products');
const requestsRouter = require('./routes/requests');
const categoriesRouter = require('./routes/categories');
const servicesRouter = require('./routes/services');
const adminProductsRouter = require('./routes/admin_products');
const adminCategoriesRouter = require('./routes/admin_categories');
const adminRequestsRouter = require('./routes/admin_requests');
const adminServicesRouter = require('./routes/admin_services');
const adminSettingsRouter = require('./routes/admin_settings');
const adminUploadRouter = require('./routes/admin_uploads');
const settingsRouter = require('./routes/settings');

const app = express();
app.use(cors());
app.use(express.json());

const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/products', productsRouter);
app.use('/api/requests', requestsRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/services', servicesRouter);
app.use('/api/admin/products', adminProductsRouter);
app.use('/api/admin/categories', adminCategoriesRouter);
app.use('/api/admin/requests', adminRequestsRouter);
app.use('/api/admin/services', adminServicesRouter);
app.use('/api/admin/settings', adminSettingsRouter);
app.use('/api/admin/upload', adminUploadRouter);
app.use('/api/settings', settingsRouter);

const PORT = process.env.PORT || 4000;

db.sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
  });
}).catch(err => {
  console.error('DB sync error', err);
});
