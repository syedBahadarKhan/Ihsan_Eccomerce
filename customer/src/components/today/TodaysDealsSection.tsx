import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Tag, ShoppingBag, Heart, CheckCircle2, XCircle } from 'lucide-react';
import gsap from 'gsap';
import { ProductDetailItem } from '@saudi-ecommerce/shared';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { getGenuineDiscountPercentage } from './todayHelpers';

interface TodaysDealsSectionProps {
  products: ProductDetailItem[];
}

export function TodaysDealsSection({ products }: TodaysDealsSectionProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const sectionRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  // Only include products with genuine active discounts from backend data
  const dealProducts = products.filter((p) => getGenuineDiscountPercentage(p) > 0);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || dealProducts.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.today-deal-card',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [dealProducts.length]);

  return (
    <section id="todays-deals" ref={sectionRef} className="py-10 bg-brand-gray-50 border-y border-brand-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-1">
              <Tag className="w-3.5 h-3.5" />
              <span>{t('categories.dealsTitle')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
              {t('today.dealsTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-brand-gray-500 mt-1">
              {t('today.dealsSubtitle')}
            </p>
          </div>

          <Link
            to="/shop?category=Sale"
            className="text-xs sm:text-sm font-bold text-brand-red hover:underline whitespace-nowrap"
          >
            {t('today.viewAll')}
          </Link>
        </div>

        {dealProducts.length === 0 ? (
          <div className="bg-white border border-brand-gray-200 rounded-2xl p-10 text-center">
            <Tag className="w-8 h-8 text-brand-gray-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-brand-black">{t('today.dealsEmptyTitle')}</h3>
            <p className="text-xs sm:text-sm text-brand-gray-500 mt-1">{t('today.dealsEmptyDesc')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {dealProducts.slice(0, 6).map((product) => {
              const title = (isRtl ? product.title.ar : product.title.en) || product.title.en;
              const categoryName =
                (isRtl ? product.category.name.ar : product.category.name.en) ||
                product.category.name.en;
              const discount = getGenuineDiscountPercentage(product);
              const image = product.images[0]?.url || '/prod_charger.jpg';
              const isWishlisted = isInWishlist(product.id);
              const inStock = product.inventory.inStock;
              const savings =
                product.compareAtPrice && product.compareAtPrice > product.sellingPrice
                  ? product.compareAtPrice - product.sellingPrice
                  : 0;

              return (
                <div
                  key={product.id}
                  className="today-deal-card group bg-white border border-brand-gray-200 hover:border-brand-gray-300 rounded-2xl p-5 flex flex-col justify-between shadow-subtle hover:shadow-card transition-all duration-300"
                >
                  <div className="flex gap-4 items-center">
                    <Link
                      to={`/product/${product.slug || product.id}`}
                      className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-brand-gray-50 border border-brand-gray-100 p-2 flex-shrink-0 flex items-center justify-center overflow-hidden"
                    >
                      <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <span className="absolute top-1.5 left-1.5 rtl:left-auto rtl:right-1.5 px-2 py-0.5 rounded-full bg-brand-red text-white text-[10px] font-bold">
                        -{discount}%
                      </span>
                    </Link>

                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] font-bold text-brand-gray-500 uppercase tracking-wider">
                        {categoryName}
                      </span>
                      <Link
                        to={`/product/${product.slug || product.id}`}
                        className="block text-sm sm:text-base font-extrabold text-brand-black hover:text-brand-red transition-colors line-clamp-2 mt-0.5"
                      >
                        {title}
                      </Link>

                      <div className="mt-2 flex items-baseline gap-2 flex-wrap">
                        <span className="text-base sm:text-lg font-black text-brand-red whitespace-nowrap">
                          SAR {product.sellingPrice.toFixed(2)}
                        </span>
                        {product.compareAtPrice && (
                          <span className="text-xs text-brand-gray-400 line-through whitespace-nowrap">
                            SAR {product.compareAtPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {savings > 0 && (
                        <span className="inline-block mt-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                          {t('today.save')} SAR {savings.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Availability + Actions */}
                  <div className="mt-4 pt-3 border-t border-brand-gray-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      {inStock ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span className="text-emerald-700">
                            {product.inventory.quantityEstimated &&
                            product.inventory.quantityEstimated <= 15
                              ? t('today.onlyLeft', { count: product.inventory.quantityEstimated })
                              : t('product.inStock')}
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5 text-brand-gray-400 flex-shrink-0" />
                          <span className="text-brand-gray-500">{t('product.outOfStock')}</span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={t('nav.wishlist')}
                        className="w-9 h-9 rounded-xl border border-brand-gray-200 hover:border-brand-red flex items-center justify-center transition-colors"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isWishlisted ? 'fill-brand-red text-brand-red' : 'text-brand-gray-500'
                          }`}
                        />
                      </button>
                      <button
                        type="button"
                        disabled={!inStock}
                        onClick={() =>
                          addItem({
                            id: product.id,
                            productId: product.id,
                            name: title,
                            price: product.sellingPrice,
                            image,
                            quantity: 1,
                          })
                        }
                        className="px-3.5 h-9 rounded-xl bg-brand-black hover:bg-brand-red text-white text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>{t('product.addToCart')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
