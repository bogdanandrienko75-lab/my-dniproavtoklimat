module.exports = (sequelize, DataTypes) => {
  const Request = sequelize.define('Request', {
    name: { type: DataTypes.STRING },
    phone: { type: DataTypes.STRING },
    city: { type: DataTypes.STRING },
    comment: { type: DataTypes.TEXT },
    item_type: { type: DataTypes.STRING },
    item_title: { type: DataTypes.STRING },
    status: { type: DataTypes.STRING, defaultValue: 'нова' }
  });
  return Request;
};