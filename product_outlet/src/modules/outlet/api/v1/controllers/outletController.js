// src/modules/outlet/api/v1/controllers/outletController.js

import asyncHandler from 'express-async-handler';
import OutletService from '../../../services/OutletService.js';
import { PaginationDTO } from '../../dtos/pagination.dto.js';
import { paginationSchema } from '../../validators/pagination.validator.js';
import { formatOutletDTO } from '../../dtos/outletDTO.js';
import OutletRepository from '../../../repositories/outlet.repository.js';



const OutletController = {
  getAll: asyncHandler(async (req, res) => {
    console.log('[GetAll] Query:', req.query);

    const { error, value } = paginationSchema.validate(req.query);

    if (error) {
      console.warn('[GetAll] Validation failed:', error.details[0].message);
      return res.status(400).json({ message: error.details[0].message });
    }

    const paginationDTO = new PaginationDTO(value);
    const paginatedOutlets = await OutletService.getAllOutlets(paginationDTO);

    console.log('[GetAll] Paginated result:', paginatedOutlets);
    res.json(paginatedOutlets);
  }),

  getById: asyncHandler(async (req, res) => {
    console.log('[GetById] Params:', req.params);

    const outlet = await OutletService.getOutletById(req.params.id);

    console.log('[GetById] Result:', outlet);
    res.json(outlet);
  }),

  create: asyncHandler(async (req, res) => {
    console.log('[Create] Body:', req.body);

    const newOutlet = await OutletService.createOutlet(req.body);

    console.log('[Create] Created:', newOutlet);
    res.status(201).json(newOutlet);
  }),

  update: asyncHandler(async (req, res) => {
    console.log('[Update] Params:', req.params);
    console.log('[Update] Body:', req.body);

    const updatedOutlet = await OutletService.updateOutlet(req.params.id, req.body);

    console.log('[Update] Updated:', updatedOutlet);
    res.json(updatedOutlet);
  }),

  remove: asyncHandler(async (req, res) => {
    console.log('[Delete] Params:', req.params);

    const result = await OutletService.deleteOutlet(req.params.id);

    console.log('[Delete] Result:', result);
    res.json(result);
  }),

  findNearby: asyncHandler(async (req, res) => {
  const { lat, lng, radiusInKm = 5, name, region, status } = req.query;
  console.log('[FindNearby] Query:', req.query);

  if (!lat || !lng) {
    return res.status(400).json({ message: 'Latitude and longitude are required' });
  }

  const filters = { name, region, status };

  const outlets = await OutletService.findNearby(
    parseFloat(lat),
    parseFloat(lng),
    parseFloat(radiusInKm),
    filters
  );

  console.log('[FindNearby] Found:', outlets.length);
  res.json(outlets);
  }),


  findWithinBounds: asyncHandler(async (req, res) => {
    const { swLat, swLng, neLat, neLng } = req.query;
    console.log('[WithinBounds] Query:', req.query);

    if (!swLat || !swLng || !neLat || !neLng) {
      return res.status(400).json({ message: 'All four bounding box coordinates are required' });
    }

    const outlets = await OutletService.findWithinBounds(
      parseFloat(swLat),
      parseFloat(swLng),
      parseFloat(neLat),
      parseFloat(neLng)
    );

    console.log('[WithinBounds] Found:', outlets.length);
    res.json(outlets);
  }),

  getClustersInBounds: asyncHandler(async (req, res) => {
    const { swLat, swLng, neLat, neLng, tileSize } = req.query;
    console.log('[Clusters] Query:', req.query);

    if (!swLat || !swLng || !neLat || !neLng) {
      return res.status(400).json({ message: 'Bounding box coordinates are required' });
    }

    const clusters = await OutletService.getClustersInBounds(
      parseFloat(swLat),
      parseFloat(swLng),
      parseFloat(neLat),
      parseFloat(neLng),
      tileSize ? parseFloat(tileSize) : 0.05
    );

    console.log('[Clusters] Cluster count:', clusters.length);
    res.json({ clusters });
  }),

  getWithProducts: asyncHandler(async (req, res) => {
    const { id } = req.params;

    const outlet = await OutletRepository.findByIdWithProducts(id);
    if (!outlet) {
      return res.status(404).json({ message: 'Outlet not found' });
    }

    const response = formatOutletDTO(outlet);
    res.json(response);
  }),

  // =============================================
  // COMPREHENSIVE CRUD WITH RELATED MODELS
  // =============================================

  createWithRelated: asyncHandler(async (req, res) => {
    console.log('[CreateWithRelated] Body:', req.body);
    const newOutlet = await OutletService.createOutletWithRelated(req.body);
    console.log('[CreateWithRelated] Created:', newOutlet?.id);
    res.status(201).json(newOutlet);
  }),

  getByIdWithAllRelated: asyncHandler(async (req, res) => {
    console.log('[GetByIdWithAllRelated] Params:', req.params);
    const outlet = await OutletService.getOutletWithAllRelated(req.params.id);
    console.log('[GetByIdWithAllRelated] Result:', outlet?.id);
    res.json(outlet);
  }),

  updateWithRelated: asyncHandler(async (req, res) => {
    console.log('[UpdateWithRelated] Params:', req.params);
    console.log('[UpdateWithRelated] Body:', req.body);
    const updatedOutlet = await OutletService.updateOutletWithRelated(req.params.id, req.body);
    console.log('[UpdateWithRelated] Updated:', updatedOutlet?.id);
    res.json(updatedOutlet);
  }),

  getAllWithRelated: asyncHandler(async (req, res) => {
    console.log('[GetAllWithRelated] Query:', req.query);
    const { error, value } = paginationSchema.validate(req.query);

    if (error) {
      console.warn('[GetAllWithRelated] Validation failed:', error.details[0].message);
      return res.status(400).json({ message: error.details[0].message });
    }

    const paginationDTO = new PaginationDTO(value);
    const includeReviews = req.query.includeReviews !== 'false';
    
    const paginatedOutlets = await OutletService.getAllOutletsWithRelated(paginationDTO, includeReviews);
    console.log('[GetAllWithRelated] Paginated result count:', paginatedOutlets.data.length);
    res.json(paginatedOutlets);
  }),

  // =============================================
  // INDIVIDUAL RELATED MODEL CRUD OPERATIONS
  // =============================================

  // Contact management
  addContact: asyncHandler(async (req, res) => {
    console.log('[AddContact] Outlet ID:', req.params.outletId);
    console.log('[AddContact] Body:', req.body);
    const contact = await OutletService.addOutletContact(req.params.outletId, req.body);
    res.status(201).json(contact);
  }),

  updateContact: asyncHandler(async (req, res) => {
    console.log('[UpdateContact] Contact ID:', req.params.contactId);
    console.log('[UpdateContact] Body:', req.body);
    const contact = await OutletService.updateOutletContact(req.params.contactId, req.body);
    res.json(contact);
  }),

  deleteContact: asyncHandler(async (req, res) => {
    console.log('[DeleteContact] Contact ID:', req.params.contactId);
    const result = await OutletService.deleteOutletContact(req.params.contactId);
    res.json(result);
  }),

  // Location management
  addLocation: asyncHandler(async (req, res) => {
    console.log('[AddLocation] Outlet ID:', req.params.outletId);
    console.log('[AddLocation] Body:', req.body);
    const location = await OutletService.addOutletLocation(req.params.outletId, req.body);
    res.status(201).json(location);
  }),

  updateLocation: asyncHandler(async (req, res) => {
    console.log('[UpdateLocation] Location ID:', req.params.locationId);
    console.log('[UpdateLocation] Body:', req.body);
    const location = await OutletService.updateOutletLocation(req.params.locationId, req.body);
    res.json(location);
  }),

  deleteLocation: asyncHandler(async (req, res) => {
    console.log('[DeleteLocation] Location ID:', req.params.locationId);
    const result = await OutletService.deleteOutletLocation(req.params.locationId);
    res.json(result);
  }),

  // Operating hours management
  addOperatingHour: asyncHandler(async (req, res) => {
    console.log('[AddOperatingHour] Outlet ID:', req.params.outletId);
    console.log('[AddOperatingHour] Body:', req.body);
    const operatingHour = await OutletService.addOutletOperatingHour(req.params.outletId, req.body);
    res.status(201).json(operatingHour);
  }),

  updateOperatingHour: asyncHandler(async (req, res) => {
    console.log('[UpdateOperatingHour] Operating Hour ID:', req.params.operatingHourId);
    console.log('[UpdateOperatingHour] Body:', req.body);
    const operatingHour = await OutletService.updateOutletOperatingHour(req.params.operatingHourId, req.body);
    res.json(operatingHour);
  }),

  deleteOperatingHour: asyncHandler(async (req, res) => {
    console.log('[DeleteOperatingHour] Operating Hour ID:', req.params.operatingHourId);
    const result = await OutletService.deleteOutletOperatingHour(req.params.operatingHourId);
    res.json(result);
  }),

  // Product availability management
  addProductAvailability: asyncHandler(async (req, res) => {
    console.log('[AddProductAvailability] Outlet ID:', req.params.outletId);
    console.log('[AddProductAvailability] Body:', req.body);
    const productAvailability = await OutletService.addOutletProductAvailability(req.params.outletId, req.body);
    res.status(201).json(productAvailability);
  }),

  updateProductAvailability: asyncHandler(async (req, res) => {
    console.log('[UpdateProductAvailability] Product Availability ID:', req.params.productAvailabilityId);
    console.log('[UpdateProductAvailability] Body:', req.body);
    const productAvailability = await OutletService.updateOutletProductAvailability(req.params.productAvailabilityId, req.body);
    res.json(productAvailability);
  }),

  deleteProductAvailability: asyncHandler(async (req, res) => {
    console.log('[DeleteProductAvailability] Product Availability ID:', req.params.productAvailabilityId);
    const result = await OutletService.deleteOutletProductAvailability(req.params.productAvailabilityId);
    res.json(result);
  }),

  // Review management
  addReview: asyncHandler(async (req, res) => {
    console.log('[AddReview] Outlet ID:', req.params.outletId);
    console.log('[AddReview] Body:', req.body);
    const review = await OutletService.addOutletReview(req.params.outletId, req.body);
    res.status(201).json(review);
  }),

  updateReview: asyncHandler(async (req, res) => {
    console.log('[UpdateReview] Review ID:', req.params.reviewId);
    console.log('[UpdateReview] Body:', req.body);
    const review = await OutletService.updateOutletReview(req.params.reviewId, req.body);
    res.json(review);
  }),

  deleteReview: asyncHandler(async (req, res) => {
    console.log('[DeleteReview] Review ID:', req.params.reviewId);
    const result = await OutletService.deleteOutletReview(req.params.reviewId);
    res.json(result);
  }),

  // Geodata management
  addGeodata: asyncHandler(async (req, res) => {
    console.log('[AddGeodata] Outlet ID:', req.params.outletId);
    console.log('[AddGeodata] Body:', req.body);
    const geodata = await OutletService.addOutletGeodata(req.params.outletId, req.body);
    res.status(201).json(geodata);
  }),

  updateGeodata: asyncHandler(async (req, res) => {
    console.log('[UpdateGeodata] Geodata ID:', req.params.geodataId);
    console.log('[UpdateGeodata] Body:', req.body);
    const geodata = await OutletService.updateOutletGeodata(req.params.geodataId, req.body);
    res.json(geodata);
  }),

  deleteGeodata: asyncHandler(async (req, res) => {
    console.log('[DeleteGeodata] Geodata ID:', req.params.geodataId);
    const result = await OutletService.deleteOutletGeodata(req.params.geodataId);
    res.json(result);
  })
};

export default OutletController;
