// src/modules/product/models/associations.js

import { Product, ProductCategory, } from './index.js'; 
import { Outlet, OutletContacts, OutletHour, OutletReview } from "./../../outlet/models/index.js"
import OutletLocation from '../../outlet/models/OutletLocation.js';
import OutletGeodata from '../../outlet/models/OutletGeodata.js';


ProductCategory.hasMany(ProductCategory, {
  foreignKey: 'parent_id',
  as: 'subcategories',
});
ProductCategory.belongsTo(ProductCategory, {
  foreignKey: 'parent_id',
  as: 'parentCategory',
});

Product.belongsToMany(ProductCategory, {
  through: ProductCategoryAssignment,
  foreignKey: 'product_id',
  otherKey: 'category_id',
});

ProductCategory.belongsToMany(Product, {
  through: ProductCategoryAssignment,
  foreignKey: 'category_id',
  otherKey: 'product_id',
});

Product.hasMany(ProductAttributeValue, { foreignKey: 'product_id' });
ProductAttributeValue.belongsTo(Product, { foreignKey: 'product_id' });

ProductAttribute.hasMany(ProductAttributeValue, { foreignKey: 'attribute_id' });
ProductAttributeValue.belongsTo(ProductAttribute, { foreignKey: 'attribute_id' });

Outlet.hasMany(OutletLocation, { foreignKey: 'outlet_id' });
Outlet.hasMany(OutletContacts, { foreignKey: 'outlet_id' });
Outlet.hasMany(OutletHour, { foreignKey: 'outlet_id' });
Outlet.hasMany(OutletReview, { foreignKey: 'outlet_id' });
Outlet.hasOne(OutletGeodata, { foreignKey: 'outlet_id' });

Outlet.belongsToMany(Product, {
  through: OutletProduct,
  foreignKey: 'outlet_id',
  otherKey: 'product_id',
});
Product.belongsToMany(Outlet, {
  through: OutletProduct,
  foreignKey: 'product_id',
  otherKey: 'outlet_id',
});

