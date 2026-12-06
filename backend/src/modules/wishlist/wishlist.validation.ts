/**
 * WISHLIST Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getWishlistParamsSchema = z.object({
  id: z.string()
});
