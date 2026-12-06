import { Router } from 'express';
import { productRequestController } from './productRequest.controller';
import { authenticate } from '../../middleware/auth.middleware';
import { authorizeRoles } from '../../middleware/role.middleware';

const router = Router();

// Public customer submission endpoint
router.post('/', (req, res, next) => productRequestController.create(req, res, next));

// Admin-only management endpoints
router.get(
  '/',
  authenticate,
  authorizeRoles('superadmin', 'admin', 'operations'),
  (req, res, next) => productRequestController.list(req, res, next)
);
router.patch(
  '/:id',
  authenticate,
  authorizeRoles('superadmin', 'admin', 'operations'),
  (req, res, next) => productRequestController.update(req, res, next)
);

export const productRequestRoutes = router;
