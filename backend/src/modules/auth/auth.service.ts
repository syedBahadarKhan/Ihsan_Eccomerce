import jwt from 'jsonwebtoken';
import { Admin, IAdminDocument } from '../admins/admin.model';
import { env } from '../../config/env';
import { UnauthorizedError, NotFoundError } from '../../shared/errors';

export interface AdminAuthResult {
  admin: {
    id: string;
    name: string;
    email: string;
    role: 'superadmin' | 'admin' | 'operations';
    avatar?: string;
  };
  token: string;
}

export class AuthService {
  async login(email: string, password: string): Promise<AdminAuthResult> {
    const normalizedEmail = email.trim().toLowerCase();

    // Query database for admin, explicitly including password field
    const admin = await Admin.findOne({ email: normalizedEmail }).select('+password');

    if (!admin) {
      throw new UnauthorizedError('Invalid admin email or password');
    }

    if (!admin.isActive) {
      throw new UnauthorizedError('Admin account has been deactivated. Please contact an administrator.');
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      throw new UnauthorizedError('Invalid admin email or password');
    }

    // Update last login timestamp asynchronously
    admin.lastLogin = new Date();
    await admin.save();

    // Generate JWT access token
    const token = jwt.sign(
      {
        id: admin._id.toString(),
        email: admin.email,
        role: admin.role,
        name: admin.name
      },
      env.JWT_ACCESS_SECRET,
      { expiresIn: '8h' }
    );

    return {
      admin: {
        id: admin._id.toString(),
        name: admin.name,
        email: admin.email,
        role: admin.role,
        avatar: admin.avatar
      },
      token
    };
  }

  async getCurrentAdmin(adminId: string): Promise<IAdminDocument> {
    const admin = await Admin.findById(adminId);

    if (!admin || !admin.isActive) {
      throw new NotFoundError('Admin account not found or inactive');
    }

    return admin;
  }
}

export const authService = new AuthService();
