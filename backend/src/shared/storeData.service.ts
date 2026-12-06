import { ProductDetailItem, SaudiCityCode, OrderStatus, PaymentMethod, PaymentStatus } from '@saudi-ecommerce/shared';
import { CATALOG_PRODUCTS } from '../modules/products/product.catalog';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'superadmin' | 'admin' | 'operations';
  avatar?: string;
  createdAt: string;
}

export interface SupplierItem {
  id: string;
  name: string;
  shopName: string;
  contact: string;
  phone?: string;
  email?: string;
  address: {
    city: 'Riyadh' | 'Dammam' | string;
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
    city: 'Riyadh' | 'Dammam' | string;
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
  orderStatus: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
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

class StoreDataService {
  public admins: AdminUser[] = [
    {
      id: 'admin-1',
      name: 'Faisal Al-Otaibi',
      email: 'bahadardeveloper@gmail.com',
      role: 'superadmin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    {
      id: 'admin-2',
      name: 'Sarah Al-Ghamdi',
      email: 'sarah@techverse.sa',
      role: 'operations',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      createdAt: '2026-02-15T00:00:00.000Z',
    },
  ];

  public suppliers: SupplierItem[] = [
    {
      id: 'sup-1',
      name: 'Abu Fahad',
      shopName: 'Al-Batha Wholesale Electronics',
      contact: '+966 50 123 4567',
      phone: '+966 11 234 5678',
      email: 'batha.wholesale@supplier.sa',
      address: {
        city: 'Riyadh',
        district: 'Al Batha Commercial Area',
        streetDetails: 'Building 14, Shop 22, Near Batha Center',
      },
      notes: 'Key supplier for smart watches and audio gadgets. Cash or STC Pay on collection.',
      status: 'ACTIVE',
      productCount: 4,
      createdAt: '2026-01-10T10:00:00.000Z',
    },
    {
      id: 'sup-2',
      name: 'Mohammed Al-Shehri',
      shopName: 'Dammam Tech Hub Distribution',
      contact: '+966 55 987 6543',
      phone: '+966 13 876 5432',
      email: 'dammam.tech@supplier.sa',
      address: {
        city: 'Dammam',
        district: 'Al Adamah Technology Market',
        streetDetails: 'King Saud Street, Shop 105',
      },
      notes: 'Express stock for Eastern Province deliveries. Good discounts on orders > 10 units.',
      status: 'ACTIVE',
      productCount: 2,
      createdAt: '2026-01-20T11:00:00.000Z',
    },
    {
      id: 'sup-3',
      name: 'Tariq Al-Mansoor',
      shopName: 'Olaya Smart Devices Stall',
      contact: '+966 53 456 7890',
      address: {
        city: 'Riyadh',
        district: 'Al Olaya Computer Market',
        streetDetails: 'Olaya St, Computer Market Gate 3',
      },
      notes: 'High-end drone and camera stabilizer importer.',
      status: 'ACTIVE',
      productCount: 2,
      createdAt: '2026-02-05T09:00:00.000Z',
    },
  ];

  public categories: CategoryItem[] = [
    {
      id: 'cat-gadgets',
      slug: 'gadgets',
      name: { ar: 'الأجهزة الذكية', en: 'Gadgets' },
      description: {
        ar: 'أحدث الابتكارات والأجهزة الذكية العصرية',
        en: 'Latest cutting-edge tech gadgets and innovative lifestyle tech',
      },
      image: '/cat_smart.jpg',
      isActive: true,
      displayOrder: 1,
      productCount: 2,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    {
      id: 'cat-audio',
      slug: 'audio',
      name: { ar: 'الصوتيات', en: 'Audio' },
      description: {
        ar: 'سماعات ومكبرات صوت فائقة النقاء',
        en: 'High fidelity audio, headphones, and portable speakers',
      },
      image: '/cat_audio.jpg',
      isActive: true,
      displayOrder: 2,
      productCount: 2,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    {
      id: 'cat-wearables',
      slug: 'wearables',
      name: { ar: 'الأجهزة القابلة للارتداء', en: 'Wearables' },
      description: {
        ar: 'ساعات ذكية وأساور متطورة لتتبع اللياقة',
        en: 'Smartwatches, fitness bands, and wearable accessories',
      },
      image: '/cat_wearables.jpg',
      isActive: true,
      displayOrder: 3,
      productCount: 1,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    {
      id: 'cat-accessories',
      slug: 'accessories',
      name: { ar: 'الملحقات والإكسسوارات', en: 'Accessories' },
      description: {
        ar: 'شواحن، منصات، وحوامل ذكية عالية الكفاءة',
        en: 'Fast wireless chargers, stabilizers, and phone docks',
      },
      image: '/cat_accessories.jpg',
      isActive: true,
      displayOrder: 4,
      productCount: 2,
      createdAt: '2026-01-01T00:00:00.000Z',
    },
  ];

  public products: ProductDetailItem[] = [...CATALOG_PRODUCTS];

  public orders: OrderItem[] = [
    {
      id: 'ord-1001',
      orderNumber: 'SA-2026-1001',
      customerDetails: {
        fullName: 'Abdulrahman Al-Dosari',
        phone: '+966 55 123 4567',
        email: 'abdulrahman.dosari@example.com',
      },
      shippingAddress: {
        city: 'Riyadh',
        district: 'Al Malqa',
        street: 'King Fahd Road, Villa 45',
        postalCode: '13524',
      },
      items: [
        {
          productId: 'prod-1',
          supplierId: 'sup-1',
          title: 'Smart Watch Series 9',
          unitPrice: 299.99,
          quantity: 1,
          image: '/cat_wearables.jpg',
          variantAttributes: { Color: 'Midnight Black', Size: '45mm' },
        },
      ],
      subtotal: 299.99,
      shippingFee: 0,
      discount: 0,
      totalAmount: 299.99,
      orderStatus: 'CONFIRMED',
      paymentMethod: 'APPLE_PAY',
      paymentStatus: 'PAID',
      notes: 'Customer requested evening delivery after 5 PM.',
      createdAt: '2026-10-31T14:20:00.000Z',
      updatedAt: '2026-10-31T14:25:00.000Z',
    },
    {
      id: 'ord-1002',
      orderNumber: 'SA-2026-1002',
      customerDetails: {
        fullName: 'Noura Al-Hussaini',
        phone: '+966 54 888 7766',
        email: 'noura.hussaini@example.com',
      },
      shippingAddress: {
        city: 'Dammam',
        district: 'Al Shatea',
        street: 'Corniche Road, Tower 2, Apt 402',
        postalCode: '32414',
      },
      items: [
        {
          productId: 'prod-2',
          supplierId: 'sup-2',
          title: 'Wireless Earbuds Pro',
          unitPrice: 129.99,
          quantity: 2,
          image: '/prod_earbuds.jpg',
          variantAttributes: { Color: 'Glossy White' },
        },
      ],
      subtotal: 259.98,
      shippingFee: 0,
      discount: 0,
      totalAmount: 259.98,
      orderStatus: 'PREPARING',
      paymentMethod: 'MADA',
      paymentStatus: 'PAID',
      createdAt: '2026-11-01T09:15:00.000Z',
      updatedAt: '2026-11-01T10:30:00.000Z',
    },
    {
      id: 'ord-1003',
      orderNumber: 'SA-2026-1003',
      customerDetails: {
        fullName: 'Khalid Al-Zahrani',
        phone: '+966 50 333 2211',
      },
      shippingAddress: {
        city: 'Riyadh',
        district: 'Al Nakheel',
        street: 'Imam Saud Bin Abdulaziz Road, House 12',
      },
      items: [
        {
          productId: 'prod-5',
          supplierId: 'sup-3',
          title: '4K Camera Drone Pro',
          unitPrice: 499.99,
          quantity: 1,
          image: '/prod_drone.jpg',
        },
      ],
      subtotal: 499.99,
      shippingFee: 0,
      discount: 0,
      totalAmount: 499.99,
      orderStatus: 'PENDING',
      paymentMethod: 'COD',
      paymentStatus: 'PENDING',
      notes: 'Cash on delivery payment to be collected by driver.',
      createdAt: '2026-11-01T18:40:00.000Z',
      updatedAt: '2026-11-01T18:40:00.000Z',
    },
    {
      id: 'ord-1004',
      orderNumber: 'SA-2026-1004',
      customerDetails: {
        fullName: 'Reem Al-Qahtani',
        phone: '+966 56 777 4433',
        email: 'reem.qahtani@example.com',
      },
      shippingAddress: {
        city: 'Riyadh',
        district: 'Al Yasmin',
        street: 'Anas Ibn Malik St, Compound 5',
      },
      items: [
        {
          productId: 'prod-4',
          supplierId: 'sup-1',
          title: '3-in-1 Wireless Fast Charger',
          unitPrice: 49.99,
          quantity: 1,
          image: '/prod_charger.jpg',
        },
      ],
      subtotal: 49.99,
      shippingFee: 25.0,
      discount: 0,
      totalAmount: 74.99,
      orderStatus: 'DELIVERED',
      paymentMethod: 'MADA',
      paymentStatus: 'PAID',
      createdAt: '2026-10-28T11:00:00.000Z',
      updatedAt: '2026-10-29T16:20:00.000Z',
    },
  ];

  public settings: StoreSettings = {
    storeName: 'TechVerse Saudi Arabia',
    contactEmail: 'support@techverse.sa',
    contactPhone: '+966 11 400 9000',
    storeDescription: 'Curated premium technology and smart living gadgets engineered for the modern Saudi lifestyle with direct express delivery in Riyadh and Dammam.',
    defaultLanguage: 'ar',
    currency: 'SAR',
    supportedCities: ['Riyadh', 'Dammam'],
    cityDeliveryFees: {
      Riyadh: 20,
      Dammam: 25,
    },
    freeShippingThreshold: 99,
    paymentMethods: {
      codEnabled: true,
      onlinePaymentEnabled: true,
    },
    homepageBanner: {
      heroTagline: 'Discover. Shop. Upgrade.',
      heroTitle: 'Latest Tech Gadgets',
      heroSubtitle: 'Explore cutting-edge gadgets that upgrade your lifestyle with direct delivery in Riyadh & Dammam.',
      heroImage: '/hero_gadgets.jpg',
      ctaText: 'Shop Now',
      ctaLink: '/shop',
    },
  };
}

export const storeDataService = new StoreDataService();
