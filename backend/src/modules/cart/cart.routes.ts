/**
 * CART Routes
 */
import { Router } from 'express';
import { cartController } from './cart.controller';

const router = Router();
router.get('/', cartController.getAll);
router.get('/:id', cartController.getById);

export const cartRoutes = router;
