import { Router } from 'express';
import { followingController } from './following.controller';
import { authenticate } from '../../middleware/auth.middleware';

const router = Router();

router.use(authenticate);

router.get('/', (req, res, next) => followingController.getOverview(req, res, next));
router.post('/', (req, res, next) => followingController.follow(req, res, next));
router.delete('/:entityId', (req, res, next) => followingController.unfollow(req, res, next));

export const followingRoutes = router;
