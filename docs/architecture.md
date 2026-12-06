# System Architecture & Domain Design

## 1. Architectural Style: Modular Monolith
The Saudi Dropshipping platform is designed as a **Modular Monolith** using TypeScript throughout. This model provides:
- Single deployment unit with clear internal module encapsulation.
- Zero network latency between domain modules.
- Enforced boundary contracts making future extraction into separate microservices trivial if scaling demands it.

## 2. Order Lifecycle & Dropshipping State Machine

```mermaid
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
```

## 3. Dedicated Supplier Architecture
Unlike marketplace vendors, suppliers in this platform are internal records representing physical retail shops, wholesale stalls, or distributors in Saudi Arabia:
- `name`: Supplier contact or store representative.
- `shopName`: Physical shop title (e.g. Batha Wholesale Market, Riyadh).
- `contact`: Phone/WhatsApp contact for rapid order dispatch.
- `address`: Physical store address for runner pickups.
- `status`: Active / Inactive sourcing status.

Products link directly to `supplierId`, allowing the operations team to immediately identify which shop to visit upon receiving a customer order.
