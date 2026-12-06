/**
 * Shared Validation Schemas (Zod)
 */
import { z } from 'zod';

export const saudiPhoneRegex = /^(?:\+?966|0)?5[0-9]{8}$/;

export const saudiPhoneSchema = z
  .string()
  .regex(saudiPhoneRegex, 'Invalid Saudi mobile number format (e.g. +9665xxxxxxxx or 05xxxxxxxx)');

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20)
});
