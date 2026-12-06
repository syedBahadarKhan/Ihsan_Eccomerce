/**
 * PAYMENTS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getPaymentParamsSchema = z.object({
  id: z.string()
});
