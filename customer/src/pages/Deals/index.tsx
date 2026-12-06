import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { Tag, Sparkles, Percent, AlertCircle, RefreshCw } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ProductCard } from '../../components/product/ProductCard';
import { mapDetailToCardItem } from '../../components/today/todayHelpers';
import {
  DealsHeroSection,
  ShopByDealsSection,
  isValidActiveDeal,
  getDealDiscountPercentage,
  DealCategoryCardData,
} from '../../components/deals';
import { productService } from '../../features/products/services/productService';

export default function DealsPage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(null);
  const [moreLimit, setMoreLimit] = useState(6);

  useEffect(() => {
    document.title = `${t('dealsPage.pageTitle')} | TechVerse`;
  }, [t]);

  const {
    data: products = [],
    isLoading: productsLoading,
    isError: productsError,
    refetch: refetchProducts,
  } = useQuery({
    queryKey: ['deals-products'],
    queryFn: () => productService.getDetailedProducts(),
    staleTime: 1000 * 60 * 2,
  });

  const {
    data: categories = [],
    isLoading: categoriesLoading,
    isError: categoriesError,
    refetch: refetchCategories,
  } = useQuery({
    queryKey: ['deals-categories'],
    queryFn: () => productService.getActiveCategories(),
    staleTime: 1000 * 60 * 5,
  });

  const isLoading = productsLoading || categoriesLoading;
  const isError = productsError && categoriesError;

  const {
    allActiveDeals,
    filteredDeals,
    dealCategories,
    bestDeals,
    featuredOffers,
    moreOnSale,
    topDeal,
  } = useMemo(() => {
    const now = new Date();
    const validDeals = products
      .filter((p) => isValidActiveDeal(p, now))
      .sort((a, b) => getDealDiscountPercentage(b) - getDealDiscountPercentage(a));

    const catCards: DealCategoryCardData[] = categories
      .map((cat) => {
        const count = validDeals.filter(
          (p) =>
            p.category.id === cat.id ||
            (p.category.slug && p.category.slug.toLowerCase() === cat.slug.toLowerCase())
        ).length;
        return { category: cat, dealCount: count };
      })
      .filter((entry) => entry.dealCount > 0);

    const activeList = selectedCategorySlug
      ? validDeals.filter(
          (p) =>
            (p.category.slug &&
              p.category.slug.toLowerCase() === selectedCategorySlug.toLowerCase()) ||
            p.category.id.toLowerCase() === selectedCategorySlug.toLowerCase()
        )
      : validDeals;

    const best = activeList.slice(0, 6);
    const bestIds = new Set(best.map((p) => p.id));

    const featured = activeList.filter(
      (p) =>
        Boolean(p.isFeatured) ||
        p.inventory.badge === 'Sale' ||
        Boolean(p.promotion?.isFeaturedOffer)
    );

    const remaining = activeList.filter((p) => !bestIds.has(p.id));
    const moreList = remaining.length > 0 ? remaining : activeList;

    return {
      allActiveDeals: validDeals,
      filteredDeals: activeList,
      dealCategories: catCards,
      bestDeals: best,
      featuredOffers: featured,
      moreOnSale: moreList,
      topDeal: validDeals[0],
    };
  }, [products, categories, selectedCategorySlug]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1">
        {isLoading ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
            <div className="rounded-3xl border border-brand-gray-200 bg-brand-gray-50 p-10 animate-pulse">
              <div className="h-5 w-40 bg-brand-gray-200 rounded-full mb-4" />
              <div className="h-10 w-2/3 bg-brand-gray-200 rounded-xl mb-3" />
              <div className="h-4 w-1/2 bg-brand-gray-200 rounded-lg" />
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
              {t('dealsPage.errorTitle')}
            </h1>
            <p className="text-sm text-brand-gray-500 mb-6">{t('dealsPage.errorDesc')}</p>
            <button
              type="button"
              onClick={() => {
                refetchProducts();
                refetchCategories();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t('dealsPage.retry')}</span>
            </button>
          </div>
        ) : (
          <>
            {/* Section 1: Deals Hero */}
            <DealsHeroSection activeDealsCount={allActiveDeals.length} topDeal={topDeal} />

            {allActiveDeals.length === 0 ? (
              <section className="py-16 bg-white">
                <div className="max-w-xl mx-auto px-4 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-brand-red-light text-brand-red flex items-center justify-center mx-auto mb-4">
                    <Tag className="w-7 h-7" />
                  </div>
                  <h2 className="text-xl font-extrabold text-brand-black">
                    {t('dealsPage.emptyTitle')}
                  </h2>
                  <p className="text-sm text-brand-gray-500 mt-2">{t('dealsPage.emptyDesc')}</p>
                </div>
              </section>
            ) : (
              <>
                {/* Section 2: Today's Best Deals */}
                <section id="best-deals" className="py-10 bg-white">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-end justify-between gap-4 mb-6">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-1">
                          <Percent className="w-3.5 h-3.5" />
                          <span>{t('nav.deals')}</span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
                          {t('dealsPage.bestDealsTitle')}
                        </h2>
                        <p className="text-xs sm:text-sm text-brand-gray-500 mt-1">
                          {t('dealsPage.bestDealsSubtitle')}
                        </p>
                      </div>
                      {selectedCategorySlug && (
                        <button
                          type="button"
                          onClick={() => setSelectedCategorySlug(null)}
                          className="text-xs sm:text-sm font-bold text-brand-red hover:underline"
                        >
                          {t('dealsPage.allDealsFilter')}
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                      {bestDeals.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={mapDetailToCardItem(product, isRtl)}
                        />
                      ))}
                    </div>
                  </div>
                </section>

                {/* Section 3: Shop by Deals */}
                <ShopByDealsSection
                  dealCategories={dealCategories}
                  selectedCategorySlug={selectedCategorySlug}
                  onSelectCategory={setSelectedCategorySlug}
                />

                {/* Section 4: Featured Offers */}
                {featuredOffers.length > 0 && (
                  <section className="py-10 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="mb-6">
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{t('dealsPage.featuredOffersTitle')}</span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
                          {t('dealsPage.featuredOffersTitle')}
                        </h2>
                        <p className="text-xs sm:text-sm text-brand-gray-500 mt-1">
                          {t('dealsPage.featuredOffersSubtitle')}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        {featuredOffers.slice(0, 6).map((product) => (
                          <ProductCard
                            key={product.id}
                            product={mapDetailToCardItem(product, isRtl)}
                          />
                        ))}
                      </div>
                    </div>
                  </section>
                )}

                {/* Section 5: More Products on Sale */}
                {filteredDeals.length > 0 && (
                  <section className="py-10 bg-brand-gray-50 border-t border-brand-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="mb-6">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
                          {t('dealsPage.moreDealsTitle')}
                        </h2>
                        <p className="text-xs sm:text-sm text-brand-gray-500 mt-1">
                          {t('dealsPage.moreDealsSubtitle')}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        {moreOnSale.slice(0, moreLimit).map((product) => (
                          <ProductCard
                            key={product.id}
                            product={mapDetailToCardItem(product, isRtl)}
                          />
                        ))}
                      </div>

                      {moreOnSale.length > moreLimit && (
                        <div className="text-center mt-8">
                          <button
                            type="button"
                            onClick={() => setMoreLimit((prev) => prev + 6)}
                            className="px-7 py-3 rounded-xl bg-white border border-brand-gray-300 hover:border-brand-black text-brand-black text-sm font-bold transition-colors shadow-subtle"
                          >
                            {t('dealsPage.loadMore')}
                          </button>
                        </div>
                      )}
                    </div>
                  </section>
                )}
              </>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
