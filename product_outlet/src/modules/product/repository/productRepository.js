// src/modules/products/repositories/productRepository.js

import { Product } from '../models/index.js';

export const createProduct = async (data) => Product.create(data);

export const getAllProducts = async (filter = {}) => Product.findAll({ where: filter });

export const getProductById = async (id) => Product.findByPk(id);

export const updateProduct = async (id, data) => {
  const product = await Product.findByPk(id);
  if (!product) return null;
  return product.update(data);
};

export const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);
  if (!product) return null;
  await product.destroy();
  return product;
};
