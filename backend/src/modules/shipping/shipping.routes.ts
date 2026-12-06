/**
 * SHIPPING Routes
 */
import { Router } from 'express';
import { shippingController } from './shipping.controller';

const router = Router();
router.get('/', shippingController.getAll);
router.get('/:id', shippingController.getById);

export const shippingRoutes = router;
