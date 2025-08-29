// modules/products/api/v1/routers/productRouter.js

import express from 'express';
import {
  productSchema,
  updateProductSchema,
  productQuerySchema
} from '../../validators/productValidator.js';

import * as productController from '../controllers/productController.js';
import validateBody, { validateQuery } from '../../../../../../middlewares/validate.js';

const router = express.Router();

// PRODUCTS
router.get('/search', productController.searchProducts);
router.get('/popular', productController.getPopularProducts);
router.get('/', validateQuery(productQuerySchema), productController.getAllProducts);
router.post('/', validateBody(productSchema), productController.createProduct);
router.get('/:id', productController.getProductById);
router.put('/:id', validateBody(updateProductSchema), productController.updateProduct);
router.delete('/:id', productController.deleteProduct);



export default router;
