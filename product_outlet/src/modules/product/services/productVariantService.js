// src/modules/product/services/productVariantService.js

import * as ProductVariantRepository from '../repository/productVariantRepository.js';

export const createProductVariant = async (data) => {
  return await ProductVariantRepository.create(data);
};

export const getAllProductVariants = async () => {
  return await ProductVariantRepository.findAll();
};

export const getProductVariantById = async (id) => {
  return await ProductVariantRepository.findById(id);
};

export const getVariantsByProductId = async (productId) => {
  return await ProductVariantRepository.findByProductId(productId);
};

export const updateProductVariant = async (id, data) => {
  return await ProductVariantRepository.update(id, data);
};

export const deleteProductVariant = async (id) => {
  return await ProductVariantRepository.remove(id);
};