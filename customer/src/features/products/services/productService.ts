import { apiClient } from '../../../lib/axios';
import { ProductDetailItem, ProductSummaryItem } from '@saudi-ecommerce/shared';
// Import catalog as zero-lag fallback if backend server is not running during customer dev
import { CATALOG_PRODUCTS, getProductByIdOrSlug, getRelatedProducts } from '../../../../../backend/src/modules/products/product.catalog';

export interface CategorySummaryItem {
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
}

const FALLBACK_CATEGORIES: CategorySummaryItem[] = [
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
  },
];

export const productService = {
  async getDetailedProducts(params?: {
    category?: string;
    search?: string;
    featured?: boolean;
    newArrival?: boolean;
    deals?: boolean;
  }): Promise<ProductDetailItem[]> {
    try {
      const query = new URLSearchParams();
      if (params?.category) query.append('category', params.category);
      if (params?.search) query.append('search', params.search);
      if (params?.featured) query.append('featured', 'true');
      if (params?.newArrival) query.append('newArrival', 'true');
      if (params?.deals) query.append('deals', 'true');

      const qs = query.toString();
      const response = await apiClient.get<{ success: boolean; data: ProductDetailItem[] }>(
        qs ? `/products?${qs}` : '/products'
      );
      if (response.data && response.data.data) {
        return response.data.data.filter((p) => p.isActive !== false);
      }
      return [];
    } catch (_err) {
      return CATALOG_PRODUCTS.filter((p) => p.isActive !== false);
    }
  },

  async getActiveCategories(): Promise<CategorySummaryItem[]> {
    try {
      const response = await apiClient.get<{ success: boolean; data: CategorySummaryItem[] }>(
        '/categories?active=true'
      );
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return [];
    } catch (_err) {
      return FALLBACK_CATEGORIES;
    }
  },

  async getProduct(idOrSlug: string): Promise<ProductDetailItem> {
    try {
      const response = await apiClient.get<{ success: boolean; data: ProductDetailItem }>(
        `/products/${encodeURIComponent(idOrSlug)}`
      );
      if (response.data && response.data.data) {
        return response.data.data;
      }
      throw new Error('Product not found');
    } catch (err) {
      // Graceful fallback to client-bundled catalog if offline or backend dev server offline
      const localProduct = getProductByIdOrSlug(idOrSlug);
      if (localProduct) {
        return localProduct;
      }
      throw err;
    }
  },

  async getRelatedProducts(idOrSlug: string): Promise<ProductSummaryItem[]> {
    try {
      const response = await apiClient.get<{ success: boolean; data: ProductSummaryItem[] }>(
        `/products/${encodeURIComponent(idOrSlug)}/related`
      );
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return [];
    } catch (_err) {
      return getRelatedProducts(idOrSlug, 4);
    }
  },

  async getAllProducts(category?: string, search?: string): Promise<ProductSummaryItem[]> {
    try {
      const params = new URLSearchParams();
      if (category) params.append('category', category);
      if (search) params.append('search', search);

      const response = await apiClient.get<{ success: boolean; data: ProductDetailItem[] }>(
        `/products?${params.toString()}`
      );
      if (response.data && response.data.data) {
        return response.data.data.map((p) => ({
          id: p.id,
          slug: p.slug,
          title: p.title,
          price: p.sellingPrice,
          compareAtPrice: p.compareAtPrice,
          image: p.images[0]?.url || '/prod_charger.jpg',
          category: p.category.name.en,
          rating: p.rating,
          reviewsCount: p.reviewsCountFormatted,
          badge: p.inventory.badge,
        }));
      }
      return [];
    } catch (_err) {
      return CATALOG_PRODUCTS.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        price: p.sellingPrice,
        compareAtPrice: p.compareAtPrice,
        image: p.images[0]?.url || '/prod_charger.jpg',
        category: p.category.name.en,
        rating: p.rating,
        reviewsCount: p.reviewsCountFormatted,
        badge: p.inventory.badge,
      }));
    }
  },
};
