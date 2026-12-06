/**
 * Courier & Shipping Integration Abstraction
 * Database-driven serviceable cities (e.g. Riyadh, Dammam)
 */
export interface ShippingRateRequest {
  cityCode: string;
  weightKg: number;
}

export interface IShippingProvider {
  calculateRate(request: ShippingRateRequest): Promise<number>;
  createShipment(orderData: any): Promise<{ trackingNumber: string; labelUrl?: string }>;
  trackShipment(trackingNumber: string): Promise<{ status: string; timeline: any[] }>;
}
