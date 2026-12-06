/**
 * Shared System Constants
 */

export const SUPPORTED_LANGUAGES = ['ar', 'en'] as const;
export const DEFAULT_LANGUAGE = 'ar';
export const DEFAULT_CURRENCY = 'SAR';

export const ORDER_LIFECYCLE_STEPS = [
  'PENDING',
  'CONFIRMED',
  'SUPPLIER_PURCHASED',
  'PREPARING',
  'SHIPPED',
  'OUT_FOR_DELIVERY',
  'DELIVERED'
] as const;

export const PAYMENT_METHODS = {
  MADA: 'MADA',
  VISA_MC: 'VISA_MC',
  APPLE_PAY: 'APPLE_PAY',
  COD: 'COD'
} as const;
