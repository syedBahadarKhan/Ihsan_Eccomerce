import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Tag, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ProductDetailItem } from '@saudi-ecommerce/shared';
import { getDealDiscountPercentage } from './dealsHelpers';

interface DealsHeroSectionProps {
  activeDealsCount: number;
  topDeal?: ProductDetailItem;
}

export function DealsHeroSection({ activeDealsCount, topDeal }: DealsHeroSectionProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const heroRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.deals-hero-animate',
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
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const topDealTitle = topDeal
    ? (isRtl ? topDeal.title.ar : topDeal.title.en) || topDeal.title.en
    : '';
  const topDealDiscount = topDeal ? getDealDiscountPercentage(topDeal) : 0;

  return (
    <section ref={heroRef} className="bg-brand-gray-50 border-b border-brand-gray-200 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-brand-gray-200 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-subtle">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="deals-hero-animate inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-red-light text-brand-red text-xs font-bold uppercase tracking-wider mb-4">
                <Tag className="w-3.5 h-3.5" />
                <span>{t('dealsPage.badge')}</span>
                {activeDealsCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-brand-red text-white text-[10px]">
                    {t('dealsPage.dealsAvailable', { count: activeDealsCount })}
                  </span>
                )}
              </div>

              <h1 className="deals-hero-animate text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black tracking-tight leading-[1.15] mb-4">
                {t('dealsPage.heroTitle')}
              </h1>

              <p className="deals-hero-animate text-sm sm:text-base text-brand-gray-600 leading-relaxed mb-7 max-w-xl">
                {t('dealsPage.heroSubtitle')}
              </p>

              <div className="deals-hero-animate flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <a
                  href="#best-deals"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all"
                >
                  <span>{t('dealsPage.exploreDealsCta')}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </a>

                <Link
                  to="/shop"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white border border-brand-gray-300 hover:border-brand-black text-brand-black text-sm font-bold flex items-center justify-center transition-colors hover:bg-brand-gray-50"
                >
                  <span>{t('product.backToShop')}</span>
                </Link>
              </div>
            </div>

            {/* Right Campaign / Top Deal Visual */}
            <div className="lg:col-span-5">
              <div className="deals-hero-animate relative rounded-3xl bg-brand-gray-50 border border-brand-gray-200 p-6 flex flex-col items-center justify-center overflow-hidden">
                <div className="relative w-full aspect-[4/3] min-h-[220px] flex items-center justify-center">
                  <img
                    src={topDeal?.images?.[0]?.url || '/hero_gadgets.jpg'}
                    alt={topDealTitle || t('dealsPage.heroTitle')}
                    className="w-full h-full object-contain"
                    loading="eager"
                  />
                  {topDealDiscount > 0 && (
                    <span className="absolute top-2 left-2 rtl:left-auto rtl:right-2 px-3 py-1 rounded-full bg-brand-red text-white text-xs font-extrabold shadow-sm">
                      -{topDealDiscount}%
                    </span>
                  )}
                </div>

                {topDeal && (
                  <Link
                    to={`/product/${topDeal.slug || topDeal.id}`}
                    className="w-full mt-4 pt-3 border-t border-brand-gray-200 flex items-center justify-between gap-3 group"
                  >
                    <span className="text-xs sm:text-sm font-extrabold text-brand-black group-hover:text-brand-red transition-colors truncate">
                      {topDealTitle}
                    </span>
                    <div className="flex items-baseline gap-2 flex-shrink-0">
                      <span className="text-sm font-black text-brand-red">
                        SAR {topDeal.sellingPrice.toFixed(2)}
                      </span>
                      {topDeal.compareAtPrice && (
                        <span className="text-xs text-brand-gray-400 line-through">
                          SAR {topDeal.compareAtPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
