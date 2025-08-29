// src/modules/product/api/v1/routers/productIntegratedRouter.js

import express from 'express';
import ProductIntegratedController from '../controllers/ProductIntegratedController.js';

const router = express.Router();

// =============================================
// PRODUCT CORE OPERATIONS
// =============================================

router.post('/products', ProductIntegratedController.createProduct);
router.get('/products', ProductIntegratedController.getAllProducts);
router.get('/products/:id', ProductIntegratedController.getProduct);
router.patch('/products/:id', ProductIntegratedController.updateProduct);
router.delete('/products/:id', ProductIntegratedController.deleteProduct);

// =============================================
// PRODUCT CATEGORY OPERATIONS
// =============================================

router.post('/categories', ProductIntegratedController.createCategory);
router.get('/categories', ProductIntegratedController.getAllCategories);
router.get('/categories/:id', ProductIntegratedController.getCategory);
router.patch('/categories/:id', ProductIntegratedController.updateCategory);
router.delete('/categories/:id', ProductIntegratedController.deleteCategory);

// =============================================
// PRODUCT ATTRIBUTE OPERATIONS
// =============================================

router.post('/attributes', ProductIntegratedController.createAttribute);
router.get('/attributes', ProductIntegratedController.getAllAttributes);
router.get('/attributes/:id', ProductIntegratedController.getAttribute);
router.patch('/attributes/:id', ProductIntegratedController.updateAttribute);
router.delete('/attributes/:id', ProductIntegratedController.deleteAttribute);

// =============================================
// PRODUCT ATTRIBUTE VALUE OPERATIONS
// =============================================

router.post('/attribute-values', ProductIntegratedController.createAttributeValue);
router.get('/attribute-values/:id', ProductIntegratedController.getAttributeValue);
router.get('/products/:productId/attribute-values', ProductIntegratedController.getAttributeValuesByProduct);
router.patch('/attribute-values/:id', ProductIntegratedController.updateAttributeValue);
router.delete('/attribute-values/:id', ProductIntegratedController.deleteAttributeValue);

// =============================================
// PRODUCT VARIANT OPERATIONS
// =============================================

router.post('/variants', ProductIntegratedController.createVariant);
router.get('/variants/:id', ProductIntegratedController.getVariant);
router.get('/products/:productId/variants', ProductIntegratedController.getVariantsByProduct);
router.patch('/variants/:id', ProductIntegratedController.updateVariant);
router.delete('/variants/:id', ProductIntegratedController.deleteVariant);

// =============================================
// PRODUCT-OUTLET RELATIONSHIP OPERATIONS
// =============================================

router.get('/products/:id/with-outlets', ProductIntegratedController.getProductWithOutlets);
router.get('/products/:id/outlets', ProductIntegratedController.getOutletsByProduct);

export default router;