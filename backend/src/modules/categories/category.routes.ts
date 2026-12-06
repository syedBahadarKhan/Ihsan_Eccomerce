import { Router } from 'express';
import { categoryController } from './category.controller';

const router = Router();

router.get('/', (req, res, next) => categoryController.getAll(req, res, next));
router.post('/', (req, res, next) => categoryController.create(req, res, next));
router.get('/:id', (req, res, next) => categoryController.getById(req, res, next));
router.put('/:id', (req, res, next) => categoryController.update(req, res, next));
router.delete('/:id', (req, res, next) => categoryController.delete(req, res, next));

export const categoryRoutes = router;
