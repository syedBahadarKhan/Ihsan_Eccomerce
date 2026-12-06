/**
 * WISHLIST Routes
 */
import { Router } from 'express';
import { wishlistController } from './wishlist.controller';

const router = Router();
router.get('/', wishlistController.getAll);
router.get('/:id', wishlistController.getById);

export const wishlistRoutes = router;
