// src/modules/product/repository/productAttributeRepository.js

import ProductAttribute from '../models/productAttribute.js';

export const create = async (data) => {
  return await ProductAttribute.create(data);
};

export const findAll = async () => {
  return await ProductAttribute.findAll();
};

export const findById = async (id) => {
  return await ProductAttribute.findByPk(id);
};

export const update = async (id, data) => {
  const record = await ProductAttribute.findByPk(id);
  if (!record) return null;
  return await record.update(data);
};

export const remove = async (id) => {
  const record = await ProductAttribute.findByPk(id);
  if (!record) return null;
  await record.destroy();
  return true;
};