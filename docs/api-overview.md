# API Architecture & Integration Overview

## 1. REST Conventions
- Base URL prefix: `/api/v1`
- Consistent JSON responses:
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully"
}
```
- Standardized Error Responses:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Invalid request parameters"
  }
}
```

## 2. Active Core API Route Groups

### `/api/v1/auth`
- `POST /api/v1/auth/login`: Admin/Staff authentication, issues JWT bearer token.
- `GET /api/v1/auth/me`: Current authenticated admin profile.
- `POST /api/v1/auth/logout`: Clears session token.

### `/api/v1/products`
- `GET /api/v1/products`: Storefront & Admin catalog listing (supports `category`, `search`, `featured`, `newArrival`).
- `GET /api/v1/products/:id`: Product details by ID or slug.
- `GET /api/v1/products/:id/related`: 4 matching recommended products by category and attributes.
- `POST /api/v1/products`: Admin creation of new product with Arabic/English titles and specifications.
- `PUT /api/v1/products/:id`: Admin update of existing product details and pricing.
- `DELETE /api/v1/products/:id`: Admin deletion of product record.

### `/api/v1/categories`
- `GET /api/v1/categories`: Active categories with display ordering.
- `GET /api/v1/categories/:id`: Category details by slug or ID.
- `POST /api/v1/categories`: Create new category.
- `PUT /api/v1/categories/:id`: Update category title, image, and display order.
- `DELETE /api/v1/categories/:id`: Remove category.

### `/api/v1/suppliers` (Strictly Admin / Operations Only)
- `GET /api/v1/suppliers`: Directory of physical shops and wholesale stalls in Riyadh & Dammam.
- `GET /api/v1/suppliers/:id`: Wholesale shop details, representative contact, and associated items.
- `POST /api/v1/suppliers`: Register physical supplier/stall.
- `PUT /api/v1/suppliers/:id`: Update supplier contact or procurement notes.
- `DELETE /api/v1/suppliers/:id`: Remove supplier record.

### `/api/v1/orders`
- `GET /api/v1/orders`: List customer orders (supports `status`, `city`, `search`).
- `GET /api/v1/orders/:id`: Full order details, items, address, and delivery calculations.
- `POST /api/v1/orders`: Customer order placement with validation.
- `PATCH /api/v1/orders/:id/status`: Transition order status (`PENDING` → `CONFIRMED` → `SUPPLIER_PURCHASED` → `PREPARING` → `SHIPPED` → `OUT_FOR_DELIVERY` → `DELIVERED`).

### `/api/v1/analytics`
- `GET /api/v1/analytics/dashboard`: Real-time KPI counts (Revenue in SAR, Orders, Catalog items, Low Stock alerts, and Monthly Sales curve).

### `/api/v1/settings`
- `GET /api/v1/settings`: Store settings, delivery fees (Riyadh & Dammam), free shipping threshold, and gateway flags.
- `PUT /api/v1/settings`: Update store parameters.
