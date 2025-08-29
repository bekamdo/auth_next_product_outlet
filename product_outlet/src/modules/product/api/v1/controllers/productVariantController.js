// src/modules/product/api/v1/controllers/productVariantController.js

import asyncHandler from 'express-async-handler';
import * as ProductVariantService from '../../../services/productVariantService.js';

export const createProductVariant = asyncHandler(async (req, res) => {
  const variant = await ProductVariantService.createProductVariant(req.body);
  res.status(201).json({ success: true, data: variant });
});

export const getProductVariantById = asyncHandler(async (req, res) => {
  const variant = await ProductVariantService.getProductVariantById(req.params.id);
  if (!variant) {
    return res.status(404).json({ success: false, message: 'Variant not found' });
  }
  res.json({ success: true, data: variant });
});

export const getVariantsByProductId = asyncHandler(async (req, res) => {
  const variants = await ProductVariantService.getVariantsByProductId(req.params.productId);
  res.json({ success: true, data: variants });
});

export const updateProductVariant = asyncHandler(async (req, res) => {
  const variant = await ProductVariantService.updateProductVariant(req.params.id, req.body);
  if (!variant) {
    return res.status(404).json({ success: false, message: 'Variant not found' });
  }
  res.json({ success: true, data: variant });
});

export const deleteProductVariant = asyncHandler(async (req, res) => {
  const deleted = await ProductVariantService.deleteProductVariant(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Variant not found' });
  }
  res.json({ success: true, message: 'Variant deleted successfully' });
});