module.exports = (sequelize, DataTypes) => {
  const Service = sequelize.define('Service', {
    title: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.TEXT },
    price_label: { type: DataTypes.STRING },
    image: { type: DataTypes.STRING },
    seo_title: { type: DataTypes.STRING },
    seo_description: { type: DataTypes.STRING }
  });
  return Service;
};