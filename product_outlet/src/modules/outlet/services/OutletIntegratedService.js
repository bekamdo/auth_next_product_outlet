// src/modules/outlet/services/OutletIntegratedService.js

import OutletService from './OutletService.js';
import * as OutletOperatingHourService from './outletOperatingHourService.js';
import * as OutletProductAvailabilityService from './OutletProductAvailabilityService.js';
import GeocodeService from './GeocodeService.js';
import CsvImportService from './CsvImportService.js';

// Import individual services
import * as OutletContactsService from './outletContactsService.js';
import * as OutletLocationService from './outletLocationService.js';
import * as OutletReviewService from './outletReviewService.js';
import * as OutletGeodataService from './outletGeodataService.js';

class OutletIntegratedService {
  // =============================================
  // OUTLET CORE OPERATIONS
  // =============================================
  
  static async createOutlet(data) {
    return await OutletService.createOutlet(data);
  }

  static async getOutlet(id) {
    return await OutletService.getOutletById(id);
  }

  static async getAllOutlets(pagination) {
    return await OutletService.getAllOutlets(pagination);
  }

  static async updateOutlet(id, data) {
    return await OutletService.updateOutlet(id, data);
  }

  static async deleteOutlet(id) {
    return await OutletService.deleteOutlet(id);
  }

  // =============================================
  // COMPREHENSIVE OUTLET WITH RELATIONS
  // =============================================

  static async createOutletWithAllRelations(data) {
    return await OutletService.createOutletWithRelated(data);
  }

  static async getOutletWithAllRelations(id) {
    return await OutletService.getOutletWithAllRelated(id);
  }

  static async getAllOutletsWithRelations(pagination, includeReviews = true) {
    return await OutletService.getAllOutletsWithRelated(pagination, includeReviews);
  }

  static async updateOutletWithRelations(id, data) {
    return await OutletService.updateOutletWithRelated(id, data);
  }

  // =============================================
  // SPATIAL & LOCATION OPERATIONS
  // =============================================

  static async findNearbyOutlets(lat, lng, radius, filters) {
    return await OutletService.findNearby(lat, lng, radius, filters);
  }

  static async findOutletsInBounds(swLat, swLng, neLat, neLng) {
    return await OutletService.findWithinBounds(swLat, swLng, neLat, neLng);
  }

  static async getOutletClusters(swLat, swLng, neLat, neLng, tileSize) {
    return await OutletService.getClustersInBounds(swLat, swLng, neLat, neLng, tileSize);
  }

  static async geocodeAddress(address) {
    return await GeocodeService.geocodeAddress(address);
  }

  // =============================================
  // OPERATING HOURS MANAGEMENT
  // =============================================

  static async createOperatingHour(data) {
    return await OutletOperatingHourService.createOutletOperatingHour(data);
  }

  static async getAllOperatingHours() {
    return await OutletOperatingHourService.getAllOutletOperatingHour();
  }

  static async getOperatingHour(id) {
    return await OutletOperatingHourService.getOutletOperatingHourById(id);
  }

  static async updateOperatingHour(id, data) {
    return await OutletOperatingHourService.updateOutletOperatingHour(id, data);
  }

  static async deleteOperatingHour(id) {
    return await OutletOperatingHourService.deleteOutletOperatingHour(id);
  }

  // =============================================
  // PRODUCT AVAILABILITY MANAGEMENT
  // =============================================

  static async createProductAvailability(data) {
    return await OutletProductAvailabilityService.create(data);
  }

  static async getAllProductAvailabilities() {
    return await OutletProductAvailabilityService.getAll();
  }

  static async getProductAvailability(id) {
    return await OutletProductAvailabilityService.getById(id);
  }

  static async updateProductAvailability(id, data) {
    return await OutletProductAvailabilityService.update(id, data);
  }

  static async deleteProductAvailability(id) {
    return await OutletProductAvailabilityService.remove(id);
  }

  static async unlinkProductFromOutlet(outletId, productId) {
    return await OutletProductAvailabilityService.unlinkProduct(outletId, productId);
  }

  // =============================================
  // INDIVIDUAL RELATION MANAGEMENT
  // =============================================

  // Contact Management
  static async addOutletContact(outletId, contactData) {
    return await OutletContactsService.createOutletContact({ ...contactData, outlet_id: outletId });
  }

  static async updateOutletContact(contactId, contactData) {
    return await OutletContactsService.updateOutletContact(contactId, contactData);
  }

  static async deleteOutletContact(contactId) {
    return await OutletContactsService.deleteOutletContact(contactId);
  }

  static async getOutletContacts(outletId) {
    return await OutletContactsService.getContactsByOutletId(outletId);
  }

  // Location Management
  static async addOutletLocation(outletId, locationData) {
    return await OutletLocationService.createOutletLocation({ ...locationData, outlet_id: outletId });
  }

  static async updateOutletLocation(locationId, locationData) {
    return await OutletLocationService.updateOutletLocation(locationId, locationData);
  }

  static async deleteOutletLocation(locationId) {
    return await OutletLocationService.deleteOutletLocation(locationId);
  }

  static async getOutletLocations(outletId) {
    return await OutletLocationService.getLocationsByOutletId(outletId);
  }

  // Review Management
  static async addOutletReview(outletId, reviewData) {
    return await OutletReviewService.createOutletReview({ ...reviewData, outlet_id: outletId });
  }

  static async updateOutletReview(reviewId, reviewData) {
    return await OutletReviewService.updateOutletReview(reviewId, reviewData);
  }

  static async deleteOutletReview(reviewId) {
    return await OutletReviewService.deleteOutletReview(reviewId);
  }

  static async getOutletReviews(outletId) {
    return await OutletReviewService.getReviewsByOutletId(outletId);
  }

  // Geodata Management
  static async addOutletGeodata(outletId, geodataData) {
    return await OutletGeodataService.createOutletGeodata({ ...geodataData, outlet_id: outletId });
  }

  static async updateOutletGeodata(geodataId, geodataData) {
    return await OutletGeodataService.updateOutletGeodata(geodataId, geodataData);
  }

  static async deleteOutletGeodata(geodataId) {
    return await OutletGeodataService.deleteOutletGeodata(geodataId);
  }

  static async getOutletGeodata(outletId) {
    return await OutletGeodataService.getGeodataByOutletId(outletId);
  }

  // =============================================
  // BULK OPERATIONS
  // =============================================

  static async bulkUploadOutlets(file, options = {}) {
    return await CsvImportService.importOutletsFromCsv(file, options);
  }

  // =============================================
  // BUSINESS LOGIC OPERATIONS
  // =============================================

  static async getOutletWithProducts(outletId) {
    return await OutletService.findByIdWithProducts ? 
      await OutletService.findByIdWithProducts(outletId) :
      await this.getOutletWithAllRelations(outletId);
  }

  static async linkProductToOutlet(outletId, productId, availabilityData = {}) {
    return await this.createProductAvailability({
      outlet_id: outletId,
      product_id: productId,
      ...availabilityData
    });
  }

  static async getProductsByOutlet(outletId) {
    const availabilities = await this.getAllProductAvailabilities();
    return availabilities.filter(a => a.outlet_id === outletId);
  }

  static async getOutletsByProduct(productId) {
    const availabilities = await this.getAllProductAvailabilities();
    return availabilities.filter(a => a.product_id === productId);
  }

  static async searchOutlets(query, filters = {}) {
    // Implement search logic combining multiple criteria
    const { location, radius = 5, productIds, operatingStatus } = filters;
    
    if (location) {
      const { lat, lng } = location;
      return await this.findNearbyOutlets(lat, lng, radius, { productIds, operatingStatus });
    }
    
    return await this.getAllOutletsWithRelations(query);
  }

  static async getOutletAnalytics(outletId) {
    const outlet = await this.getOutletWithAllRelations(outletId);
    
    return {
      outletId,
      totalProducts: outlet.productAvailability?.length || 0,
      totalReviews: outlet.reviews?.length || 0,
      averageRating: outlet.reviews?.length > 0 
        ? outlet.reviews.reduce((sum, review) => sum + review.rating, 0) / outlet.reviews.length 
        : 0,
      operatingHours: outlet.operatingHours?.length || 0,
      isVerified: outlet.is_verified,
      lastUpdated: outlet.updated_at
    };
  }
}

export default OutletIntegratedService;