// src/modules/product/services/productAttributeValueService.js

import * as ProductAttributeValueRepository from '../repository/productAttributeValueRepository.js';

export const createProductAttributeValue = async (data) => {
  return await ProductAttributeValueRepository.create(data);
};

export const getAllProductAttributeValues = async () => {
  return await ProductAttributeValueRepository.findAll();
};

export const getProductAttributeValueById = async (id) => {
  return await ProductAttributeValueRepository.findById(id);
};

export const getAttributeValuesByProductId = async (productId) => {
  return await ProductAttributeValueRepository.findByProductId(productId);
};

export const updateProductAttributeValue = async (id, data) => {
  return await ProductAttributeValueRepository.update(id, data);
};

export const deleteProductAttributeValue = async (id) => {
  return await ProductAttributeValueRepository.remove(id);
};