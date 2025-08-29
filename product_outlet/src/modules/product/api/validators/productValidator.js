// src/modules/products/api/validators/productValidator.js
import Joi from 'joi'

export const productSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().optional(),
  short_description: Joi.string().optional(),
  certification_status: Joi.string().optional(),
  certification_body: Joi.string().optional(),
  certification_id: Joi.string().optional(),
  certification_valid_until: Joi.date().optional(),
  categoryId: Joi.string().uuid().required()
})

export const productQuerySchema = Joi.object({
  name: Joi.string().optional(),
  categoryId: Joi.string().uuid().optional(),
  page: Joi.number().integer().min(1).default(1),
  pageSize: Joi.number().integer().min(1).max(100).default(10),
  q: Joi.string().optional(),
  category: Joi.string().uuid().optional(),
})

export const updateProductSchema = Joi.object({
  name: Joi.string().optional(),
  description: Joi.string().optional(),
  short_description: Joi.string().optional(),
  certification_status: Joi.string().optional(),
  certification_body: Joi.string().optional(),
  certification_id: Joi.string().optional(),
  certification_valid_until: Joi.date().optional(),
  categoryId: Joi.string().uuid().optional()
})
