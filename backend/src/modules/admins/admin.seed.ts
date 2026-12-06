import { Admin } from './admin.model';
import { logger } from '../../shared/logger';

export async function seedInitialAdmin(): Promise<void> {
  try {
    const adminEmail = (process.env.INITIAL_ADMIN_EMAIL || 'bahadardeveloper@gmail.com').trim().toLowerCase();
    const adminPassword = process.env.INITIAL_ADMIN_PASSWORD || 'Admin@123456';
    const adminName = process.env.INITIAL_ADMIN_NAME || 'Faisal Al-Otaibi';

    const existingAdmin = await Admin.findOne({ email: adminEmail });

    if (!existingAdmin) {
      logger.info({ email: adminEmail }, 'Initializing default superadmin account...');
      await Admin.create({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'superadmin',
        isActive: true,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
      });
      logger.info({ email: adminEmail }, 'Default superadmin account initialized successfully in MongoDB');
    } else {
      // Ensure superadmin has active status and superadmin role
      let updated = false;
      if (!existingAdmin.isActive) {
        existingAdmin.isActive = true;
        updated = true;
      }
      if (existingAdmin.role !== 'superadmin') {
        existingAdmin.role = 'superadmin';
        updated = true;
      }
      if (updated) {
        await existingAdmin.save();
        logger.info({ email: adminEmail }, 'Superadmin account status confirmed active in MongoDB');
      }
    }
  } catch (error) {
    logger.error({ error }, 'Failed to seed initial admin account');
    throw error;
  }
}
