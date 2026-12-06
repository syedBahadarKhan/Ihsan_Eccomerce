/**
 * SHIPPING Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getShippingParamsSchema = z.object({
  id: z.string()
});
