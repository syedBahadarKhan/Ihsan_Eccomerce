/**
 * SETTINGS Zod Request Validation Schemas
 */
import { z } from 'zod';

export const getSettingParamsSchema = z.object({
  id: z.string()
});
