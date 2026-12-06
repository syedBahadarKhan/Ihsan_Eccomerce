import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import gsap from 'gsap';

export function HeroSection() {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-tagline', { opacity: 0, y: -15, duration: 0.6 })
        .from('.hero-title', { opacity: 0, y: 25, duration: 0.8 }, '-=0.4')
        .from('.hero-subtitle', { opacity: 0, y: 20, duration: 0.6 }, '-=0.5')
        .from('.hero-ctas', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
        .from('.hero-trust-badges', { opacity: 0, duration: 0.6 }, '-=0.3')
        .from('.hero-bg-shape', { opacity: 0, scale: 0.85, transformOrigin: 'center right', duration: 1 }, '-=1')
        .from('.hero-product-img', { opacity: 0, x: 40, duration: 1 }, '-=0.8')
        .from('.hero-badge-float', { opacity: 0, scale: 0.5, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.4');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-white py-8 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 z-10 flex flex-col items-start">
            <span className="hero-tagline text-xs font-bold text-brand-red tracking-wider uppercase mb-3">
              {t('hero.tagline')}
            </span>
            <h1 className="hero-title text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-black tracking-tight leading-[1.1] mb-5">
              {t('hero.titlePrefix')}{' '}
              <span className="text-brand-red block sm:inline">{t('hero.titleHighlight')}</span>
            </h1>
            <p className="hero-subtitle text-base sm:text-lg text-brand-gray-600 font-normal leading-relaxed mb-8 max-w-xl">
              {t('hero.subtitle')}
            </p>
            <div className="hero-ctas flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
              <Link to="/shop" className="w-full sm:w-auto px-7 py-3.5 bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                <span>{t('hero.shopNow')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
              <Link to="/shop" className="w-full sm:w-auto px-7 py-3.5 bg-white border border-brand-gray-300 hover:border-brand-black text-brand-black text-sm font-bold rounded-xl flex items-center justify-center transition-all hover:bg-brand-gray-50">
                <span>{t('hero.browseCollection')}</span>
              </Link>
            </div>
            <div className="hero-trust-badges flex items-center gap-6 text-xs font-semibold text-brand-gray-600 border-t border-brand-gray-100 pt-5 w-full">
              <div className="flex items-center gap-2">
                <span className="text-sm">ðŸ‡¸ðŸ‡¦</span>
                <span className="text-brand-black font-bold">Riyadh &amp; Dammam</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-brand-red" />
                <span>{t('hero.fastShipping')}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-red" />
                <span>Original Tech</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[360px] sm:min-h-[460px] lg:min-h-[520px]">
            <div className="hero-bg-shape absolute right-0 top-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] lg:w-[500px] lg:h-[500px] rounded-full bg-brand-red -z-0 opacity-95 translate-x-12 lg:translate-x-16" />
            <div className="hero-badge-float absolute top-4 right-8 lg:right-12 z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white text-brand-black shadow-card flex flex-col items-center justify-center p-2 text-center border border-brand-gray-100">
              <span className="text-[10px] sm:text-xs font-bold leading-tight">New<br />Arrivals</span>
              <span className="w-4 h-0.5 bg-brand-red mt-1 rounded-full"></span>
            </div>
            <div className="hero-product-img relative z-10 w-full flex items-center justify-center p-4">
              <img src="/hero_gadgets.jpg" alt="Latest Tech Gadgets - Premium Headphones, Watch, Smartphone, Earbuds" className="w-full max-w-[540px] object-contain drop-shadow-2xl transition-transform hover:scale-[1.02] duration-500" loading="eager" />
            </div>
            <div className="absolute bottom-2 right-12 z-20 flex items-center gap-2">
              <button aria-label="Slide 1" className="w-2.5 h-2.5 rounded-full bg-brand-red"></button>
              <button aria-label="Slide 2" className="w-2 h-2 rounded-full bg-brand-gray-300 hover:bg-brand-gray-400"></button>
              <button aria-label="Slide 3" className="w-2 h-2 rounded-full bg-brand-gray-300 hover:bg-brand-gray-400"></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
