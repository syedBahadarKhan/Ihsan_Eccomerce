import { Router } from 'express';
import { analyticController } from './analytic.controller';

const router = Router();

router.get('/dashboard', (req, res, next) => analyticController.getDashboardKPIs(req, res, next));
router.get('/', (req, res, next) => analyticController.getDashboardKPIs(req, res, next));

export const analyticRoutes = router;
