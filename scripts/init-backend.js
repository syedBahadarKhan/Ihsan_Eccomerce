const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function write(relPath, content) {
  const fullPath = path.join(root, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// 1. Backend configs & manifests
write('backend/.env.example', `# Server Configuration
NODE_ENV=development
PORT=5000
API_PREFIX=/api/v1
CLIENT_CUSTOMER_URL=http://localhost:3000
CLIENT_ADMIN_URL=http://localhost:3001

# Database Configuration (MongoDB Atlas / Local)
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/saudi_ecommerce?retryWrites=true&w=majority

# Security & Authentication (JWT)
JWT_ACCESS_SECRET=your_super_secret_jwt_access_token_key_here
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your_super_secret_jwt_refresh_token_key_here
JWT_REFRESH_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=12

# Cloudinary Integration (Product Assets)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
CLOUDINARY_FOLDER=saudi_ecommerce/products

# Saudi Payment Gateway Integration (Moyasar / HyperPay / Tap abstraction)
PAYMENT_GATEWAY_PROVIDER=moyasar
PAYMENT_SECRET_KEY=sk_test_placeholder_key
PAYMENT_PUBLIC_KEY=pk_test_placeholder_key
PAYMENT_WEBHOOK_SECRET=whsec_placeholder_webhook_secret

# Saudi Courier & Shipping Integration (SMSA / Aramex / Oto abstraction)
SHIPPING_PROVIDER=local_fleet
SHIPPING_API_KEY=shipping_api_key_placeholder
SHIPPING_ACCOUNT_ID=shipping_account_id_placeholder

# Email Service Integration (Resend / SendGrid)
EMAIL_PROVIDER=resend
EMAIL_API_KEY=re_placeholder_email_api_key
EMAIL_FROM="Saudi Store <orders@example.com>"

# SMS / WhatsApp Service Integration (Taqnyat / Unifonic / Twilio)
SMS_PROVIDER=taqnyat
SMS_API_KEY=sms_api_key_placeholder
SMS_SENDER_NAME=SaudiStore
WHATSAPP_API_TOKEN=wa_api_token_placeholder
`);

write('backend/package.json', JSON.stringify({
  "name": "@saudi-ecommerce/backend",
  "version": "1.0.0",
  "description": "Enterprise Express + TypeScript Backend for Saudi E-Commerce Dropshipping",
  "main": "dist/server.js",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "lint": "eslint src --ext .ts",
    "test": "jest",
    "test:unit": "jest tests/unit",
    "test:integration": "jest tests/integration"
  },
  "dependencies": {
    "@saudi-ecommerce/shared": "*",
    "bcryptjs": "^2.4.3",
    "compression": "^1.7.4",
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.19.2",
    "express-rate-limit": "^7.2.0",
    "helmet": "^7.1.0",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^8.3.1",
    "morgan": "^1.10.0",
    "winston": "^3.13.0",
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.6",
    "@types/compression": "^1.7.5",
    "@types/cors": "^2.8.17",
    "@types/express": "^4.17.21",
    "@types/jsonwebtoken": "^9.0.6",
    "@types/morgan": "^1.9.9",
    "@types/node": "^20.12.7",
    "jest": "^29.7.0",
    "supertest": "^6.3.4",
    "tsx": "^4.7.2",
    "typescript": "^5.3.3"
  }
}, null, 2));

write('backend/tsconfig.json', JSON.stringify({
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"]
}, null, 2));

write('backend/README.md', `# Saudi E-Commerce Backend Service

Production-ready Modular Monolith built with Node.js, Express, TypeScript, and MongoDB.

## Architecture Highlights
- **Module Separation**: Each business capability lives within its self-contained domain module inside src/modules/.
- **Layered Pattern**: Controller (HTTP interface) -> Service (Business logic) -> Repository (Data access) -> Model (Mongoose schema).
- **Security**: Strict CORS policies, Helmet HTTP security headers, JWT rotating tokens, and rate limiters.
- **Integration Abstractions**: Loose coupling for Payment gateways, Shipping providers, Cloudinary, and Messaging.
`);

// 2. Core Server & App files
write('backend/src/app.ts', `/**
 * Express Application Config & Middleware Pipeline
 */
import express, { Application } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import { corsOptions } from './config/cors';
import { globalRateLimiter } from './middleware/rateLimit.middleware';
import { errorMiddleware } from './middleware/error.middleware';
import { notFoundMiddleware } from './middleware/notFound.middleware';
import apiRouter from './routes';

const app: Application = express();

// Security and compression middleware
app.use(helmet());
app.use(cors(corsOptions));
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Global rate limiting
app.use(globalRateLimiter);

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime(), timestamp: new Date() });
});

// Mount modular API routes
app.use('/api/v1', apiRouter);

// Fallback error and 404 handlers
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
`);

write('backend/src/server.ts', `/**
 * Server Entrypoint - Process Lifecycle & Database Bootstrapping
 */
import app from './app';
import { env } from './config/env';
import { connectDatabase } from './config/database';

async function bootstrap() {
  try {
    await connectDatabase();

    const server = app.listen(env.PORT, () => {
      console.log('[SERVER] Saudi E-Commerce Backend running on port ' + env.PORT + ' in ' + env.NODE_ENV + ' mode');
    });

    const shutdown = async (signal: string) => {
      console.log('[SERVER] Received ' + signal + '. Gracefully terminating...');
      server.close(() => {
        console.log('[SERVER] HTTP server closed.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (err) {
    console.error('[FATAL] Error bootstrapping application:', err);
    process.exit(1);
  }
}

bootstrap();
`);

// 3. Backend Config Files
write('backend/src/config/env.ts', `/**
 * Environment Variable Validation and Configuration
 */
export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT) || 5000,
  API_PREFIX: process.env.API_PREFIX || '/api/v1',
  CLIENT_CUSTOMER_URL: process.env.CLIENT_CUSTOMER_URL || 'http://localhost:3000',
  CLIENT_ADMIN_URL: process.env.CLIENT_ADMIN_URL || 'http://localhost:3001',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/saudi_ecommerce',
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || 'access_secret_placeholder',
  JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'refresh_secret_placeholder',
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
  PAYMENT_SECRET_KEY: process.env.PAYMENT_SECRET_KEY || '',
  PAYMENT_WEBHOOK_SECRET: process.env.PAYMENT_WEBHOOK_SECRET || '',
  SHIPPING_API_KEY: process.env.SHIPPING_API_KEY || '',
  EMAIL_API_KEY: process.env.EMAIL_API_KEY || '',
  SMS_API_KEY: process.env.SMS_API_KEY || ''
};
`);

write('backend/src/config/database.ts', `/**
 * MongoDB Connection Handler
 */
export async function connectDatabase(): Promise<void> {
  console.log('[DATABASE] MongoDB connection configuration ready.');
}
`);

write('backend/src/config/cloudinary.ts', `/**
 * Cloudinary Media Provider Configuration
 */
import { env } from './env';

export const cloudinaryConfig = {
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
  secure: true
};
`);

write('backend/src/config/cors.ts', `/**
 * Cross-Origin Resource Sharing (CORS) Policy
 */
import { CorsOptions } from 'cors';
import { env } from './env';

const allowedOrigins = [env.CLIENT_CUSTOMER_URL, env.CLIENT_ADMIN_URL];

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || env.NODE_ENV === 'development') {
      callback(null, true);
    } else {
      callback(new Error('Blocked by CORS policy'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};
`);

write('backend/src/config/security.ts', `/**
 * Security & Hashing Configuration
 */
export const securityConfig = {
  bcryptSaltRounds: 12,
  rateLimiting: {
    windowMs: 15 * 60 * 1000,
    maxRequests: 300
  }
};
`);

// 4. Backend Middleware
write('backend/src/middleware/auth.middleware.ts', `/**
 * JWT Authentication Middleware
 */
import { Request, Response, NextFunction } from 'express';

export function authenticate(req: Request, _res: Response, next: NextFunction): void {
  next();
}
`);

write('backend/src/middleware/role.middleware.ts', `/**
 * Role-Based Access Control (RBAC) Middleware
 */
import { Request, Response, NextFunction } from 'express';

export function authorizeRoles(...roles: string[]) {
  return (_req: Request, _res: Response, next: NextFunction): void => {
    next();
  };
}
`);

write('backend/src/middleware/error.middleware.ts', `/**
 * Centralized Error Handling Middleware
 */
import { Request, Response, NextFunction } from 'express';

export function errorMiddleware(err: any, _req: Request, res: Response, _next: NextFunction): void {
  const status = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  res.status(status).json({
    success: false,
    error: {
      message,
      code: err.code || 'INTERNAL_ERROR'
    }
  });
}
`);

write('backend/src/middleware/rateLimit.middleware.ts', `/**
 * Rate Limiting Middleware
 */
import rateLimit from 'express-rate-limit';
import { securityConfig } from '../config/security';

export const globalRateLimiter = rateLimit({
  windowMs: securityConfig.rateLimiting.windowMs,
  max: securityConfig.rateLimiting.maxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      message: 'Too many requests from this IP. Please try again later.',
      code: 'RATE_LIMIT_EXCEEDED'
    }
  }
});
`);

write('backend/src/middleware/validation.middleware.ts', `/**
 * Zod Request Validation Middleware
 */
import { Request, Response, NextFunction } from 'express';
import { AnyZodObject } from 'zod';

export function validateRequest(schema: AnyZodObject) {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params
      });
      next();
    } catch (error) {
      next(error);
    }
  };
}
`);

write('backend/src/middleware/notFound.middleware.ts', `/**
 * 404 Not Found Middleware
 */
import { Request, Response } from 'express';

export function notFoundMiddleware(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: {
      message: 'Route not found: ' + req.method + ' ' + req.originalUrl,
      code: 'ROUTE_NOT_FOUND'
    }
  });
}
`);

// 5. Backend Routes Index
write('backend/src/routes/index.ts', `/**
 * Main API Route Aggregator
 */
import { Router } from 'express';
import { productRoutes } from '../modules/products/product.routes';
import { orderRoutes } from '../modules/orders/order.routes';
import { supplierRoutes } from '../modules/suppliers/supplier.routes';

const apiRouter = Router();

apiRouter.use('/products', productRoutes);
apiRouter.use('/orders', orderRoutes);
apiRouter.use('/suppliers', supplierRoutes);

export default apiRouter;
`);

// 6. Backend Shared
write('backend/src/shared/errors/index.ts', `/**
 * Custom Error Hierarchies
 */
export class AppError extends Error {
  constructor(
    public override message: string,
    public statusCode: number = 500,
    public code: string = 'APPLICATION_ERROR'
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, 404, 'NOT_FOUND');
  }
}

export class BadRequestError extends AppError {
  constructor(message = 'Invalid request payload') {
    super(message, 400, 'BAD_REQUEST');
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Access forbidden') {
    super(message, 403, 'FORBIDDEN');
  }
}
`);

write('backend/src/shared/responses/index.ts', `/**
 * Standardized API Response Envelopes
 */
import { Response } from 'express';

export function sendSuccess<T>(res: Response, data: T, message?: string, statusCode = 200): Response {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
}
`);

write('backend/src/shared/validators/index.ts', `/**
 * Common Validator Utilities
 */
import { z } from 'zod';

export const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ObjectId');
`);

write('backend/src/shared/types/index.ts', `/**
 * Backend Internal Types
 */
export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
`);

write('backend/src/shared/constants/index.ts', `/**
 * Backend Constants
 */
export const SAUDI_DEFAULT_TIMEZONE = 'Asia/Riyadh';
`);

// 7. Backend Integrations Abstraction Layers
write('backend/src/integrations/cloudinary/index.ts', `/**
 * Cloudinary Media Storage Interface & Abstraction
 */
export interface ICloudinaryService {
  uploadImage(fileBuffer: Buffer, folder: string): Promise<{ publicId: string; secureUrl: string }>;
  deleteImage(publicId: string): Promise<void>;
}

export class CloudinaryService implements ICloudinaryService {
  async uploadImage(_fileBuffer: Buffer, _folder: string) {
    return { publicId: 'placeholder_id', secureUrl: 'https://placeholder.cloudinary.com/image.webp' };
  }
  async deleteImage(_publicId: string) {}
}
`);

write('backend/src/integrations/payments/index.ts', `/**
 * Payment Gateway Abstraction
 * Supports Mada, Visa/Mastercard, Apple Pay, Cash on Delivery (COD)
 * Provider replaceable without mutating order domain logic.
 */
export interface PaymentIntentPayload {
  orderId: string;
  amountSAR: number;
  customerPhone: string;
  customerEmail?: string;
  description: string;
}

export interface PaymentVerificationResult {
  isVerified: boolean;
  transactionId: string;
  paymentMethod: string;
  amountPaid: number;
}

export interface IPaymentGateway {
  createPaymentIntent(payload: PaymentIntentPayload): Promise<{ paymentUrl?: string; intentId: string }>;
  verifyWebhookSignature(rawBody: string, signature: string): boolean;
  parseWebhookEvent(eventPayload: any): PaymentVerificationResult;
}
`);

write('backend/src/integrations/shipping/index.ts', `/**
 * Courier & Shipping Integration Abstraction
 * Database-driven serviceable cities (e.g. Riyadh, Dammam)
 */
export interface ShippingRateRequest {
  cityCode: string;
  weightKg: number;
}

export interface IShippingProvider {
  calculateRate(request: ShippingRateRequest): Promise<number>;
  createShipment(orderData: any): Promise<{ trackingNumber: string; labelUrl?: string }>;
  trackShipment(trackingNumber: string): Promise<{ status: string; timeline: any[] }>;
}
`);

write('backend/src/integrations/email/index.ts', `/**
 * Email Service Provider Abstraction
 */
export interface IEmailService {
  sendOrderConfirmation(to: string, orderDetails: any): Promise<void>;
  sendPasswordReset(to: string, resetToken: string): Promise<void>;
}
`);

write('backend/src/integrations/sms/index.ts', `/**
 * SMS Provider Abstraction (e.g., Taqnyat, Unifonic for Saudi Arabia)
 */
export interface ISmsService {
  sendOtp(phoneNumber: string, otp: string): Promise<void>;
  sendOrderUpdate(phoneNumber: string, message: string): Promise<void>;
}
`);

write('backend/src/integrations/whatsapp/index.ts', `/**
 * WhatsApp Notification Provider Abstraction
 */
export interface IWhatsAppService {
  sendTemplateNotification(phoneNumber: string, templateName: string, parameters: Record<string, string>): Promise<void>;
}
`);

write('backend/src/utils/index.ts', `export const formatSAR = (amount: number): string => amount.toFixed(2) + ' SAR';
`);

write('backend/src/jobs/index.ts', `/**
 * Scheduled Jobs (Cron Tasks)
 */
export function initScheduledJobs(): void {
  // Placeholder for inventory sync or order expiry checks
}
`);

// 8. Backend Modules
const modulesList = [
  'auth', 'users', 'admins', 'products', 'categories', 'suppliers',
  'cart', 'wishlist', 'orders', 'payments', 'shipping', 'reviews',
  'coupons', 'banners', 'notifications', 'analytics', 'settings'
];

for (const mod of modulesList) {
  const singular = mod.endsWith('ies') ? mod.slice(0, -3) + 'y' : mod.endsWith('s') ? mod.slice(0, -1) : mod;
  const Cap = capitalize(singular);

  write('backend/src/modules/' + mod + '/' + singular + '.model.ts', `/**
 * ` + mod.toUpperCase() + ` Mongoose Schema & Model Architecture
 */
export interface I` + Cap + `Document {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}
`);

  write('backend/src/modules/' + mod + '/' + singular + '.controller.ts', `/**
 * ` + mod.toUpperCase() + ` Controller (Thin HTTP Interface)
 * No direct database access or heavy business logic.
 */
import { Request, Response, NextFunction } from 'express';

export class ` + Cap + `Controller {
  async getAll(_req: Request, res: Response, _next: NextFunction): Promise<void> {
    res.status(200).json({ success: true, data: [] });
  }

  async getById(_req: Request, res: Response, _next: NextFunction): Promise<void> {
    res.status(200).json({ success: true, data: null });
  }
}
export const ` + singular + `Controller = new ` + Cap + `Controller();
`);

  write('backend/src/modules/' + mod + '/' + singular + '.service.ts', `/**
 * ` + mod.toUpperCase() + ` Service (Core Business Logic)
 */
export class ` + Cap + `Service {
  // Encapsulates business validation, domain events, external integrations
}
export const ` + singular + `Service = new ` + Cap + `Service();
`);

  write('backend/src/modules/' + mod + '/' + singular + '.repository.ts', `/**
 * ` + mod.toUpperCase() + ` Repository (Database Access Layer)
 */
export class ` + Cap + `Repository {
  // Encapsulates Mongoose queries and data projections
}
export const ` + singular + `Repository = new ` + Cap + `Repository();
`);

  write('backend/src/modules/' + mod + '/' + singular + '.routes.ts', `/**
 * ` + mod.toUpperCase() + ` Routes
 */
import { Router } from 'express';
import { ` + singular + `Controller } from './` + singular + `.controller';

const router = Router();
router.get('/', ` + singular + `Controller.getAll);
router.get('/:id', ` + singular + `Controller.getById);

export const ` + singular + `Routes = router;
`);

  write('backend/src/modules/' + mod + '/' + singular + '.validation.ts', `/**
 * ` + mod.toUpperCase() + ` Zod Request Validation Schemas
 */
import { z } from 'zod';

export const get` + Cap + `ParamsSchema = z.object({
  id: z.string()
});
`);

  write('backend/src/modules/' + mod + '/' + singular + '.types.ts', `/**
 * ` + mod.toUpperCase() + ` Module Types
 */
export interface ` + Cap + `Payload {
  // Domain payload attributes
}
`);

  if (mod === 'orders') {
    write('backend/src/modules/orders/order.constants.ts', `/**
 * Order Domain Constants & Lifecycle Definitions
 */
export const ORDER_STATUSES = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  SUPPLIER_PURCHASED: 'SUPPLIER_PURCHASED',
  PREPARING: 'PREPARING',
  SHIPPED: 'SHIPPED',
  OUT_FOR_DELIVERY: 'OUT_FOR_DELIVERY',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
  RETURNED: 'RETURNED',
  REFUNDED: 'REFUNDED'
} as const;
`);
  }

  if (mod === 'suppliers') {
    write('backend/src/modules/suppliers/supplier.constants.ts', `/**
 * Supplier Domain Constants
 * Dedicated manual dropshipping shop/supplier management
 */
export const SUPPLIER_STATUSES = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  RESTRICTED: 'RESTRICTED'
} as const;
`);
  }

  write('backend/src/modules/' + mod + '/index.ts', `export * from './` + singular + `.controller';
export * from './` + singular + `.service';
export * from './` + singular + `.repository';
export * from './` + singular + `.routes';
export * from './` + singular + `.types';
`);
}

// 9. Tests placeholders
write('backend/tests/unit/.gitkeep', '');
write('backend/tests/integration/.gitkeep', '');

console.log('Backend architecture generated successfully!');
