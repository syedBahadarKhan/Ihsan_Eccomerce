import { Router } from 'express';
import { uploadController, uploadMiddleware } from './upload.controller';

const router = Router();

// POST /api/v1/upload/single
router.post('/single', uploadMiddleware.single('image'), (req, res, next) => {
  uploadController.uploadSingle(req, res, next);
});

// POST /api/v1/upload/multiple
router.post('/multiple', uploadMiddleware.array('images', 8), (req, res, next) => {
  uploadController.uploadMultiple(req, res, next);
});

// DELETE /api/v1/upload/:publicId
router.delete('/:publicId', (req, res, next) => {
  uploadController.deleteImage(req, res, next);
});

export const uploadRoutes = router;
