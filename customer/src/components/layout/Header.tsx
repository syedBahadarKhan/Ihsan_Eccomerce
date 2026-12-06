import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Globe,
  MapPin,
  ChevronDown,
  Tag
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { setAppLanguage } from '../../i18n/config';
import { NavbarSearch } from '../search';

interface HeaderProps {
  activeCategory?: string;
  onSelectCategory?: (category: string) => void;
}

export function Header({ activeCategory = 'Gadgets', onSelectCategory }: HeaderProps) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState<'Riyadh' | 'Dammam'>('Riyadh');

  const cartCount = useCartStore((state) => state.getItemCount());
  const wishlistItems = useWishlistStore((state) => state.items);

  const categories = [
    { id: 'Gadgets', name: t('nav.gadgets'), icon: '⚡' },
    { id: 'Smart Home', name: t('nav.smartHome'), icon: '🏠' },
    { id: 'Audio', name: t('nav.audio'), icon: '🎧' },
    { id: 'Wearables', name: t('nav.wearables'), icon: '⌚' },
    { id: 'Accessories', name: t('nav.accessories'), icon: '🔌' },
    { id: 'Sale', name: t('nav.sale'), icon: '🏷️' },
  ];

  const currentLang = i18n.language.startsWith('ar') ? 'ar' : 'en';

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-brand-gray-200">
      {/* 1. Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 md:gap-8">
          
          {/* Logo & Slogan */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-brand-red flex items-center justify-center text-white font-black text-xl shadow-sm transition-transform group-hover:scale-105">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tight text-brand-black leading-none">
                Tech<span className="text-brand-red">Verse</span>
              </span>
              <span className="text-[10px] tracking-wider text-brand-gray-500 font-medium uppercase mt-0.5">
                Discover. Shop. Upgrade.
              </span>
            </div>
          </Link>

          {/* Search Bar */}
          <NavbarSearch variant="desktop" />

          {/* Right Navigation & Utility Actions */}
          <div className="flex items-center gap-5 sm:gap-6">
            
            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-brand-gray-700">
              <Link
                to="/"
                className={location.pathname === '/' ? 'text-brand-red transition-colors' : 'hover:text-brand-red transition-colors'}
              >
                {t('nav.home')}
              </Link>
              <Link
                to="/today"
                className={location.pathname === '/today' ? 'text-brand-red transition-colors' : 'hover:text-brand-red transition-colors'}
              >
                {t('nav.today')}
              </Link>
              <Link
                to="/deals"
                className={`inline-flex items-center gap-1.5 ${
                  location.pathname === '/deals' ? 'text-brand-red transition-colors' : 'hover:text-brand-red transition-colors'
                }`}
              >
                <Tag className="w-3.5 h-3.5 text-brand-red" />
                <span>{t('nav.deals')}</span>
              </Link>
              <Link
                to="/shop"
                className={location.pathname === '/shop' ? 'text-brand-red transition-colors' : 'hover:text-brand-red transition-colors'}
              >
                {t('nav.shop')}
              </Link>
            </nav>

            {/* City Selector (Riyadh / Dammam) */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold bg-brand-gray-100 px-3 py-1.5 rounded-full text-brand-gray-700 border border-brand-gray-200">
              <MapPin className="w-3.5 h-3.5 text-brand-red" />
              <button
                type="button"
                onClick={() => setSelectedCity(selectedCity === 'Riyadh' ? 'Dammam' : 'Riyadh')}
                className="hover:text-brand-black flex items-center gap-1"
                title="Delivery City"
              >
                <span>{selectedCity === 'Riyadh' ? t('nav.riyadh') : t('nav.dammam')}</span>
                <ChevronDown className="w-3 h-3 text-brand-gray-400" />
              </button>
            </div>

            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => setAppLanguage(currentLang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md border border-brand-gray-200 hover:border-brand-red text-brand-black transition-colors"
              title="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-brand-red" />
              <span>{currentLang === 'en' ? 'العربية' : 'EN'}</span>
            </button>

            {/* Account Link */}
            <Link
              to="/account"
              aria-label={t('nav.account')}
              className="text-brand-black hover:text-brand-red transition-colors p-1"
            >
              <User className="w-5 h-5" />
            </Link>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              aria-label={t('nav.wishlist')}
              className="relative text-brand-black hover:text-brand-red transition-colors p-1"
            >
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 rtl:-right-auto rtl:-left-1 w-4 h-4 bg-brand-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link
              to="/cart"
              aria-label={t('nav.cart')}
              className="relative text-brand-black hover:text-brand-red transition-colors p-1"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 rtl:-right-auto rtl:-left-1 w-4 h-4 bg-brand-red text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-brand-black p-1 hover:text-brand-red"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <NavbarSearch variant="mobile" />
      </div>

      {/* 2. Secondary Category Navigation Bar */}
      <div className="border-t border-brand-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-8 overflow-x-auto no-scrollbar py-3 text-sm font-semibold text-brand-gray-600">
            {categories.map((cat) => {
              const isActive = activeCategory.toLowerCase() === cat.id.toLowerCase();
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory ? onSelectCategory(cat.id) : navigate(`/shop?category=${cat.id}`)}
                  className={`flex items-center gap-2 whitespace-nowrap pb-1 border-b-2 transition-all ${
                    isActive
                      ? 'border-brand-red text-brand-red font-bold'
                      : 'border-transparent hover:text-brand-black hover:border-brand-gray-300'
                  }`}
                >
                  <span className="text-sm">{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-32 z-40 bg-white border-t border-brand-gray-200 px-6 py-6 flex flex-col gap-4 animate-in fade-in duration-200 shadow-xl overflow-y-auto">
          <div className="flex flex-col gap-3 font-semibold text-base text-brand-black">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-brand-gray-100">
              {t('nav.home')}
            </Link>
            <Link to="/today" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-brand-gray-100">
              {t('nav.today')}
            </Link>
            <Link to="/deals" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-brand-gray-100 flex items-center gap-2">
              <Tag className="w-4 h-4 text-brand-red" />
              <span>{t('nav.deals')}</span>
            </Link>
            <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-brand-gray-100">
              {t('nav.shop')}
            </Link>
            <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-brand-gray-100 flex justify-between">
              <span>{t('nav.cart')}</span>
              <span className="text-xs font-bold bg-brand-red text-white px-2 py-0.5 rounded-full">{cartCount}</span>
            </Link>
            <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-brand-gray-100 flex justify-between">
              <span>{t('nav.wishlist')}</span>
              <span className="text-xs font-bold bg-brand-gray-200 text-brand-black px-2 py-0.5 rounded-full">{wishlistItems.length}</span>
            </Link>
            <Link to="/account" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-brand-gray-100">
              {t('nav.account')}
            </Link>
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm text-brand-gray-600">
              <span>Delivery Hub:</span>
              <span className="font-bold text-brand-black">{selectedCity === 'Riyadh' ? t('nav.riyadh') : t('nav.dammam')}</span>
            </div>
            <button
              onClick={() => {
                setAppLanguage(currentLang === 'en' ? 'ar' : 'en');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl border border-brand-gray-300 font-bold text-sm flex items-center justify-center gap-2"
            >
              <Globe className="w-4 h-4 text-brand-red" />
              <span>{currentLang === 'en' ? 'تغيير إلى اللغة العربية' : 'Switch to English'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
