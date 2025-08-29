// src/modules/product/adapters/productCategoryAdapter.js

import db from '#models/index.js'
export { toProductCategoryDTO, toProductCategoryDTOList } from '#dtos/productCategoryDTO.js'

const productCategoryAdapter = {
  create: async (data) => db.ProductCategory.create(data),

  findAll: async () => db.ProductCategory.findAll(),

  findById: async (id) => db.ProductCategory.findByPk(id),

  update: async (id, updates) => {
    const category = await db.ProductCategory.findByPk(id)
    if (!category) return null
    await category.update(updates)
    return category
  },

  delete: async (id) => {
  const category = await db.ProductCategory.findByPk(id);
  if (!category) return null;
  await category.destroy();
  return category; 
  },

}

export default productCategoryAdapter
