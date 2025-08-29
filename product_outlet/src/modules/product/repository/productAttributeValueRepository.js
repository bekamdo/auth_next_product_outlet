// src/modules/product/repository/productAttributeValueRepository.js

import ProductAttributeValue from '../models/productAttributeValue.js';

export const create = async (data) => {
  return await ProductAttributeValue.create(data);
};

export const findAll = async () => {
  return await ProductAttributeValue.findAll();
};

export const findById = async (id) => {
  return await ProductAttributeValue.findByPk(id);
};

export const findByProductId = async (productId) => {
  return await ProductAttributeValue.findAll({ where: { product_id: productId } });
};

export const update = async (id, data) => {
  const record = await ProductAttributeValue.findByPk(id);
  if (!record) return null;
  return await record.update(data);
};

export const remove = async (id) => {
  const record = await ProductAttributeValue.findByPk(id);
  if (!record) return null;
  await record.destroy();
  return true;
};