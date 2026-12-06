/**
 * Email Service Provider Abstraction
 */
export interface IEmailService {
  sendOrderConfirmation(to: string, orderDetails: any): Promise<void>;
  sendPasswordReset(to: string, resetToken: string): Promise<void>;
}
