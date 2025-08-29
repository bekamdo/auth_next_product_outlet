// src/modules/product/api/v1/routers/productCategoryRouter.js

import express from 'express';
import * as controller from '../controllers/productCategoryController.js';
import validateBody, {validateQuery} from '../../../../../../middlewares/validate.js';
import {
  createProductCategorySchema,
  updateProductCategorySchema,
  categoryQuerySchema
} from '../../validators/productCategoryValidator.js';

const router = express.Router();

// Create
router.post('/', validateBody(createProductCategorySchema), controller.createProductCategory);

// Read All
router.get('/', validateQuery(categoryQuerySchema), controller.getAllProductCategories);

// Read One
router.get('/:id', controller.getProductCategoryById);

// Update
router.put('/:id', validateBody(updateProductCategorySchema), controller.updateProductCategory);

// Delete (soft)
router.delete('/:id', controller.deleteProductCategory);

export default router;
