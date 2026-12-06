import React from 'react';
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
import ProductRequestsPage from '../pages/ProductRequests';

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
        <Route path="/product-requests" element={<ProductRequestsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
