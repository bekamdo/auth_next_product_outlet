// tests/integration/outletIntegrated.test.js

import request from 'supertest';
import app from '../../src/app.js';
import sequelize from '../../bootstrap/db.connection.js';

describe('Outlet Integrated API', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  let outletId;

  describe('POST /api/v1/outlets-integrated/outlets', () => {
    it('should create a new outlet', async () => {
      const outletData = {
        name: 'Test Outlet',
        description: 'Test Description',
        outlet_type: 'retail'
      };

      const response = await request(app)
        .post('/api/v1/outlets-integrated/outlets')
        .send(outletData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(outletData.name);
      outletId = response.body.data.id;
    });
  });

  describe('GET /api/v1/outlets-integrated/outlets', () => {
    it('should get all outlets', async () => {
      const response = await request(app)
        .get('/api/v1/outlets-integrated/outlets')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('GET /api/v1/outlets-integrated/outlets/:id', () => {
    it('should get outlet by id', async () => {
      const response = await request(app)
        .get(`/api/v1/outlets-integrated/outlets/${outletId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(outletId);
    });
  });
});