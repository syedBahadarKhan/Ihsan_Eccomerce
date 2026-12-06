import request from 'supertest';
import app from '../../src/app';
import { databaseService } from '../../src/config/database';

describe('Phase 1 Foundation - Health & Readiness Endpoints', () => {
  describe('GET /api/v1/health', () => {
    it('should return 200 OK with healthy status and metadata', async () => {
      const response = await request(app).get('/api/v1/health');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.status).toBe('healthy');
      expect(response.body.data.environment).toBeDefined();
      expect(response.body.data.timestamp).toBeDefined();
      expect(typeof response.body.data.uptimeSeconds).toBe('number');
      expect(response.headers['x-correlation-id']).toBeDefined();
    });
  });

  describe('GET /api/v1/health/ready', () => {
    it('should return 503 Service Unavailable when database is not connected', async () => {
      // Mock db health to disconnected
      jest.spyOn(databaseService, 'getHealth').mockReturnValueOnce({
        status: 'disconnected',
        ready: false
      });

      const response = await request(app).get('/api/v1/health/ready');

      expect(response.status).toBe(503);
      expect(response.body.success).toBe(false);
      expect(response.body.data.ready).toBe(false);
      expect(response.body.data.database.status).toBe('disconnected');
    });

    it('should return 200 OK when database is connected and ready', async () => {
      jest.spyOn(databaseService, 'getHealth').mockReturnValueOnce({
        status: 'connected',
        ready: true,
        host: '127.0.0.1',
        name: 'saudi_ecommerce_test'
      });

      const response = await request(app).get('/api/v1/health/ready');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.ready).toBe(true);
      expect(response.body.data.database.status).toBe('connected');
    });
  });

  describe('Centralized 404 & Correlation ID', () => {
    it('should return 404 with structured JSON for unknown routes', async () => {
      const response = await request(app).get('/api/v1/unknown-endpoint-xyz');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('ROUTE_NOT_FOUND');
      expect(response.headers['x-correlation-id']).toBeDefined();
    });

    it('should preserve and reflect client-provided x-correlation-id header', async () => {
      const customId = 'client-req-999-abc';
      const response = await request(app)
        .get('/api/v1/health')
        .set('x-correlation-id', customId);

      expect(response.status).toBe(200);
      expect(response.headers['x-correlation-id']).toBe(customId);
    });
  });
});
