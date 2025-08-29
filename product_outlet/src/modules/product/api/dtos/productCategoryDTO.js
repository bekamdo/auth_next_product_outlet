// src/modules/product/api/dtos/productCategoryDTO.js

export const formatProductCategoryDTO = (category) => ({
  id: category.id,
  name: category.name,
  description: category.description,
  created_at: category.createdAt,
  updated_at: category.updatedAt,
  deleted_at: category.deletedAt
})

export const toProductCategoryDTO = (category = null) =>
  category ? formatProductCategoryDTO(category) : null

export const toProductCategoryDTOList = (categoryList = []) =>
  Array.isArray(categoryList) ? categoryList.map(formatProductCategoryDTO) : []
