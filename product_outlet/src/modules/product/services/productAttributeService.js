// src/modules/product/services/productAttributeService.js

import * as ProductAttributeRepository from '../repository/productAttributeRepository.js';

export const createProductAttribute = async (data) => {
  return await ProductAttributeRepository.create(data);
};

export const getAllProductAttributes = async () => {
  return await ProductAttributeRepository.findAll();
};

export const getProductAttributeById = async (id) => {
  return await ProductAttributeRepository.findById(id);
};

export const updateProductAttribute = async (id, data) => {
  return await ProductAttributeRepository.update(id, data);
};

export const deleteProductAttribute = async (id) => {
  return await ProductAttributeRepository.remove(id);
};