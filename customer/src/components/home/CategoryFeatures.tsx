import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag } from 'lucide-react';
import gsap from 'gsap';

export function CategoryFeatures() {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.category-card',
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const categories = [
    {
      id: 'Audio',
      title: t('categories.audioTitle'),
      desc: t('categories.audioDesc'),
      image: '/cat_audio.jpg',
      link: '/shop?category=Audio',
    },
    {
      id: 'Smart Devices',
      title: t('categories.smartDevicesTitle'),
      desc: t('categories.smartDevicesDesc'),
      image: '/cat_smart.jpg',
      link: '/shop?category=SmartDevices',
    },
    {
      id: 'Wearables',
      title: t('categories.wearablesTitle'),
      desc: t('categories.wearablesDesc'),
      image: '/cat_wearables.jpg',
      link: '/shop?category=Wearables',
    },
    {
      id: 'Accessories',
      title: t('categories.accessoriesTitle'),
      desc: t('categories.accessoriesDesc'),
      image: '/cat_accessories.jpg',
      link: '/shop?category=Accessories',
    },
    {
      id: 'Deals',
      title: t('categories.dealsTitle'),
      desc: t('categories.dealsDesc'),
      isDeal: true,
      link: '/shop?category=Sale',
    },
  ];

  return (
    <section ref={containerRef} className="py-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={cat.link}
              className="category-card group bg-white border border-brand-gray-200 hover:border-brand-gray-300 rounded-2xl p-4 flex items-center justify-between shadow-subtle hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image or Icon */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-brand-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
                  {cat.isDeal ? (
                    <div className="w-full h-full bg-brand-red text-white flex items-center justify-center shadow-inner">
                      <Tag className="w-6 h-6 text-white" />
                    </div>
                  ) : (
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-10 h-10 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  )}
                </div>

                {/* Details */}
                <div>
                  <h3 className="text-sm font-bold text-brand-black leading-snug">
                    {cat.title}
                  </h3>
                  <p className="text-[11px] text-brand-gray-500 font-medium">
                    {cat.desc}
                  </p>
                </div>
              </div>

              {/* Red Circular Arrow Action Button - Always solid vibrant red */}
              <div className="w-6 h-6 rounded-full bg-brand-red text-white flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-red-hover shadow-sm">
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
