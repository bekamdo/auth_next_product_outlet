// src/modules/product/services/ProductIntegratedService.js

import * as ProductService from './productService.js';
import * as ProductCategoryService from './productCategoryService.js';
import * as ProductAttributeService from './productAttributeService.js';
import * as ProductAttributeValueService from './productAttributeValueService.js';
import * as ProductVariantService from './productVariantService.js';

class ProductIntegratedService {
  // =============================================
  // PRODUCT CORE OPERATIONS
  // =============================================
  
  static async createProduct(data) {
    return await ProductService.createProduct(data);
  }

  static async getProduct(id) {
    return await ProductService.getProductById(id);
  }

  static async getAllProducts(pagination) {
    return await ProductService.getAllProducts(pagination);
  }

  static async updateProduct(id, data) {
    return await ProductService.updateProduct(id, data);
  }

  static async deleteProduct(id) {
    return await ProductService.deleteProduct(id);
  }

  // =============================================
  // PRODUCT CATEGORY OPERATIONS
  // =============================================

  static async createCategory(data) {
    return await ProductCategoryService.createProductCategory(data);
  }

  static async getCategory(id) {
    return await ProductCategoryService.getProductCategoryById(id);
  }

  static async getAllCategories() {
    return await ProductCategoryService.getAllProductCategories();
  }

  static async updateCategory(id, data) {
    return await ProductCategoryService.updateProductCategory(id, data);
  }

  static async deleteCategory(id) {
    return await ProductCategoryService.deleteProductCategory(id);
  }

  // =============================================
  // PRODUCT ATTRIBUTE OPERATIONS
  // =============================================

  static async createAttribute(data) {
    return await ProductAttributeService.createProductAttribute(data);
  }

  static async getAttribute(id) {
    return await ProductAttributeService.getProductAttributeById(id);
  }

  static async getAllAttributes() {
    return await ProductAttributeService.getAllProductAttributes();
  }

  static async updateAttribute(id, data) {
    return await ProductAttributeService.updateProductAttribute(id, data);
  }

  static async deleteAttribute(id) {
    return await ProductAttributeService.deleteProductAttribute(id);
  }

  // =============================================
  // PRODUCT ATTRIBUTE VALUE OPERATIONS
  // =============================================

  static async createAttributeValue(data) {
    return await ProductAttributeValueService.createProductAttributeValue(data);
  }

  static async getAttributeValue(id) {
    return await ProductAttributeValueService.getProductAttributeValueById(id);
  }

  static async getAttributeValuesByProduct(productId) {
    return await ProductAttributeValueService.getAttributeValuesByProductId(productId);
  }

  static async updateAttributeValue(id, data) {
    return await ProductAttributeValueService.updateProductAttributeValue(id, data);
  }

  static async deleteAttributeValue(id) {
    return await ProductAttributeValueService.deleteProductAttributeValue(id);
  }

  // =============================================
  // PRODUCT VARIANT OPERATIONS
  // =============================================

  static async createVariant(data) {
    return await ProductVariantService.createProductVariant(data);
  }

  static async getVariant(id) {
    return await ProductVariantService.getProductVariantById(id);
  }

  static async getVariantsByProduct(productId) {
    return await ProductVariantService.getVariantsByProductId(productId);
  }

  static async updateVariant(id, data) {
    return await ProductVariantService.updateProductVariant(id, data);
  }

  static async deleteVariant(id) {
    return await ProductVariantService.deleteProductVariant(id);
  }

  // =============================================
  // PRODUCT-OUTLET RELATIONSHIP OPERATIONS
  // =============================================

  static async getProductWithOutlets(id) {
    return await ProductService.getProductWithOutlets(id);
  }

  static async getOutletsByProduct(productId) {
    return await ProductService.getOutletsByProduct(productId);
  }
}

export default ProductIntegratedService;