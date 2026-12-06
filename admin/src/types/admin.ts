export interface ProductRequestItem {
  id: string;
  _id?: string;
  requestNumber: string;
  productName: string;
  productDescription?: string;
  preferredBrand?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  searchQuery?: string;
  status: 'PENDING' | 'REVIEWING' | 'AVAILABLE' | 'UNAVAILABLE' | 'COMPLETED';
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'admin' | 'operations';
  avatar?: string;
}

export interface SupplierItem {
  id: string;
  name: string;
  shopName: string;
  contact: string;
  phone?: string;
  email?: string;
  address: {
    city: string;
    district: string;
    streetDetails: string;
  };
  notes?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'RESTRICTED';
  productCount: number;
  createdAt: string;
}

export interface CategoryItem {
  id: string;
  slug: string;
  name: {
    ar: string;
    en: string;
  };
  description?: {
    ar: string;
    en: string;
  };
  image: string;
  isActive: boolean;
  displayOrder: number;
  productCount: number;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  orderNumber: string;
  customerDetails: {
    fullName: string;
    phone: string;
    email?: string;
  };
  shippingAddress: {
    city: string;
    district: string;
    street: string;
    postalCode?: string;
    additionalDirections?: string;
  };
  items: Array<{
    productId: string;
    supplierId?: string;
    title: string;
    unitPrice: number;
    quantity: number;
    image?: string;
    variantAttributes?: Record<string, string>;
  }>;
  subtotal: number;
  shippingFee: number;
  discount: number;
  totalAmount: number;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardAnalytics {
  kpis: {
    totalRevenue: number;
    totalOrders: number;
    totalProducts: number;
    totalCustomers: number;
    pendingOrders: number;
    deliveredOrders: number;
    lowStockProducts: number;
  };
  recentOrders: OrderItem[];
  statusDistribution: Record<string, number>;
  salesTrend: Array<{
    month: string;
    revenue: number;
    orders: number;
  }>;
}

export interface StoreSettings {
  storeName: string;
  contactEmail: string;
  contactPhone: string;
  storeDescription: string;
  defaultLanguage: 'ar' | 'en';
  currency: 'SAR';
  supportedCities: string[];
  cityDeliveryFees: {
    Riyadh: number;
    Dammam: number;
  };
  freeShippingThreshold: number;
  paymentMethods: {
    codEnabled: boolean;
    onlinePaymentEnabled: boolean;
  };
  homepageBanner: {
    heroTagline: string;
    heroTitle: string;
    heroSubtitle: string;
    heroImage: string;
    ctaText: string;
    ctaLink: string;
  };
}
