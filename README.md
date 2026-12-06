# Saudi E-Commerce Dropshipping Platform (MERN + TypeScript)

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

### Shared Contracts (`@saudi-ecommerce/shared`)
- Common domain types, Zod schemas (e.g., Saudi phone validation), status enums, and currency contracts shared between backend and frontends without business logic duplication.

---

## 3. High-Level Folder Structure

```text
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
```

---

## 4. Architectural Principles & Rules

1. **Modular Monolith**: Clean domain boundaries without the latency, operational overhead, and distributed transaction complexity of microservices.
2. **Layered Module Architecture**:
   - `*.model.ts`: Mongoose schemas and data persistence.
   - `*.repository.ts`: Database query isolation and projection.
   - `*.service.ts`: Pure business logic, fulfillment orchestration, and integration triggers.
   - `*.controller.ts`: Thin HTTP wrappers converting HTTP input to service calls.
   - `*.validation.ts`: Strict Zod request schemas.
   - `*.routes.ts`: Express routing bindings.
3. **Pluggable Integrations**:
   - Payment gateways (Mada, Apple Pay, Visa/MC) are isolated behind `IPaymentGateway` contracts with webhook-driven verification. Frontend status responses are never trusted as final authorization.
   - Courier/shipping systems are abstracted behind `IShippingProvider`.
   - Media storage is abstracted behind `ICloudinaryService`.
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
