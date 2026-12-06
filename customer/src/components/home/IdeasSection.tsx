import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import gsap from 'gsap';

export function IdeasSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.idea-card',
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const ideas = [
    {
      id: 'tech-setup',
      title: t('ideas.techSetup'),
      count: '128',
      image: '/idea_setup.jpg',
      link: '/shop?tag=DeskSetup',
    },
    {
      id: 'travel-tech',
      title: t('ideas.travelTech'),
      count: '96',
      image: '/idea_travel.jpg',
      link: '/shop?tag=TravelTech',
    },
    {
      id: 'smart-home',
      title: t('ideas.smartHome'),
      count: '74',
      image: '/idea_smart.jpg',
      link: '/shop?tag=SmartHome',
    },
    {
      id: 'gaming-gear',
      title: t('ideas.gamingGear'),
      count: '155',
      image: '/idea_gaming.jpg',
      link: '/shop?tag=Gaming',
    },
    {
      id: 'minimal-desk',
      title: t('ideas.minimalDesk'),
      count: '87',
      image: '/idea_minimal_desk.jpg',
      link: '/shop?tag=MinimalDesk',
    },
  ];

  return (
    <section ref={sectionRef} className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
            {t('ideas.title')}
          </h2>
          <Link
            to="/shop"
            className="text-xs sm:text-sm font-bold text-brand-red hover:underline transition-all"
          >
            {t('ideas.seeMore')}
          </Link>
        </div>

        {/* 5 Idea Cards Row with clear imagery and readable typography */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {ideas.map((item) => (
            <Link
              key={item.id}
              to={item.link}
              className="idea-card group relative aspect-[4/5] rounded-2xl overflow-hidden block shadow-subtle hover:shadow-card transition-all duration-300 hover:-translate-y-1 bg-brand-gray-100"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Refined gradient overlay: only on bottom to protect text while keeping image clear */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Card Text & Action Pill */}
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2 drop-shadow-sm">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-brand-gray-300 font-medium mt-0.5">
                    {item.count} {t('ideas.ideasCount')}
                  </p>
                </div>

                {/* White Circular Action Button */}
                <div className="w-6 h-6 rounded-full bg-white text-brand-black flex items-center justify-center flex-shrink-0 group-hover:bg-brand-red group-hover:text-white transition-colors duration-200 shadow-sm">
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
