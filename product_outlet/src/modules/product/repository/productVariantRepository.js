// src/modules/product/repository/productVariantRepository.js

import ProductVariant from '../models/productVariant.js';

export const create = async (data) => {
  return await ProductVariant.create(data);
};

export const findAll = async () => {
  return await ProductVariant.findAll();
};

export const findById = async (id) => {
  return await ProductVariant.findByPk(id);
};

export const findByProductId = async (productId) => {
  return await ProductVariant.findAll({ where: { product_id: productId } });
};

export const update = async (id, data) => {
  const record = await ProductVariant.findByPk(id);
  if (!record) return null;
  return await record.update(data);
};

export const remove = async (id) => {
  const record = await ProductVariant.findByPk(id);
  if (!record) return null;
  await record.destroy();
  return true;
};