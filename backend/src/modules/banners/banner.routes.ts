/**
 * BANNERS Routes
 */
import { Router } from 'express';
import { bannerController } from './banner.controller';

const router = Router();
router.get('/', bannerController.getAll);
router.get('/:id', bannerController.getById);

export const bannerRoutes = router;
