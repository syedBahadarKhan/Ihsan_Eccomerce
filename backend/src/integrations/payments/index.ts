/**
 * Payment Gateway Abstraction
 * Supports Mada, Visa/Mastercard, Apple Pay, Cash on Delivery (COD)
 * Provider replaceable without mutating order domain logic.
 */
export interface PaymentIntentPayload {
  orderId: string;
  amountSAR: number;
  customerPhone: string;
  customerEmail?: string;
  description: string;
}

export interface PaymentVerificationResult {
  isVerified: boolean;
  transactionId: string;
  paymentMethod: string;
  amountPaid: number;
}

export interface IPaymentGateway {
  createPaymentIntent(payload: PaymentIntentPayload): Promise<{ paymentUrl?: string; intentId: string }>;
  verifyWebhookSignature(rawBody: string, signature: string): boolean;
  parseWebhookEvent(eventPayload: any): PaymentVerificationResult;
}
