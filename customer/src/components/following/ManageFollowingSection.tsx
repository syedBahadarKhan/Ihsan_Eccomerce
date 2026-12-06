import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Plus, Check, Compass } from 'lucide-react';
import gsap from 'gsap';
import { CategoryWithFollowStatus } from '../../features/following/services/followingService';

interface ManageFollowingSectionProps {
  categories: CategoryWithFollowStatus[];
  onFollow: (categoryId: string) => void;
  onUnfollow: (categoryId: string) => void;
  pendingId: string | null;
}

export function ManageFollowingSection({
  categories,
  onFollow,
  onUnfollow,
  pendingId,
}: ManageFollowingSectionProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || categories.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.manage-follow-card',
        { opacity: 0, y: 14 },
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
  }, [categories.length]);

  return (
    <section ref={sectionRef} className="py-10 bg-brand-gray-50 border-t border-brand-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red uppercase tracking-wider mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>{t('following.pageTitle')}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
              {t('following.manageFollowingTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-brand-gray-500 mt-1">
              {t('following.manageFollowingSubtitle')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => {
            const name = (isRtl ? cat.name.ar : cat.name.en) || cat.name.en;
            const desc = cat.description
              ? (isRtl ? cat.description.ar : cat.description.en) || cat.description.en
              : '';
            const isPending = pendingId === cat.id;

            return (
              <div
                key={cat.id}
                className="manage-follow-card bg-white border border-brand-gray-200 rounded-2xl p-5 flex flex-col justify-between shadow-subtle hover:shadow-card transition-all duration-300"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <Link
                      to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                      className="w-14 h-14 rounded-2xl bg-brand-gray-50 border border-brand-gray-100 p-2 flex items-center justify-center flex-shrink-0 overflow-hidden"
                    >
                      <img
                        src={cat.image || '/cat_smart.jpg'}
                        alt={name}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </Link>
                    <div className="min-w-0">
                      <Link
                        to={`/shop?category=${encodeURIComponent(cat.slug)}`}
                        className="text-base font-extrabold text-brand-black hover:text-brand-red transition-colors block truncate"
                      >
                        {name}
                      </Link>
                      <span className="text-xs text-brand-gray-500 font-medium">
                        {cat.productCount} {t('following.productsCount')}
                      </span>
                    </div>
                  </div>

                  {desc && (
                    <p className="text-xs text-brand-gray-600 line-clamp-2 mb-4 leading-relaxed">
                      {desc}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => (cat.isFollowed ? onUnfollow(cat.id) : onFollow(cat.id))}
                  className={`w-full h-10 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all disabled:opacity-50 ${
                    cat.isFollowed
                      ? 'bg-brand-gray-100 hover:bg-red-50 text-brand-black hover:text-brand-red border border-brand-gray-200 hover:border-red-200'
                      : 'bg-brand-red hover:bg-brand-red-hover text-white shadow-sm'
                  }`}
                >
                  {cat.isFollowed ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t('following.following')}</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t('following.follow')}</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
