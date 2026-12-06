/**
 * PRODUCTS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getProductParamsSchema = z.object({
  id: z.string()
});
