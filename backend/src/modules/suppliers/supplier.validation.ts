/**
 * SUPPLIERS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getSupplierParamsSchema = z.object({
  id: z.string()
});
