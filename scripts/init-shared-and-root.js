const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function write(relPath, content) {
  const fullPath = path.join(root, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
}

// 1. Root files
write('.gitignore', `# Dependencies
node_modules/
.pnp
.pnp.js

# Production builds
dist/
build/

# Environment files
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
pnpm-debug.log*

# OS & Editor
.DS_Store
Thumbs.db
.vscode/
.idea/
*.swp
*.swo

# Coverage
coverage/
.nyc_output/
`);

write('package.json', JSON.stringify({
  "name": "saudi-ecommerce-platform",
  "version": "1.0.0",
  "private": true,
  "description": "Production-Ready Saudi Arabia Manual Dropshipping E-Commerce Platform",
  "workspaces": [
    "customer",
    "admin",
    "backend",
    "shared"
  ],
  "scripts": {
    "dev:customer": "npm --workspace=customer run dev",
    "dev:admin": "npm --workspace=admin run dev",
    "dev:backend": "npm --workspace=backend run dev",
    "build:all": "npm run --workspaces build",
    "lint:all": "npm run --workspaces lint",
    "format": "prettier --write \"**/*.{ts,tsx,js,json,md}\""
  },
  "keywords": [
    "saudi-ecommerce",
    "dropshipping",
    "mern",
    "typescript",
    "riyadh",
    "dammam"
  ],
  "author": "Saudi E-Commerce Engineering Team",
  "license": "UNLICENSED"
}, null, 2));

// 2. Shared Workspace
write('shared/package.json', JSON.stringify({
  "name": "@saudi-ecommerce/shared",
  "version": "1.0.0",
  "main": "./index.ts",
  "types": "./index.ts",
  "scripts": {
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "typescript": "^5.3.3"
  }
}, null, 2));

write('shared/tsconfig.json', JSON.stringify({
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["**/*.ts"]
}, null, 2));

write('shared/index.ts', `export * from './types';
export * from './constants';
export * from './schemas';
`);

write('shared/types/index.ts', `/**
 * Shared Type Definitions
 * Genuinely shared contracts across Customer, Admin, and Backend
 */

export type SaudiCityCode = 'RIYADH' | 'DAMMAM' | string;

export type SupportedLanguage = 'ar' | 'en';

export type Currency = 'SAR';

export type UserRole = 'customer' | 'admin' | 'superadmin' | 'operations';

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'SUPPLIER_PURCHASED'
  | 'PREPARING'
  | 'SHIPPED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURNED'
  | 'REFUNDED';

export type PaymentMethod = 'MADA' | 'VISA_MC' | 'APPLE_PAY' | 'COD';

export type PaymentStatus = 'PENDING' | 'AUTHORIZED' | 'PAID' | 'FAILED' | 'REFUNDED';

export interface MoneySAR {
  amount: number;
  currency: 'SAR';
}
`);

write('shared/constants/index.ts', `/**
 * Shared System Constants
 */

export const SUPPORTED_LANGUAGES = ['ar', 'en'] as const;
export const DEFAULT_LANGUAGE = 'ar';
export const DEFAULT_CURRENCY = 'SAR';

export const ORDER_LIFECYCLE_STEPS = [
  'PENDING',
  'CONFIRMED',
  'SUPPLIER_PURCHASED',
  'PREPARING',
  'SHIPPED',
  'OUT_FOR_DELIVERY',
  'DELIVERED'
] as const;

export const PAYMENT_METHODS = {
  MADA: 'MADA',
  VISA_MC: 'VISA_MC',
  APPLE_PAY: 'APPLE_PAY',
  COD: 'COD'
} as const;
`);

write('shared/schemas/index.ts', `/**
 * Shared Validation Schemas (Zod)
 */
import { z } from 'zod';

export const saudiPhoneRegex = /^(?:\\+?966|0)?5[0-9]{8}$/;

export const saudiPhoneSchema = z
  .string()
  .regex(saudiPhoneRegex, 'Invalid Saudi mobile number format (e.g. +9665xxxxxxxx or 05xxxxxxxx)');

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20)
});
`);

console.log('Shared and root configuration files written!');
