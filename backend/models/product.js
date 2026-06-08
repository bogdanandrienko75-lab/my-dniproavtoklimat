module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    title: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    short_description: { type: DataTypes.TEXT },
    full_description: { type: DataTypes.TEXT },
    price: { type: DataTypes.STRING },
    availability: { type: DataTypes.STRING },
    condition: { type: DataTypes.STRING },
    brand: { type: DataTypes.STRING },
    equipment_type: { type: DataTypes.STRING },
    transport_type: { type: DataTypes.STRING },
    seo_title: { type: DataTypes.STRING },
    seo_description: { type: DataTypes.STRING },
    images: { type: DataTypes.JSONB, defaultValue: [] },
    alt: { type: DataTypes.STRING }
  });

  Product.associate = (models) => {
    Product.belongsTo(models.Category, { as: 'category' });
  };

  return Product;
};