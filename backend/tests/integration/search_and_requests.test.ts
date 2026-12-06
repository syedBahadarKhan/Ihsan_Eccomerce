import request from 'supertest';
import app from '../../src/app';
import { connectDatabase, disconnectDatabase } from '../../src/config/database';
import { ProductRequest } from '../../src/modules/productRequests/productRequest.model';
import { seedInitialAdmin } from '../../src/modules/admins/admin.seed';

describe('Integration Tests: Search System & Product Requests', () => {
  const testCustomerEmail = 'search.requester@example.com';
  let adminToken = '';
  let customerToken = '';
  let createdRequestId = '';

  beforeAll(async () => {
    await connectDatabase();
    await seedInitialAdmin();
    await ProductRequest.deleteMany({ customerEmail: testCustomerEmail });

    // Login as admin to test protected admin endpoints
    const adminLogin = await request(app).post('/api/v1/auth/login').send({
      email: 'bahadardeveloper@gmail.com',
      password: 'Admin@123456',
    });
    adminToken = adminLogin.body.data.token;

    // Register/login customer to verify non-admin cannot access admin endpoints
    await request(app).post('/api/v1/users/register').send({
      name: 'Search Customer',
      email: testCustomerEmail,
      password: 'Password123!',
    });
    const custLogin = await request(app).post('/api/v1/users/login').send({
      email: testCustomerEmail,
      password: 'Password123!',
    });
    customerToken = custLogin.body.data.token;
  }, 30000);

  afterAll(async () => {
    await ProductRequest.deleteMany({ customerEmail: testCustomerEmail });
    await disconnectDatabase();
  }, 10000);

  describe('Catalog Search & Suggestions', () => {
    it('should find exact product name match', async () => {
      const res = await request(app).get('/api/v1/search?q=Smart+Watch+Series+9');
      expect(res.status).toBe(200);
      expect(res.body.data.products.length).toBeGreaterThan(0);
      expect(res.body.data.products[0].id).toBe('prod-1');
    });

    it('should support partial, case-insensitive, and keyword matching', async () => {
      const resPartial = await request(app).get('/api/v1/search?q=earbuds');
      expect(resPartial.status).toBe(200);
      expect(resPartial.body.data.products.some((p: any) => p.id === 'prod-2')).toBe(true);

      const resUpper = await request(app).get('/api/v1/search?q=WIRELESS');
      expect(resUpper.status).toBe(200);
      expect(resUpper.body.data.products.length).toBeGreaterThan(0);

      const resSpec = await request(app).get('/api/v1/search?q=OLED');
      expect(resSpec.status).toBe(200);
      expect(resSpec.body.data.products.some((p: any) => p.id === 'prod-1')).toBe(true);
    });

    it('should match categories and return matchedCategories', async () => {
      const res = await request(app).get('/api/v1/search?q=Audio');
      expect(res.status).toBe(200);
      expect(res.body.data.matchedCategories.some((c: any) => c.slug === 'audio')).toBe(true);
      expect(res.body.data.products.length).toBeGreaterThan(0);
    });

    it('should support Arabic product and category search', async () => {
      const resProd = await request(app).get(
        `/api/v1/search?q=${encodeURIComponent('ساعة ذكية')}`
      );
      expect(resProd.status).toBe(200);
      expect(resProd.body.data.products.some((p: any) => p.id === 'prod-1')).toBe(true);

      const resCat = await request(app).get(
        `/api/v1/search?q=${encodeURIComponent('الصوتيات')}`
      );
      expect(resCat.status).toBe(200);
      expect(resCat.body.data.matchedCategories.some((c: any) => c.slug === 'audio')).toBe(true);
    });

    it('should support price sorting and filtering', async () => {
      const res = await request(app).get('/api/v1/search?sort=price_asc&minPrice=50&maxPrice=200');
      expect(res.status).toBe(200);
      const prices = res.body.data.products.map((p: any) => p.sellingPrice);
      expect(prices.every((p: number) => p >= 50 && p <= 200)).toBe(true);
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).toEqual(sorted);
    });

    it('should return autocomplete suggestions', async () => {
      const res = await request(app).get('/api/v1/search/suggestions?q=audio');
      expect(res.status).toBe(200);
      expect(res.body.data.categories.length).toBeGreaterThan(0);
      expect(res.body.data.products.length).toBeGreaterThan(0);
    });

    it('should return empty products array for non-existent search query', async () => {
      const res = await request(app).get('/api/v1/search?q=nonexistent_xyz_product_999');
      expect(res.status).toBe(200);
      expect(res.body.data.products).toEqual([]);
      expect(res.body.data.pagination.total).toBe(0);
    });
  });

  describe('Product Request Workflow & Admin Management', () => {
    it('should submit a product request, save to MongoDB, and prevent duplicates', async () => {
      const payload = {
        productName: 'Sony WH-1000XM6',
        productDescription: 'Latest noise cancelling headphones',
        preferredBrand: 'Sony',
        customerName: 'Search Customer',
        customerEmail: testCustomerEmail,
        customerPhone: '+966 55 123 4567',
        notes: 'Black color preferred',
        searchQuery: 'Sony WH-1000XM6',
      };

      const res1 = await request(app).post('/api/v1/product-requests').send(payload);
      expect(res1.status).toBe(201);
      expect(res1.body.success).toBe(true);
      expect(res1.body.data.requestNumber).toMatch(/^REQ-\d{4}-\d{6}$/);
      expect(res1.body.data.status).toBe('PENDING');
      createdRequestId = res1.body.data.id;

      // Immediate duplicate click should return same request without duplicating in DB
      const res2 = await request(app).post('/api/v1/product-requests').send(payload);
      expect(res2.status).toBe(201);
      expect(res2.body.data.requestNumber).toBe(res1.body.data.requestNumber);

      const count = await ProductRequest.countDocuments({ customerEmail: testCustomerEmail });
      expect(count).toBe(1);
    });

    it('should reject invalid Saudi phone numbers', async () => {
      const res = await request(app).post('/api/v1/product-requests').send({
        productName: 'Test Item',
        customerName: 'Test',
        customerEmail: 'valid@example.com',
        customerPhone: '12345',
      });
      expect(res.status).toBe(400);
    });

    it('should reject unauthenticated and non-admin access to admin product-requests endpoints', async () => {
      const unauthRes = await request(app).get('/api/v1/product-requests');
      expect(unauthRes.status).toBe(401);

      const custRes = await request(app)
        .get('/api/v1/product-requests')
        .set('Authorization', `Bearer ${customerToken}`);
      expect(custRes.status).toBe(403);
    });

    it('should allow admin to list and update product request status and notes', async () => {
      const listRes = await request(app)
        .get('/api/v1/product-requests')
        .set('Authorization', `Bearer ${adminToken}`);
      expect(listRes.status).toBe(200);
      expect(
        listRes.body.data.some((r: any) => r.customerEmail === testCustomerEmail)
      ).toBe(true);

      const patchRes = await request(app)
        .patch(`/api/v1/product-requests/${createdRequestId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          status: 'REVIEWING',
          adminNotes: 'Checking Riyadh wholesale availability',
        });

      expect(patchRes.status).toBe(200);
      expect(patchRes.body.data.status).toBe('REVIEWING');
      expect(patchRes.body.data.adminNotes).toBe('Checking Riyadh wholesale availability');
    });
  });
});
