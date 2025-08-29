// src/modules/product/api/v1/controllers/ProductIntegratedController.js

import ProductIntegratedService from '../../../services/ProductIntegratedService.js';

class ProductIntegratedController {
  // =============================================
  // PRODUCT CORE OPERATIONS
  // =============================================

  static async createProduct(req, res) {
    const result = await ProductIntegratedService.createProduct(req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async getProduct(req, res) {
    const result = await ProductIntegratedService.getProduct(req.params.id);
    res.json({ success: true, data: result });
  }

  static async getAllProducts(req, res) {
    const { page = 1, limit = 10 } = req.query;
    const result = await ProductIntegratedService.getAllProducts({ page: parseInt(page), limit: parseInt(limit) });
    res.json({ success: true, data: result });
  }

  static async updateProduct(req, res) {
    const result = await ProductIntegratedService.updateProduct(req.params.id, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteProduct(req, res) {
    const result = await ProductIntegratedService.deleteProduct(req.params.id);
    res.json({ success: true, data: result });
  }

  // =============================================
  // PRODUCT CATEGORY OPERATIONS
  // =============================================

  static async createCategory(req, res) {
    const result = await ProductIntegratedService.createCategory(req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async getCategory(req, res) {
    const result = await ProductIntegratedService.getCategory(req.params.id);
    res.json({ success: true, data: result });
  }

  static async getAllCategories(req, res) {
    const result = await ProductIntegratedService.getAllCategories();
    res.json({ success: true, data: result });
  }

  static async updateCategory(req, res) {
    const result = await ProductIntegratedService.updateCategory(req.params.id, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteCategory(req, res) {
    const result = await ProductIntegratedService.deleteCategory(req.params.id);
    res.json({ success: true, data: result });
  }

  // =============================================
  // PRODUCT ATTRIBUTE OPERATIONS
  // =============================================

  static async createAttribute(req, res) {
    const result = await ProductIntegratedService.createAttribute(req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async getAttribute(req, res) {
    const result = await ProductIntegratedService.getAttribute(req.params.id);
    res.json({ success: true, data: result });
  }

  static async getAllAttributes(req, res) {
    const result = await ProductIntegratedService.getAllAttributes();
    res.json({ success: true, data: result });
  }

  static async updateAttribute(req, res) {
    const result = await ProductIntegratedService.updateAttribute(req.params.id, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteAttribute(req, res) {
    const result = await ProductIntegratedService.deleteAttribute(req.params.id);
    res.json({ success: true, data: result });
  }

  // =============================================
  // PRODUCT ATTRIBUTE VALUE OPERATIONS
  // =============================================

  static async createAttributeValue(req, res) {
    const result = await ProductIntegratedService.createAttributeValue(req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async getAttributeValue(req, res) {
    const result = await ProductIntegratedService.getAttributeValue(req.params.id);
    res.json({ success: true, data: result });
  }

  static async getAttributeValuesByProduct(req, res) {
    const result = await ProductIntegratedService.getAttributeValuesByProduct(req.params.productId);
    res.json({ success: true, data: result });
  }

  static async updateAttributeValue(req, res) {
    const result = await ProductIntegratedService.updateAttributeValue(req.params.id, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteAttributeValue(req, res) {
    const result = await ProductIntegratedService.deleteAttributeValue(req.params.id);
    res.json({ success: true, data: result });
  }

  // =============================================
  // PRODUCT VARIANT OPERATIONS
  // =============================================

  static async createVariant(req, res) {
    const result = await ProductIntegratedService.createVariant(req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async getVariant(req, res) {
    const result = await ProductIntegratedService.getVariant(req.params.id);
    res.json({ success: true, data: result });
  }

  static async getVariantsByProduct(req, res) {
    const result = await ProductIntegratedService.getVariantsByProduct(req.params.productId);
    res.json({ success: true, data: result });
  }

  static async updateVariant(req, res) {
    const result = await ProductIntegratedService.updateVariant(req.params.id, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteVariant(req, res) {
    const result = await ProductIntegratedService.deleteVariant(req.params.id);
    res.json({ success: true, data: result });
  }

  // =============================================
  // PRODUCT-OUTLET RELATIONSHIP OPERATIONS
  // =============================================

  static async getProductWithOutlets(req, res) {
    const result = await ProductIntegratedService.getProductWithOutlets(req.params.id);
    res.json({ success: true, data: result });
  }

  static async getOutletsByProduct(req, res) {
    const result = await ProductIntegratedService.getOutletsByProduct(req.params.id);
    res.json({ success: true, data: result });
  }
}

export default ProductIntegratedController;