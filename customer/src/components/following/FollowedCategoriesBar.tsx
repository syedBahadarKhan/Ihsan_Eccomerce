import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Check, X, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { CategoryWithFollowStatus } from '../../features/following/services/followingService';

interface FollowedCategoriesBarProps {
  followedCategories: CategoryWithFollowStatus[];
  selectedCategoryId: string | null;
  onSelectFilter: (categoryId: string | null) => void;
  onUnfollow: (categoryId: string) => void;
  pendingId: string | null;
}

export function FollowedCategoriesBar({
  followedCategories,
  selectedCategoryId,
  onSelectFilter,
  onUnfollow,
  pendingId,
}: FollowedCategoriesBarProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || followedCategories.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.followed-cat-card',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [followedCategories.length]);

  if (followedCategories.length === 0) return null;

  return (
    <section ref={sectionRef} className="py-8 bg-white border-b border-brand-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-brand-black tracking-tight">
              {t('following.followedCategoriesTitle')}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-brand-red-light text-brand-red text-xs font-bold">
              {t('following.followedCategoriesCount', { count: followedCategories.length })}
            </span>
          </div>

          {selectedCategoryId && (
            <button
              type="button"
              onClick={() => onSelectFilter(null)}
              className="text-xs font-bold text-brand-red hover:underline"
            >
              {t('following.allFollowedFilter')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {followedCategories.map((cat) => {
            const name = (isRtl ? cat.name.ar : cat.name.en) || cat.name.en;
            const isSelected = selectedCategoryId === cat.id;
            const isPending = pendingId === cat.id;

            return (
              <div
                key={cat.id}
                className={`followed-cat-card rounded-2xl border p-4 transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'border-brand-red bg-brand-red-light/30 shadow-card'
                    : 'border-brand-gray-200 bg-white hover:border-brand-gray-300 shadow-subtle'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <button
                    type="button"
                    onClick={() => onSelectFilter(isSelected ? null : cat.id)}
                    className="flex items-center gap-3 text-start min-w-0 flex-1"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-gray-50 border border-brand-gray-100 p-1.5 flex-shrink-0 flex items-center justify-center overflow-hidden">
                      <img
                        src={cat.image || '/cat_smart.jpg'}
                        alt={name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-extrabold text-brand-black truncate">{name}</h3>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <Check className="w-3 h-3" />
                        {t('following.following')}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => onUnfollow(cat.id)}
                    title={t('following.unfollow')}
                    aria-label={`${t('following.unfollow')} ${name}`}
                    className="px-2.5 py-1.5 rounded-lg border border-brand-gray-200 hover:border-brand-red hover:text-brand-red text-brand-gray-600 text-[11px] font-bold flex items-center gap-1 transition-colors disabled:opacity-50"
                  >
                    <X className="w-3 h-3" />
                    <span>{t('following.unfollow')}</span>
                  </button>
                </div>

                <div className="pt-2.5 border-t border-brand-gray-100 flex items-center justify-between text-xs">
                  <span className="text-brand-gray-500 font-medium">
                    {cat.productCount} {t('following.productsCount')}
                  </span>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                    className="inline-flex items-center gap-1 font-bold text-brand-red hover:underline"
                  >
                    <span>{t('following.exploreCategory')}</span>
                    <ArrowRight className="w-3 h-3 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
