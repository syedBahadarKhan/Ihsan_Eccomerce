import { Router } from 'express';
import { productController } from './product.controller';

const router = Router();

router.get('/', (req, res, next) => productController.getAll(req, res, next));
router.post('/', (req, res, next) => productController.create(req, res, next));
router.get('/:id/related', (req, res, next) => productController.getRelated(req, res, next));
router.get('/:id', (req, res, next) => productController.getById(req, res, next));
router.put('/:id', (req, res, next) => productController.update(req, res, next));
router.delete('/:id', (req, res, next) => productController.delete(req, res, next));

export const productRoutes = router;
