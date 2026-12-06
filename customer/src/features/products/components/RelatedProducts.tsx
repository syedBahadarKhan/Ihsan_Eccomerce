import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { ProductSummaryItem } from '@saudi-ecommerce/shared';
import { ProductCard } from '../../../components/product/ProductCard';

interface RelatedProductsProps {
  products: ProductSummaryItem[];
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');

  if (!products || products.length === 0) return null;

  return (
    <section className="related-products-section mt-16 pt-12 border-t border-brand-gray-200">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-brand-black tracking-tight">
            {t('product.youMayAlsoLike')}
          </h2>
        </div>

        <Link
          to="/shop"
          className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-red hover:text-brand-red-hover transition-colors"
        >
          <span>{t('product.viewAll')}</span>
          {isRtl ? (
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          ) : (
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          )}
        </Link>
      </div>

      {/* Responsive Grid matching 4 cards on desktop */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {products.map((item) => (
          <div key={item.id} className="related-product-card-item flex">
            <ProductCard
              product={{
                id: item.id,
                name: item.title[isRtl ? 'ar' : 'en'] || item.title.en,
                price: item.price,
                image: item.image,
                reviewsCount: item.reviewsCount,
                rating: item.rating,
                category: item.category,
                badge: item.badge,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
