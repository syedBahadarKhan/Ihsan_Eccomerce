const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function write(relPath, content) {
  const fullPath = path.join(root, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
}

// 1. Configs and Environment
write('admin/.env.example', `# Admin Application Environment
VITE_API_URL=http://localhost:5000/api/v1
VITE_ADMIN_APP_NAME="Saudi Dropshipping Admin"
`);

write('admin/package.json', JSON.stringify({
  "name": "@saudi-ecommerce/admin",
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
    "lucide-react": "^0.368.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-hook-form": "^7.51.3",
    "react-router-dom": "^6.22.3",
    "recharts": "^2.12.5",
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

write('admin/tsconfig.json', JSON.stringify({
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

write('admin/vite.config.ts', `import { defineConfig } from 'vite';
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
    port: 3001
  }
});
`);

write('admin/index.html', `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Admin Dashboard - Saudi Dropshipping Platform</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`);

// 2. App root
write('admin/src/main.tsx', `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/App';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`);

write('admin/src/app/App.tsx', `import React from 'react';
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

write('admin/src/app/providers.tsx', `import React, { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2, // 2 mins cache for admin operational data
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

write('admin/src/app/router.tsx', `import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/Login';
import DashboardPage from '../pages/Dashboard';
import ProductsPage from '../pages/Products';
import CategoriesPage from '../pages/Categories';
import SuppliersPage from '../pages/Suppliers';
import OrdersPage from '../pages/Orders';
import CustomersPage from '../pages/Customers';
import PaymentsPage from '../pages/Payments';
import ShippingPage from '../pages/Shipping';
import CouponsPage from '../pages/Coupons';
import ReviewsPage from '../pages/Reviews';
import BannersPage from '../pages/Banners';
import AnalyticsPage from '../pages/Analytics';
import SettingsPage from '../pages/Settings';

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/suppliers" element={<SuppliersPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/shipping" element={<ShippingPage />} />
        <Route path="/coupons" element={<CouponsPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/banners" element={<BannersPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
`);

write('admin/src/app/config.ts', `export const adminConfig = {
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  appName: import.meta.env.VITE_ADMIN_APP_NAME || 'Saudi Dropshipping Admin',
  currency: 'SAR'
};
`);

write('admin/src/styles/globals.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: #f3f4f6;
  color: #111827;
}
`);

// 3. Admin Components
write('admin/src/components/ui/Button.tsx', `import React, { ButtonHTMLAttributes } from 'react';

export function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={'px-4 py-2 bg-slate-900 text-white rounded ' + className} {...props} />;
}
`);

write('admin/src/components/layout/AdminLayout.tsx', `import React, { ReactNode } from 'react';

export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-slate-900 text-white p-4">
        <h2 className="font-bold text-lg mb-6">Dropship Admin</h2>
        <nav className="flex flex-col gap-2">
          <a href="/dashboard" className="p-2 hover:bg-slate-800 rounded">Dashboard</a>
          <a href="/products" className="p-2 hover:bg-slate-800 rounded">Products</a>
          <a href="/suppliers" className="p-2 hover:bg-slate-800 rounded">Suppliers (Physical Shops)</a>
          <a href="/orders" className="p-2 hover:bg-slate-800 rounded">Orders & Fulfillment</a>
          <a href="/shipping" className="p-2 hover:bg-slate-800 rounded">Shipping (Riyadh/Dammam)</a>
          <a href="/settings" className="p-2 hover:bg-slate-800 rounded">Settings</a>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto p-6">
        {children}
      </main>
    </div>
  );
}
`);

write('admin/src/components/tables/DataTable.tsx', `import React from 'react';

export function DataTable() {
  return <div className="bg-white rounded shadow p-4 border">Data Table Placeholder</div>;
}
`);

write('admin/src/components/forms/FormField.tsx', `import React from 'react';

export function FormField({ label }: { label: string }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input className="mt-1 block w-full rounded border-gray-300 shadow-sm" />
    </div>
  );
}
`);

write('admin/src/components/charts/StatChart.tsx', `import React from 'react';

export function StatChart() {
  return <div className="h-64 bg-white p-4 rounded shadow border">Revenue & Orders Chart Placeholder</div>;
}
`);

write('admin/src/components/feedback/Modal.tsx', `import React, { ReactNode } from 'react';

export function Modal({ isOpen, children }: { isOpen: boolean; children: ReactNode }) {
  if (!isOpen) return null;
  return <div className="fixed inset-0 bg-black/50 flex items-center justify-center">{children}</div>;
}
`);

// 4. Admin Features
const adminFeatures = [
  'auth', 'dashboard', 'products', 'categories', 'suppliers', 'orders',
  'customers', 'payments', 'shipping', 'coupons', 'reviews', 'banners',
  'notifications', 'analytics', 'settings'
];

for (const feat of adminFeatures) {
  const cap = feat.charAt(0).toUpperCase() + feat.slice(1);
  write('admin/src/features/' + feat + '/types/index.ts', `export interface Admin` + cap + `State {}
`);
  write('admin/src/features/' + feat + '/schemas/index.ts', `import { z } from 'zod';
export const admin` + cap + `Schema = z.object({});
`);
  write('admin/src/features/' + feat + '/services/index.ts', `export const admin` + cap + `Service = {};
`);
  write('admin/src/features/' + feat + '/hooks/index.ts', `export const useAdmin` + cap + ` = () => ({});
`);
  write('admin/src/features/' + feat + '/components/index.ts', `export const Admin` + cap + `View = () => null;
`);
  write('admin/src/features/' + feat + '/index.ts', `export * from './types';
export * from './schemas';
export * from './services';
export * from './hooks';
export * from './components';
`);
}

// 5. Admin Pages
const adminPages = [
  'Login', 'Dashboard', 'Products', 'Categories', 'Suppliers', 'Orders',
  'Customers', 'Payments', 'Shipping', 'Coupons', 'Reviews', 'Banners',
  'Analytics', 'Settings'
];

for (const pg of adminPages) {
  if (pg === 'Login') {
    write('admin/src/pages/Login/index.tsx', `import React from 'react';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow max-w-md w-full">
        <h1 className="text-xl font-bold mb-4">Admin Authentication</h1>
      </div>
    </div>
  );
}
`);
  } else {
    write('admin/src/pages/' + pg + '/index.tsx', `import React from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';

export default function ` + pg + `Page() {
  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold mb-4">` + pg + ` Management</h1>
      <p className="text-gray-600">Enterprise control panel for ` + pg.toLowerCase() + `.</p>
    </AdminLayout>
  );
}
`);
  }
}

// 6. Admin Support Modules
write('admin/src/lib/axios.ts', `import axios from 'axios';
import { adminConfig } from '../app/config';

export const adminApiClient = axios.create({
  baseURL: adminConfig.apiUrl,
  headers: {
    'Content-Type': 'application/json'
  }
});
`);
write('admin/src/services/api.ts', `export * from '../lib/axios';
`);
write('admin/src/store/index.ts', `export {};
`);
write('admin/src/types/index.ts', `export * from '@saudi-ecommerce/shared';
`);
write('admin/src/utils/index.ts', `export const formatCurrency = (amt: number) => amt.toFixed(2) + ' SAR';
`);
write('admin/src/constants/index.ts', `export const ADMIN_PAGINATION_LIMIT = 20;
`);

console.log('Admin frontend architecture generated successfully!');
