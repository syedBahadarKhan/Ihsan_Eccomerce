import { Router } from 'express';
import { settingController } from './setting.controller';

const router = Router();

router.get('/', (req, res, next) => settingController.getSettings(req, res, next));
router.put('/', (req, res, next) => settingController.updateSettings(req, res, next));

export const settingRoutes = router;
