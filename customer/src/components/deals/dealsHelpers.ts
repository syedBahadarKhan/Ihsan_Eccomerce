import { ProductDetailItem } from '@saudi-ecommerce/shared';

export function isValidActiveDeal(product: ProductDetailItem, now = new Date()): boolean {
  if (product.isActive === false) return false;

  // Must have valid original price strictly greater than selling price
  if (
    typeof product.compareAtPrice !== 'number' ||
    typeof product.sellingPrice !== 'number' ||
    product.sellingPrice <= 0 ||
    product.compareAtPrice <= product.sellingPrice
  ) {
    return false;
  }

  // Check promotion status and optional start/end window
  if (product.promotion) {
    if (product.promotion.isActive === false) return false;
    if (product.promotion.startsAt) {
      const start = new Date(product.promotion.startsAt);
      if (!Number.isNaN(start.getTime()) && start > now) return false;
    }
    if (product.promotion.endsAt) {
      const end = new Date(product.promotion.endsAt);
      // Treat end date as inclusive through end of day if date-only string
      if (!Number.isNaN(end.getTime())) {
        const endOfDay = new Date(end);
        if (product.promotion.endsAt.length <= 10) {
          endOfDay.setHours(23, 59, 59, 999);
        }
        if (endOfDay < now) return false;
      }
    }
  }

  return true;
}

export function getDealDiscountPercentage(product: ProductDetailItem): number {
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
