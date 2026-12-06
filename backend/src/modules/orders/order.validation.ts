/**
 * ORDERS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getOrderParamsSchema = z.object({
  id: z.string()
});
