// src/modules/outlet/api/v1/routers/outletRouter.js

import express from 'express';

// Controllers
import OutletController from '../controllers/outletController.js';
import { geocodeAddress } from '../controllers/geocodeController.js';
import uploadOutletsCSVController from '../controllers/uploadController.js';
import OutletOperatingHourController from '../controllers/OutletOperatingHourController.js';

// Middlewares
import { upload } from '../../../../../../middlewares/upload.middleware.js';
import validateBody from '../../../../../../middlewares/validate.js';

// Validators
import createOutletSchema from '../../validators/createOutlet.validator.js';
import updateOutletSchema from '../../validators/updateOutlet.validator.js';
import bulkUploadSchema from '../../validators/bulkUpload.validator.js';

const router = express.Router();

// 🌍 Spatial Endpoints
router.get('/outlets/nearby', OutletController.findNearby);
router.get('/outlets/in-bounds', OutletController.findWithinBounds);
router.get('/outlets/clusters', OutletController.getClustersInBounds);
router.post('/outlets/geocode', geocodeAddress);

// 🧾 Basic Outlet CRUD Endpoints
router.post('/outlets', validateBody(createOutletSchema), OutletController.create);
router.get('/outlets', OutletController.getAll);
router.get('/outlets/:id', OutletController.getById);
router.patch('/outlets/:id', validateBody(updateOutletSchema), OutletController.update);
router.delete('/outlets/:id', OutletController.remove);

// 🏢 Comprehensive Outlet CRUD with Related Data
router.post('/outlets-with-related', OutletController.createWithRelated);
router.get('/outlets-with-related', OutletController.getAllWithRelated);
router.get('/outlets-with-related/:id', OutletController.getByIdWithAllRelated);
router.patch('/outlets-with-related/:id', OutletController.updateWithRelated);
router.get('/outlets/:id/with-products', OutletController.getWithProducts);

// 📥 Bulk Upload Endpoint
router.post(
  '/outlets/upload',
  upload.single('file'),
  validateBody(bulkUploadSchema),
  uploadOutletsCSVController.uploadCsv
);

// 🕐 Outlet Operating Hours Endpoints (Legacy - kept for backward compatibility)
router.post('/outlet-operating-hours', OutletOperatingHourController.create);
router.get('/outlet-operating-hours', OutletOperatingHourController.getAll);
router.get('/outlet-operating-hours/:id', OutletOperatingHourController.getById);
router.patch('/outlet-operating-hours/:id', OutletOperatingHourController.update);
router.delete('/outlet-operating-hours/:id', OutletOperatingHourController.remove);

// =============================================
// COMPREHENSIVE RELATED MODEL CRUD ROUTES
// =============================================

// 📞 Outlet Contacts CRUD
router.post('/outlets/:outletId/contacts', OutletController.addContact);
router.patch('/contacts/:contactId', OutletController.updateContact);
router.delete('/contacts/:contactId', OutletController.deleteContact);

// 📍 Outlet Locations CRUD
router.post('/outlets/:outletId/locations', OutletController.addLocation);
router.patch('/locations/:locationId', OutletController.updateLocation);
router.delete('/locations/:locationId', OutletController.deleteLocation);

// ⏰ Outlet Operating Hours CRUD (New comprehensive endpoints)
router.post('/outlets/:outletId/operating-hours', OutletController.addOperatingHour);
router.patch('/operating-hours/:operatingHourId', OutletController.updateOperatingHour);
router.delete('/operating-hours/:operatingHourId', OutletController.deleteOperatingHour);

// 📦 Outlet Product Availability CRUD
router.post('/outlets/:outletId/product-availability', OutletController.addProductAvailability);
router.patch('/product-availability/:productAvailabilityId', OutletController.updateProductAvailability);
router.delete('/product-availability/:productAvailabilityId', OutletController.deleteProductAvailability);

// ⭐ Outlet Reviews CRUD
router.post('/outlets/:outletId/reviews', OutletController.addReview);
router.patch('/reviews/:reviewId', OutletController.updateReview);
router.delete('/reviews/:reviewId', OutletController.deleteReview);

// 🌐 Outlet Geodata CRUD
router.post('/outlets/:outletId/geodata', OutletController.addGeodata);
router.patch('/geodata/:geodataId', OutletController.updateGeodata);
router.delete('/geodata/:geodataId', OutletController.deleteGeodata);

export default router;
