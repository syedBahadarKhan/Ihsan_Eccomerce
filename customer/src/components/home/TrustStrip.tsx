import React, { useRef, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Truck, ShieldCheck, RefreshCw, Headphones } from 'lucide-react';
import gsap from 'gsap';

export function TrustStrip() {
  const { t } = useTranslation();
  const stripRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.trust-item', {
        opacity: 0,
        y: 15,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, stripRef);

    return () => ctx.revert();
  }, []);

  const benefits = [
    {
      icon: <Truck className="w-6 h-6 text-brand-red" />,
      title: t('trust.shippingTitle'),
      desc: t('trust.shippingDesc'),
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-red" />,
      title: t('trust.paymentsTitle'),
      desc: t('trust.paymentsDesc'),
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-brand-red" />,
      title: t('trust.returnsTitle'),
      desc: t('trust.returnsDesc'),
    },
    {
      icon: <Headphones className="w-6 h-6 text-brand-red" />,
      title: t('trust.supportTitle'),
      desc: t('trust.supportDesc'),
    },
  ];

  return (
    <section ref={stripRef} className="py-8 bg-brand-gray-50/70 border-y border-brand-gray-200 my-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, idx) => (
            <div key={idx} className="trust-item flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white border border-brand-gray-200 flex items-center justify-center flex-shrink-0 shadow-subtle">
                {b.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-black">{b.title}</h4>
                <p className="text-xs text-brand-gray-500 mt-0.5">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
