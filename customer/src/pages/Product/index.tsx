import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart, ShoppingBag, Star, ChevronRight, ChevronLeft, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { useProductDetail, useRelatedProducts } from '../../features/products/hooks';
import {
  ProductImageGallery,
  VariantSelector,
  QuantitySelector,
  TrustAndDeliveryInfo,
  ProductDetailsSection,
  RelatedProducts,
  ProductSkeleton,
  ProductErrorView,
} from '../../features/products/components';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';

gsap.registerPlugin(ScrollTrigger);

export default function ProductPage() {
  const { productId, slug } = useParams<{ productId?: string; slug?: string }>();
  const idOrSlug = productId || slug;

  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isRtl = i18n.language.startsWith('ar');

  // TanStack Query hooks for real backend product fetching & related items
  const {
    data: product,
    isLoading,
    isError,
    refetch,
  } = useProductDetail(idOrSlug);

  const { data: relatedProducts } = useRelatedProducts(idOrSlug);

  // Zustand Store hooks
  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  // Local interaction states
  const [quantity, setQuantity] = useState(1);
  const [selectedAttributes, setSelectedAttributes] = useState<Record<string, string>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [showAddedFeedback, setShowAddedFeedback] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const pageContainerRef = useRef<HTMLDivElement>(null);

  // Initialize default attributes when product data loads
  useEffect(() => {
    if (product?.variants?.options) {
      const initialAttrs: Record<string, string> = {};
      product.variants.options.forEach((opt) => {
        if (opt.values.length > 0) {
          // Pick the first available value by default
          initialAttrs[opt.name] = opt.values[0];
        }
      });
      setSelectedAttributes(initialAttrs);
    }
    // Reset quantity and feedback
    setQuantity(1);
    setValidationError(null);
    setShowAddedFeedback(false);
  }, [product]);

  // Dynamic SEO Page Title & Meta tags
  useEffect(() => {
    if (product) {
      const title = product.title[isRtl ? 'ar' : 'en'] || product.title.en;
      document.title = `${title} | TechVerse Saudi Arabia`;

      const metaDesc = document.querySelector('meta[name="description"]');
      const descText = product.description[isRtl ? 'ar' : 'en'] || product.description.en;
      if (metaDesc) {
        metaDesc.setAttribute('content', descText);
      }
    }
    return () => {
      document.title = 'TechVerse | Saudi Arabia Dropshipping Store';
    };
  }, [product, isRtl]);

  // GSAP subtle page entrance and scroll animations
  useLayoutEffect(() => {
    if (!product || isLoading) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Gallery entrance from left
      gsap.fromTo(
        '.gsap-gallery-col',
        { opacity: 0, x: isRtl ? 25 : -25 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );

      // 2. Info entrance from right
      gsap.fromTo(
        '.gsap-info-col',
        { opacity: 0, x: isRtl ? -25 : 25 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: 0.1,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );

      // 3. Staggered reveal for title, price, badges
      gsap.fromTo(
        '.gsap-reveal-item',
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          delay: 0.15,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
        }
      );

      // 4. Scroll reveal for Product Details Section
      gsap.fromTo(
        '.product-details-section',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: '.product-details-section',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          clearProps: 'opacity,transform',
        }
      );

      // 5. Scroll reveal for You May Also Like cards
      if (document.querySelector('.related-products-section')) {
        gsap.fromTo(
          '.related-product-card-item',
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            scrollTrigger: {
              trigger: '.related-products-section',
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            clearProps: 'opacity,transform',
          }
        );
      }
    }, pageContainerRef);

    return () => ctx.revert();
  }, [product, isLoading, isRtl]);

  // Selected variant resolution & matching
  const selectedVariant = product?.variants?.items?.find((variant) => {
    return Object.entries(selectedAttributes).every(
      ([key, val]) => variant.attributes[key] === val
    );
  });

  const effectivePrice = selectedVariant?.price ?? product?.sellingPrice ?? 0;
  const effectiveCompareAt = selectedVariant?.compareAtPrice ?? product?.compareAtPrice;
  const discountPercent =
    effectiveCompareAt && effectiveCompareAt > effectivePrice
      ? Math.round(((effectiveCompareAt - effectivePrice) / effectiveCompareAt) * 100)
      : product?.discountPercentage;

  const isCurrentVariantInStock =
    product?.variants && product.variants.items.length > 0
      ? Boolean(selectedVariant?.inStock)
      : Boolean(product?.inventory?.inStock);

  const isWishlisted = product ? isInWishlist(product.id) : false;

  const handleAttributeSelect = (name: string, value: string) => {
    setSelectedAttributes((prev) => ({
      ...prev,
      [name]: value,
    }));
    setValidationError(null);
  };

  const handleAddToCart = () => {
    if (!product) return;

    // Validate variant selections if variants exist
    if (product.variants?.options) {
      for (const opt of product.variants.options) {
        if (!selectedAttributes[opt.name]) {
          setValidationError(t('product.selectOption', { option: opt.name }));
          return;
        }
      }
    }

    if (!isCurrentVariantInStock) {
      setValidationError(t('product.outOfStock'));
      return;
    }

    setIsAdding(true);
    setValidationError(null);

    // Add to Zustand Cart Store
    const activeTitle = product.title[isRtl ? 'ar' : 'en'] || product.title.en;
    const activeImg = product.images[0]?.url || '/prod_charger.jpg';

    addItem({
      productId: product.id,
      name: activeTitle,
      price: effectivePrice,
      image: activeImg,
      quantity,
      variantId: selectedVariant?.id,
      variantAttributes: selectedAttributes,
    });

    setIsAdding(false);
    setShowAddedFeedback(true);
    setTimeout(() => {
      setShowAddedFeedback(false);
    }, 2500);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  const handleWishlistToggle = () => {
    if (product) {
      toggleWishlist(product.id);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1" ref={pageContainerRef}>
        {isLoading && <ProductSkeleton />}

        {isError && (
          <ProductErrorView
            type="error"
            onRetry={() => refetch()}
          />
        )}

        {!isLoading && !isError && !product && (
          <ProductErrorView type="not-found" />
        )}

        {!isLoading && !isError && product && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
            {/* Breadcrumb Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-brand-gray-500 mb-6 font-medium"
            >
              <Link to="/" className="hover:text-brand-red transition-colors">
                {t('nav.home')}
              </Link>
              {isRtl ? (
                <ChevronLeft className="w-3.5 h-3.5 text-brand-gray-400" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-brand-gray-400" />
              )}
              <Link to="/shop" className="hover:text-brand-red transition-colors">
                {t('nav.shop')}
              </Link>
              {isRtl ? (
                <ChevronLeft className="w-3.5 h-3.5 text-brand-gray-400" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-brand-gray-400" />
              )}
              <span className="text-brand-gray-400">
                {product.category.name[isRtl ? 'ar' : 'en'] || product.category.name.en}
              </span>
              {isRtl ? (
                <ChevronLeft className="w-3.5 h-3.5 text-brand-gray-400" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-brand-gray-400" />
              )}
              <span className="text-brand-black font-semibold truncate max-w-[200px] sm:max-w-xs">
                {product.title[isRtl ? 'ar' : 'en'] || product.title.en}
              </span>
            </nav>

            {/* 2-Column Product Showcase Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              
              {/* LEFT: Image Gallery & Vertical Thumbnails */}
              <div className="gsap-gallery-col lg:col-span-7">
                <ProductImageGallery
                  images={product.images}
                  productTitle={product.title[isRtl ? 'ar' : 'en'] || product.title.en}
                />
              </div>

              {/* RIGHT: Product Information, Options, Price & CTAs */}
              <div className="gsap-info-col lg:col-span-5 flex flex-col justify-start">
                
                {/* 1. Badge & SKU */}
                <div className="gsap-reveal-item flex items-center justify-between gap-2 mb-3">
                  {product.inventory.badge && (
                    <span className="text-[11px] font-extrabold uppercase tracking-wider bg-brand-red-light text-brand-red border border-brand-red/20 px-2.5 py-1 rounded-full">
                      {product.inventory.badge}
                    </span>
                  )}
                  {product.sku && (
                    <span className="text-xs text-brand-gray-400 font-mono">
                      {t('product.sku')}: {product.sku}
                    </span>
                  )}
                </div>

                {/* 2. Product Title */}
                <h1 className="gsap-reveal-item text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight leading-tight mb-3">
                  {product.title[isRtl ? 'ar' : 'en'] || product.title.en}
                </h1>

                {/* 3. Rating & Reviews Count (Only when real data exists) */}
                {product.rating && (
                  <div className="gsap-reveal-item flex items-center gap-2 mb-4">
                    <div className="flex items-center text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating || 0)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-brand-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-brand-black">
                      {product.rating}
                    </span>
                    {product.reviewCount && (
                      <span className="text-xs text-brand-gray-500">
                        ({product.reviewCount} {t('product.reviews')})
                      </span>
                    )}
                  </div>
                )}

                {/* 4. Price Row with Compare-At and Discount Badge */}
                <div className="gsap-reveal-item flex items-baseline gap-3 mb-4">
                  <span className="text-3xl font-black text-brand-black tracking-tight">
                    SAR {effectivePrice.toFixed(2)}
                  </span>

                  {effectiveCompareAt && effectiveCompareAt > effectivePrice && (
                    <span className="text-lg text-brand-gray-400 line-through font-semibold">
                      SAR {effectiveCompareAt.toFixed(2)}
                    </span>
                  )}

                  {discountPercent && discountPercent > 0 && (
                    <span className="text-xs font-extrabold bg-brand-red text-white px-2.5 py-0.5 rounded-full shadow-sm">
                      {discountPercent}% {t('product.off')}
                    </span>
                  )}
                </div>

                {/* 5. Short Description */}
                <p className="gsap-reveal-item text-xs sm:text-sm text-brand-gray-600 leading-relaxed mb-4">
                  {product.description[isRtl ? 'ar' : 'en'] || product.description.en}
                </p>

                {/* 6. Variants Selector (Color swatches, sizes, models) */}
                {product.variants && product.variants.options.length > 0 && (
                  <div className="gsap-reveal-item">
                    <VariantSelector
                      options={product.variants.options}
                      variants={product.variants.items}
                      selectedAttributes={selectedAttributes}
                      onSelectAttribute={handleAttributeSelect}
                    />
                  </div>
                )}

                {/* Validation Error Message */}
                {validationError && (
                  <div className="p-3 mb-4 rounded-xl bg-red-50 border border-red-200 text-brand-red text-xs font-semibold">
                    {validationError}
                  </div>
                )}

                {/* 7. Quantity & Add to Cart & Wishlist Controls */}
                <div className="gsap-reveal-item space-y-3 my-4">
                  <div className="flex items-center gap-3">
                    {/* Quantity Selector */}
                    <QuantitySelector
                      quantity={quantity}
                      onChange={setQuantity}
                      disabled={!isCurrentVariantInStock}
                    />

                    {/* Primary Add to Cart Button */}
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      disabled={!isCurrentVariantInStock || isAdding}
                      className="flex-1 h-12 rounded-xl bg-brand-red hover:bg-brand-red-hover active:scale-[0.99] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-card hover:shadow-card-hover transition-all disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {showAddedFeedback ? (
                        <>
                          <Check className="w-5 h-5 animate-bounce" />
                          <span>{t('product.addedToCart')}</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-5 h-5" />
                          <span>
                            {isCurrentVariantInStock
                              ? t('product.addToCart')
                              : t('product.outOfStock')}
                          </span>
                        </>
                      )}
                    </button>

                    {/* Wishlist Button */}
                    <button
                      type="button"
                      onClick={handleWishlistToggle}
                      aria-label="Add to Wishlist"
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all ${
                        isWishlisted
                          ? 'border-brand-red bg-brand-red-light text-brand-red shadow-sm'
                          : 'border-brand-gray-300 bg-white text-brand-gray-600 hover:border-brand-red hover:text-brand-red'
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isWishlisted ? 'fill-brand-red text-brand-red' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Buy Now Direct Checkout Flow */}
                  {isCurrentVariantInStock && (
                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="w-full h-11 rounded-xl bg-brand-black hover:bg-neutral-800 text-white font-bold text-sm flex items-center justify-center transition-all shadow-subtle"
                    >
                      {t('product.buyNow')}
                    </button>
                  )}
                </div>

                {/* 8. Trust, Delivery & Payment Strip */}
                <div className="gsap-reveal-item">
                  <TrustAndDeliveryInfo
                    freeShippingThreshold={product.shippingInfo?.freeShippingThreshold}
                    deliveryDays={product.shippingInfo?.standardDeliveryDays}
                    supportedCities={product.shippingInfo?.supportedCities || product.serviceableCities}
                  />
                </div>

              </div>

            </div>

            {/* Product Details Section (Only Product Details, NO redundant tabs) */}
            <ProductDetailsSection product={product} />

            {/* Dynamic You May Also Like Section */}
            {relatedProducts && relatedProducts.length > 0 && (
              <RelatedProducts products={relatedProducts} />
            )}

          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
