/**
 * BANNERS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getBannerParamsSchema = z.object({
  id: z.string()
});
