/**
 * REVIEWS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getReviewParamsSchema = z.object({
  id: z.string()
});
