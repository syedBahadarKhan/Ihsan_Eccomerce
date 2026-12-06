import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Search as SearchIcon,
  Layers,
  ArrowRight,
  SlidersHorizontal,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { ProductCard } from '../../components/product/ProductCard';
import { mapDetailToCardItem } from '../../components/today/todayHelpers';
import { NoSearchResults, ProductRequestModal } from '../../components/search';
import { searchService } from '../../features/search/services/searchService';

export default function SearchPage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') || '';
  const selectedCategory = searchParams.get('category') || '';
  const sort =
    (searchParams.get('sort') as 'relevance' | 'price_asc' | 'price_desc' | 'newest') ||
    'relevance';
  const minPriceParam = searchParams.get('minPrice') || '';
  const maxPriceParam = searchParams.get('maxPrice') || '';

  const [minPriceInput, setMinPriceInput] = useState(minPriceParam);
  const [maxPriceInput, setMaxPriceInput] = useState(maxPriceParam);
  const [limit, setLimit] = useState(12);
  const [requestModalOpen, setRequestModalOpen] = useState(false);

  useEffect(() => {
    setMinPriceInput(minPriceParam);
    setMaxPriceInput(maxPriceParam);
  }, [minPriceParam, maxPriceParam]);

  useEffect(() => {
    document.title = query
      ? `${query} - ${t('search.pageTitle')} | TechVerse`
      : `${t('search.pageTitle')} | TechVerse`;
  }, [query, t]);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [
      'catalog-search',
      query,
      selectedCategory,
      sort,
      minPriceParam,
      maxPriceParam,
      limit,
    ],
    queryFn: () =>
      searchService.searchCatalog({
        q: query,
        category: selectedCategory || undefined,
        sort,
        minPrice: minPriceParam ? Number(minPriceParam) : undefined,
        maxPrice: maxPriceParam ? Number(maxPriceParam) : undefined,
        page: 1,
        limit,
      }),
    staleTime: 1000 * 60,
  });

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const handleApplyPrice = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (minPriceInput) next.set('minPrice', minPriceInput);
    else next.delete('minPrice');
    if (maxPriceInput) next.set('maxPrice', maxPriceInput);
    else next.delete('maxPrice');
    setSearchParams(next);
  };

  const handleResetFilters = () => {
    const next = new URLSearchParams();
    if (query) next.set('q', query);
    setMinPriceInput('');
    setMaxPriceInput('');
    setSearchParams(next);
  };

  const hasActiveFilters = Boolean(selectedCategory || minPriceParam || maxPriceParam || sort !== 'relevance');
  const totalCount = data?.pagination.total ?? 0;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1 bg-brand-gray-50/40">
        {/* Search Header Banner */}
        <section className="bg-white border-b border-brand-gray-200 py-7 sm:py-9">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-1.5">
              <SearchIcon className="w-3.5 h-3.5" />
              <span>{t('search.pageTitle')}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
              {query ? (
                <>
                  {t('search.resultsFor')}{' '}
                  <span className="text-brand-red">&ldquo;{query}&rdquo;</span>
                </>
              ) : (
                t('search.browseAllTitle')
              )}
            </h1>

            {!isLoading && data && (
              <p className="text-xs sm:text-sm text-brand-gray-500 mt-1.5 font-medium">
                {t('search.resultsCount', { count: totalCount })}
              </p>
            )}
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* Matched Categories Strip */}
          {!isLoading && data && data.matchedCategories.length > 0 && (
            <section>
              <h2 className="text-sm font-extrabold text-brand-black uppercase tracking-wider mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-brand-red" />
                <span>{t('search.suggestionsCategories')}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.matchedCategories.map((cat) => {
                  const name = (isRtl ? cat.name.ar : cat.name.en) || cat.name.en;
                  return (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                      className="group bg-white border border-brand-gray-200 hover:border-brand-red/40 rounded-2xl p-4 flex items-center justify-between shadow-subtle hover:shadow-card transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={cat.image || '/cat_smart.jpg'}
                          alt={name}
                          className="w-11 h-11 rounded-xl object-contain bg-brand-gray-50 p-1.5 border border-brand-gray-100 flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-extrabold text-brand-black group-hover:text-brand-red truncate">
                            {name}
                          </div>
                          <div className="text-[11px] text-brand-gray-500">
                            {cat.productCount} {t('today.productsCount')}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-brand-red rtl:rotate-180 flex-shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Filter & Sort Toolbar (only shown when there are facets or active filters) */}
          {!isLoading && data && (data.facets.categories.length > 0 || hasActiveFilters) && (
            <section className="bg-white border border-brand-gray-200 rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-subtle">
              {/* Category Pills */}
              <div className="flex items-center gap-2 flex-wrap">
                <SlidersHorizontal className="w-4 h-4 text-brand-gray-500 mr-1 rtl:mr-0 rtl:ml-1" />
                <button
                  type="button"
                  onClick={() => updateParam('category', '')}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    !selectedCategory
                      ? 'bg-brand-red text-white'
                      : 'bg-brand-gray-100 text-brand-gray-700 hover:bg-brand-gray-200'
                  }`}
                >
                  {t('search.allCategories')}
                </button>
                {data.facets.categories.map((cat) => {
                  const isActive =
                    selectedCategory.toLowerCase() === cat.slug.toLowerCase() ||
                    selectedCategory.toLowerCase() === cat.id.toLowerCase();
                  const label = (isRtl ? cat.name.ar : cat.name.en) || cat.name.en;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => updateParam('category', isActive ? '' : cat.slug)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                        isActive
                          ? 'bg-brand-red text-white'
                          : 'bg-brand-gray-100 text-brand-gray-700 hover:bg-brand-gray-200'
                      }`}
                    >
                      {label} ({cat.count})
                    </button>
                  );
                })}
              </div>

              {/* Price Filter & Sort */}
              <div className="flex flex-wrap items-center gap-3">
                <form onSubmit={handleApplyPrice} className="flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    value={minPriceInput}
                    onChange={(e) => setMinPriceInput(e.target.value)}
                    placeholder={t('search.minPrice')}
                    className="w-24 h-9 px-2.5 bg-brand-gray-50 border border-brand-gray-200 rounded-xl text-xs focus:outline-none focus:border-brand-red"
                  />
                  <span className="text-xs text-brand-gray-400">-</span>
                  <input
                    type="number"
                    min={0}
                    value={maxPriceInput}
                    onChange={(e) => setMaxPriceInput(e.target.value)}
                    placeholder={t('search.maxPrice')}
                    className="w-24 h-9 px-2.5 bg-brand-gray-50 border border-brand-gray-200 rounded-xl text-xs focus:outline-none focus:border-brand-red"
                  />
                  <button
                    type="submit"
                    className="h-9 px-3 rounded-xl bg-brand-black hover:bg-brand-red text-white text-xs font-bold transition-colors"
                  >
                    {t('search.applyPrice')}
                  </button>
                </form>

                <select
                  value={sort}
                  onChange={(e) => updateParam('sort', e.target.value)}
                  aria-label="Sort results"
                  className="h-9 px-3 bg-brand-gray-50 border border-brand-gray-200 rounded-xl text-xs font-bold text-brand-black focus:outline-none focus:border-brand-red"
                >
                  <option value="relevance">{t('search.sortRelevance')}</option>
                  <option value="price_asc">{t('search.sortPriceAsc')}</option>
                  <option value="price_desc">{t('search.sortPriceDesc')}</option>
                  <option value="newest">{t('search.sortNewest')}</option>
                </select>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-xs font-bold text-brand-red hover:underline"
                  >
                    {t('search.resetFilters')}
                  </button>
                )}
              </div>
            </section>
          )}

          {/* Loading / Error / Results / No Results */}
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-brand-gray-200 p-4 space-y-3 animate-pulse"
                >
                  <div className="aspect-square bg-brand-gray-100 rounded-xl" />
                  <div className="h-4 bg-brand-gray-100 rounded w-3/4" />
                  <div className="h-4 bg-brand-gray-100 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="max-w-xl mx-auto py-14 text-center">
              <div className="w-14 h-14 rounded-2xl bg-brand-red-light text-brand-red flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-extrabold text-brand-black mb-2">
                {t('search.errorTitle')}
              </h2>
              <p className="text-sm text-brand-gray-500 mb-6">{t('search.errorDesc')}</p>
              <button
                type="button"
                onClick={() => refetch()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{t('search.retry')}</span>
              </button>
            </div>
          ) : data && data.products.length > 0 ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {data.products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={mapDetailToCardItem(product, isRtl)}
                  />
                ))}
              </div>

              {data.pagination.hasMore && (
                <div className="text-center pt-4">
                  <button
                    type="button"
                    onClick={() => setLimit((prev) => prev + 12)}
                    className="px-7 py-3 rounded-xl bg-white border border-brand-gray-300 hover:border-brand-black text-brand-black text-sm font-bold transition-colors shadow-subtle"
                  >
                    {t('search.loadMore')}
                  </button>
                </div>
              )}
            </>
          ) : (
            <NoSearchResults
              query={query}
              onRequestProduct={() => setRequestModalOpen(true)}
            />
          )}
        </div>
      </main>

      <Footer />

      <ProductRequestModal
        isOpen={requestModalOpen}
        initialQuery={query}
        onClose={() => setRequestModalOpen(false)}
      />
    </div>
  );
}
