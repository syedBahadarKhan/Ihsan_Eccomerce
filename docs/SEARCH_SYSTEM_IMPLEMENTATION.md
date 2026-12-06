# Intelligent Search System & Product Request Implementation

**Date**: December 2, 2026  
**Project**: Saudi E-Commerce & Dropshipping Platform (TechVerse)  

---

## 1. Search Architecture

The search system connects the customer storefront's top navigation bar, a dedicated `/search` results page, a MongoDB-backed product request workflow, and an Admin Panel review interface:

```
NavbarSearch (300ms debounce) ──▶ GET /api/v1/search/suggestions?q=...
       │
       ▼ (Enter / Search button)
SearchPage (/search?q=...)    ──▶ GET /api/v1/search?q=&category=&minPrice=&maxPrice=&sort=&page=&limit=
       │
       ├── Results Found ───────▶ Category Matches + Facet Filters + Sort + ProductCard Grid
       └── No Results Found ────▶ NoSearchResults ──▶ ProductRequestModal ──▶ POST /api/v1/product-requests
                                                                                      │
                                                                                      ▼ (MongoDB: productrequests)
Admin Panel (/product-requests) ◀── GET/PATCH /api/v1/product-requests (JWT + RBAC) ──┘
```

---

## 2. Frontend Components (`customer/src/`)

- **`NavbarSearch.tsx`** (`customer/src/components/search/NavbarSearch.tsx`):
  - Integrated into both desktop and mobile slots in `Header.tsx`.
  - Uses a 300ms debounce to call `GET /api/v1/search/suggestions?q=...` without flooding the backend.
  - Displays matching Categories and Products with SAR pricing, clear (`X`) button, loading spinner, and full keyboard navigation (`ArrowDown`, `ArrowUp`, `Enter`, `Escape`).
- **`SearchPage`** (`customer/src/pages/Search/index.tsx`, route `/search`):
  - Displays search query, total result count, matching categories, category facet pills, min/max SAR price filter, sort selector (`Relevance`, `Price: Low to High`, `Price: High to Low`, `Newest Arrivals`), and Load More pagination.
  - Reuses `ProductCard` with Add to Cart, Wishlist, discounts, and ratings.
- **`NoSearchResults.tsx`** (`customer/src/components/search/NoSearchResults.tsx`):
  - Displays the friendly empty-search message (*"Sorry, we couldn't find this product in our store."*) with **Request This Product** and **Continue Shopping** CTAs.
- **`ProductRequestModal.tsx`** (`customer/src/components/search/ProductRequestModal.tsx`):
  - Pre-fills `Product Name` from the customer's search query.
  - Collects optional description/brand/notes and required customer name, email, and Saudi mobile number (`+966`).
  - Prevents duplicate submissions while in-flight and displays a unique `REQ-YYYY-XXXXXX` reference upon success.

---

## 3. Backend APIs & Search Logic (`backend/src/`)

### Search Module (`backend/src/modules/search/`)
- `GET /api/v1/search/suggestions?q=...`: Returns up to 5 matching products and 4 matching categories.
- `GET /api/v1/search`:
  - Searches **active products only** across English & Arabic titles, descriptions, category names/slugs, SKU, specifications, and features.
  - Supports multi-word token matching and relevance scoring (exact title > prefix > substring > category/SKU > description/specs).
  - Supports category filter, min/max price filter, sorting (`relevance`, `price_asc`, `price_desc`, `newest`), and pagination (`page`, `limit`).
  - Returns `matchedCategories` and dynamic `facets` (`categories` with counts + `priceRange`).

### Product Requests Module (`backend/src/modules/productRequests/`)
- **MongoDB Model (`productRequest.model.ts`)**:
  - Stores `requestNumber` (`REQ-YYYY-XXXXXX`), `productName`, `productDescription`, `preferredBrand`, `customerName`, `customerEmail`, `customerPhone` (normalized `+966`), `notes`, `searchQuery`, `status` (`PENDING`, `REVIEWING`, `AVAILABLE`, `UNAVAILABLE`, `COMPLETED`), and internal `adminNotes`.
- **Endpoints**:
  - `POST /api/v1/product-requests`: Public customer submission with Saudi phone validation and 60-second duplicate-click protection.
  - `GET /api/v1/product-requests`: Admin-only (`authenticate` + `authorizeRoles('superadmin', 'admin', 'operations')`).
  - `PATCH /api/v1/product-requests/:id`: Admin-only status and internal notes update.

---

## 4. Admin Integration (`admin/src/`)

- Added **`ProductRequestsPage`** (`admin/src/pages/ProductRequests/index.tsx`) at `/product-requests` and linked it in `AdminLayout.tsx`.
- Admins can search, filter by status, inspect customer contact details, update request status, and save internal sourcing notes.

---

## 5. Testing Performed & Remaining Limitations

- **Backend Integration & Unit Tests** (`cd backend && npm test`): Verified exact, partial, case-insensitive, keyword/spec, category, and Arabic search; price sorting/filtering; suggestions; zero-results response; product request creation & duplicate protection; Saudi phone validation; RBAC protection (`401`/`403`); and admin status/notes updates.
- **Production Builds**: Verified `cd backend && npm run build`, `cd customer && npm run build`, and `cd admin && npm run build`.
- **Remaining Limitations**:
  - Catalog products do not currently have a dedicated `brand` field in `ProductDetailItem` (`shared/types/product.ts`), so brand keywords match when present in product titles, descriptions, or specifications, and no separate brand facet is shown.
  - Interactive browser UI testing (typing in the header search bar, navigating with arrow keys, submitting the modal in Chrome) was not executed in a browser session here and can be verified locally with all three dev servers running.
