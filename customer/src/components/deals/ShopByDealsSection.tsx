import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layers, ArrowRight } from 'lucide-react';
import { CategorySummaryItem } from '../../features/products/services/productService';

export interface DealCategoryCardData {
  category: CategorySummaryItem;
  dealCount: number;
}

interface ShopByDealsSectionProps {
  dealCategories: DealCategoryCardData[];
  selectedCategorySlug: string | null;
  onSelectCategory: (slug: string | null) => void;
}

export function ShopByDealsSection({
  dealCategories,
  selectedCategorySlug,
  onSelectCategory,
}: ShopByDealsSectionProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');

  if (dealCategories.length === 0) return null;

  return (
    <section className="py-10 bg-brand-gray-50 border-y border-brand-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span>{t('dealsPage.shopByDealsTitle')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
              {t('dealsPage.shopByDealsTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-brand-gray-500 mt-1">
              {t('dealsPage.shopByDealsSubtitle')}
            </p>
          </div>

          {selectedCategorySlug && (
            <button
              type="button"
              onClick={() => onSelectCategory(null)}
              className="text-xs sm:text-sm font-bold text-brand-red hover:underline"
            >
              {t('dealsPage.allDealsFilter')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dealCategories.map(({ category, dealCount }) => {
            const name = (isRtl ? category.name.ar : category.name.en) || category.name.en;
            const isSelected = selectedCategorySlug === category.slug;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(isSelected ? null : category.slug)}
                className={`group text-start rounded-2xl border p-4 flex items-center justify-between gap-3 transition-all duration-200 ${
                  isSelected
                    ? 'border-brand-red bg-brand-red-light/40 shadow-card'
                    : 'border-brand-gray-200 bg-white hover:border-brand-red/40 shadow-subtle hover:shadow-card'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-brand-gray-50 border border-brand-gray-100 p-1.5 flex-shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={category.image || '/cat_smart.jpg'}
                      alt={name}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-brand-black group-hover:text-brand-red transition-colors truncate">
                      {isRtl
                        ? `${t('dealsPage.categoryDealsSuffix')} ${name}`
                        : `${name} ${t('dealsPage.categoryDealsSuffix')}`}
                    </h3>
                    <span className="text-xs text-brand-gray-500 font-medium">
                      {t('dealsPage.dealsAvailable', { count: dealCount })}
                    </span>
                  </div>
                </div>

                <span className="w-7 h-7 rounded-full bg-brand-red text-white flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
