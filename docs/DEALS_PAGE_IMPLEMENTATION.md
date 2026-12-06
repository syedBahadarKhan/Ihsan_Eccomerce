# Deals & Offers Page Implementation Documentation

**Date**: December 4, 2026  
**Project**: Saudi E-Commerce & Dropshipping Platform (TechVerse)  
**Scope**: Replace Following Page with Public Deals & Offers Experience (`/deals`)

---

## 1. Overview & Navigation Replacement

The **Following** tab (which required customer login) has been replaced with a public **Deals** tab in the customer storefront navigation (`Header.tsx`) and router (`router.tsx`), allowing every visitor to browse active store discounts without signing in.

- **Navbar (`customer/src/components/layout/Header.tsx`)**: Replaced `Following` (`/following`) with `Deals` (`/deals`) with a `Tag` icon in both the desktop navbar and mobile drawer, preserving active route highlighting.
- **Router (`customer/src/app/router.tsx`)**: Replaced `/following` with `/deals` (`DealsPage`).

---

## 2. Page Structure (`customer/src/pages/Deals/index.tsx`)

1. **Deals Hero (`DealsHeroSection.tsx`)**:
   - Displays *"Discover Exclusive Deals"* / *"Explore great prices on your favourite tech essentials."*
   - Shows the active deal count badge, top-discounted product preview with SAR pricing and discount percentage, and *"Explore Deals"* CTA scrolling to `#best-deals`.
2. **Today's Best Deals (`#best-deals`)**:
   - Displays active discounted products sorted by highest discount percentage using the shared `ProductCard` (with SAR price, original `compareAtPrice`, `-XX%` badge, rating, Wishlist, and Add to Cart).
3. **Shop by Deals (`ShopByDealsSection.tsx`)**:
   - Displays active categories from `GET /api/v1/categories?active=true` that have at least one active deal (e.g., `Audio Deals`, `Wearables Deals`, `Gadgets Deals`, `Accessories Deals`). Clicking a category filters the Deals page; clicking `All Deals` resets the filter.
4. **Featured Offers**:
   - Displays active discounted products flagged as `isFeatured`, `promotion.isFeaturedOffer`, or `inventory.badge === 'Sale'`.
5. **More Products on Sale**:
   - Displays additional discounted products with a **Load More Deals** pagination control.

---

## 3. Discount Validation & Calculation (`dealsHelpers.ts`)

`isValidActiveDeal(product, now)` ensures:
- `product.isActive !== false`
- `compareAtPrice > sellingPrice` and `sellingPrice > 0`
- `product.promotion?.isActive !== false`
- If `promotion.startsAt` is set: `startsAt <= now`
- If `promotion.endsAt` is set: `endsAt >= now` (inclusive through end of day for date-only values)

Discount percentage is calculated as:
`Math.round(((compareAtPrice - sellingPrice) / compareAtPrice) * 100)`

---

## 4. Backend & Admin Panel Integration

- **Shared Types (`shared/types/product.ts`)**: Added optional `isFeatured`, `isNewArrival`, and `promotion?: { isActive: boolean; startsAt?: string; endsAt?: string; isFeaturedOffer?: boolean }` to `ProductDetailItem`.
- **Backend (`backend/src/modules/products/product.controller.ts`)**:
  - `create`: Accepts optional `promotion` configuration.
  - `update`: Recalculates `discountPercentage` whenever `sellingPrice` or `compareAtPrice` changes, and clears `discountPercentage` if `compareAtPrice <= sellingPrice` or removed.
- **Admin Panel (`admin/src/pages/Products/index.tsx`)**:
  - Reuses `Selling Price (SAR)`, `Compare At Price`, and `Mark as Featured Product`.
  - Added **Promotion & Deals Settings** in the Add/Edit Product modal:
    - Enable/disable promotion toggle (`promotion.isActive`)
    - Featured Offer on Deals Page toggle (`promotion.isFeaturedOffer`)
    - Optional Promotion Start Date & End Date (`promotion.startsAt`, `promotion.endsAt`)

---

## 5. Testing & Remaining Limitations

- **Backend Jest Suite** (`cd backend; npm test`): Verified `deals_and_promotions.test.ts` (discount calculation on create, clearing `discountPercentage` when discount removed, promotion toggle persistence) alongside all existing test suites.
- **Production Builds**: Verified `backend` (`tsc`), `customer` (`tsc && vite build`), and `admin` (`tsc && vite build`).
- **Remaining Limitations**:
  - Products are currently stored in `storeDataService.products` in-memory catalog on the backend; admin edits persist for the running backend process lifetime until migrated to a Mongoose `Product` collection.
