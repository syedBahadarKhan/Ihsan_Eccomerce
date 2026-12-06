/**
 * CATEGORIES Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getCategoryParamsSchema = z.object({
  id: z.string()
});
