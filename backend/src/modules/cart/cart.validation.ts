/**
 * CART Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getCartParamsSchema = z.object({
  id: z.string()
});
