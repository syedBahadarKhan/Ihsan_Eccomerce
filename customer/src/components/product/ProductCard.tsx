import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, MoreHorizontal, Star } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  discountPercentage?: number;
  image: string;
  reviewsCount?: string;
  rating?: number;
  category: string;
  badge?: string;
  inStock?: boolean;
}

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const { t } = useTranslation();
  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const isWishlisted = isInWishlist(product.id);

  const hasDiscount =
    typeof product.compareAtPrice === 'number' && product.compareAtPrice > product.price;
  const computedDiscount =
    product.discountPercentage ||
    (hasDiscount && product.compareAtPrice
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0);
  const isOutOfStock = product.inStock === false;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isOutOfStock) return;
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
  };

  return (
    <div className="product-card group relative w-full bg-white border border-brand-gray-200 hover:border-brand-gray-300 rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 shadow-subtle hover:shadow-card hover:-translate-y-1">
      {/* Top Media Container - Clean crisp background without murky multiply blending */}
      <div className="relative w-full aspect-square bg-white rounded-xl overflow-hidden flex items-center justify-center p-3 mb-4 border border-brand-gray-100">
        <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </Link>

        {/* Quick Add to Cart Float Button */}
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          aria-label={t('trending.addToCart')}
          className="absolute bottom-3 right-3 rtl:right-auto rtl:left-3 w-9 h-9 rounded-full bg-brand-black hover:bg-brand-red text-white flex items-center justify-center shadow-md transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>

        {/* Optional Sale / Discount Badge */}
        {(product.badge || computedDiscount > 0) && (
          <span className="absolute top-2 left-2 rtl:left-auto rtl:right-2 text-[10px] font-bold bg-brand-red text-white px-2 py-0.5 rounded-full shadow-sm">
            {computedDiscount > 0 && !product.badge ? `-${computedDiscount}%` : product.badge}
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="flex flex-col flex-1 justify-between">
        <div className="flex items-start justify-between gap-1 mb-2">
          <Link
            to={`/product/${product.id}`}
            title={product.name}
            className="text-xs sm:text-sm font-bold text-brand-black line-clamp-1 hover:text-brand-red transition-colors"
          >
            {product.name}
          </Link>
          <button
            type="button"
            aria-label="Options"
            className="text-brand-gray-400 hover:text-brand-black p-0.5 flex-shrink-0"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Price & Wishlist Count Row */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-brand-gray-100">
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-extrabold text-brand-black whitespace-nowrap">
              SAR {product.price.toFixed(2)}
            </span>
            {hasDiscount && product.compareAtPrice && (
              <span className="text-[11px] text-brand-gray-400 line-through whitespace-nowrap">
                SAR {product.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 ml-1 rtl:ml-0 rtl:mr-1">
            {typeof product.rating === 'number' && (
              <span className="hidden sm:inline-flex items-center gap-0.5 text-[11px] font-semibold text-brand-gray-600">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)}
              </span>
            )}
            <button
              type="button"
              onClick={handleWishlistClick}
              aria-label={t('nav.wishlist')}
              className="flex items-center gap-1 text-xs text-brand-gray-500 hover:text-brand-red transition-colors"
            >
              <Heart
                className={`w-3.5 h-3.5 transition-colors ${
                  isWishlisted ? 'fill-brand-red text-brand-red' : 'text-brand-gray-400'
                }`}
              />
              {product.reviewsCount && (
                <span className="text-[11px] font-medium">{product.reviewsCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
