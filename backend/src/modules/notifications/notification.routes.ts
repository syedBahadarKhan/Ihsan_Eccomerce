/**
 * NOTIFICATIONS Routes
 */
import { Router } from 'express';
import { notificationController } from './notification.controller';

const router = Router();
router.get('/', notificationController.getAll);
router.get('/:id', notificationController.getById);

export const notificationRoutes = router;
