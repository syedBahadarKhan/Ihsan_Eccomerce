/**
 * AUTH Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getAuthParamsSchema = z.object({
  id: z.string()
});
