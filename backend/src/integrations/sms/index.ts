/**
 * SMS Provider Abstraction (e.g., Taqnyat, Unifonic for Saudi Arabia)
 */
export interface ISmsService {
  sendOtp(phoneNumber: string, otp: string): Promise<void>;
  sendOrderUpdate(phoneNumber: string, message: string): Promise<void>;
}
