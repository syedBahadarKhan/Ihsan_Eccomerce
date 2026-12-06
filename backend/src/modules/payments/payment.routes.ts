/**
 * PAYMENTS Routes
 */
import { Router } from 'express';
import { paymentController } from './payment.controller';

const router = Router();
router.get('/', paymentController.getAll);
router.get('/:id', paymentController.getById);

export const paymentRoutes = router;
