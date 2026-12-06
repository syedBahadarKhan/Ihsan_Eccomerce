import { storeDataService, CategoryItem } from '../../shared/storeData.service';
import { ProductDetailItem } from '@saudi-ecommerce/shared';

export interface SearchQueryOptions {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'relevance' | 'price_asc' | 'price_desc' | 'newest';
  page?: number;
  limit?: number;
}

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
  categories: CategoryItem[];
}

export interface SearchCatalogResult {
  query: string;
  products: ProductDetailItem[];
  matchedCategories: CategoryItem[];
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

function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}

function tokenizeQuery(query: string): string[] {
  return normalizeText(query)
    .split(/\s+/)
    .filter((token) => token.length > 0);
}

function scoreProduct(product: ProductDetailItem, query: string, tokens: string[]): number {
  if (!query) return 1;

  const titleEn = normalizeText(product.title.en || '');
  const titleAr = normalizeText(product.title.ar || '');
  const descEn = normalizeText(product.description.en || '');
  const descAr = normalizeText(product.description.ar || '');
  const catEn = normalizeText(product.category.name.en || '');
  const catAr = normalizeText(product.category.name.ar || '');
  const catSlug = normalizeText(product.category.slug || '');
  const sku = normalizeText(product.sku || '');
  const specs = Object.entries(product.specifications || {})
    .map(([k, v]) => `${k} ${v}`.toLowerCase())
    .join(' ');
  const features = [
    ...(product.features?.en || []),
    ...(product.features?.ar || []),
  ]
    .join(' ')
    .toLowerCase();

  let score = 0;

  // Exact or substring match on full query
  if (titleEn === query || titleAr === query) score += 100;
  else if (titleEn.startsWith(query) || titleAr.startsWith(query)) score += 60;
  else if (titleEn.includes(query) || titleAr.includes(query)) score += 40;

  if (catEn.includes(query) || catAr.includes(query) || catSlug.includes(query)) score += 25;
  if (sku === query || sku.includes(query)) score += 30;
  if (descEn.includes(query) || descAr.includes(query)) score += 15;
  if (specs.includes(query) || features.includes(query)) score += 12;

  // Token-level matching for multi-word queries (e.g. "wireless headphones", "4k drone")
  if (tokens.length > 1) {
    let matchedTokens = 0;
    for (const token of tokens) {
      const tokenHit =
        titleEn.includes(token) ||
        titleAr.includes(token) ||
        catEn.includes(token) ||
        catAr.includes(token) ||
        descEn.includes(token) ||
        descAr.includes(token) ||
        specs.includes(token) ||
        features.includes(token) ||
        sku.includes(token);

      if (tokenHit) {
        matchedTokens += 1;
        if (titleEn.includes(token) || titleAr.includes(token)) score += 15;
        else if (catEn.includes(token) || catAr.includes(token)) score += 10;
        else score += 5;
      }
    }
    // Bonus if all tokens match
    if (matchedTokens === tokens.length) {
      score += 20;
    }
  }

  return score;
}

function matchesCategory(cat: CategoryItem, query: string, tokens: string[]): boolean {
  if (!query) return false;
  const nameEn = normalizeText(cat.name.en || '');
  const nameAr = normalizeText(cat.name.ar || '');
  const slug = normalizeText(cat.slug || '');
  const descEn = normalizeText(cat.description?.en || '');
  const descAr = normalizeText(cat.description?.ar || '');

  if (
    nameEn.includes(query) ||
    nameAr.includes(query) ||
    slug.includes(query) ||
    descEn.includes(query) ||
    descAr.includes(query)
  ) {
    return true;
  }

  if (tokens.length > 0) {
    return tokens.some(
      (t) => nameEn.includes(t) || nameAr.includes(t) || slug.includes(t)
    );
  }

  return false;
}

export class SearchService {
  getSuggestions(rawQuery: string): SearchSuggestionsResult {
    const query = normalizeText(rawQuery).slice(0, 120);
    if (!query) {
      return { query: '', products: [], categories: [] };
    }

    const tokens = tokenizeQuery(query);
    const activeProducts = storeDataService.products.filter((p) => p.isActive !== false);
    const activeCategories = storeDataService.categories.filter((c) => c.isActive);

    const scoredProducts = activeProducts
      .map((product) => ({ product, score: scoreProduct(product, query, tokens) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map(({ product }) => ({
        id: product.id,
        slug: product.slug,
        title: product.title,
        sellingPrice: product.sellingPrice,
        compareAtPrice: product.compareAtPrice,
        image: product.images[0]?.url || '/prod_charger.jpg',
        category: product.category,
      }));

    const matchedCategories = activeCategories
      .filter((cat) => matchesCategory(cat, query, tokens))
      .slice(0, 4);

    return {
      query: rawQuery.trim(),
      products: scoredProducts,
      categories: matchedCategories,
    };
  }

  searchCatalog(options: SearchQueryOptions): SearchCatalogResult {
    const rawQuery = (options.q || '').trim().slice(0, 120);
    const query = normalizeText(rawQuery);
    const tokens = tokenizeQuery(query);

    const page = Math.max(1, options.page || 1);
    const limit = Math.min(48, Math.max(1, options.limit || 12));
    const sort = options.sort || 'relevance';

    const activeProducts = storeDataService.products.filter((p) => p.isActive !== false);
    const activeCategories = storeDataService.categories.filter((c) => c.isActive);

    // 1. Score products against query
    const queryMatched = activeProducts
      .map((product) => ({
        product,
        score: query ? scoreProduct(product, query, tokens) : 1,
      }))
      .filter((entry) => entry.score > 0);

    // 2. Compute facets from query-matched products BEFORE category/price filters
    const categoryCountMap = new Map<
      string,
      { id: string; slug: string; name: { ar: string; en: string }; count: number }
    >();
    let minMatchedPrice = Number.POSITIVE_INFINITY;
    let maxMatchedPrice = 0;

    for (const { product } of queryMatched) {
      const catId = product.category.id;
      const existing = categoryCountMap.get(catId);
      if (existing) {
        existing.count += 1;
      } else {
        categoryCountMap.set(catId, {
          id: catId,
          slug: product.category.slug || catId,
          name: product.category.name,
          count: 1,
        });
      }
      if (product.sellingPrice < minMatchedPrice) minMatchedPrice = product.sellingPrice;
      if (product.sellingPrice > maxMatchedPrice) maxMatchedPrice = product.sellingPrice;
    }

    // 3. Apply category & price filters
    let filtered = queryMatched;
    if (options.category) {
      const targetCat = normalizeText(options.category);
      filtered = filtered.filter(
        ({ product }) =>
          normalizeText(product.category.id) === targetCat ||
          normalizeText(product.category.slug || '') === targetCat ||
          normalizeText(product.category.name.en) === targetCat
      );
    }

    if (typeof options.minPrice === 'number' && !Number.isNaN(options.minPrice)) {
      filtered = filtered.filter(({ product }) => product.sellingPrice >= options.minPrice!);
    }

    if (typeof options.maxPrice === 'number' && !Number.isNaN(options.maxPrice)) {
      filtered = filtered.filter(({ product }) => product.sellingPrice <= options.maxPrice!);
    }

    // 4. Sort results
    filtered.sort((a, b) => {
      if (sort === 'price_asc') {
        return a.product.sellingPrice - b.product.sellingPrice;
      }
      if (sort === 'price_desc') {
        return b.product.sellingPrice - a.product.sellingPrice;
      }
      if (sort === 'newest') {
        const dateA = a.product.createdAt ? new Date(a.product.createdAt).getTime() : 0;
        const dateB = b.product.createdAt ? new Date(b.product.createdAt).getTime() : 0;
        if (dateA !== dateB) return dateB - dateA;
        const newA = a.product.inventory.badge === 'New Arrival' ? 1 : 0;
        const newB = b.product.inventory.badge === 'New Arrival' ? 1 : 0;
        return newB - newA;
      }
      // Default: relevance
      if (b.score !== a.score) return b.score - a.score;
      return (b.product.rating || 0) - (a.product.rating || 0);
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const offset = (page - 1) * limit;
    const paginatedProducts = filtered.slice(offset, offset + limit).map((e) => e.product);

    const matchedCategories = query
      ? activeCategories.filter((cat) => matchesCategory(cat, query, tokens))
      : [];

    return {
      query: rawQuery,
      products: paginatedProducts,
      matchedCategories,
      facets: {
        categories: Array.from(categoryCountMap.values()),
        priceRange: {
          min: Number.isFinite(minMatchedPrice) ? Math.floor(minMatchedPrice) : 0,
          max: maxMatchedPrice > 0 ? Math.ceil(maxMatchedPrice) : 0,
        },
      },
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasMore: page < totalPages,
      },
    };
  }
}

export const searchService = new SearchService();
