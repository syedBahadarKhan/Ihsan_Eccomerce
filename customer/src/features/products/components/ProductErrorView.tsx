import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AlertCircle, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';

interface ProductErrorViewProps {
  type: 'not-found' | 'error';
  onRetry?: () => void;
}

export function ProductErrorView({ type, onRetry }: ProductErrorViewProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');

  const isNotFound = type === 'not-found';

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <div className="w-16 h-16 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center mx-auto mb-6">
        <AlertCircle className="w-8 h-8" />
      </div>

      <h1 className="text-2xl sm:text-3xl font-black text-brand-black mb-3">
        {isNotFound ? t('product.productNotFound') : t('product.errorLoading')}
      </h1>

      <p className="text-sm sm:text-base text-brand-gray-600 max-w-md mx-auto mb-8">
        {isNotFound ? t('product.productNotFoundDesc') : t('product.errorLoadingDesc')}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-black text-white font-bold text-sm hover:bg-brand-red transition-all shadow-sm"
        >
          {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
          <span>{t('product.backToShop')}</span>
        </Link>

        {!isNotFound && onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="px-6 py-3 rounded-xl border border-brand-gray-300 bg-white text-brand-black font-bold text-sm hover:bg-brand-gray-50 transition-all shadow-sm"
          >
            {t('product.retry')}
          </button>
        )}
      </div>
    </div>
  );
}
