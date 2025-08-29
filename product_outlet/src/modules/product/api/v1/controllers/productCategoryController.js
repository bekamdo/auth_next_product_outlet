// src/modules/product/api/v1/controllers/productCategoryController.js

import asyncHandler from 'express-async-handler';
import * as categoryService from '../../../services/productCategoryService.js';

// ✅ Create
export const createProductCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.createProductCategory(req.body);
  res.status(201).json(category);
});

// ✅ Read All
export const getAllProductCategories = asyncHandler(async (req, res) => {
  const { page = 1, pageSize = 10 } = req.query;

  const categories = await categoryService.getAllProductCategories({
    page: +page,
    pageSize: +pageSize
  });

  res.json(categories);
});

// ✅ Read One
export const getProductCategoryById = asyncHandler(async (req, res) => {
  const category = await categoryService.getProductCategoryById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }

  res.json(category);
});

// ✅ Update
export const updateProductCategory = asyncHandler(async (req, res) => {
  const updatedCategory = await categoryService.updateProductCategory(req.params.id, req.body);

  if (!updatedCategory) {
    res.status(404);
    throw new Error('Category not found or update failed');
  }

  res.status(200).json(updatedCategory);
});

// ✅ Soft Delete
export const deleteProductCategory = asyncHandler(async (req, res) => {
  const deleted = await categoryService.deleteProductCategory(req.params.id);

  if (!deleted) {
    res.status(404);
    throw new Error('Category not found or already deleted');
  }

  res.status(200).json({ message: 'Category soft-deleted successfully' });
});
