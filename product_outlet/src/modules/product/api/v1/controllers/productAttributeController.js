// src/modules/product/api/v1/controllers/productAttributeController.js

import asyncHandler from 'express-async-handler';
import * as ProductAttributeService from '../../../services/productAttributeService.js';

export const createProductAttribute = asyncHandler(async (req, res) => {
  const attribute = await ProductAttributeService.createProductAttribute(req.body);
  res.status(201).json({ success: true, data: attribute });
});

export const getAllProductAttributes = asyncHandler(async (req, res) => {
  const attributes = await ProductAttributeService.getAllProductAttributes();
  res.json({ success: true, data: attributes });
});

export const getProductAttributeById = asyncHandler(async (req, res) => {
  const attribute = await ProductAttributeService.getProductAttributeById(req.params.id);
  if (!attribute) {
    return res.status(404).json({ success: false, message: 'Attribute not found' });
  }
  res.json({ success: true, data: attribute });
});

export const updateProductAttribute = asyncHandler(async (req, res) => {
  const attribute = await ProductAttributeService.updateProductAttribute(req.params.id, req.body);
  if (!attribute) {
    return res.status(404).json({ success: false, message: 'Attribute not found' });
  }
  res.json({ success: true, data: attribute });
});

export const deleteProductAttribute = asyncHandler(async (req, res) => {
  const deleted = await ProductAttributeService.deleteProductAttribute(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Attribute not found' });
  }
  res.json({ success: true, message: 'Attribute deleted successfully' });
});