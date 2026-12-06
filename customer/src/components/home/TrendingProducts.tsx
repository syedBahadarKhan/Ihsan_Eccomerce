import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ProductCard, ProductItem } from '../product/ProductCard';
import { productService } from '../../features/products/services/productService';
import gsap from 'gsap';

export function TrendingProducts() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language.startsWith('ar');
  const sectionRef = useRef<HTMLDivElement>(null);

  // Fetch real products from the backend (or fallback to bundle if offline)
  const { data: remoteProducts, isLoading } = useQuery({
    queryKey: ['trending-products'],
    queryFn: () => productService.getAllProducts(),
    staleTime: 1000 * 60 * 5,
  });

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.trending-card-item',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [remoteProducts]);

  // Fallback product items if initial load
  const fallbackList: ProductItem[] = [
    {
      id: 'prod-1',
      name: 'Smart Watch Series 9',
      price: 299.99,
      image: '/cat_wearables.jpg',
      reviewsCount: '2.1k',
      category: 'Wearables',
    },
    {
      id: 'prod-2',
      name: 'Wireless Earbuds Pro',
      price: 129.99,
      image: '/prod_earbuds.jpg',
      reviewsCount: '1.6k',
      category: 'Audio',
    },
    {
      id: 'prod-3',
      name: 'Portable Bluetooth Speaker',
      price: 59.99,
      image: '/prod_speaker.jpg',
      reviewsCount: '1.2k',
      category: 'Audio',
    },
    {
      id: 'prod-4',
      name: '3-in-1 Wireless Charger',
      price: 49.99,
      image: '/prod_charger.jpg',
      reviewsCount: '980',
      category: 'Accessories',
    },
    {
      id: 'prod-5',
      name: '4K Camera Drone Pro',
      price: 499.99,
      image: '/prod_drone.jpg',
      reviewsCount: '1.8k',
      category: 'Gadgets',
      badge: 'Sale',
    },
    {
      id: 'prod-6',
      name: 'Smartphone Gimbal Stabilizer',
      price: 89.99,
      image: '/prod_gimbal.jpg',
      reviewsCount: '760',
      category: 'Accessories',
    },
  ];

  const displayList: ProductItem[] =
    remoteProducts && remoteProducts.length > 0
      ? remoteProducts.map((p) => ({
          id: p.id,
          name: p.title[isRtl ? 'ar' : 'en'] || p.title.en,
          price: p.price,
          image: p.image,
          reviewsCount: p.reviewsCount,
          rating: p.rating,
          category: p.category,
          badge: p.badge,
        }))
      : fallbackList;

  return (
    <section ref={sectionRef} className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
            {t('trending.title')}
          </h2>
          <Link
            to="/shop"
            className="text-xs sm:text-sm font-bold text-brand-red hover:underline transition-all"
          >
            {t('trending.viewAll')}
          </Link>
        </div>

        {/* 6-column Grid dynamically bound to backend */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {displayList.slice(0, 6).map((item) => (
            <div key={item.id} className="trending-card-item flex">
              <ProductCard product={item} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
