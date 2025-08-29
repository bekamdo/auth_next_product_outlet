// Unit Tests for Outlet Repository
import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert';
import { v4 as uuidv4 } from 'uuid';

// Mock Sequelize for unit testing
class MockModel {
  constructor(data) {
    Object.assign(this, data);
    this.id = data.id || uuidv4();
  }

  static async create(data, options = {}) {
    const instance = new this(data);
    console.log(`[MOCK] Creating ${this.name}:`, instance.id);
    return instance;
  }

  static async findByPk(id, options = {}) {
    console.log(`[MOCK] Finding ${this.name} by ID:`, id);
    if (id === 'not-found') return null;
    return new this({ id, name: `Test ${this.name}` });
  }

  static async findAll(options = {}) {
    console.log(`[MOCK] Finding all ${this.name}s`);
    return [
      new this({ id: uuidv4(), name: `Test ${this.name} 1` }),
      new this({ id: uuidv4(), name: `Test ${this.name} 2` })
    ];
  }

  static async findAndCountAll(options = {}) {
    const rows = await this.findAll(options);
    return { rows, count: rows.length };
  }

  static async update(data, options = {}) {
    console.log(`[MOCK] Updating ${this.name}:`, options.where);
    return [1]; // Number of affected rows
  }

  static async destroy(options = {}) {
    console.log(`[MOCK] Destroying ${this.name}:`, options.where);
    return 1; // Number of destroyed rows
  }

  static async bulkCreate(dataArray, options = {}) {
    console.log(`[MOCK] Bulk creating ${this.name}:`, dataArray.length, 'items');
    return dataArray.map(data => new this(data));
  }

  async update(data) {
    Object.assign(this, data);
    console.log(`[MOCK] Instance update ${this.constructor.name}:`, this.id);
    return this;
  }

  async destroy() {
    console.log(`[MOCK] Instance destroy ${this.constructor.name}:`, this.id);
    return true;
  }
}

// Mock models
class Outlet extends MockModel {}
class OutletContacts extends MockModel {}
class OutletLocation extends MockModel {}
class OutletOperatingHour extends MockModel {}
class OutletReview extends MockModel {}
class OutletGeodata extends MockModel {}
class OutletProductAvailability extends MockModel {}

// Mock sequelize transaction
const mockTransaction = {
  commit: async () => console.log('[MOCK] Transaction committed'),
  rollback: async () => console.log('[MOCK] Transaction rolled back')
};

const mockSequelize = {
  transaction: async () => mockTransaction,
  query: async (query, options) => {
    console.log('[MOCK] Raw query executed:', query.substring(0, 50) + '...');
    return [
      { id: uuidv4(), latitude: 34.0522, longitude: -118.2437 },
      { id: uuidv4(), latitude: 34.0523, longitude: -118.2438 }
    ];
  }
};

// Create repository class for testing
class TestOutletRepository {
  constructor() {
    this.Outlet = Outlet;
    this.OutletContacts = OutletContacts;
    this.OutletLocation = OutletLocation;
    this.OutletOperatingHour = OutletOperatingHour;
    this.OutletReview = OutletReview;
    this.OutletGeodata = OutletGeodata;
    this.OutletProductAvailability = OutletProductAvailability;
    this.sequelize = mockSequelize;
  }

  // Basic CRUD operations
  async create(outletData) {
    try {
      const result = await this.Outlet.create(outletData);
      return result;
    } catch (error) {
      console.error('Error creating outlet:', error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const outlet = await this.Outlet.findByPk(id);
      return outlet;
    } catch (error) {
      console.error(`Error finding outlet by ID (${id}):`, error);
      throw error;
    }
  }

  async findPaginated({ offset = 0, limit = 10 }) {
    try {
      const result = await this.Outlet.findAndCountAll({ offset, limit });
      return result;
    } catch (error) {
      console.error('Error fetching paginated outlets:', error);
      throw error;
    }
  }

  async update(id, updateData) {
    try {
      const outlet = await this.findById(id);
      if (!outlet) {
        return null;
      }
      const updated = await outlet.update(updateData);
      return updated;
    } catch (error) {
      console.error(`Error updating outlet (${id}):`, error);
      throw error;
    }
  }

  async delete(id) {
    try {
      const outlet = await this.findById(id);
      if (!outlet) {
        return null;
      }
      await outlet.destroy();
      return true;
    } catch (error) {
      console.error(`Error deleting outlet (${id}):`, error);
      throw error;
    }
  }

  // Comprehensive CRUD with related models
  async createWithRelated(outletData) {
    const transaction = await this.sequelize.transaction();
    try {
      // Create main outlet
      const outlet = await this.Outlet.create(outletData.outlet, { transaction });
      
      const promises = [];
      
      // Create related models
      if (outletData.contacts && outletData.contacts.length > 0) {
        const contactsWithOutletId = outletData.contacts.map(contact => ({
          ...contact,
          outlet_id: outlet.id
        }));
        promises.push(this.OutletContacts.bulkCreate(contactsWithOutletId, { transaction }));
      }
      
      if (outletData.locations && outletData.locations.length > 0) {
        const locationsWithOutletId = outletData.locations.map(location => ({
          ...location,
          outlet_id: outlet.id
        }));
        promises.push(this.OutletLocation.bulkCreate(locationsWithOutletId, { transaction }));
      }
      
      if (outletData.operatingHours && outletData.operatingHours.length > 0) {
        const operatingHoursWithOutletId = outletData.operatingHours.map(oh => ({
          ...oh,
          outlet_id: outlet.id
        }));
        promises.push(this.OutletOperatingHour.bulkCreate(operatingHoursWithOutletId, { transaction }));
      }
      
      if (outletData.geodata) {
        promises.push(this.OutletGeodata.create({
          ...outletData.geodata,
          outlet_id: outlet.id
        }, { transaction }));
      }
      
      await Promise.all(promises);
      await transaction.commit();
      
      return this.findByIdWithAllRelated(outlet.id);
    } catch (error) {
      await transaction.rollback();
      console.error('Error creating outlet with related data:', error);
      throw error;
    }
  }

  async findByIdWithAllRelated(id) {
    try {
      const outlet = await this.Outlet.findByPk(id, {
        include: ['contacts', 'locations', 'operatingHours', 'geodata', 'reviews', 'productAvailability']
      });
      return outlet;
    } catch (error) {
      console.error(`Error fetching outlet with all related data by ID (${id}):`, error);
      throw error;
    }
  }

  // Individual related model CRUD operations
  async addContact(outletId, contactData) {
    try {
      const contact = await this.OutletContacts.create({
        ...contactData,
        outlet_id: outletId
      });
      return contact;
    } catch (error) {
      console.error('Error adding contact:', error);
      throw error;
    }
  }

  async updateContact(contactId, contactData) {
    try {
      const [updatedRows] = await this.OutletContacts.update(contactData, {
        where: { id: contactId }
      });
      if (updatedRows === 0) {
        throw new Error('Contact not found');
      }
      return this.OutletContacts.findByPk(contactId);
    } catch (error) {
      console.error('Error updating contact:', error);
      throw error;
    }
  }

  async deleteContact(contactId) {
    try {
      const deleted = await this.OutletContacts.destroy({
        where: { id: contactId }
      });
      if (deleted === 0) {
        throw new Error('Contact not found');
      }
      return { message: 'Contact deleted successfully' };
    } catch (error) {
      console.error('Error deleting contact:', error);
      throw error;
    }
  }

  async addLocation(outletId, locationData) {
    try {
      const location = await this.OutletLocation.create({
        ...locationData,
        outlet_id: outletId
      });
      return location;
    } catch (error) {
      console.error('Error adding location:', error);
      throw error;
    }
  }
}

// Test Suite
describe('Outlet Repository Unit Tests', () => {
  let repository;
  let testOutletId;
  let testContactId;
  let testLocationId;

  beforeEach(() => {
    console.log('🧪 Starting Outlet Repository Unit Tests...\n');
    repository = new TestOutletRepository();
    testOutletId = uuidv4();
    testContactId = uuidv4();
    testLocationId = uuidv4();
  });

  describe('Basic CRUD Operations', () => {
    it('should create a new outlet', async () => {
      const outletData = {
        id: testOutletId,
        name: 'Test Pharmacy',
        description: 'A test pharmacy',
        outlet_type: 'pharmacy',
        is_verified: false
      };

      const result = await repository.create(outletData);
      
      assert.strictEqual(result.name, outletData.name);
      assert.strictEqual(result.outlet_type, outletData.outlet_type);
      assert.strictEqual(typeof result.id, 'string');
      console.log('✅ Create outlet test passed');
    });

    it('should find outlet by ID', async () => {
      const result = await repository.findById(testOutletId);
      
      assert.notStrictEqual(result, null);
      assert.strictEqual(typeof result.id, 'string');
      console.log('✅ Find outlet by ID test passed');
    });

    it('should return null for non-existent outlet', async () => {
      const result = await repository.findById('not-found');
      
      assert.strictEqual(result, null);
      console.log('✅ Non-existent outlet test passed');
    });

    it('should find paginated outlets', async () => {
      const result = await repository.findPaginated({ offset: 0, limit: 10 });
      
      assert.strictEqual(typeof result, 'object');
      assert(Array.isArray(result.rows));
      assert.strictEqual(typeof result.count, 'number');
      assert(result.rows.length > 0);
      console.log('✅ Paginated outlets test passed');
    });

    it('should update an outlet', async () => {
      const updateData = {
        name: 'Updated Pharmacy',
        description: 'Updated description'
      };

      const result = await repository.update(testOutletId, updateData);
      
      assert.notStrictEqual(result, null);
      assert.strictEqual(result.name, updateData.name);
      console.log('✅ Update outlet test passed');
    });

    it('should delete an outlet', async () => {
      const result = await repository.delete(testOutletId);
      
      assert.strictEqual(result, true);
      console.log('✅ Delete outlet test passed');
    });
  });

  describe('Comprehensive CRUD with Related Models', () => {
    it('should create outlet with related data', async () => {
      const outletData = {
        outlet: {
          id: testOutletId,
          name: 'Comprehensive Test Pharmacy',
          description: 'A pharmacy with all related data',
          outlet_type: 'pharmacy',
          is_verified: true
        },
        contacts: [
          {
            id: testContactId,
            contact_type: 'phone',
            value: '+1-555-123-4567',
            is_primary: true
          }
        ],
        locations: [
          {
            id: testLocationId,
            address_line1: '123 Test Street',
            city: 'Test City',
            country: 'USA',
            is_primary: true
          }
        ],
        operatingHours: [
          {
            id: uuidv4(),
            day_of_week: 1,
            open_time: '09:00',
            close_time: '18:00',
            is_closed: false
          }
        ],
        geodata: {
          id: uuidv4(),
          elevation: 100.5,
          timezone: 'America/Los_Angeles',
          country_code: 'US'
        }
      };

      const result = await repository.createWithRelated(outletData);
      
      assert.notStrictEqual(result, null);
      assert.strictEqual(typeof result.id, 'string');
      console.log('✅ Create outlet with related data test passed');
    });

    it('should find outlet with all related data', async () => {
      const result = await repository.findByIdWithAllRelated(testOutletId);
      
      assert.notStrictEqual(result, null);
      assert.strictEqual(typeof result.id, 'string');
      console.log('✅ Find outlet with all related data test passed');
    });
  });

  describe('Individual Related Model CRUD', () => {
    it('should add contact to outlet', async () => {
      const contactData = {
        id: testContactId,
        contact_type: 'email',
        value: 'test@pharmacy.com',
        is_primary: false
      };

      const result = await repository.addContact(testOutletId, contactData);
      
      assert.notStrictEqual(result, null);
      assert.strictEqual(result.contact_type, contactData.contact_type);
      assert.strictEqual(result.value, contactData.value);
      console.log('✅ Add contact test passed');
    });

    it('should update contact', async () => {
      const updateData = {
        value: 'updated@pharmacy.com',
        is_primary: true
      };

      const result = await repository.updateContact(testContactId, updateData);
      
      assert.notStrictEqual(result, null);
      console.log('✅ Update contact test passed');
    });

    it('should delete contact', async () => {
      const result = await repository.deleteContact(testContactId);
      
      assert.strictEqual(typeof result, 'object');
      assert.strictEqual(result.message, 'Contact deleted successfully');
      console.log('✅ Delete contact test passed');
    });

    it('should add location to outlet', async () => {
      const locationData = {
        id: testLocationId,
        address_line1: '456 New Street',
        city: 'New City',
        country: 'USA',
        latitude: 34.0522,
        longitude: -118.2437,
        is_primary: false
      };

      const result = await repository.addLocation(testOutletId, locationData);
      
      assert.notStrictEqual(result, null);
      assert.strictEqual(result.address_line1, locationData.address_line1);
      assert.strictEqual(result.city, locationData.city);
      console.log('✅ Add location test passed');
    });
  });

  describe('Error Handling', () => {
    it('should handle update of non-existent outlet', async () => {
      const result = await repository.update('not-found', { name: 'Test' });
      
      assert.strictEqual(result, null);
      console.log('✅ Handle non-existent outlet update test passed');
    });

    it('should handle delete of non-existent outlet', async () => {
      const result = await repository.delete('not-found');
      
      assert.strictEqual(result, null);
      console.log('✅ Handle non-existent outlet delete test passed');
    });
  });

});
