/**
 * COUPONS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getCouponParamsSchema = z.object({
  id: z.string()
});
