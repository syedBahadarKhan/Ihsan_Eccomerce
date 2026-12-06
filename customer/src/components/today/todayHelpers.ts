import { ProductDetailItem } from '@saudi-ecommerce/shared';
import { ProductItem } from '../product/ProductCard';

export function getGenuineDiscountPercentage(product: ProductDetailItem): number {
  if (typeof product.discountPercentage === 'number' && product.discountPercentage > 0) {
    return Math.round(product.discountPercentage);
  }
  if (
    typeof product.compareAtPrice === 'number' &&
    product.compareAtPrice > product.sellingPrice
  ) {
    return Math.round(
      ((product.compareAtPrice - product.sellingPrice) / product.compareAtPrice) * 100
    );
  }
  return 0;
}

export function mapDetailToCardItem(product: ProductDetailItem, isRtl: boolean): ProductItem {
  const discount = getGenuineDiscountPercentage(product);
  const badge =
    product.inventory.badge || (discount > 0 ? `-${discount}%` : undefined);

  return {
    id: product.id,
    name: (isRtl ? product.title.ar : product.title.en) || product.title.en,
    price: product.sellingPrice,
    compareAtPrice: product.compareAtPrice,
    discountPercentage: discount > 0 ? discount : undefined,
    image: product.images[0]?.url || '/prod_charger.jpg',
    reviewsCount: product.reviewsCountFormatted,
    rating: product.rating,
    category: (isRtl ? product.category.name.ar : product.category.name.en) || product.category.name.en,
    badge,
    inStock: product.inventory.inStock,
  };
}
