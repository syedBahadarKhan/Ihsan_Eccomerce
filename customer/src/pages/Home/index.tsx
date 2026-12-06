import React, { useState } from 'react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { HeroSection } from '../../components/home/HeroSection';
import { CategoryFeatures } from '../../components/home/CategoryFeatures';
import { TrendingProducts } from '../../components/home/TrendingProducts';
import { TrustStrip } from '../../components/home/TrustStrip';
import { IdeasSection } from '../../components/home/IdeasSection';
import { PromoNewsletterSection } from '../../components/home/PromoNewsletterSection';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('Gadgets');

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. Main Header & Secondary Category Bar */}
      <Header
        activeCategory={activeCategory}
        onSelectCategory={(category) => setActiveCategory(category)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 2. Hero Section with GSAP Entrances & Red Fluid Arc */}
        <HeroSection />

        {/* 3. Category Feature Cards */}
        <CategoryFeatures />

        {/* 4. Trending Products Grid */}
        <TrendingProducts />

        {/* 5. Store Benefits Trust Strip */}
        <TrustStrip />

        {/* 6. Editorial Inspiration Section ("Ideas for Your Next Upgrade") */}
        <IdeasSection />

        {/* 7. Promotional Deal Banner & Newsletter Subscription Split */}
        <PromoNewsletterSection />
      </main>

      {/* 8. Trust Badges Strip & Footer */}
      <Footer />
    </div>
  );
}
