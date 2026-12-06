/**
 * Shared Product Types & Interfaces
 * Used across Backend, Customer, and Admin applications
 */

export interface ProductImage {
  publicId?: string;
  url: string;
  isPrimary?: boolean;
  alt?: string;
}

export interface ProductVariantOption {
  name: string; // e.g. "Color" | "Size" | "Storage"
  values: string[]; // e.g. ["Charcoal Gray", "Stone Gray", "Off White", "Jet Black"]
}

export interface ProductVariant {
  id: string;
  sku?: string;
  name?: string;
  attributes: Record<string, string>; // { "Color": "Charcoal Gray", "Size": "M" }
  price?: number; // Override price if different from base sellingPrice
  compareAtPrice?: number;
  inStock: boolean;
  quantity?: number;
  image?: string;
}

export interface ProductDetailItem {
  id: string;
  slug: string;
  title: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  sku?: string;
  sellingPrice: number;
  compareAtPrice?: number;
  discountPercentage?: number;
  images: ProductImage[];
  category: {
    id: string;
    name: {
      ar: string;
      en: string;
    };
    slug?: string;
  };
  rating?: number;
  reviewCount?: number;
  reviewsCountFormatted?: string; // e.g., '2.1k'
  inventory: {
    inStock: boolean;
    quantityEstimated?: number;
    badge?: string; // e.g. 'New Arrival', 'Sale', 'In Stock'
  };
  serviceableCities: string[]; // e.g. ['Riyadh', 'Dammam']
  specifications?: Record<string, string>;
  features?: {
    ar: string[];
    en: string[];
  };
  variants?: {
    options: ProductVariantOption[];
    items: ProductVariant[];
  };
  shippingInfo?: {
    freeShippingThreshold?: number; // e.g. SAR 99
    standardDeliveryDays?: string; // e.g. '1-2 business days'
    supportedCities: string[];
  };
  paymentInfo?: {
    supportedMethods: ('MADA' | 'VISA_MC' | 'APPLE_PAY' | 'COD')[];
  };
  isActive: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  promotion?: {
    isActive: boolean;
    startsAt?: string;
    endsAt?: string;
    isFeaturedOffer?: boolean;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductSummaryItem {
  id: string;
  slug: string;
  title: {
    ar: string;
    en: string;
  };
  price: number;
  compareAtPrice?: number;
  image: string;
  category: string;
  rating?: number;
  reviewsCount?: string;
  badge?: string;
}
