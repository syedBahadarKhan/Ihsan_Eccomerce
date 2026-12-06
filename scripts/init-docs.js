const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function write(relPath, content) {
  const fullPath = path.join(root, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
}

// 1. Root README.md
write('README.md', `# Saudi E-Commerce Dropshipping Platform (MERN + TypeScript)

A production-ready, industry-grade manual dropshipping e-commerce platform tailored specifically for the Kingdom of Saudi Arabia (KSA).

---

## 1. Project Purpose & Business Model

This platform powers a **manual dropshipping operation**:
1. **Curated Sourcing**: Store owners identify quality consumer products directly from local physical shops and wholesale suppliers in Saudi Arabia.
2. **Authorized Media**: Product imagery and specifications are cataloged only with explicit supplier permission.
3. **Internal Cataloging**: The store owner manually lists products via the **Admin Dashboard** and establishes retail margins.
4. **Customer Purchase**: Customers place orders through the **Customer Storefront** (bilingual Arabic RTL / English).
5. **Back-to-Back Procurement**: Upon order placement, store operations procure the unit directly from the designated physical shop/supplier.
6. **Local Fulfillment**: Initial localized delivery covers **Riyadh** and **Dammam**, with dynamic database expansion to other regions.
7. **Supported Payments**: Online payments (Mada debit cards, Visa, Mastercard, Apple Pay) and Cash on Delivery (COD).
8. **Initial Scale**: Optimized for a curated, high-turnover catalog of up to ~100 active SKUs.

> **Note**: This is **NOT** a multi-vendor marketplace. Suppliers do not have public vendor stores; supplier records exist solely for internal inventory sourcing, procurement tracking, and shop contact logs.

---

## 2. Technology Stack

### Customer Storefront
- **Framework**: React 18 with Vite and TypeScript
- **Styling**: Tailwind CSS with native Right-to-Left (RTL) Arabic typography and layout support
- **State & Data**: TanStack Query (v5) + Axios client
- **Forms & Validation**: React Hook Form + Zod
- **Internationalization**: i18next + react-i18next (Arabic default, English secondary)

### Admin Operations Dashboard
- **Framework**: React 18 with Vite and TypeScript
- **Styling**: Tailwind CSS
- **Data & Tables**: TanStack Query + modular Data Tables & Filter bars
- **Forms**: React Hook Form + Zod
- **Analytics & Charts**: Recharts

### Backend API (Modular Monolith)
- **Runtime**: Node.js + Express.js in TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (short-lived access tokens + rotating refresh tokens) + Bcrypt
- **Validation**: Zod schema middleware (validates body, query, and params prior to business logic)
- **Security**: Helmet, strict CORS policy, IP rate limiting, and centralized sanitization
- **Logging & Errors**: Centralized AppError hierarchy and structured logging

### Shared Contracts (\`@saudi-ecommerce/shared\`)
- Common domain types, Zod schemas (e.g., Saudi phone validation), status enums, and currency contracts shared between backend and frontends without business logic duplication.

---

## 3. High-Level Folder Structure

\`\`\`text
saudi-ecommerce/
│
├── customer/         # Customer-facing storefront (React + Vite + TS + RTL)
├── admin/            # Store operations dashboard (React + Vite + TS)
├── backend/          # Modular monolithic API service (Node + Express + TS)
├── shared/           # Genuinely shared types, schemas, and constants
├── docs/             # Architecture, security, and deployment documentation
├── scripts/          # Workspace setup and initialization automation
├── .gitignore        # Comprehensive root gitignore
├── README.md         # Master platform documentation
└── package.json      # NPM workspaces manifest
\`\`\`

---

## 4. Architectural Principles & Rules

1. **Modular Monolith**: Clean domain boundaries without the latency, operational overhead, and distributed transaction complexity of microservices.
2. **Layered Module Architecture**:
   - \`*.model.ts\`: Mongoose schemas and data persistence.
   - \`*.repository.ts\`: Database query isolation and projection.
   - \`*.service.ts\`: Pure business logic, fulfillment orchestration, and integration triggers.
   - \`*.controller.ts\`: Thin HTTP wrappers converting HTTP input to service calls.
   - \`*.validation.ts\`: Strict Zod request schemas.
   - \`*.routes.ts\`: Express routing bindings.
3. **Pluggable Integrations**:
   - Payment gateways (Mada, Apple Pay, Visa/MC) are isolated behind \`IPaymentGateway\` contracts with webhook-driven verification. Frontend status responses are never trusted as final authorization.
   - Courier/shipping systems are abstracted behind \`IShippingProvider\`.
   - Media storage is abstracted behind \`ICloudinaryService\`.
4. **Data-Driven Localization**: Cities (Riyadh, Dammam), shipping rates, and payment methods are managed dynamically in database settings rather than hardcoded in application logic.
5. **No Giant Files**: Maximum separation of concerns across components, modules, hooks, and services.

---

## 5. Development Phases

- **Phase 1: Architecture & Structural Foundation** (Current)
- **Phase 2: Database Modeling & Seed Configurations**
- **Phase 3: Supplier & Internal Sourcing Module**
- **Phase 4: Product Catalog & Media Management (Cloudinary)**
- **Phase 5: Order Lifecycle & Manual Dropshipping Fulfillment Workflow**
- **Phase 6: Saudi Payment Gateway & Webhook Verification**
- **Phase 7: Customer Bilingual Storefront UI & RTL Polish**
- **Phase 8: Admin Operational Dashboard UI & Metrics**
- **Phase 9: Courier Integration & Production Deployment**
`);

// 2. docs/architecture.md
write('docs/architecture.md', `# System Architecture & Domain Design

## 1. Architectural Style: Modular Monolith
The Saudi Dropshipping platform is designed as a **Modular Monolith** using TypeScript throughout. This model provides:
- Single deployment unit with clear internal module encapsulation.
- Zero network latency between domain modules.
- Enforced boundary contracts making future extraction into separate microservices trivial if scaling demands it.

## 2. Order Lifecycle & Dropshipping State Machine

\`\`\`mermaid
flowchart TD
    A[Customer Order Placed] --> B[PENDING]
    B -->|Payment Verified / COD Confirmed| C[CONFIRMED]
    C -->|Admin Purchases from Physical Shop| D[SUPPLIER_PURCHASED]
    D -->|Package Assembled & Packed| E[PREPARING]
    E -->|Handed to Courier| F[SHIPPED]
    F -->|Driver En Route in Riyadh/Dammam| G[OUT_FOR_DELIVERY]
    G -->|Customer Received & Signed| H[DELIVERED]

    B -.->|Customer Cancel / Payment Fail| X[CANCELLED]
    C -.->|Item Out of Stock at Supplier| X
    H -.->|Within 14-day Window| R[RETURNED]
    R -.->|Inspection Passed| RF[REFUNDED]
\`\`\`

## 3. Dedicated Supplier Architecture
Unlike marketplace vendors, suppliers in this platform are internal records representing physical retail shops, wholesale stalls, or distributors in Saudi Arabia:
- \`name\`: Supplier contact or store representative.
- \`shopName\`: Physical shop title (e.g. Batha Wholesale Market, Riyadh).
- \`contact\`: Phone/WhatsApp contact for rapid order dispatch.
- \`address\`: Physical store address for runner pickups.
- \`status\`: Active / Inactive sourcing status.

Products link directly to \`supplierId\`, allowing the operations team to immediately identify which shop to visit upon receiving a customer order.
`);

// 3. docs/folder-structure.md
write('docs/folder-structure.md', `# Project Folder Structure Documentation

This document explains the organization and purpose of every directory across the platform workspaces.

## Root Directory
- \`/customer\`: Customer storefront single-page application (React 18 + Vite + TS).
- \`/admin\`: Store owner operations dashboard (React 18 + Vite + TS).
- \`/backend\`: Node.js / Express / TypeScript backend API.
- \`/shared\`: Universally shared data types, constants, and Zod schemas.
- \`/docs\`: Architecture, security, database, and operational documentation.
- \`/scripts\`: Maintenance and setup utilities.

## Customer Workspace (\`/customer/src\`)
- \`app/\`: Application bootstrapping, route registry, React Query provider, and global configs.
- \`assets/\`: Static assets (SVG icons, images, Arabic custom fonts).
- \`components/ui/\`: Reusable atomic UI elements (Buttons, Inputs, Badges).
- \`components/layout/\`: Header with language switcher, Footer, Navigation drawers.
- \`components/feedback/\`: Spinners, Modals, Toast notifications.
- \`features/<domain>/\`: Self-contained business features (auth, products, cart, checkout, orders, tracking). Each feature contains its own components, hooks, services, types, and schemas.
- \`pages/<PageName>/\`: Top-level route pages matching URL hierarchy.
- \`i18n/\`: Bilingual translations (Arabic RTL primary, English secondary).
- \`styles/\`: Global CSS variables and RTL utility overrides.

## Admin Workspace (\`/admin/src\`)
- \`app/\`: Router, Providers, and environment settings.
- \`features/\`: Modular dashboard capabilities (Products catalog, Suppliers shop directory, Order fulfillment tracking, Analytics).
- \`components/tables/\`: Data tables with sorting, filtering, and pagination.
- \`components/charts/\`: Revenue and order metrics via Recharts.
- \`pages/\`: Admin views mapped directly to operational roles.

## Backend Workspace (\`/backend/src\`)
- \`config/\`: Environment variables, MongoDB connection, CORS, and security parameters.
- \`modules/<domain>/\`: Isolated domain modules containing:
  - \`*.model.ts\`: Mongoose data model.
  - \`*.repository.ts\`: Data queries and aggregations.
  - \`*.service.ts\`: Business rules and lifecycle transitions.
  - \`*.controller.ts\`: Thin HTTP request/response handlers.
  - \`*.validation.ts\`: Zod schemas for input validation.
  - \`*.routes.ts\`: Express route declarations.
  - \`*.types.ts\`: Module-specific types and interfaces.
- \`integrations/\`: Third-party abstraction adapters (Payments, Shipping, Cloudinary, SMS, Email, WhatsApp).
- \`middleware/\`: JWT authentication, Role authorization, Centralized error handler, Rate limiters.
- \`routes/\`: Master route aggregator.
`);

// 4. docs/api-overview.md
write('docs/api-overview.md', `# API Architecture & Integration Overview

## 1. REST Conventions
- Base URL prefix: \`/api/v1\`
- Consistent JSON responses:
\`\`\`json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully"
}
\`\`\`
- Standardized Error Responses:
\`\`\`json
{
  "success": false,
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Invalid request parameters"
  }
}
\`\`\`

## 2. Core API Route Groups
- \`/api/v1/auth\`: Customer and Admin authentication (registration, login, refresh token).
- \`/api/v1/products\`: Public storefront catalog and admin product management.
- \`/api/v1/categories\`: Hierarchical product categorizations.
- \`/api/v1/suppliers\`: Internal dropshipping shop source directory (Admin only).
- \`/api/v1/cart\`: Customer cart operations.
- \`/api/v1/orders\`: Order creation, lifecycle transitions, and fulfillment statuses.
- \`/api/v1/payments\`: Payment intent creation and verified webhook callbacks.
- \`/api/v1/shipping\`: City service check (Riyadh, Dammam) and tracking query.
`);

// 5. docs/database-design.md
write('docs/database-design.md', `# Database Design & Schemas Overview

Target Database: **MongoDB Atlas** with Mongoose ODM.

## Core Collections

### 1. Suppliers Collection (\`suppliers\`)
Dedicated to the manual dropshipping business model:
\`\`\`typescript
interface ISupplier {
  name: string;             // Contact person name
  shopName: string;         // Physical shop / stall name
  website?: string;         // Supplier website or social profile
  contact: string;          // Primary phone / mobile
  phone?: string;           // Landline or backup contact
  email?: string;           // Supplier email
  address: {
    city: string;           // Riyadh / Dammam
    district: string;       // E.g., Al Batha, Al Murabba
    streetDetails: string;
  };
  notes?: string;           // Supplier pricing notes, working hours
  status: 'ACTIVE' | 'INACTIVE' | 'RESTRICTED';
}
\`\`\`

### 2. Products Collection (\`products\`)
\`\`\`typescript
interface IProduct {
  title: { ar: string; en: string };
  slug: string;
  description: { ar: string; en: string };
  supplierId: ObjectId;     // References internal Supplier shop
  supplierCostPrice: number;// Purchase price from supplier (SAR)
  sellingPrice: number;     // Store retail price (SAR)
  compareAtPrice?: number;  // Strikethrough price for discounts
  images: Array<{
    publicId: string;
    url: string;
    isPrimary: boolean;
  }>;
  categoryIds: ObjectId[];
  inventory: {
    isAvailableAtSupplier: boolean;
    quantityEstimated: number;
  };
  serviceableCities: string[]; // ['RIYADH', 'DAMMAM']
  isActive: boolean;
}
\`\`\`

### 3. Orders Collection (\`orders\`)
\`\`\`typescript
interface IOrder {
  orderNumber: string;      // E.g. SA-2026-1001
  customerId?: ObjectId;
  customerDetails: {
    fullName: string;
    phone: string;          // Saudi mobile format
    email?: string;
  };
  shippingAddress: {
    city: 'Riyadh' | 'Dammam' | string;
    district: string;
    street: string;
    postalCode?: string;
    additionalDirections?: string;
  };
  items: Array<{
    productId: ObjectId;
    supplierId: ObjectId;   // Direct reference for operational fulfillment
    title: string;
    unitPrice: number;
    quantity: number;
    itemCostPrice: number;  // Historical supplier cost
  }>;
  orderStatus: OrderStatus;
  paymentMethod: 'MADA' | 'VISA_MC' | 'APPLE_PAY' | 'COD';
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  supplierProcurement: {
    isPurchased: boolean;
    purchaseReceiptNumber?: string;
    purchasedAt?: Date;
    notes?: string;
  };
}
\`\`\`
`);

// 6. docs/security.md
write('docs/security.md', `# Security Architecture & Principles

## 1. Authentication & Token Management
- **Stateless Access Tokens**: Short-lived (15 minutes) JWTs stored in memory or secure HTTP-only cookies.
- **Rotating Refresh Tokens**: Long-lived (7 days) refresh tokens stored in hashed format in the database to allow immediate session revocation.
- **Passwords**: Hashed with Bcrypt (cost factor 12).

## 2. Request Security & Hardening
- **Helmet**: Enforces HTTP security headers (CSP, HSTS, X-Frame-Options).
- **CORS**: Strictly restricted to authorized origins (\`CLIENT_CUSTOMER_URL\` and \`CLIENT_ADMIN_URL\`).
- **Rate Limiting**: Protects against brute-force attacks on auth endpoints and API abuse.
- **Input Validation**: Strict Zod schema validation runs prior to entering service layers. No unvalidated user inputs reach the database.

## 3. Payment & Webhook Security
- **Asynchronous Webhook Verification**: Front-end redirects are never considered proof of payment.
- **HMAC Signatures**: Payment gateway webhooks must pass cryptographic signature verification before updating order payment status.

## 4. Secret Management
- Zero secrets committed to version control.
- Configuration managed strictly through environment variables.
`);

// 7. docs/deployment.md
write('docs/deployment.md', `# Production Deployment & DevOps Strategy

## 1. Deployment Topology
- **Customer Storefront**: Built as optimized static assets via Vite, deployed to Cloudflare Pages, Vercel, or AWS S3 + CloudFront CDN.
- **Admin Dashboard**: Deployed as an authenticated, restricted single-page app.
- **Backend API**: Containerized with Docker, deployed on Node.js container environments (AWS ECS, Render, Railway, or DigitalOcean App Platform).
- **Database**: MongoDB Atlas in the Middle East region (AWS Bahrain / UAE) for minimal latency within Saudi Arabia.

## 2. Performance Optimizations
- **Edge Assets**: Images served in WebP/AVIF format via Cloudinary CDN transformations.
- **Bundle Splitting**: Dynamic \`import()\` for page routes in React Router.
- **Caching**: TanStack Query stale-while-revalidate client cache.
`);

// 8. docs/development-roadmap.md
write('docs/development-roadmap.md', `# Development Roadmap & Next Phases

| Phase | Milestone | Deliverables |
|---|---|---|
| **Phase 1** | **Architecture & Foundation** | Folder hierarchy, TypeScript configs, domain interfaces, documentation (COMPLETED) |
| **Phase 2** | **Database & Model Layer** | Mongoose schemas, seed scripts with mock Riyadh/Dammam data |
| **Phase 3** | **Supplier Sourcing Engine** | Admin supplier directory, shop contact log, margin calculator |
| **Phase 4** | **Product Catalog & Media** | Cloudinary image upload, bilingual product fields (AR/EN) |
| **Phase 5** | **Order Lifecycle & Procurement** | Dropshipping workflow (Pending -> Confirmed -> Supplier Purchase -> Delivered) |
| **Phase 6** | **Payment Gateway Integration** | Mada, Visa/Mastercard, Apple Pay, COD, and webhook handlers |
| **Phase 7** | **Customer Front-End & RTL UI** | High-aesthetic bilingual shopping experience with Riyadh/Dammam checkout |
| **Phase 8** | **Admin Dashboard Experience** | Operations panel, procurement checklists, financial reports |
| **Phase 9** | **Testing, QA & Launch** | Security audits, courier API hookup, end-to-end dropshipping dry run |
`);

console.log('Master documentation generated successfully!');
