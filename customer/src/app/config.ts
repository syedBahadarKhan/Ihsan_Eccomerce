export const appConfig = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  appName: import.meta.env.VITE_APP_NAME || 'Saudi Dropshipping Store',
  defaultLocale: import.meta.env.VITE_DEFAULT_LOCALE || 'ar',
  currency: 'SAR',
  supportedCities: ['Riyadh', 'Dammam'] // Default initial presentation
};
