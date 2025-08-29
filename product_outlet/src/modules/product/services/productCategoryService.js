import { ProductCategory } from '../models/index.js';
import { formatProductCategoryDTO } from '../api/dtos/productCategoryDTO.js';

// CREATE
export const createProductCategory = async (data) => {
  const category = await ProductCategory.create(data);
  return formatProductCategoryDTO(category);
};

// GET ALL (Paginated)
export const getAllProductCategories = async ({ page = 1, pageSize = 10 }) => {
  const offset = (page - 1) * pageSize;

  const { rows, count } = await ProductCategory.findAndCountAll({
    where: {
      deleted_at: null // exclude soft-deleted categories
    },
    offset,
    limit: pageSize
  });

  const totalPages = Math.ceil(count / pageSize);

  return {
    data: rows.map(formatProductCategoryDTO),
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

// GET BY ID
export const getProductCategoryById = async (id) => {
  const category = await ProductCategory.findOne({
    where: {
      id,
      deleted_at: null
    }
  });
  return category ? formatProductCategoryDTO(category) : null;
};

// UPDATE
export const updateProductCategory = async (id, updates) => {
  const category = await ProductCategory.findOne({
    where: {
      id,
      deleted_at: null
    }
  });

  if (!category || typeof category.update !== 'function') {
    console.error('Update failed: ProductCategory not found or not an instance');
    return null;
  }

  await category.update(updates);
  return formatProductCategoryDTO(category);
};

// DELETE (Soft Delete)
export const deleteProductCategory = async (id) => {
  const category = await ProductCategory.findOne({
    where: {
      id,
      deleted_at: null
    }
  });

  if (!category || typeof category.update !== 'function') {
    console.error('Delete failed: ProductCategory not found or not an instance');
    return null;
  }

  await category.update({ deleted_at: new Date() }); // soft delete
  return category;
};
