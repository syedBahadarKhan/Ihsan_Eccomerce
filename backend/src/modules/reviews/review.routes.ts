/**
 * REVIEWS Routes
 */
import { Router } from 'express';
import { reviewController } from './review.controller';

const router = Router();
router.get('/', reviewController.getAll);
router.get('/:id', reviewController.getById);

export const reviewRoutes = router;
