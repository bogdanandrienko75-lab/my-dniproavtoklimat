const { Sequelize } = require('sequelize');
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
});
const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.Product = require('./product')(sequelize, Sequelize);
db.Category = require('./category')(sequelize, Sequelize);
db.Service = require('./service')(sequelize, Sequelize);
db.Request = require('./request')(sequelize, Sequelize);
db.Setting = require('./setting')(sequelize, Sequelize);

module.exports = db;
