// Validation Tests for Outlet DTOs and Validators
import { describe, it } from 'node:test';
import assert from 'node:assert';
import { v4 as uuidv4 } from 'uuid';

// Mock Joi for validation testing
class MockJoi {
  static object(schema) {
    return {
      schema,
      validate(data) {
        const errors = [];
        
        // Simple validation logic
        for (const [key, validator] of Object.entries(schema)) {
          if (validator.required && (data[key] === undefined || data[key] === null)) {
            errors.push(`"${key}" is required`);
          }
          
          if (data[key] !== undefined && validator.type) {
            const actualType = typeof data[key];
            if (validator.type === 'string' && actualType !== 'string') {
              errors.push(`"${key}" must be a string`);
            }
            if (validator.type === 'number' && actualType !== 'number') {
              errors.push(`"${key}" must be a number`);
            }
            if (validator.type === 'boolean' && actualType !== 'boolean') {
              errors.push(`"${key}" must be a boolean`);
            }
          }
          
          if (data[key] !== undefined && validator.valid && Array.isArray(validator.valid) && !validator.valid.includes(data[key])) {
            errors.push(`"${key}" must be one of [${validator.valid.join(', ')}]`);
          }
          
          if (data[key] !== undefined && validator.min !== undefined && data[key] < validator.min) {
            errors.push(`"${key}" must be larger than or equal to ${validator.min}`);
          }
          
          if (data[key] !== undefined && validator.max !== undefined && data[key] > validator.max) {
            errors.push(`"${key}" must be less than or equal to ${validator.max}`);
          }
        }
        
        return {
          error: errors.length > 0 ? { details: errors.map(err => ({ message: err })) } : null,
          value: data
        };
      }
    };
  }
  
  static string() {
    return { type: 'string', required: false };
  }
  
  static number() {
    return { type: 'number', required: false };
  }
  
  static boolean() {
    return { type: 'boolean', required: false };
  }
  
  static array() {
    return { type: 'array', required: false };
  }
}

// Add fluent methods to mock validators
const addFluentMethods = (validator) => {
  validator.required = () => ({ ...validator, required: true });
  validator.valid = (...values) => ({ ...validator, valid: values });
  validator.min = (value) => ({ ...validator, min: value });
  validator.max = (value) => ({ ...validator, max: value });
  validator.allow = (...values) => ({ ...validator, allow: values });
  validator.default = (value) => ({ ...validator, default: value });
  return validator;
};

// Apply fluent methods to all mock methods
MockJoi.string = () => addFluentMethods({ type: 'string', required: false });
MockJoi.number = () => addFluentMethods({ type: 'number', required: false });
MockJoi.boolean = () => addFluentMethods({ type: 'boolean', required: false });
MockJoi.array = () => addFluentMethods({ type: 'array', required: false });

// Mock Validation Schemas
const createOutletValidationSchema = MockJoi.object({
  name: MockJoi.string().required(),
  description: MockJoi.string().allow('', null),
  outlet_type: MockJoi.string().required(),
  is_verified: MockJoi.boolean().default(false),
  verification_date: MockJoi.string().allow(null),
  verification_by: MockJoi.string().allow(null),
  created_by: MockJoi.string().allow(null)
});

const createContactValidationSchema = MockJoi.object({
  contact_type: MockJoi.string().required().valid('phone', 'email', 'fax', 'website', 'other'),
  value: MockJoi.string().required(),
  is_primary: MockJoi.boolean().default(false),
  notes: MockJoi.string().allow('', null)
});

const createLocationValidationSchema = MockJoi.object({
  address_line1: MockJoi.string().required(),
  address_line2: MockJoi.string().allow('', null),
  city: MockJoi.string().required(),
  region: MockJoi.string().allow('', null),
  country: MockJoi.string().required(),
  postal_code: MockJoi.string().allow('', null),
  latitude: MockJoi.number().min(-90).max(90).allow(null),
  longitude: MockJoi.number().min(-180).max(180).allow(null),
  is_primary: MockJoi.boolean().default(false)
});

const createOperatingHourValidationSchema = MockJoi.object({
  day_of_week: MockJoi.number().min(0).max(6).required(),
  open_time: MockJoi.string().allow(null),
  close_time: MockJoi.string().allow(null),
  is_closed: MockJoi.boolean().default(false),
  notes: MockJoi.string().allow('', null)
});

const createReviewValidationSchema = MockJoi.object({
  user_id: MockJoi.string().required(),
  rating: MockJoi.number().min(1).max(5).required(),
  title: MockJoi.string().allow('', null),
  comment: MockJoi.string().allow('', null),
  status: MockJoi.string().valid('pending', 'approved', 'rejected').default('pending')
});

const createGeodataValidationSchema = MockJoi.object({
  elevation: MockJoi.number().allow(null),
  timezone: MockJoi.string().allow('', null),
  country_code: MockJoi.string().allow('', null),
  region_code: MockJoi.string().allow('', null),
  place_id: MockJoi.string().allow('', null),
  formatted_address: MockJoi.string().allow('', null)
});

const createProductAvailabilityValidationSchema = MockJoi.object({
  product_id: MockJoi.string().required(),
  price: MockJoi.number().min(0).allow(null),
  stock_status: MockJoi.string().valid('in_stock', 'out_of_stock', 'limited', 'discontinued').default('in_stock')
});

const createOutletWithRelatedValidationSchema = MockJoi.object({
  outlet: { ...createOutletValidationSchema, required: true },
  contacts: MockJoi.array().default([]),
  locations: MockJoi.array().default([]),
  operatingHours: MockJoi.array().default([]),
  geodata: { ...createGeodataValidationSchema, allow: [null] },
  productAvailability: MockJoi.array().default([])
});

// Mock DTO Classes
class CreateOutletWithRelatedDTO {
  constructor(data) {
    this.outlet = data.outlet || {};
    this.contacts = data.contacts || [];
    this.locations = data.locations || [];
    this.operatingHours = data.operatingHours || [];
    this.geodata = data.geodata || null;
    this.productAvailability = data.productAvailability || [];
  }

  validate() {
    const errors = [];

    // Validate main outlet
    if (!this.outlet.name) {
      errors.push('Outlet name is required');
    }

    if (!this.outlet.outlet_type) {
      errors.push('Outlet type is required');
    }

    // Validate contacts
    this.contacts.forEach((contact, index) => {
      if (!contact.contact_type) {
        errors.push(`Contact ${index + 1}: contact_type is required`);
      }
      if (!contact.value) {
        errors.push(`Contact ${index + 1}: value is required`);
      }
      if (contact.contact_type && !['phone', 'email', 'fax', 'website', 'other'].includes(contact.contact_type)) {
        errors.push(`Contact ${index + 1}: contact_type must be one of [phone, email, fax, website, other]`);
      }
    });

    // Validate locations
    this.locations.forEach((location, index) => {
      if (!location.address_line1) {
        errors.push(`Location ${index + 1}: address_line1 is required`);
      }
      if (!location.city) {
        errors.push(`Location ${index + 1}: city is required`);
      }
      if (!location.country) {
        errors.push(`Location ${index + 1}: country is required`);
      }
      if (location.latitude && (location.latitude < -90 || location.latitude > 90)) {
        errors.push(`Location ${index + 1}: latitude must be between -90 and 90`);
      }
      if (location.longitude && (location.longitude < -180 || location.longitude > 180)) {
        errors.push(`Location ${index + 1}: longitude must be between -180 and 180`);
      }
    });

    // Validate operating hours
    this.operatingHours.forEach((oh, index) => {
      if (oh.day_of_week !== undefined && (oh.day_of_week < 0 || oh.day_of_week > 6)) {
        errors.push(`Operating Hour ${index + 1}: day_of_week must be between 0 and 6`);
      }
    });

    // Validate reviews
    if (this.reviews) {
      this.reviews.forEach((review, index) => {
        if (!review.user_id) {
          errors.push(`Review ${index + 1}: user_id is required`);
        }
        if (!review.rating || review.rating < 1 || review.rating > 5) {
          errors.push(`Review ${index + 1}: rating must be between 1 and 5`);
        }
      });
    }

    // Validate product availability
    this.productAvailability.forEach((pa, index) => {
      if (!pa.product_id) {
        errors.push(`Product Availability ${index + 1}: product_id is required`);
      }
      if (pa.price && pa.price < 0) {
        errors.push(`Product Availability ${index + 1}: price must be non-negative`);
      }
      if (pa.stock_status && !['in_stock', 'out_of_stock', 'limited', 'discontinued'].includes(pa.stock_status)) {
        errors.push(`Product Availability ${index + 1}: stock_status must be one of [in_stock, out_of_stock, limited, discontinued]`);
      }
    });

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

// Validation Test Suite
describe('Outlet Validation Tests', () => {

  describe('Basic Outlet Validation', () => {
    it('should validate a valid outlet', () => {
      const validOutletData = {
        name: 'Valid Pharmacy',
        description: 'A valid pharmacy',
        outlet_type: 'pharmacy',
        is_verified: false
      };

      const result = createOutletValidationSchema.validate(validOutletData);
      
      assert.strictEqual(result.error, null);
      assert.strictEqual(result.value.name, validOutletData.name);
      console.log('✅ Valid outlet validation test passed');
    });

    it('should reject outlet without required name', () => {
      const invalidOutletData = {
        description: 'Missing name',
        outlet_type: 'pharmacy'
      };

      const result = createOutletValidationSchema.validate(invalidOutletData);
      
      assert.notStrictEqual(result.error, null);
      assert(result.error.details.some(detail => detail.message.includes('name')));
      console.log('✅ Missing name validation test passed');
    });

    it('should reject outlet without required outlet_type', () => {
      const invalidOutletData = {
        name: 'Test Pharmacy',
        description: 'Missing outlet type'
      };

      const result = createOutletValidationSchema.validate(invalidOutletData);
      
      assert.notStrictEqual(result.error, null);
      assert(result.error.details.some(detail => detail.message.includes('outlet_type')));
      console.log('✅ Missing outlet_type validation test passed');
    });
  });

  describe('Contact Validation', () => {
    it('should validate a valid contact', () => {
      const validContactData = {
        contact_type: 'phone',
        value: '+1-555-123-4567',
        is_primary: true,
        notes: 'Primary phone number'
      };

      const result = createContactValidationSchema.validate(validContactData);
      
      assert.strictEqual(result.error, null);
      assert.strictEqual(result.value.contact_type, validContactData.contact_type);
      console.log('✅ Valid contact validation test passed');
    });

    it('should reject contact with invalid contact_type', () => {
      const invalidContactData = {
        contact_type: 'invalid_type',
        value: '+1-555-123-4567'
      };

      const result = createContactValidationSchema.validate(invalidContactData);
      
      assert.notStrictEqual(result.error, null);
      assert(result.error.details.some(detail => detail.message.includes('contact_type')));
      console.log('✅ Invalid contact_type validation test passed');
    });

    it('should reject contact without value', () => {
      const invalidContactData = {
        contact_type: 'phone',
        is_primary: true
      };

      const result = createContactValidationSchema.validate(invalidContactData);
      
      assert.notStrictEqual(result.error, null);
      assert(result.error.details.some(detail => detail.message.includes('value')));
      console.log('✅ Missing contact value validation test passed');
    });
  });

  describe('Location Validation', () => {
    it('should validate a valid location', () => {
      const validLocationData = {
        address_line1: '123 Main Street',
        address_line2: 'Suite 100',
        city: 'Test City',
        region: 'CA',
        country: 'USA',
        postal_code: '90210',
        latitude: 34.0522,
        longitude: -118.2437,
        is_primary: true
      };

      const result = createLocationValidationSchema.validate(validLocationData);
      
      assert.strictEqual(result.error, null);
      assert.strictEqual(result.value.address_line1, validLocationData.address_line1);
      console.log('✅ Valid location validation test passed');
    });

    it('should reject location with invalid latitude', () => {
      const invalidLocationData = {
        address_line1: '123 Main Street',
        city: 'Test City',
        country: 'USA',
        latitude: 95.0 // Invalid: > 90
      };

      const result = createLocationValidationSchema.validate(invalidLocationData);
      
      assert.notStrictEqual(result.error, null);
      assert(result.error.details.some(detail => detail.message.includes('latitude')));
      console.log('✅ Invalid latitude validation test passed');
    });

    it('should reject location with invalid longitude', () => {
      const invalidLocationData = {
        address_line1: '123 Main Street',
        city: 'Test City',
        country: 'USA',
        longitude: -185.0 // Invalid: < -180
      };

      const result = createLocationValidationSchema.validate(invalidLocationData);
      
      assert.notStrictEqual(result.error, null);
      assert(result.error.details.some(detail => detail.message.includes('longitude')));
      console.log('✅ Invalid longitude validation test passed');
    });
  });

  describe('Operating Hours Validation', () => {
    it('should validate valid operating hours', () => {
      const validOperatingHourData = {
        day_of_week: 1,
        open_time: '09:00',
        close_time: '18:00',
        is_closed: false,
        notes: 'Regular business hours'
      };

      const result = createOperatingHourValidationSchema.validate(validOperatingHourData);
      
      assert.strictEqual(result.error, null);
      assert.strictEqual(result.value.day_of_week, validOperatingHourData.day_of_week);
      console.log('✅ Valid operating hours validation test passed');
    });

    it('should reject operating hours with invalid day_of_week', () => {
      const invalidOperatingHourData = {
        day_of_week: 7, // Invalid: > 6
        open_time: '09:00',
        close_time: '18:00'
      };

      const result = createOperatingHourValidationSchema.validate(invalidOperatingHourData);
      
      assert.notStrictEqual(result.error, null);
      assert(result.error.details.some(detail => detail.message.includes('day_of_week')));
      console.log('✅ Invalid day_of_week validation test passed');
    });
  });

  describe('Review Validation', () => {
    it('should validate a valid review', () => {
      const validReviewData = {
        user_id: uuidv4(),
        rating: 5,
        title: 'Excellent service',
        comment: 'Very helpful staff and quick service',
        status: 'approved'
      };

      const result = createReviewValidationSchema.validate(validReviewData);
      
      assert.strictEqual(result.error, null);
      assert.strictEqual(result.value.rating, validReviewData.rating);
      console.log('✅ Valid review validation test passed');
    });

    it('should reject review with invalid rating', () => {
      const invalidReviewData = {
        user_id: uuidv4(),
        rating: 6, // Invalid: > 5
        comment: 'Good service'
      };

      const result = createReviewValidationSchema.validate(invalidReviewData);
      
      assert.notStrictEqual(result.error, null);
      assert(result.error.details.some(detail => detail.message.includes('rating')));
      console.log('✅ Invalid rating validation test passed');
    });
  });

  describe('Product Availability Validation', () => {
    it('should validate valid product availability', () => {
      const validProductAvailabilityData = {
        product_id: uuidv4(),
        price: 29.99,
        stock_status: 'in_stock'
      };

      const result = createProductAvailabilityValidationSchema.validate(validProductAvailabilityData);
      
      assert.strictEqual(result.error, null);
      assert.strictEqual(result.value.price, validProductAvailabilityData.price);
      console.log('✅ Valid product availability validation test passed');
    });

    it('should reject product availability with negative price', () => {
      const invalidProductAvailabilityData = {
        product_id: uuidv4(),
        price: -10.0, // Invalid: negative price
        stock_status: 'in_stock'
      };

      const result = createProductAvailabilityValidationSchema.validate(invalidProductAvailabilityData);
      
      assert.notStrictEqual(result.error, null);
      assert(result.error.details.some(detail => detail.message.includes('price')));
      console.log('✅ Negative price validation test passed');
    });
  });

  describe('Comprehensive DTO Validation', () => {
    it('should validate comprehensive outlet with all related data', () => {
      const complexOutletData = {
        outlet: {
          name: 'Comprehensive Test Pharmacy',
          description: 'A pharmacy with all related data',
          outlet_type: 'pharmacy',
          is_verified: true
        },
        contacts: [
          {
            contact_type: 'phone',
            value: '+1-555-123-4567',
            is_primary: true
          },
          {
            contact_type: 'email',
            value: 'info@pharmacy.com',
            is_primary: false
          }
        ],
        locations: [
          {
            address_line1: '123 Test Street',
            city: 'Test City',
            country: 'USA',
            latitude: 34.0522,
            longitude: -118.2437,
            is_primary: true
          }
        ],
        operatingHours: [
          {
            day_of_week: 1,
            open_time: '09:00',
            close_time: '18:00',
            is_closed: false
          }
        ],
        geodata: {
          elevation: 100.5,
          timezone: 'America/Los_Angeles',
          country_code: 'US'
        },
        productAvailability: [
          {
            product_id: uuidv4(),
            price: 15.99,
            stock_status: 'in_stock'
          }
        ]
      };

      const dto = new CreateOutletWithRelatedDTO(complexOutletData);
      const validation = dto.validate();
      
      assert.strictEqual(validation.isValid, true);
      assert.strictEqual(validation.errors.length, 0);
      console.log('✅ Comprehensive outlet DTO validation test passed');
    });

    it('should reject comprehensive outlet with invalid data', () => {
      const invalidComplexOutletData = {
        outlet: {
          // Missing required name
          description: 'Invalid outlet data',
          outlet_type: 'pharmacy'
        },
        contacts: [
          {
            contact_type: 'invalid_type', // Invalid contact type
            value: '+1-555-123-4567'
          }
        ],
        locations: [
          {
            address_line1: '123 Test Street',
            // Missing required city and country
            latitude: 95.0, // Invalid latitude > 90
            longitude: -185.0 // Invalid longitude < -180
          }
        ],
        operatingHours: [
          {
            day_of_week: 8, // Invalid day > 6
            open_time: '09:00',
            close_time: '18:00'
          }
        ],
        productAvailability: [
          {
            // Missing required product_id
            price: -5.99, // Invalid negative price
            stock_status: 'invalid_status' // Invalid stock status
          }
        ]
      };

      const dto = new CreateOutletWithRelatedDTO(invalidComplexOutletData);
      const validation = dto.validate();
      
      assert.strictEqual(validation.isValid, false);
      assert(validation.errors.length > 0);
      
      // Check specific error messages
      assert(validation.errors.some(error => error.includes('name is required')));
      assert(validation.errors.some(error => error.includes('contact_type must be one of')));
      assert(validation.errors.some(error => error.includes('city is required')));
      assert(validation.errors.some(error => error.includes('latitude must be between')));
      assert(validation.errors.some(error => error.includes('day_of_week must be between')));
      assert(validation.errors.some(error => error.includes('product_id is required')));
      
      console.log('✅ Invalid comprehensive outlet DTO validation test passed');
      console.log(`   Found ${validation.errors.length} validation errors as expected`);
    });

    it('should validate outlet with minimal required data', () => {
      const minimalOutletData = {
        outlet: {
          name: 'Minimal Pharmacy',
          outlet_type: 'pharmacy'
        }
      };

      const dto = new CreateOutletWithRelatedDTO(minimalOutletData);
      const validation = dto.validate();
      
      assert.strictEqual(validation.isValid, true);
      assert.strictEqual(validation.errors.length, 0);
      console.log('✅ Minimal outlet DTO validation test passed');
    });
  });

});
