import Outlet from './Outlet.js';
import OutletContacts from './OutletContacts.js';
import OutletOperatingHour from './OutletOperatingHour.js';
import OutletReview from './OutletReview.js';
import OutletProducts from './OutletProducts.js';
import OutletLocation from './OutletLocation.js';
import OutletGeodata from './OutletGeodata.js';
import OutletProductAvailability from './OutletProductAvailability.js';
import Product from '../../product/models/product.js';

// Define relationships

// Outlet has many relationships
Outlet.hasMany(OutletContacts, {
  foreignKey: 'outlet_id',
  as: 'contacts',
  onDelete: 'CASCADE'
});

Outlet.hasMany(OutletOperatingHour, {
  foreignKey: 'outlet_id',
  as: 'operatingHours',
  onDelete: 'CASCADE'
});

Outlet.hasMany(OutletReview, {
  foreignKey: 'outlet_id',
  as: 'reviews',
  onDelete: 'CASCADE'
});

Outlet.hasMany(OutletLocation, {
  foreignKey: 'outlet_id',
  as: 'locations',
  onDelete: 'CASCADE'
});

Outlet.hasOne(OutletGeodata, {
  foreignKey: 'outlet_id',
  as: 'geodata',
  onDelete: 'CASCADE'
});

Outlet.hasMany(OutletProductAvailability, {
  foreignKey: 'outlet_id',
  as: 'productAvailability',
  onDelete: 'CASCADE'
});

// Reverse relationships
OutletContacts.belongsTo(Outlet, {
  foreignKey: 'outlet_id',
  as: 'outlet'
});

OutletOperatingHour.belongsTo(Outlet, {
  foreignKey: 'outlet_id',
  as: 'outlet'
});

OutletReview.belongsTo(Outlet, {
  foreignKey: 'outlet_id',
  as: 'outlet'
});

OutletLocation.belongsTo(Outlet, {
  foreignKey: 'outlet_id',
  as: 'outlet'
});

OutletGeodata.belongsTo(Outlet, {
  foreignKey: 'outlet_id',
  as: 'outlet'
});

OutletProductAvailability.belongsTo(Outlet, {
  foreignKey: 'outlet_id',
  as: 'outlet'
});

// Product relationships for OutletProductAvailability
OutletProductAvailability.belongsTo(Product, {
  foreignKey: 'product_id',
  as: 'product'
});

Product.hasMany(OutletProductAvailability, {
  foreignKey: 'product_id',
  as: 'outletAvailability'
});

// Many-to-many relationship through OutletProductAvailability
Outlet.belongsToMany(Product, {
  through: OutletProductAvailability,
  foreignKey: 'outlet_id',
  otherKey: 'product_id',
  as: 'products'
});

Product.belongsToMany(Outlet, {
  through: OutletProductAvailability,
  foreignKey: 'product_id',
  otherKey: 'outlet_id',
  as: 'outlets'
});

export {
  Outlet,
  OutletContacts,
  OutletOperatingHour,
  OutletReview,
  OutletProducts,
  OutletLocation,
  OutletGeodata,
  OutletProductAvailability,
  Product
};
