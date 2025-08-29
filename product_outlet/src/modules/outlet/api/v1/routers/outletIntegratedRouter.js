// src/modules/outlet/api/v1/routers/outletIntegratedRouter.js

import express from 'express';
import OutletIntegratedController from '../controllers/OutletIntegratedController.js';
import { upload } from '../../../../../../middlewares/upload.middleware.js';
import validateBody from '../../../../../../middlewares/validate.js';

// Import existing validators
import createOutletSchema from '../../validators/createOutlet.validator.js';
import updateOutletSchema from '../../validators/updateOutlet.validator.js';
import bulkUploadSchema from '../../validators/bulkUpload.validator.js';

const router = express.Router();

// =============================================
// OUTLET CORE OPERATIONS
// =============================================

router.post('/outlets', validateBody(createOutletSchema), OutletIntegratedController.createOutlet);
router.get('/outlets', OutletIntegratedController.getAllOutlets);
router.get('/outlets/:id', OutletIntegratedController.getOutlet);
router.patch('/outlets/:id', validateBody(updateOutletSchema), OutletIntegratedController.updateOutlet);
router.delete('/outlets/:id', OutletIntegratedController.deleteOutlet);

// =============================================
// COMPREHENSIVE OUTLET WITH RELATIONS
// =============================================

router.post('/outlets-with-relations', OutletIntegratedController.createOutletWithRelations);
router.get('/outlets-with-relations', OutletIntegratedController.getAllOutletsWithRelations);
router.get('/outlets-with-relations/:id', OutletIntegratedController.getOutletWithRelations);
router.patch('/outlets-with-relations/:id', OutletIntegratedController.updateOutletWithRelations);

// =============================================
// SPATIAL & LOCATION OPERATIONS
// =============================================

router.get('/outlets/nearby', OutletIntegratedController.findNearbyOutlets);
router.get('/outlets/in-bounds', OutletIntegratedController.findOutletsInBounds);
router.get('/outlets/clusters', OutletIntegratedController.getOutletClusters);
router.post('/outlets/geocode', OutletIntegratedController.geocodeAddress);

// =============================================
// OPERATING HOURS MANAGEMENT
// =============================================

router.post('/operating-hours', OutletIntegratedController.createOperatingHour);
router.get('/operating-hours', OutletIntegratedController.getAllOperatingHours);
router.get('/operating-hours/:id', OutletIntegratedController.getOperatingHour);
router.patch('/operating-hours/:id', OutletIntegratedController.updateOperatingHour);
router.delete('/operating-hours/:id', OutletIntegratedController.deleteOperatingHour);

// =============================================
// PRODUCT AVAILABILITY MANAGEMENT
// =============================================

router.post('/product-availability', OutletIntegratedController.createProductAvailability);
router.get('/product-availability', OutletIntegratedController.getAllProductAvailabilities);
router.get('/product-availability/:id', OutletIntegratedController.getProductAvailability);
router.patch('/product-availability/:id', OutletIntegratedController.updateProductAvailability);
router.delete('/product-availability/:id', OutletIntegratedController.deleteProductAvailability);

// =============================================
// INDIVIDUAL RELATION MANAGEMENT
// =============================================

// Contact Management
router.post('/outlets/:outletId/contacts', OutletIntegratedController.addContact);
router.patch('/contacts/:contactId', OutletIntegratedController.updateContact);
router.delete('/contacts/:contactId', OutletIntegratedController.deleteContact);

// Location Management
router.post('/outlets/:outletId/locations', OutletIntegratedController.addLocation);
router.patch('/locations/:locationId', OutletIntegratedController.updateLocation);
router.delete('/locations/:locationId', OutletIntegratedController.deleteLocation);

// Review Management
router.post('/outlets/:outletId/reviews', OutletIntegratedController.addReview);
router.patch('/reviews/:reviewId', OutletIntegratedController.updateReview);
router.delete('/reviews/:reviewId', OutletIntegratedController.deleteReview);

// =============================================
// BUSINESS LOGIC OPERATIONS
// =============================================

router.get('/outlets/:id/with-products', OutletIntegratedController.getOutletWithProducts);
router.get('/outlets/search', OutletIntegratedController.searchOutlets);
router.get('/outlets/:id/analytics', OutletIntegratedController.getOutletAnalytics);

// Product-Outlet relationship routes
router.post('/outlets/:outletId/products/:productId', OutletIntegratedController.linkProductToOutlet);
router.get('/outlets/:outletId/products', OutletIntegratedController.getProductsByOutlet);
router.get('/products/:productId/outlets', OutletIntegratedController.getOutletsByProduct);

// =============================================
// BULK OPERATIONS
// =============================================

router.post('/outlets/bulk-upload', 
  upload.single('file'), 
  validateBody(bulkUploadSchema), 
  OutletIntegratedController.bulkUpload
);

export default router;