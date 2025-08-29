// src/modules/product/api/dtos/productDTO.js

export const formatProductDTO = (product) => ({
  id: product.id,
  name: product.name,
  description: product.description,
  short_description: product.short_description,
  certification_status: product.certification_status,
  certification_body: product.certification_body,
  certification_id: product.certification_id,
  certification_valid_until: product.certification_valid_until,
  category_id: product.category_id,
  created_at: product.createdAt,
  updated_at: product.updatedAt,
  deleted_at: product.deletedAt
})

export const toProductDTO = (product = null) =>
  product ? formatProductDTO(product) : null

export const toProductDTOList = (productList = []) =>
  Array.isArray(productList) ? productList.map(formatProductDTO) : []
