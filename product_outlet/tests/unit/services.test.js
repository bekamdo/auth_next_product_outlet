// tests/unit/services.test.js

import OutletIntegratedService from '../../src/modules/outlet/services/OutletIntegratedService.js';
import ProductIntegratedService from '../../src/modules/product/services/ProductIntegratedService.js';

describe('Integrated Services Unit Tests', () => {
  describe('OutletIntegratedService', () => {
    it('should have all required methods', () => {
      expect(typeof OutletIntegratedService.createOutlet).toBe('function');
      expect(typeof OutletIntegratedService.getOutlet).toBe('function');
      expect(typeof OutletIntegratedService.getAllOutlets).toBe('function');
      expect(typeof OutletIntegratedService.updateOutlet).toBe('function');
      expect(typeof OutletIntegratedService.deleteOutlet).toBe('function');
      expect(typeof OutletIntegratedService.addOutletContact).toBe('function');
      expect(typeof OutletIntegratedService.addOutletLocation).toBe('function');
      expect(typeof OutletIntegratedService.addOutletReview).toBe('function');
      expect(typeof OutletIntegratedService.createProductAvailability).toBe('function');
    });
  });

  describe('ProductIntegratedService', () => {
    it('should have all required methods', () => {
      expect(typeof ProductIntegratedService.createProduct).toBe('function');
      expect(typeof ProductIntegratedService.getProduct).toBe('function');
      expect(typeof ProductIntegratedService.getAllProducts).toBe('function');
      expect(typeof ProductIntegratedService.updateProduct).toBe('function');
      expect(typeof ProductIntegratedService.deleteProduct).toBe('function');
      expect(typeof ProductIntegratedService.createCategory).toBe('function');
      expect(typeof ProductIntegratedService.createAttribute).toBe('function');
      expect(typeof ProductIntegratedService.createVariant).toBe('function');
    });
  });
});