import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '../pages/Home';
import TodayPage from '../pages/Today';
import DealsPage from '../pages/Deals';
import SearchPage from '../pages/Search';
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
        <Route path="/today" element={<TodayPage />} />
        <Route path="/deals" element={<DealsPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/products/:productId" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order/success" element={<OrderSuccessPage />} />
        <Route path="/track" element={<TrackOrderPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
