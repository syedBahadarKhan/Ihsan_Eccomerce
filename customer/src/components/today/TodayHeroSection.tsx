import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Tag, Star, Truck } from 'lucide-react';
import gsap from 'gsap';
import { ProductDetailItem } from '@saudi-ecommerce/shared';
import { getGenuineDiscountPercentage } from './todayHelpers';

interface TodayHeroSectionProps {
  spotlightProduct?: ProductDetailItem;
}

export function TodayHeroSection({ spotlightProduct }: TodayHeroSectionProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const heroRef = useRef<HTMLDivElement>(null);

  const primaryImage = spotlightProduct?.images?.[0]?.url || '/hero_gadgets.jpg';
  const [imgSrc, setImgSrc] = useState(primaryImage);

  useEffect(() => {
    setImgSrc(primaryImage);
  }, [primaryImage]);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.today-hero-animate',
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
      gsap.fromTo(
        '.today-hero-card',
        { opacity: 0, scale: 0.97 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [spotlightProduct?.id]);

  const title = spotlightProduct
    ? (isRtl ? spotlightProduct.title.ar : spotlightProduct.title.en) || spotlightProduct.title.en
    : t('today.heroHeadline');
  const description = spotlightProduct
    ? (isRtl ? spotlightProduct.description.ar : spotlightProduct.description.en) ||
      spotlightProduct.description.en
    : t('today.heroSubtext');
  const discount = spotlightProduct ? getGenuineDiscountPercentage(spotlightProduct) : 0;

  return (
    <section ref={heroRef} className="bg-brand-gray-50 border-b border-brand-gray-200 py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-brand-gray-200 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-subtle">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="today-hero-animate inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-red-light text-brand-red text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('today.spotlightBadge')}</span>
              </div>

              <h1 className="today-hero-animate text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black tracking-tight leading-[1.15] mb-4">
                {t('today.heroHeadline')}
              </h1>

              <p className="today-hero-animate text-sm sm:text-base text-brand-gray-600 leading-relaxed mb-6 max-w-2xl">
                {t('today.heroSubtext')}
              </p>

              {/* Highlighted Spotlight Metadata */}
              {spotlightProduct && (
                <div className="w-full max-w-xl bg-brand-gray-50 border border-brand-gray-200 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                      {(isRtl ? spotlightProduct.category.name.ar : spotlightProduct.category.name.en) ||
                        spotlightProduct.category.name.en}
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-brand-black truncate">
                      {title}
                    </h2>
                    <p className="text-xs text-brand-gray-500 line-clamp-1 mt-0.5">{description}</p>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-start sm:text-end">
                      <div className="text-lg font-black text-brand-black whitespace-nowrap">
                        SAR {spotlightProduct.sellingPrice.toFixed(2)}
                      </div>
                      {spotlightProduct.compareAtPrice &&
                        spotlightProduct.compareAtPrice > spotlightProduct.sellingPrice && (
                          <div className="text-xs text-brand-gray-400 line-through whitespace-nowrap">
                            SAR {spotlightProduct.compareAtPrice.toFixed(2)}
                          </div>
                        )}
                    </div>
                    {discount > 0 && (
                      <span className="px-2.5 py-1 rounded-full bg-brand-red text-white text-xs font-bold whitespace-nowrap">
                        -{discount}%
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* CTAs */}
              <div className="today-hero-animate flex flex-wrap items-center gap-3 w-full sm:w-auto">
                {spotlightProduct ? (
                  <Link
                    to={`/product/${spotlightProduct.slug || spotlightProduct.id}`}
                    className="w-full sm:w-auto px-6 py-3.5 bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                  >
                    <span>{t('today.shopSpotlight')}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </Link>
                ) : (
                  <Link
                    to="/shop"
                    className="w-full sm:w-auto px-6 py-3.5 bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md"
                  >
                    <span>{t('hero.shopNow')}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </Link>
                )}

                <a
                  href="#todays-deals"
                  className="w-full sm:w-auto px-6 py-3.5 bg-white border border-brand-gray-300 hover:border-brand-black text-brand-black text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:bg-brand-gray-50"
                >
                  <Tag className="w-4 h-4 text-brand-red" />
                  <span>{t('today.exploreDeals')}</span>
                </a>
              </div>
            </div>

            {/* Right Spotlight Visual */}
            <div className="lg:col-span-5">
              <Link
                to={
                  spotlightProduct
                    ? `/product/${spotlightProduct.slug || spotlightProduct.id}`
                    : '/shop'
                }
                className="today-hero-card group relative block rounded-3xl bg-white border border-brand-gray-200 p-6 sm:p-8 shadow-subtle hover:shadow-card transition-all duration-300 overflow-hidden"
              >
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-brand-red/5 pointer-events-none" />

                <div className="relative aspect-[4/3] min-h-[240px] sm:min-h-[280px] w-full flex items-center justify-center overflow-hidden rounded-2xl bg-brand-gray-50 p-4">
                  <img
                    src={imgSrc}
                    alt={title}
                    onError={() => {
                      if (imgSrc !== '/hero_gadgets.jpg') {
                        setImgSrc('/hero_gadgets.jpg');
                      }
                    }}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                  />
                  {discount > 0 && (
                    <span className="absolute top-3 left-3 rtl:left-auto rtl:right-3 px-3 py-1 rounded-full bg-brand-red text-white text-xs font-bold shadow-sm">
                      -{discount}% {t('product.off')}
                    </span>
                  )}
                </div>

                {spotlightProduct && (
                  <div className="mt-4 flex items-center justify-between text-xs text-brand-gray-600 pt-3 border-t border-brand-gray-100">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Truck className="w-3.5 h-3.5 text-brand-red" />
                      {t('today.fastDelivery')}
                    </span>
                    {typeof spotlightProduct.rating === 'number' && (
                      <span className="inline-flex items-center gap-1 font-bold text-brand-black">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {spotlightProduct.rating.toFixed(1)}
                        {spotlightProduct.reviewsCountFormatted && (
                          <span className="text-brand-gray-400 font-normal">
                            ({spotlightProduct.reviewsCountFormatted})
                          </span>
                        )}
                      </span>
                    )}
                  </div>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
