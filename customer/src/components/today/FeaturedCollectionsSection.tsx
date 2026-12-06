import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import gsap from 'gsap';
import { CategorySummaryItem } from '../../features/products/services/productService';

interface FeaturedCollectionsSectionProps {
  categories: CategorySummaryItem[];
}

export function FeaturedCollectionsSection({ categories }: FeaturedCollectionsSectionProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || categories.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.today-collection-card',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [categories]);

  return (
    <section ref={sectionRef} className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span>{t('today.collectionsTitle')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
              {t('today.collectionsTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-brand-gray-500 mt-1">
              {t('today.collectionsSubtitle')}
            </p>
          </div>
          <Link
            to="/shop"
            className="text-xs sm:text-sm font-bold text-brand-red hover:underline whitespace-nowrap"
          >
            {t('today.viewAll')}
          </Link>
        </div>

        {categories.length === 0 ? (
          <div className="rounded-2xl border border-brand-gray-200 bg-brand-gray-50 p-8 text-center text-sm text-brand-gray-500">
            {t('today.emptySection')}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => {
              const name = (isRtl ? cat.name.ar : cat.name.en) || cat.name.en;
              const desc = cat.description
                ? (isRtl ? cat.description.ar : cat.description.en) || cat.description.en
                : '';

              return (
                <Link
                  key={cat.id}
                  to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                  className="today-collection-card group bg-white border border-brand-gray-200 hover:border-brand-red/40 rounded-2xl p-5 flex flex-col justify-between shadow-subtle hover:shadow-card transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-brand-gray-50 border border-brand-gray-100 p-2 flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <img
                        src={cat.image || '/cat_smart.jpg'}
                        alt={name}
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-extrabold text-brand-black group-hover:text-brand-red transition-colors truncate">
                        {name}
                      </h3>
                      <span className="text-xs font-semibold text-brand-gray-500">
                        {cat.productCount} {t('today.productsCount')}
                      </span>
                    </div>
                  </div>

                  {desc && (
                    <p className="text-xs text-brand-gray-600 line-clamp-2 mb-4 leading-relaxed">
                      {desc}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-brand-gray-100 text-xs font-bold text-brand-black group-hover:text-brand-red transition-colors">
                    <span>{t('hero.browseCollection')}</span>
                    <span className="w-6 h-6 rounded-full bg-brand-red text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
