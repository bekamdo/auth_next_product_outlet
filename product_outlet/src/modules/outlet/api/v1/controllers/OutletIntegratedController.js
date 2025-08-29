// src/modules/outlet/api/v1/controllers/OutletIntegratedController.js

import OutletIntegratedService from '../../../services/OutletIntegratedService.js';

class OutletIntegratedController {
  // =============================================
  // OUTLET CORE OPERATIONS
  // =============================================

  static async createOutlet(req, res) {
    const result = await OutletIntegratedService.createOutlet(req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async getOutlet(req, res) {
    const result = await OutletIntegratedService.getOutlet(req.params.id);
    res.json({ success: true, data: result });
  }

  static async getAllOutlets(req, res) {
    const { page = 1, limit = 10 } = req.query;
    const result = await OutletIntegratedService.getAllOutlets({ page: parseInt(page), limit: parseInt(limit) });
    res.json({ success: true, ...result });
  }

  static async updateOutlet(req, res) {
    const result = await OutletIntegratedService.updateOutlet(req.params.id, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteOutlet(req, res) {
    const result = await OutletIntegratedService.deleteOutlet(req.params.id);
    res.json({ success: true, data: result });
  }

  // =============================================
  // COMPREHENSIVE OUTLET WITH RELATIONS
  // =============================================

  static async createOutletWithRelations(req, res) {
    const result = await OutletIntegratedService.createOutletWithAllRelations(req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async getOutletWithRelations(req, res) {
    const result = await OutletIntegratedService.getOutletWithAllRelations(req.params.id);
    res.json({ success: true, data: result });
  }

  static async getAllOutletsWithRelations(req, res) {
    const { page = 1, limit = 10, includeReviews = true } = req.query;
    const result = await OutletIntegratedService.getAllOutletsWithRelations(
      { page: parseInt(page), limit: parseInt(limit) },
      includeReviews === 'true'
    );
    res.json({ success: true, ...result });
  }

  static async updateOutletWithRelations(req, res) {
    const result = await OutletIntegratedService.updateOutletWithRelations(req.params.id, req.body);
    res.json({ success: true, data: result });
  }

  // =============================================
  // SPATIAL & LOCATION OPERATIONS
  // =============================================

  static async findNearbyOutlets(req, res) {
    const { lat, lng, radius = 5 } = req.query;
    const filters = req.body || {};
    const result = await OutletIntegratedService.findNearbyOutlets(
      parseFloat(lat), parseFloat(lng), parseFloat(radius), filters
    );
    res.json({ success: true, data: result });
  }

  static async findOutletsInBounds(req, res) {
    const { swLat, swLng, neLat, neLng } = req.query;
    const result = await OutletIntegratedService.findOutletsInBounds(
      parseFloat(swLat), parseFloat(swLng), parseFloat(neLat), parseFloat(neLng)
    );
    res.json({ success: true, data: result });
  }

  static async getOutletClusters(req, res) {
    const { swLat, swLng, neLat, neLng, tileSize = 0.05 } = req.query;
    const result = await OutletIntegratedService.getOutletClusters(
      parseFloat(swLat), parseFloat(swLng), parseFloat(neLat), parseFloat(neLng), parseFloat(tileSize)
    );
    res.json({ success: true, data: result });
  }

  static async geocodeAddress(req, res) {
    const { address } = req.body;
    const result = await OutletIntegratedService.geocodeAddress(address);
    res.json({ success: true, data: result });
  }

  // =============================================
  // OPERATING HOURS MANAGEMENT
  // =============================================

  static async createOperatingHour(req, res) {
    const result = await OutletIntegratedService.createOperatingHour(req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async getAllOperatingHours(req, res) {
    const result = await OutletIntegratedService.getAllOperatingHours();
    res.json({ success: true, data: result });
  }

  static async getOperatingHour(req, res) {
    const result = await OutletIntegratedService.getOperatingHour(req.params.id);
    res.json({ success: true, data: result });
  }

  static async updateOperatingHour(req, res) {
    const result = await OutletIntegratedService.updateOperatingHour(req.params.id, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteOperatingHour(req, res) {
    const result = await OutletIntegratedService.deleteOperatingHour(req.params.id);
    res.json({ success: true, data: result });
  }

  // =============================================
  // PRODUCT AVAILABILITY MANAGEMENT
  // =============================================

  static async createProductAvailability(req, res) {
    const result = await OutletIntegratedService.createProductAvailability(req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async getAllProductAvailabilities(req, res) {
    const result = await OutletIntegratedService.getAllProductAvailabilities();
    res.json({ success: true, data: result });
  }

  static async getProductAvailability(req, res) {
    const result = await OutletIntegratedService.getProductAvailability(req.params.id);
    res.json({ success: true, data: result });
  }

  static async updateProductAvailability(req, res) {
    const result = await OutletIntegratedService.updateProductAvailability(req.params.id, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteProductAvailability(req, res) {
    const result = await OutletIntegratedService.deleteProductAvailability(req.params.id);
    res.json({ success: true, data: result });
  }

  // =============================================
  // INDIVIDUAL RELATION MANAGEMENT
  // =============================================

  // Contact Management
  static async addContact(req, res) {
    const result = await OutletIntegratedService.addOutletContact(req.params.outletId, req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async updateContact(req, res) {
    const result = await OutletIntegratedService.updateOutletContact(req.params.contactId, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteContact(req, res) {
    const result = await OutletIntegratedService.deleteOutletContact(req.params.contactId);
    res.json({ success: true, data: result });
  }

  // Location Management
  static async addLocation(req, res) {
    const result = await OutletIntegratedService.addOutletLocation(req.params.outletId, req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async updateLocation(req, res) {
    const result = await OutletIntegratedService.updateOutletLocation(req.params.locationId, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteLocation(req, res) {
    const result = await OutletIntegratedService.deleteOutletLocation(req.params.locationId);
    res.json({ success: true, data: result });
  }

  // Review Management
  static async addReview(req, res) {
    const result = await OutletIntegratedService.addOutletReview(req.params.outletId, req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async updateReview(req, res) {
    const result = await OutletIntegratedService.updateOutletReview(req.params.reviewId, req.body);
    res.json({ success: true, data: result });
  }

  static async deleteReview(req, res) {
    const result = await OutletIntegratedService.deleteOutletReview(req.params.reviewId);
    res.json({ success: true, data: result });
  }

  // =============================================
  // BUSINESS LOGIC OPERATIONS
  // =============================================

  static async getOutletWithProducts(req, res) {
    const result = await OutletIntegratedService.getOutletWithProducts(req.params.id);
    res.json({ success: true, data: result });
  }

  static async linkProductToOutlet(req, res) {
    const { outletId, productId } = req.params;
    const result = await OutletIntegratedService.linkProductToOutlet(outletId, productId, req.body);
    res.status(201).json({ success: true, data: result });
  }

  static async getProductsByOutlet(req, res) {
    const result = await OutletIntegratedService.getProductsByOutlet(req.params.outletId);
    res.json({ success: true, data: result });
  }

  static async getOutletsByProduct(req, res) {
    const result = await OutletIntegratedService.getOutletsByProduct(req.params.productId);
    res.json({ success: true, data: result });
  }

  static async searchOutlets(req, res) {
    const { page = 1, limit = 10, ...filters } = req.query;
    const result = await OutletIntegratedService.searchOutlets(
      { page: parseInt(page), limit: parseInt(limit) },
      filters
    );
    res.json({ success: true, data: result });
  }

  static async getOutletAnalytics(req, res) {
    const result = await OutletIntegratedService.getOutletAnalytics(req.params.id);
    res.json({ success: true, data: result });
  }

  // =============================================
  // BULK OPERATIONS
  // =============================================

  static async bulkUpload(req, res) {
    const result = await OutletIntegratedService.bulkUploadOutlets(req.file, req.body);
    res.status(201).json({ success: true, data: result });
  }
}

export default OutletIntegratedController;