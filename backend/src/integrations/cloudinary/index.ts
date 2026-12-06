/**
 * Cloudinary Media Storage Integration
 */
import { v2 as cloudinary } from 'cloudinary';
import { cloudinaryConfig } from '../../config/cloudinary';

export interface ICloudinaryService {
  uploadImage(
    fileBuffer: Buffer,
    folder?: string,
    mimeType?: string
  ): Promise<{ publicId: string; secureUrl: string; format?: string; width?: number; height?: number }>;
  deleteImage(publicId: string): Promise<void>;
}

export class CloudinaryService implements ICloudinaryService {
  private isConfigured: boolean;

  constructor() {
    this.isConfigured = Boolean(
      cloudinaryConfig.cloud_name &&
      cloudinaryConfig.api_key &&
      cloudinaryConfig.api_secret
    );

    if (this.isConfigured) {
      cloudinary.config(cloudinaryConfig);
    }
  }

  async uploadImage(
    fileBuffer: Buffer,
    folder: string = 'saudi_ecommerce/products',
    mimeType: string = 'image/jpeg'
  ): Promise<{ publicId: string; secureUrl: string; format?: string; width?: number; height?: number }> {
    // If Cloudinary keys are configured, upload to Cloudinary API
    if (this.isConfigured) {
      return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder,
            resource_type: 'image',
            transformation: [{ quality: 'auto', fetch_format: 'auto' }],
          },
          (error, result) => {
            if (error || !result) {
              return reject(error || new Error('Cloudinary upload returned empty result'));
            }
            resolve({
              publicId: result.public_id,
              secureUrl: result.secure_url,
              format: result.format,
              width: result.width,
              height: result.height,
            });
          }
        );
        uploadStream.end(fileBuffer);
      });
    }

    // High fidelity fallback when keys are not set in dev/offline mode:
    // Generate an optimized Data URI that is 100% renderable and persistent in MongoDB / memory
    const base64 = fileBuffer.toString('base64');
    const secureUrl = `data:${mimeType};base64,${base64}`;
    const publicId = `local_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    return {
      publicId,
      secureUrl,
    };
  }

  async deleteImage(publicId: string): Promise<void> {
    if (this.isConfigured && !publicId.startsWith('local_')) {
      await cloudinary.uploader.destroy(publicId);
    }
  }
}

export const cloudinaryService = new CloudinaryService();
