const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function write(relPath, content) {
  const fullPath = path.join(root, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
}

// 1. Configs and Environment
write('customer/.env.example', `# Customer Application Environment
VITE_API_URL=http://localhost:5000/api/v1
VITE_APP_NAME="Saudi Dropshipping Store"
VITE_DEFAULT_LOCALE=ar
VITE_ENABLE_ANALYTICS=false
`);

write('customer/package.json', JSON.stringify({
  "name": "@saudi-ecommerce/customer",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "@saudi-ecommerce/shared": "*",
    "@tanstack/react-query": "^5.29.2",
    "axios": "^1.6.8",
    "clsx": "^2.1.0",
    "i18next": "^23.11.2",
    "lucide-react": "^0.368.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-hook-form": "^7.51.3",
    "react-i18next": "^14.1.0",
    "react-router-dom": "^6.22.3",
    "tailwind-merge": "^2.2.2",
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "@hookform/resolvers": "^3.3.4",
    "@types/react": "^18.2.79",
    "@types/react-dom": "^18.2.25",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.3",
    "typescript": "^5.3.3",
    "vite": "^5.2.8"
  }
}, null, 2));

write('customer/tsconfig.json', JSON.stringify({
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"]
}, null, 2));

write('customer/vite.config.ts', `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  server: {
    port: 3000
  }
});
`);

write('customer/index.html', `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Saudi E-Commerce Store</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`);

// 2. App root
write('customer/src/main.tsx', `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/App';
import './styles/globals.css';
import './styles/rtl.css';
import './i18n/config';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`);

write('customer/src/app/App.tsx', `import React from 'react';
import { Providers } from './providers';
import { Router } from './router';

export default function App() {
  return (
    <Providers>
      <Router />
    </Providers>
  );
}
`);

write('customer/src/app/providers.tsx', `import React, { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 mins cache
      retry: 1
    }
  }
});

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
`);

write('customer/src/app/router.tsx', `import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '../pages/Home';
import ShopPage from '../pages/Shop';
import ProductPage from '../pages/Product';
import CartPage from '../pages/Cart';
import CheckoutPage from '../pages/Checkout';
import OrderSuccessPage from '../pages/OrderSuccess';
import TrackOrderPage from '../pages/TrackOrder';
import NotFoundPage from '../pages/NotFound';

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order/success" element={<OrderSuccessPage />} />
        <Route path="/track" element={<TrackOrderPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
`);

write('customer/src/app/config.ts', `export const appConfig = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  appName: import.meta.env.VITE_APP_NAME || 'Saudi Dropshipping Store',
  defaultLocale: import.meta.env.VITE_DEFAULT_LOCALE || 'ar',
  currency: 'SAR',
  supportedCities: ['Riyadh', 'Dammam'] // Default initial presentation
};
`);

// 3. i18n and RTL Styles
write('customer/src/i18n/config.ts', `import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './en/common.json';
import arTranslations from './ar/common.json';

i18n.use(initReactI18next).init({
  resources: {
    ar: { translation: arTranslations },
    en: { translation: enTranslations }
  },
  lng: 'ar',
  fallbackLng: 'ar',
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
`);

write('customer/src/i18n/ar/common.json', JSON.stringify({
  "common": {
    "addToCart": "أضف إلى السلة",
    "checkout": "إتمام الطلب",
    "loading": "جاري التحميل...",
    "sar": "ر.س",
    "riyadh": "الرياض",
    "dammam": "الدمام"
  },
  "product": {
    "price": "السعر",
    "description": "الوصف",
    "inStock": "متوفر",
    "outOfStock": "نفد من المخزون"
  },
  "order": {
    "status": "حالة الطلب",
    "track": "تتبع شحنتك"
  }
}, null, 2));

write('customer/src/i18n/en/common.json', JSON.stringify({
  "common": {
    "addToCart": "Add to Cart",
    "checkout": "Checkout",
    "loading": "Loading...",
    "sar": "SAR",
    "riyadh": "Riyadh",
    "dammam": "Dammam"
  },
  "product": {
    "price": "Price",
    "description": "Description",
    "inStock": "In Stock",
    "outOfStock": "Out of Stock"
  },
  "order": {
    "status": "Order Status",
    "track": "Track Order"
  }
}, null, 2));

write('customer/src/styles/globals.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --color-primary: #047857;
  --color-primary-dark: #065f46;
  --color-accent: #f59e0b;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background-color: #f9fafb;
  color: #111827;
}
`);

write('customer/src/styles/rtl.css', `[dir="rtl"] {
  text-align: right;
}

[dir="ltr"] {
  text-align: left;
}
`);

// 4. Customer Components
write('customer/src/components/ui/Button.tsx', `import React, { ButtonHTMLAttributes } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
}

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return <button className={'btn btn-' + variant + ' ' + className} {...props} />;
}
`);

write('customer/src/components/layout/Header.tsx', `import React from 'react';

export function Header() {
  return (
    <header className="w-full border-b bg-white py-4 px-6 flex justify-between items-center">
      <div className="font-bold text-xl">Saudi Dropshipping Store</div>
      <nav className="flex gap-4">
        <a href="/">Home</a>
        <a href="/shop">Shop</a>
        <a href="/cart">Cart</a>
      </nav>
    </header>
  );
}
`);

write('customer/src/components/layout/Footer.tsx', `import React from 'react';

export function Footer() {
  return (
    <footer className="w-full border-t bg-gray-50 py-8 px-6 text-center text-sm text-gray-500">
      <p>© 2026 Saudi E-Commerce Store. Serving Riyadh & Dammam.</p>
    </footer>
  );
}
`);

write('customer/src/components/common/SEO.tsx', `import React from 'react';

export function SEO({ title, description }: { title: string; description?: string }) {
  return null;
}
`);

write('customer/src/components/feedback/Spinner.tsx', `import React from 'react';

export function Spinner() {
  return <div className="animate-spin h-6 w-6 border-2 border-primary rounded-full border-t-transparent" />;
}
`);

// 5. Customer Features Self-Contained Pattern
const customerFeatures = [
  'auth', 'products', 'categories', 'cart', 'wishlist',
  'checkout', 'orders', 'tracking', 'reviews', 'customer'
];

for (const feat of customerFeatures) {
  const cap = feat.charAt(0).toUpperCase() + feat.slice(1);
  write('customer/src/features/' + feat + '/types/index.ts', `export interface ` + cap + `State {}
`);
  write('customer/src/features/' + feat + '/schemas/index.ts', `import { z } from 'zod';
export const ` + feat + `Schema = z.object({});
`);
  write('customer/src/features/' + feat + '/services/index.ts', `export const ` + feat + `Service = {};
`);
  write('customer/src/features/' + feat + '/hooks/index.ts', `export const use` + cap + ` = () => ({});
`);
  write('customer/src/features/' + feat + '/components/index.ts', `export const ` + cap + `Widget = () => null;
`);
  write('customer/src/features/' + feat + '/index.ts', `export * from './types';
export * from './schemas';
export * from './services';
export * from './hooks';
export * from './components';
`);
}

// 6. Customer Pages
const customerPages = [
  'Home', 'Shop', 'Product', 'Category', 'Cart', 'Checkout',
  'OrderSuccess', 'TrackOrder', 'Login', 'Register', 'Account',
  'Orders', 'Wishlist', 'About', 'Contact', 'Privacy', 'Terms', 'NotFound'
];

for (const pg of customerPages) {
  write('customer/src/pages/' + pg + '/index.tsx', `import React from 'react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';

export default function ` + pg + `Page() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">` + pg + ` Page</h1>
      </main>
      <Footer />
    </div>
  );
}
`);
}

// 7. Customer Support modules
write('customer/src/lib/axios.ts', `import axios from 'axios';
import { appConfig } from '../app/config';

export const apiClient = axios.create({
  baseURL: appConfig.apiUrl,
  headers: {
    'Content-Type': 'application/json'
  }
});
`);

write('customer/src/services/api.ts', `export * from '../lib/axios';
`);
write('customer/src/store/index.ts', `// Global state store placeholder
export {};
`);
write('customer/src/types/index.ts', `export * from '@saudi-ecommerce/shared';
`);
write('customer/src/utils/index.ts', `export const formatSAR = (amount: number) => amount.toFixed(2) + ' SAR';
`);
write('customer/src/constants/index.ts', `export const CITIES = ['Riyadh', 'Dammam'] as const;
`);
write('customer/src/hooks/useLocale.ts', `import { useTranslation } from 'react-i18next';
export const useLocale = () => {
  const { i18n } = useTranslation();
  return {
    locale: i18n.language,
    isRTL: i18n.dir() === 'rtl',
    changeLocale: (lng: string) => i18n.changeLanguage(lng)
  };
};
`);

console.log('Customer frontend architecture written successfully!');
