// src/modules/products/repositories/productCategoryRepository.js

import { ProductCategory } from '../models/index.js'

export const createProductCategory = async (data) => ProductCategory.create(data)

export const getAllProductCategories = async () => ProductCategory.findAll()

export const getProductCategoryById = async (id) => ProductCategory.findByPk(id)

export const updateProductCategory = async (id, data) => {
  const category = await ProductCategory.findByPk(id)
  if (!category) return null
  return category.update(data)
}

export const deleteProductCategory = async (id) => {
  const category = await ProductCategory.findByPk(id)
  if (!category) return null
  await category.destroy();
  return category
}

