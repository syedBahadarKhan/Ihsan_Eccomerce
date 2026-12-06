import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from './user.model';
import { env } from '../../config/env';
import { sendSuccess } from '../../shared/responses';
import { BadRequestError, UnauthorizedError } from '../../shared/errors';

export class UserController {
  async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        throw new BadRequestError('Name, email, and password are required');
      }
      if (String(password).length < 6) {
        throw new BadRequestError('Password must be at least 6 characters long');
      }

      const normalizedEmail = String(email).trim().toLowerCase();
      const existing = await User.findOne({ email: normalizedEmail });
      if (existing) {
        throw new BadRequestError('An account with this email already exists');
      }

      const user = await User.create({
        name: String(name).trim(),
        email: normalizedEmail,
        password: String(password),
        role: 'customer',
        isActive: true
      });

      const token = jwt.sign(
        { id: user._id.toString(), email: user.email, role: 'customer', name: user.name },
        env.JWT_ACCESS_SECRET,
        { expiresIn: '7d' }
      );

      sendSuccess(
        res,
        {
          user: { id: user._id.toString(), name: user.name, email: user.email, role: user.role },
          token
        },
        'Account created successfully',
        201
      );
    } catch (err) {
      next(err);
    }
  }

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        throw new BadRequestError('Email and password are required');
      }

      const normalizedEmail = String(email).trim().toLowerCase();
      const user = await User.findOne({ email: normalizedEmail }).select('+password');

      if (!user || !user.isActive) {
        throw new UnauthorizedError('Invalid email or password');
      }

      const isMatch = await user.comparePassword(String(password));
      if (!isMatch) {
        throw new UnauthorizedError('Invalid email or password');
      }

      const token = jwt.sign(
        { id: user._id.toString(), email: user.email, role: 'customer', name: user.name },
        env.JWT_ACCESS_SECRET,
        { expiresIn: '7d' }
      );

      sendSuccess(
        res,
        {
          user: { id: user._id.toString(), name: user.name, email: user.email, role: user.role },
          token
        },
        'Signed in successfully'
      );
    } catch (err) {
      next(err);
    }
  }

  async getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user?.id;
      if (!userId) {
        throw new UnauthorizedError('Authentication required');
      }
      const user = await User.findById(userId);
      if (!user || !user.isActive) {
        throw new UnauthorizedError('Account not found or inactive');
      }
      sendSuccess(
        res,
        { id: user._id.toString(), name: user.name, email: user.email, role: user.role },
        'Customer profile retrieved'
      );
    } catch (err) {
      next(err);
    }
  }
}

export const userController = new UserController();
