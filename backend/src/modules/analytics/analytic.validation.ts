/**
 * ANALYTICS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getAnalyticParamsSchema = z.object({
  id: z.string()
});
