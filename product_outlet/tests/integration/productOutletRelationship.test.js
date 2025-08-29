// tests/integration/productOutletRelationship.test.js

import request from 'supertest';
import app from '../../src/app.js';
import sequelize from '../../bootstrap/db.connection.js';

describe('Product-Outlet Relationship API', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  let outletId;
  let productId;

  beforeEach(async () => {
    // Create test outlet
    const outletResponse = await request(app)
      .post('/api/v1/outlets-integrated/outlets')
      .send({
        name: 'Test Outlet',
        outlet_type: 'retail'
      });
    outletId = outletResponse.body.data.id;

    // Create test product
    const productResponse = await request(app)
      .post('/api/v1/products-integrated/products')
      .send({
        name: 'Test Product',
        certification_status: 'certified'
      });
    productId = productResponse.body.data.id;
  });

  describe('POST /api/v1/outlets-integrated/outlets/:outletId/products/:productId', () => {
    it('should link product to outlet', async () => {
      const availabilityData = {
        price: 29.99,
        stock_status: 'in_stock'
      };

      const response = await request(app)
        .post(`/api/v1/outlets-integrated/outlets/${outletId}/products/${productId}`)
        .send(availabilityData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.outlet_id).toBe(outletId);
      expect(response.body.data.product_id).toBe(productId);
    });
  });

  describe('GET /api/v1/outlets-integrated/outlets/:id/with-products', () => {
    it('should get outlet with products', async () => {
      const response = await request(app)
        .get(`/api/v1/outlets-integrated/outlets/${outletId}/with-products`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(outletId);
    });
  });

  describe('GET /api/v1/products-integrated/products/:id/with-outlets', () => {
    it('should get product with outlets', async () => {
      const response = await request(app)
        .get(`/api/v1/products-integrated/products/${productId}/with-outlets`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(productId);
    });
  });
});