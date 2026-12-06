/**
 * WhatsApp Notification Provider Abstraction
 */
export interface IWhatsAppService {
  sendTemplateNotification(phoneNumber: string, templateName: string, parameters: Record<string, string>): Promise<void>;
}
