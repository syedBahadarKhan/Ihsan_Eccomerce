/**
 * ADMINS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getAdminParamsSchema = z.object({
  id: z.string()
});
