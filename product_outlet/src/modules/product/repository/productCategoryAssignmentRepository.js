// src/modules/product/repository/productCategoryAssignmentRepository.js

import ProductCategoryAssignment from '../models/productCategoryAssignment.js';

export const create = async (data) => {
  return await ProductCategoryAssignment.create(data);
};

export const findAll = async () => {
  return await ProductCategoryAssignment.findAll();
};

export const findByProductId = async (productId) => {
  return await ProductCategoryAssignment.findAll({ where: { product_id: productId } });
};

export const findByCategoryId = async (categoryId) => {
  return await ProductCategoryAssignment.findAll({ where: { category_id: categoryId } });
};

export const remove = async (productId, categoryId) => {
  const deleted = await ProductCategoryAssignment.destroy({ 
    where: { product_id: productId, category_id: categoryId } 
  });
  return deleted > 0;
};