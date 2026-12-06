import { Request, Response, NextFunction } from 'express';
import { ForbiddenError, UnauthorizedError } from '../shared/errors';

export function authorizeRoles(...roles: string[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required before authorization'));
    }

    if (!roles.includes(req.user.role)) {
      return next(new ForbiddenError('Access forbidden: insufficient administrative privileges'));
    }

    next();
  };
}
