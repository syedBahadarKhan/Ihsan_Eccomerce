# Project Folder Structure Documentation

This document explains the organization and purpose of every directory across the platform workspaces.

## Root Directory
- `/customer`: Customer storefront single-page application (React 18 + Vite + TS).
- `/admin`: Store owner operations dashboard (React 18 + Vite + TS).
- `/backend`: Node.js / Express / TypeScript backend API.
- `/shared`: Universally shared data types, constants, and Zod schemas.
- `/docs`: Architecture, security, database, and operational documentation.
- `/scripts`: Maintenance and setup utilities.

## Customer Workspace (`/customer/src`)
- `app/`: Application bootstrapping, route registry, React Query provider, and global configs.
- `assets/`: Static assets (SVG icons, images, Arabic custom fonts).
- `components/ui/`: Reusable atomic UI elements (Buttons, Inputs, Badges).
- `components/layout/`: Header with language switcher, Footer, Navigation drawers.
- `components/feedback/`: Spinners, Modals, Toast notifications.
- `features/<domain>/`: Self-contained business features (auth, products, cart, checkout, orders, tracking). Each feature contains its own components, hooks, services, types, and schemas.
- `pages/<PageName>/`: Top-level route pages matching URL hierarchy.
- `i18n/`: Bilingual translations (Arabic RTL primary, English secondary).
- `styles/`: Global CSS variables and RTL utility overrides.

## Admin Workspace (`/admin/src`)
- `app/`: Router, Providers, and environment settings.
- `features/`: Modular dashboard capabilities (Products catalog, Suppliers shop directory, Order fulfillment tracking, Analytics).
- `components/tables/`: Data tables with sorting, filtering, and pagination.
- `components/charts/`: Revenue and order metrics via Recharts.
- `pages/`: Admin views mapped directly to operational roles.

## Backend Workspace (`/backend/src`)
- `config/`: Environment variables, MongoDB connection, CORS, and security parameters.
- `modules/<domain>/`: Isolated domain modules containing:
  - `*.model.ts`: Mongoose data model.
  - `*.repository.ts`: Data queries and aggregations.
  - `*.service.ts`: Business rules and lifecycle transitions.
  - `*.controller.ts`: Thin HTTP request/response handlers.
  - `*.validation.ts`: Zod schemas for input validation.
  - `*.routes.ts`: Express route declarations.
  - `*.types.ts`: Module-specific types and interfaces.
- `integrations/`: Third-party abstraction adapters (Payments, Shipping, Cloudinary, SMS, Email, WhatsApp).
- `middleware/`: JWT authentication, Role authorization, Centralized error handler, Rate limiters.
- `routes/`: Master route aggregator.
