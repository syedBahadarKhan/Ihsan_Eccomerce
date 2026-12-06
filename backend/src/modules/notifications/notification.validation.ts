/**
 * NOTIFICATIONS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getNotificationParamsSchema = z.object({
  id: z.string()
});
