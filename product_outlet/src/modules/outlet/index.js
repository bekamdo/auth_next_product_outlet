// src/modules/outlet/index.js

// Integrated Components
export { default as OutletIntegratedService } from './services/OutletIntegratedService.js';
export { default as OutletIntegratedController } from './api/v1/controllers/OutletIntegratedController.js';
export { default as OutletIntegratedRouter } from './api/v1/routers/outletIntegratedRouter.js';

// Individual Services (for backward compatibility)
export { default as OutletService } from './services/OutletService.js';
export * as OutletOperatingHourService from './services/outletOperatingHourService.js';
export * as OutletProductAvailabilityService from './services/OutletProductAvailabilityService.js';
export * as OutletContactsService from './services/outletContactsService.js';
export * as OutletLocationService from './services/outletLocationService.js';
export * as OutletReviewService from './services/outletReviewService.js';
export * as OutletGeodataService from './services/outletGeodataService.js';
export { default as GeocodeService } from './services/GeocodeService.js';
export { default as CsvImportService } from './services/CsvImportService.js';

// Individual Controllers (for backward compatibility)
export { default as OutletController } from './api/v1/controllers/outletController.js';
export { default as OutletOperatingHourController } from './api/v1/controllers/outletOperatingHourController.js';
export { default as OutletProductAvailabilityController } from './api/v1/controllers/outletProductAvailabilityController.js';

// Individual Routers (for backward compatibility)
export { default as OutletRouter } from './api/v1/routers/outletRouter.js';
export { default as OutletOperatingHourRouter } from './api/v1/routers/outletOperatingHourRoutes.js';
export { default as OutletProductAvailabilityRouter } from './api/v1/routers/outletProductAvailabilityRouter.js';

// Models
export { default as Outlet } from './models/Outlet.js';
export { default as OutletContacts } from './models/OutletContacts.js';
export { default as OutletGeodata } from './models/OutletGeodata.js';
export { default as OutletLocation } from './models/OutletLocation.js';
export { default as OutletOperatingHour } from './models/OutletOperatingHour.js';
export { default as OutletProductAvailability } from './models/OutletProductAvailability.js';
export { default as OutletProducts } from './models/OutletProducts.js';
export { default as OutletReview } from './models/OutletReview.js';

// Repositories
export { default as OutletRepository } from './repositories/outlet.repository.js';
export * as OutletOperatingHourRepository from './repositories/outletOperatingHourRepository.js';
export * as OutletProductAvailabilityRepository from './repositories/outletProductAvailabilityRepository.js';
export * as OutletContactsRepository from './repositories/outletContactsRepository.js';
export * as OutletLocationRepository from './repositories/outletLocationRepository.js';
export * as OutletReviewRepository from './repositories/outletReviewRepository.js';
export * as OutletGeodataRepository from './repositories/outletGeodataRepository.js';