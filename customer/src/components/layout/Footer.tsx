import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle,
  Award,
  Zap,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Send
} from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-white border-t border-brand-gray-200 mt-20">
      {/* 1. Trust Badges Strip (Inspired by Reference Bottom Bar) */}
      <div className="border-b border-brand-gray-200 py-8 bg-brand-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-red-light flex items-center justify-center text-brand-red flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-black">{t('badges.authentic')}</h4>
                <p className="text-xs text-brand-gray-500">{t('badges.authenticDesc')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-red-light flex items-center justify-center text-brand-red flex-shrink-0">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-black">{t('badges.trusted')}</h4>
                <p className="text-xs text-brand-gray-500">{t('badges.trustedDesc')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-red-light flex items-center justify-center text-brand-red flex-shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-black">{t('badges.topRated')}</h4>
                <p className="text-xs text-brand-gray-500">{t('badges.topRatedDesc')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-red-light flex items-center justify-center text-brand-red flex-shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-black">{t('badges.priceMatch')}</h4>
                <p className="text-xs text-brand-gray-500">{t('badges.priceMatchDesc')}</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-red flex items-center justify-center text-white font-black text-lg">
                T
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-brand-black">
                Tech<span className="text-brand-red">Verse</span>
              </span>
            </Link>
            <p className="text-sm text-brand-gray-600 mb-6 max-w-sm leading-relaxed">
              {t('footer.brandDescription')}
            </p>
            <div className="text-xs text-brand-gray-500 flex flex-col gap-1">
              <span className="font-semibold text-brand-black">{t('footer.riyadhDammam')}</span>
              <span>Riyadh & Dammam Direct Fulfillment Centers</span>
            </div>
          </div>

          {/* Catalog Links */}
          <div>
            <h5 className="text-sm font-bold text-brand-black mb-4 uppercase tracking-wider">
              {t('nav.shop')}
            </h5>
            <ul className="space-y-2.5 text-sm text-brand-gray-600">
              <li><Link to="/shop?category=Audio" className="hover:text-brand-red transition-colors">{t('nav.audio')}</Link></li>
              <li><Link to="/shop?category=SmartHome" className="hover:text-brand-red transition-colors">{t('nav.smartHome')}</Link></li>
              <li><Link to="/shop?category=Wearables" className="hover:text-brand-red transition-colors">{t('nav.wearables')}</Link></li>
              <li><Link to="/shop?category=Accessories" className="hover:text-brand-red transition-colors">{t('nav.accessories')}</Link></li>
              <li><Link to="/shop?category=Sale" className="hover:text-brand-red transition-colors">{t('nav.sale')}</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h5 className="text-sm font-bold text-brand-black mb-4 uppercase tracking-wider">
              Support
            </h5>
            <ul className="space-y-2.5 text-sm text-brand-gray-600">
              <li><Link to="/track" className="hover:text-brand-red transition-colors">Track Your Order</Link></li>
              <li><Link to="/terms" className="hover:text-brand-red transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/privacy" className="hover:text-brand-red transition-colors">Privacy Policy</Link></li>
              <li><Link to="/contact" className="hover:text-brand-red transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h5 className="text-sm font-bold text-brand-black mb-4 uppercase tracking-wider">
              {t('footer.followUs')}
            </h5>
            <div className="flex items-center gap-3 text-brand-gray-600">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-full bg-brand-gray-100 hover:bg-brand-red hover:text-white flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full bg-brand-gray-100 hover:bg-brand-red hover:text-white flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-9 h-9 rounded-full bg-brand-gray-100 hover:bg-brand-red hover:text-white flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Youtube" className="w-9 h-9 rounded-full bg-brand-gray-100 hover:bg-brand-red hover:text-white flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Rights */}
        <div className="border-t border-brand-gray-200 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-gray-500">
          <p>© {new Date().getFullYear()} {t('footer.rights')}</p>
          <div className="flex items-center gap-4">
            <span>Cash on Delivery & Secure Online Card Payments</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
