/**
 * ADMINS Routes
 */
import { Router } from 'express';
import { adminController } from './admin.controller';

const router = Router();
router.get('/', adminController.getAll);
router.get('/:id', adminController.getById);

export const adminRoutes = router;
