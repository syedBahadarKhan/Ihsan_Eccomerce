import { Request, Response, NextFunction } from 'express';
import { authService } from './auth.service';
import { sendSuccess } from '../../shared/responses';
import { BadRequestError, UnauthorizedError } from '../../shared/errors';

export class AuthController {
  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        throw new BadRequestError('Email and password are required');
      }

      const result = await authService.login(email, password);

      sendSuccess(res, result, 'Admin authentication successful');
    } catch (err) {
      next(err);
    }
  }

  async getCurrentAdmin(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = (req as any).user;
      if (!user?.id) {
        throw new UnauthorizedError('Authentication required');
      }

      const admin = await authService.getCurrentAdmin(user.id);
      sendSuccess(res, admin, 'Current admin retrieved');
    } catch (err) {
      next(err);
    }
  }

  async logout(_req: Request, res: Response, _next: NextFunction): Promise<void> {
    sendSuccess(res, { loggedOut: true }, 'Admin logged out successfully');
  }
}

export const authController = new AuthController();
