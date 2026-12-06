import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../shared/errors';
import { env } from '../config/env';
import { logger } from '../shared/logger';

export function errorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  // 1. Zod Validation Errors
  if (err instanceof ZodError) {
    const formattedIssues = err.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
      code: issue.code
    }));

    res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Request payload validation failed',
        details: formattedIssues
      }
    });
    return;
  }

  // 2. Custom Trusted Application Errors
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: err.message
      }
    });
    return;
  }

  // 3. Syntax / JSON Parsing Errors
  if (err instanceof SyntaxError && 'status' in err && (err as { status: number }).status === 400) {
    res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON payload in request body'
      }
    });
    return;
  }

  // 4. Untrusted / Unexpected Server Errors (never leak stack or internal details in production)
  logger.error({ err, path: req.path, method: req.method }, 'Unhandled internal server error');

  const isProduction = env.NODE_ENV === 'production';
  const errorMessage = isProduction
    ? 'An unexpected error occurred. Please contact support.'
    : err instanceof Error
      ? err.message
      : 'Internal Server Error';

  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: errorMessage,
      ...(isProduction ? {} : { stack: err instanceof Error ? err.stack : undefined })
    }
  });
}
