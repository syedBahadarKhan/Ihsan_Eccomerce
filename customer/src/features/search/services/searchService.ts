import { apiClient } from '../../../lib/axios';
import { ProductDetailItem } from '@saudi-ecommerce/shared';
import { CategorySummaryItem } from '../../products/services/productService';

export interface SearchSuggestionProduct {
  id: string;
  slug: string;
  title: { ar: string; en: string };
  sellingPrice: number;
  compareAtPrice?: number;
  image: string;
  category: { id: string; slug?: string; name: { ar: string; en: string } };
}

export interface SearchSuggestionsResult {
  query: string;
  products: SearchSuggestionProduct[];
  categories: CategorySummaryItem[];
}

export interface SearchCatalogParams {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'relevance' | 'price_asc' | 'price_desc' | 'newest';
  page?: number;
  limit?: number;
}

export interface SearchCatalogResult {
  query: string;
  products: ProductDetailItem[];
  matchedCategories: CategorySummaryItem[];
  facets: {
    categories: Array<{
      id: string;
      slug: string;
      name: { ar: string; en: string };
      count: number;
    }>;
    priceRange: { min: number; max: number };
  };
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}

export interface CreateProductRequestPayload {
  productName: string;
  productDescription?: string;
  preferredBrand?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  searchQuery?: string;
}

export interface ProductRequestReceipt {
  id: string;
  requestNumber: string;
  productName: string;
  status: string;
  createdAt: string;
}

export const searchService = {
  async getSuggestions(q: string): Promise<SearchSuggestionsResult> {
    const res = await apiClient.get<{ success: boolean; data: SearchSuggestionsResult }>(
      '/search/suggestions',
      { params: { q } }
    );
    return res.data.data;
  },

  async searchCatalog(params: SearchCatalogParams): Promise<SearchCatalogResult> {
    const res = await apiClient.get<{ success: boolean; data: SearchCatalogResult }>(
      '/search',
      { params }
    );
    return res.data.data;
  },

  async submitProductRequest(
    payload: CreateProductRequestPayload
  ): Promise<ProductRequestReceipt> {
    const res = await apiClient.post<{ success: boolean; data: ProductRequestReceipt }>(
      '/product-requests',
      payload
    );
    return res.data.data;
  },
};
