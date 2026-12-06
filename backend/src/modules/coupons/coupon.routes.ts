/**
 * COUPONS Routes
 */
import { Router } from 'express';
import { couponController } from './coupon.controller';

const router = Router();
router.get('/', couponController.getAll);
router.get('/:id', couponController.getById);

export const couponRoutes = router;
