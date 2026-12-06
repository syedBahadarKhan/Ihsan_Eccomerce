/**
 * USERS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getUserParamsSchema = z.object({
  id: z.string()
});
