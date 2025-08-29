// src/modules/products/api/validators/productCategoryValidator.js
import Joi from 'joi'

export const createProductCategorySchema = Joi.object({
  name: Joi.string().required()
});

export const updateProductCategorySchema = Joi.object({
  name: Joi.string().optional()
});

export const categoryQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(100).default(10)
});
