import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { SearchX, PlusCircle, ShoppingBag } from 'lucide-react';

interface NoSearchResultsProps {
  query: string;
  onRequestProduct: () => void;
}

export function NoSearchResults({ query, onRequestProduct }: NoSearchResultsProps) {
  const { t } = useTranslation();

  return (
    <div className="max-w-2xl mx-auto my-8 bg-white border border-brand-gray-200 rounded-3xl p-8 sm:p-10 text-center shadow-subtle">
      <div className="w-16 h-16 rounded-2xl bg-brand-red-light text-brand-red flex items-center justify-center mx-auto mb-5">
        <SearchX className="w-8 h-8" />
      </div>

      <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
        {t('search.noResultsTitle')}
      </h2>

      {query && (
        <p className="text-xs font-bold text-brand-red mt-2">
          &ldquo;{query}&rdquo;
        </p>
      )}

      <p className="text-sm text-brand-gray-600 mt-3 max-w-md mx-auto leading-relaxed">
        {t('search.noResultsDesc')}
      </p>

      <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onRequestProduct}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{t('search.requestProductCta')}</span>
        </button>

        <Link
          to="/shop"
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white border border-brand-gray-300 hover:border-brand-black text-brand-black text-sm font-bold flex items-center justify-center gap-2 transition-colors hover:bg-brand-gray-50"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>{t('search.continueShoppingCta')}</span>
        </Link>
      </div>

      <p className="text-xs text-brand-gray-500 mt-5">{t('search.noResultsHelper')}</p>
    </div>
  );
}
