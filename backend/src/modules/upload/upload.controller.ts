import { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { cloudinaryService } from '../../integrations/cloudinary';
import { sendSuccess } from '../../shared/responses';
import { BadRequestError } from '../../shared/errors';

// Memory storage for direct streaming to Cloudinary
const storage = multer.memoryStorage();

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB per image

export const uploadMiddleware = multer({
  storage,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 8, // Max 8 product images at once
  },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new BadRequestError(
          `Invalid file format '${file.mimetype}'. Supported formats: JPG, JPEG, PNG, WEBP.`
        )
      );
    }
  },
});

export class UploadController {
  // Single image upload
  async uploadSingle(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.file) {
        throw new BadRequestError('No image file provided in upload request.');
      }

      const result = await cloudinaryService.uploadImage(
        req.file.buffer,
        'saudi_ecommerce/products',
        req.file.mimetype
      );

      sendSuccess(
        res,
        {
          publicId: result.publicId,
          url: result.secureUrl,
          originalName: req.file.originalname,
          size: req.file.size,
          mimetype: req.file.mimetype,
        },
        'Image uploaded successfully',
        201
      );
    } catch (err) {
      next(err);
    }
  }

  // Multiple images upload
  async uploadMultiple(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const files = req.files as Express.Multer.File[] | undefined;

      if (!files || files.length === 0) {
        throw new BadRequestError('No image files provided in upload request.');
      }

      const uploadPromises = files.map(async (file, index) => {
        const result = await cloudinaryService.uploadImage(
          file.buffer,
          'saudi_ecommerce/products',
          file.mimetype
        );
        return {
          publicId: result.publicId,
          url: result.secureUrl,
          isPrimary: index === 0,
          originalName: file.originalname,
          size: file.size,
        };
      });

      const uploadedImages = await Promise.all(uploadPromises);

      sendSuccess(
        res,
        uploadedImages,
        `${uploadedImages.length} images uploaded successfully`,
        201
      );
    } catch (err) {
      next(err);
    }
  }

  // Delete image from Cloudinary
  async deleteImage(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { publicId } = req.params;
      if (!publicId) {
        throw new BadRequestError('Public ID is required for image deletion.');
      }

      await cloudinaryService.deleteImage(publicId);
      sendSuccess(res, { publicId }, 'Image removed successfully');
    } catch (err) {
      next(err);
    }
  }
}

export const uploadController = new UploadController();
