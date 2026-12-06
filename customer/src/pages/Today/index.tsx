import React, { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { Award, Clock, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import {
  TodayHeroSection,
  TrendingTodaySection,
  TodaysDealsSection,
  FeaturedCollectionsSection,
  ProductDiscoveryGridSection,
  getGenuineDiscountPercentage,
} from '../../components/today';
import { productService } from '../../features/products/services/productService';

export default function TodayPage() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = `${t('today.pageTitle')} | TechVerse`;
  }, [t]);

  const {
    data: products = [],
    isLoading: productsLoading,
    isError: productsError,
    refetch: refetchProducts,
  } = useQuery({
    queryKey: ['today-products'],
    queryFn: () => productService.getDetailedProducts(),
    staleTime: 1000 * 60 * 5,
  });

  const {
    data: categories = [],
    isLoading: categoriesLoading,
    isError: categoriesError,
    refetch: refetchCategories,
  } = useQuery({
    queryKey: ['today-categories'],
    queryFn: () => productService.getActiveCategories(),
    staleTime: 1000 * 60 * 5,
  });

  const isLoading = productsLoading || categoriesLoading;
  const isError = productsError && categoriesError;

  const {
    spotlightProduct,
    trendingProducts,
    popularProducts,
    recentlyAddedProducts,
    smartPicksProducts,
  } = useMemo(() => {
    const active = products.filter((p) => p.isActive !== false);

    // Spotlight: prioritize in-stock product with highest rating + genuine discount
    const spotlight = [...active].sort((a, b) => {
      const scoreA =
        (a.inventory.inStock ? 10 : 0) +
        (getGenuineDiscountPercentage(a) > 0 ? 5 : 0) +
        (a.rating || 0);
      const scoreB =
        (b.inventory.inStock ? 10 : 0) +
        (getGenuineDiscountPercentage(b) > 0 ? 5 : 0) +
        (b.rating || 0);
      return scoreB - scoreA;
    })[0];

    // Trending: highest review count & featured/new arrival momentum
    const trending = [...active].sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));

    // Popular: highest rating, tie-broken by reviewCount
    const popular = [...active].sort((a, b) => {
      const ratingDiff = (b.rating || 0) - (a.rating || 0);
      if (ratingDiff !== 0) return ratingDiff;
      return (b.reviewCount || 0) - (a.reviewCount || 0);
    });

    // Recently Added: sort by createdAt descending when present, prioritizing 'New Arrival' badge
    const recent = [...active].sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      if (dateA !== dateB) return dateB - dateA;
      const newA = a.inventory.badge === 'New Arrival' ? 1 : 0;
      const newB = b.inventory.badge === 'New Arrival' ? 1 : 0;
      return newB - newA;
    });

    // Smart Picks under SAR 150 (in stock)
    const smartPicks = active
      .filter((p) => p.inventory.inStock && p.sellingPrice <= 150)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0));

    return {
      spotlightProduct: spotlight,
      trendingProducts: trending,
      popularProducts: popular,
      recentlyAddedProducts: recent,
      smartPicksProducts: smartPicks,
    };
  }, [products]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1">
        {isLoading ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
            <div className="rounded-3xl border border-brand-gray-200 bg-brand-gray-50 p-8 sm:p-12 animate-pulse">
              <div className="h-5 w-36 bg-brand-gray-200 rounded-full mb-4" />
              <div className="h-10 w-3/4 bg-brand-gray-200 rounded-xl mb-3" />
              <div className="h-4 w-1/2 bg-brand-gray-200 rounded-lg mb-8" />
              <div className="h-11 w-44 bg-brand-gray-200 rounded-xl" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-brand-gray-200 p-4 space-y-3 animate-pulse"
                >
                  <div className="aspect-square bg-brand-gray-100 rounded-xl" />
                  <div className="h-4 bg-brand-gray-100 rounded w-3/4" />
                  <div className="h-4 bg-brand-gray-100 rounded w-1/2" />
                </div>
              ))}
            </div>
          </div>
        ) : isError ? (
          <div className="max-w-2xl mx-auto px-4 py-20 text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-red-light text-brand-red flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-extrabold text-brand-black mb-2">
              {t('today.errorTitle')}
            </h1>
            <p className="text-sm text-brand-gray-500 mb-6">{t('today.errorDesc')}</p>
            <button
              type="button"
              onClick={() => {
                refetchProducts();
                refetchCategories();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t('today.retry')}</span>
            </button>
          </div>
        ) : (
          <>
            {/* 1. Today Hero / Editorial Spotlight */}
            <TodayHeroSection spotlightProduct={spotlightProduct} />

            {/* 2. Trending Today */}
            <TrendingTodaySection products={trendingProducts} />

            {/* 3. Today's Deals (Genuine Active Discounts Only) */}
            <TodaysDealsSection products={products} />

            {/* 4. Featured Collections (Real Backend Categories) */}
            <FeaturedCollectionsSection categories={categories} />

            {/* 5. Popular Products */}
            <ProductDiscoveryGridSection
              title={t('today.popularTitle')}
              subtitle={t('today.popularSubtitle')}
              eyebrow={t('badges.topRated')}
              icon={<Award className="w-3.5 h-3.5" />}
              products={popularProducts}
              backgroundClassName="bg-brand-gray-50 border-y border-brand-gray-200"
            />

            {/* 6. Recently Added */}
            <ProductDiscoveryGridSection
              title={t('today.recentTitle')}
              subtitle={t('today.recentSubtitle')}
              eyebrow={t('hero.newArrivals')}
              icon={<Clock className="w-3.5 h-3.5" />}
              products={recentlyAddedProducts}
              backgroundClassName="bg-white"
            />

            {/* 7. Smart Picks Under SAR 150 */}
            {smartPicksProducts.length > 0 && (
              <ProductDiscoveryGridSection
                title={t('today.underBudgetTitle')}
                subtitle={t('today.underBudgetSubtitle')}
                eyebrow={t('badges.priceMatch')}
                icon={<Sparkles className="w-3.5 h-3.5" />}
                products={smartPicksProducts}
                viewAllLink="/shop?category=Sale"
                backgroundClassName="bg-brand-gray-50 border-t border-brand-gray-200"
              />
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
