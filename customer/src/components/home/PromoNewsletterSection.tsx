import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Gift, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';

export function PromoNewsletterSection() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@') || !email.includes('.')) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 600);
  };

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left: Red Exclusive Deals Banner */}
          <div className="lg:col-span-5 bg-brand-red rounded-3xl p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden shadow-card">
            
            {/* Background Decorative Circles */}
            <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-white/10 pointer-events-none" />
            <div className="absolute -right-4 -top-4 w-28 h-28 rounded-full bg-white/10 pointer-events-none" />

            <div className="relative z-10 flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white text-brand-red flex items-center justify-center flex-shrink-0 shadow-md">
                <Gift className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  {t('promo.exclusiveTitle')}
                </h3>
                <p className="text-white/80 text-sm mt-2 font-medium leading-relaxed">
                  {t('promo.exclusiveSubtitle')}
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-8">
              <Link
                to="/shop?category=Sale"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand-red hover:bg-brand-gray-50 font-bold text-sm rounded-xl transition-all shadow-md hover:shadow-lg"
              >
                <span>{t('promo.shopDeals')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Right: Newsletter Subscription Panel */}
          <div className="lg:col-span-7 bg-brand-gray-50 border border-brand-gray-200 rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            
            <div className="max-w-md">
              <h3 className="text-xl sm:text-2xl font-extrabold text-brand-black tracking-tight">
                {t('promo.newsletterTitle')}
              </h3>
              <p className="text-sm text-brand-gray-600 mt-2">
                {t('promo.newsletterSubtitle')}
              </p>
            </div>

            {/* Newsletter Subscription Form */}
            <form onSubmit={handleSubscribe} className="mt-6 relative z-10">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder={t('promo.placeholder')}
                  className="w-full sm:flex-1 h-12 px-5 rounded-xl bg-white border border-brand-gray-300 text-sm text-brand-black placeholder:text-brand-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full sm:w-auto h-12 px-8 bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold rounded-xl transition-all shadow-sm hover:shadow-md disabled:opacity-70 flex-shrink-0"
                >
                  {status === 'loading' ? t('promo.subscribing') : t('promo.subscribe')}
                </button>
              </div>

              {/* Status alerts */}
              {status === 'success' && (
                <div className="flex items-center gap-2 text-emerald-600 text-xs font-semibold mt-3 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t('promo.subscribeSuccess')}</span>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 text-brand-red text-xs font-semibold mt-3 animate-in fade-in">
                  <AlertCircle className="w-4 h-4" />
                  <span>{t('promo.subscribeError')}</span>
                </div>
              )}
            </form>

            {/* Decorative Mail & Icon Illustration (From Screenshot) */}
            <div className="hidden sm:flex absolute right-6 bottom-4 items-center gap-3 opacity-90 pointer-events-none">
              <div className="w-20 h-20 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red">
                <span className="text-3xl">✉️</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
