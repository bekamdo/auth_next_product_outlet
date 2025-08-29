// src/modules/product/adapters/productAdapter.js

import db from '#models/index.js'
export { toProductDTO, toProductDTOList } from '#dtos/productCategoryDTO.js'

const productAdapter = {
  create: async (data) => db.Product.create(data),

  findAll: async () => db.Product.findAll(),

  findById: async (id) => db.Product.findByPk(id),

  update: async (id, updates) => {
    const product = await db.Product.findByPk(id)
    if (!product) return null
    await product.update(updates)
    return product
  },

  delete: async (id) => {
  const product = await db.Product.findByPk(id);
  if (!product) return null;
  await product.destroy();
  return product;
},

}

export default productAdapter
