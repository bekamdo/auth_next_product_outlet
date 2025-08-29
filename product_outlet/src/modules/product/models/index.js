// src/modules/product/models/index.js

import Product from './product.js';
import ProductCategory from './productCategory.js';
import OutletProductAvailability from '../../outlet/models/OutletProductAvailability.js';
import ProductAttributeValue from './productAttributeValue.js';
import ProductCategoryAssignment from './productCategoryAssignment.js';
import ProductAttribute from './productAttribute.js';
import ProductVariant from './productVariant.js';


// Register model associations


export {
  Product,
  ProductCategory,
  OutletProductAvailability,
  ProductAttributeValue,
  ProductCategoryAssignment,
 ProductAttribute,
 ProductVariant

  
};
