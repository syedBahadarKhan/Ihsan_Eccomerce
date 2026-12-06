import { useTranslation } from 'react-i18next';
export const useLocale = () => {
  const { i18n } = useTranslation();
  return {
    locale: i18n.language,
    isRTL: i18n.dir() === 'rtl',
    changeLocale: (lng: string) => i18n.changeLanguage(lng)
  };
};
