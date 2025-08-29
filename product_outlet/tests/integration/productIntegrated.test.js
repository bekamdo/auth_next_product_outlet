// tests/integration/productIntegrated.test.js

import request from 'supertest';
import app from '../../src/app.js';
import sequelize from '../../bootstrap/db.connection.js';

describe('Product Integrated API', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  let productId;

  describe('POST /api/v1/products-integrated/products', () => {
    it('should create a new product', async () => {
      const productData = {
        name: 'Test Product',
        description: 'Test Description',
        certification_status: 'certified'
      };

      const response = await request(app)
        .post('/api/v1/products-integrated/products')
        .send(productData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(productData.name);
      productId = response.body.data.id;
    });
  });

  describe('GET /api/v1/products-integrated/products', () => {
    it('should get all products', async () => {
      const response = await request(app)
        .get('/api/v1/products-integrated/products')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
    });
  });

  describe('GET /api/v1/products-integrated/products/:id', () => {
    it('should get product by id', async () => {
      const response = await request(app)
        .get(`/api/v1/products-integrated/products/${productId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(productId);
    });
  });
});