// src/modules/product/api/v1/controllers/productsController.js
import asyncHandler from 'express-async-handler';
import * as productService from '../../../services/productService.js';
import redisClient from '../../../../../../bootstrap/redis.connection.js';
import { Product } from '../../../models/index.js';
import { getYearWeek } from '../../../../../../utils/weekKey.js';
import { validate as isUUID } from 'uuid';

// CREATE
export const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.createProduct(req.body);
  res.status(201).json(product);
});

// READ - ALL
export const getAllProducts = asyncHandler(async (req, res) => {
  const { page = 1, pageSize = 10, q, category } = req.query;

  const result = await productService.getAllProducts({
    page: +page,
    pageSize: +pageSize,
    q,
    category,
  });

  res.json(result);
});

// READ - BY ID
export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!isUUID(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid product ID format',
    });
  }

  const product = await productService.getProductById(id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const viewKey = `product:${id}:views`;
  const totalRankKey = `product:views:ranking`;
  const weeklyRankKey = `product:views:ranking:${getYearWeek()}`;

  try {
    await redisClient.incr(viewKey);
    await redisClient.zIncrBy(totalRankKey, 1, id);
    await redisClient.zIncrBy(weeklyRankKey, 1, id);
  } catch {}

  const views = parseInt(await redisClient.get(viewKey)) || 0;

  res.json({ ...product, view_count: views });
});

// READ - POPULAR
export const getPopularProducts = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const period = req.query.period || 'all';

  const rankKey =
    period === 'weekly'
      ? `product:views:ranking:${getYearWeek()}`
      : `product:views:ranking`;

  const popular = await redisClient.zRangeWithScores(rankKey, -limit, -1, { REV: true });
  const ids = popular.map((entry) => entry.value);

  if (!ids.length) return res.json([]);

  const products = await productService.getProductsByIds(ids);
  const productMap = Object.fromEntries(products.map((p) => [p.id, p]));
  const views = await redisClient.mGet(ids.map((id) => `product:${id}:views`));

  const result = ids.map((id, i) => ({
    ...productMap[id],
    view_count: parseInt(views[i]) || 0,
  }));

  res.json(result);
});

// SEARCH
export const searchProducts = asyncHandler(async (req, res) => {
  const { q, category } = req.query;

  if (!q && !category) {
    return res.status(400).json({ message: 'Search query or category is required' });
  }

  const results = await productService.searchProducts(q, category);

  if (results.length === 0) {
    return res.status(404).json({ message: 'No products found' });
  }

  res.status(200).json(results);
});

// UPDATE
export const updateProduct = asyncHandler(async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isUUID(id)) {
      return res.status(400).json({ message: 'Invalid product ID format' });
    }

    const product = await productService.getProductById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found!' });
    }

    const updated = await productService.updateProduct(id, req.body);
    return res.status(200).json({ message: 'Product updated successfully', product: updated });
  } catch (error) {
    next(error);
  }
});

// DELETE
export const deleteProduct = asyncHandler(async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isUUID(id)) {
      return res.status(400).json({ message: 'Invalid product ID format' });
    }

    const product = await Product.findByPk(id, { paranoid: false });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.deletedAt) {
      return res.status(400).json({ message: 'Product already deleted' });
    }

    await product.destroy();

    return res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
});


