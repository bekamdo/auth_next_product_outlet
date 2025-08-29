// src/modules/product/index.js

// Integrated Components
export { default as ProductIntegratedService } from './services/ProductIntegratedService.js';
export { default as ProductIntegratedController } from './api/v1/controllers/ProductIntegratedController.js';
export { default as ProductIntegratedRouter } from './api/v1/routers/productIntegratedRouter.js';

// Individual Services
export * as ProductService from './services/productService.js';
export * as ProductCategoryService from './services/productCategoryService.js';
export * as ProductAttributeService from './services/productAttributeService.js';
export * as ProductAttributeValueService from './services/productAttributeValueService.js';
export * as ProductVariantService from './services/productVariantService.js';

// Repositories
export * as ProductRepository from './repository/productRepository.js';
export * as ProductCategoryRepository from './repository/productCategoryRepository.js';
export * as ProductAttributeRepository from './repository/productAttributeRepository.js';
export * as ProductAttributeValueRepository from './repository/productAttributeValueRepository.js';
export * as ProductVariantRepository from './repository/productVariantRepository.js';
export * as ProductCategoryAssignmentRepository from './repository/productCategoryAssignmentRepository.js';

// Models
export { default as Product } from './models/product.js';
export { default as ProductCategory } from './models/productCategory.js';
export { default as ProductAttribute } from './models/productAttribute.js';
export { default as ProductAttributeValue } from './models/productAttributeValue.js';
export { default as ProductVariant } from './models/productVariant.js';
export { default as ProductCategoryAssignment } from './models/productCategoryAssignment.js';