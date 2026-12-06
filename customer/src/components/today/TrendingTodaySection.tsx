import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Flame } from 'lucide-react';
import gsap from 'gsap';
import { ProductDetailItem } from '@saudi-ecommerce/shared';
import { ProductCard } from '../product/ProductCard';
import { mapDetailToCardItem } from './todayHelpers';

interface TrendingTodaySectionProps {
  products: ProductDetailItem[];
}

export function TrendingTodaySection({ products }: TrendingTodaySectionProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || products.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.today-trending-card',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [products]);

  const cardItems = products.map((p) => mapDetailToCardItem(p, isRtl));

  return (
    <section ref={sectionRef} className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-1">
              <Flame className="w-3.5 h-3.5" />
              <span>{t('nav.today')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
              {t('today.trendingTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-brand-gray-500 mt-1">
              {t('today.trendingSubtitle')}
            </p>
          </div>

          <Link
            to="/shop"
            className="text-xs sm:text-sm font-bold text-brand-red hover:underline whitespace-nowrap"
          >
            {t('today.viewAll')}
          </Link>
        </div>

        {cardItems.length === 0 ? (
          <div className="rounded-2xl border border-brand-gray-200 bg-brand-gray-50 p-8 text-center text-sm text-brand-gray-500">
            {t('today.emptySection')}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {cardItems.slice(0, 6).map((item) => (
              <div key={item.id} className="today-trending-card flex">
                <ProductCard product={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
