/**
 * Shared Type Definitions
 * Genuinely shared contracts across Customer, Admin, and Backend
 */

export type SaudiCityCode = 'RIYADH' | 'DAMMAM' | string;

export type SupportedLanguage = 'ar' | 'en';

export type Currency = 'SAR';

export type UserRole = 'customer' | 'admin' | 'superadmin' | 'operations';

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'SUPPLIER_PURCHASED'
  | 'PREPARING'
  | 'SHIPPED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURNED'
  | 'REFUNDED';

export type PaymentMethod = 'MADA' | 'VISA_MC' | 'APPLE_PAY' | 'COD';

export type PaymentStatus = 'PENDING' | 'AUTHORIZED' | 'PAID' | 'FAILED' | 'REFUNDED';

export interface MoneySAR {
  amount: number;
  currency: 'SAR';
}

export * from './product';
