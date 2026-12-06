import { Router } from 'express';
import { orderController } from './order.controller';

const router = Router();

router.get('/', (req, res, next) => orderController.getAll(req, res, next));
router.post('/', (req, res, next) => orderController.create(req, res, next));
router.get('/:id', (req, res, next) => orderController.getById(req, res, next));
router.patch('/:id/status', (req, res, next) => orderController.updateStatus(req, res, next));

export const orderRoutes = router;
