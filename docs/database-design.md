# Database Design & Schemas Overview

Target Database: **MongoDB Atlas** with Mongoose ODM.

## Core Collections

### 1. Suppliers Collection (`suppliers`)
Dedicated to the manual dropshipping business model:
```typescript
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
```

### 2. Products Collection (`products`)
```typescript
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
```

### 3. Orders Collection (`orders`)
```typescript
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
```
