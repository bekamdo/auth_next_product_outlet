// src/modules/product/services/productService.js

import { Product } from '../models/index.js';
import { formatProductDTO } from '../api/dtos/productDTO.js';
import { Op } from 'sequelize';

// Create
export const createProduct = async (data) => {
  const product = await Product.create(data);
  return formatProductDTO(product);
};

// Get all (paginated, filtered)
export const getAllProducts = async ({ page = 1, pageSize = 10, q, category }) => {
  const where = {};

  if (q) where.name = { [Op.iLike]: `%${q}%` };
  if (category) where.categoryId = category;

  const offset = (page - 1) * pageSize;

  const { rows, count } = await Product.findAndCountAll({
    where,
    offset,
    limit: pageSize,
    order: [['createdAt', 'DESC']],
  });

  const totalPages = Math.ceil(count / pageSize);

  return {
    data: rows.map(formatProductDTO),
    meta: {
      total: count,
      page,
      pageSize,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  };
};

// Get by ID
export const getProductById = async (id) => {
  const product = await Product.findOne({ where: { id } });
  return product ? formatProductDTO(product) : null;
};

// Update
export const updateProduct = async (id, updates) => {
  const product = await Product.findOne({ where: { id } });
  if (!product) return null;

  await product.update(updates);
  return formatProductDTO(product);
};

// Soft delete
export const deleteProduct = async (id) => {
  const product = await Product.findOne({ where: { id } });
  if (!product) return null;

  await product.destroy(); // will set deletedAt
  return product;
};

// Get by IDs
export const getProductsByIds = async (ids) => {
  const products = await Product.findAll({
    where: {
      id: ids
    }
  });

  return products.map(formatProductDTO);
};

// Search
export const searchProducts = async (q, category) => {
  const where = {};
  if (q) where.name = { [Op.iLike]: `%${q}%` };
  if (category) where.categoryId = category;

  const results = await Product.findAll({ where });
  return results.map(formatProductDTO);
};

// Get product with outlets
export const getProductWithOutlets = async (id) => {
  const product = await Product.findByPk(id, {
    include: [
      {
        association: 'outlets',
        through: {
          attributes: ['price', 'stock_status', 'updated_at']
        }
      }
    ]
  });
  return product ? formatProductDTO(product) : null;
};

// Get outlets by product
export const getOutletsByProduct = async (productId) => {
  const product = await Product.findByPk(productId, {
    include: [{ association: 'outlets' }]
  });
  return product ? product.outlets : [];
};


