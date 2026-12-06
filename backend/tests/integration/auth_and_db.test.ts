import request from 'supertest';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import app from '../../src/app';
import { env } from '../../src/config/env';
import { connectDatabase, disconnectDatabase } from '../../src/config/database';
import { Admin } from '../../src/modules/admins/admin.model';
import { seedInitialAdmin } from '../../src/modules/admins/admin.seed';

describe('Integration Tests: MongoDB Connection & Admin Authentication', () => {
  beforeAll(async () => {
    await connectDatabase();
    await seedInitialAdmin();
  }, 30000);

  afterAll(async () => {
    await disconnectDatabase();
  }, 10000);

  describe('MongoDB Connection & Health', () => {
    it('should connect to MongoDB without RSGhost or server selection timeout', () => {
      expect(mongoose.connection.readyState).toBe(1); // 1 = connected
      expect(mongoose.connection.host).toBe('127.0.0.1');
      expect(mongoose.connection.name).toBe('saudi_ecommerce_dev');
    });

    it('should confirm that the seeded admin exists in the connected database', async () => {
      const admin = await Admin.findOne({ email: 'bahadardeveloper@gmail.com' }).select('+password');
      expect(admin).not.toBeNull();
      expect(admin?.email).toBe('bahadardeveloper@gmail.com');
      expect(admin?.role).toBe('superadmin');
      expect(admin?.isActive).toBe(true);

      // Verify that the password is a valid bcrypt hash, NOT plain text
      expect(admin?.password).toBeDefined();
      expect(admin?.password).not.toBe('Admin@123456');
      expect(admin?.password?.startsWith('$2')).toBe(true);

      const isPasswordValid = await bcrypt.compare('Admin@123456', admin!.password!);
      expect(isPasswordValid).toBe(true);
    });
  });

  describe('Admin Authentication Flow', () => {
    let validToken: string;

    it('should successfully authenticate with valid credentials and return JWT', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'bahadardeveloper@gmail.com',
          password: 'Admin@123456'
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toBeDefined();
      expect(res.body.data.token).toBeDefined();
      expect(res.body.data.admin).toBeDefined();
      expect(res.body.data.admin.email).toBe('bahadardeveloper@gmail.com');
      expect(res.body.data.admin.role).toBe('superadmin');
      expect(res.body.data.admin.password).toBeUndefined(); // Password must NEVER be exposed

      validToken = res.body.data.token;

      // Verify JWT payload
      const decoded: any = jwt.verify(validToken, env.JWT_ACCESS_SECRET);
      expect(decoded.email).toBe('bahadardeveloper@gmail.com');
      expect(decoded.role).toBe('superadmin');
    });

    it('should support case-insensitive and trimmed email login', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: '  BAHADARDEVELOPER@GMAIL.COM  ',
          password: 'Admin@123456'
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.admin.email).toBe('bahadardeveloper@gmail.com');
    });

    it('should reject login with an incorrect password', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'bahadardeveloper@gmail.com',
          password: 'WrongPassword!999'
        });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toMatch(/invalid.*email.*password/i);
    });

    it('should reject login for a non-existent email', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'nonexistent.user@example.sa',
          password: 'Admin@123456'
        });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toMatch(/invalid.*email.*password/i);
    });

    it('should reject login when email or password is missing', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: 'bahadardeveloper@gmail.com' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should allow access to /api/v1/auth/me using valid Bearer JWT', async () => {
      const res = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${validToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.email).toBe('bahadardeveloper@gmail.com');
      expect(res.body.data.role).toBe('superadmin');
      expect(res.body.data.password).toBeUndefined();
    });

    it('should reject access to /api/v1/auth/me without Bearer token', async () => {
      const res = await request(app).get('/api/v1/auth/me');

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it('should reject access to /api/v1/auth/me with an invalid token', async () => {
      const res = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', 'Bearer invalid_garbage_token_here');

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it('should reject inactive admin accounts even with correct password', async () => {
      const inactiveEmail = 'inactive.admin@example.com';
      await Admin.create({
        name: 'Inactive Admin',
        email: inactiveEmail,
        password: 'Admin@123456',
        role: 'admin',
        isActive: false
      });

      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: inactiveEmail,
          password: 'Admin@123456'
        });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.error.message).toMatch(/deactivated|invalid/i);

      // Clean up test account
      await Admin.deleteOne({ email: inactiveEmail });
    });
  });

  describe('Regression Tests: Core APIs Stability', () => {
    it('GET /api/v1/products should return catalog products with 200 OK', async () => {
      const res = await request(app).get('/api/v1/products');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    it('GET /api/v1/categories should return categories with 200 OK', async () => {
      const res = await request(app).get('/api/v1/categories');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    it('GET /api/v1/orders should return orders with 200 OK', async () => {
      const res = await request(app).get('/api/v1/orders');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    it('GET /api/v1/settings should return store configuration with 200 OK', async () => {
      const res = await request(app).get('/api/v1/settings');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.currency).toBe('SAR');
    });
  });
});
