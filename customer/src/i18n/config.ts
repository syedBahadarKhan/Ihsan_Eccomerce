import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './en/common.json';
import arTranslations from './ar/common.json';

// Detect initial language or default to 'en' (matching reference screenshot) with instant switch to 'ar'
const savedLng = localStorage.getItem('i18nextLng') || 'en';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enTranslations },
    ar: { translation: arTranslations }
  },
  lng: savedLng,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false
  }
});

// Update html lang and dir on change
export const setAppLanguage = (lang: 'en' | 'ar') => {
  i18n.changeLanguage(lang);
  localStorage.setItem('i18nextLng', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
};

// Initial document setup
if (typeof document !== 'undefined') {
  document.documentElement.lang = savedLng;
  document.documentElement.dir = savedLng === 'ar' ? 'rtl' : 'ltr';
}

export default i18n;
