import mongoose, { Schema, Document, Model } from 'mongoose';

export type ProductRequestStatus =
  | 'PENDING'
  | 'REVIEWING'
  | 'AVAILABLE'
  | 'UNAVAILABLE'
  | 'COMPLETED';

export interface IProductRequestDocument extends Document {
  requestNumber: string;
  productName: string;
  productDescription?: string;
  preferredBrand?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  searchQuery?: string;
  status: ProductRequestStatus;
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProductRequestModel extends Model<IProductRequestDocument> {}

const ProductRequestSchema = new Schema<IProductRequestDocument>(
  {
    requestNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    productName: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [200, 'Product name cannot exceed 200 characters'],
    },
    productDescription: {
      type: String,
      trim: true,
      maxlength: [1000, 'Product description cannot exceed 1000 characters'],
    },
    preferredBrand: {
      type: String,
      trim: true,
      maxlength: [100, 'Preferred brand cannot exceed 100 characters'],
    },
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
      maxlength: [100, 'Customer name cannot exceed 100 characters'],
    },
    customerEmail: {
      type: String,
      required: [true, 'Customer email is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    customerPhone: {
      type: String,
      required: [true, 'Saudi phone number is required'],
      trim: true,
      maxlength: [25, 'Phone number is too long'],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Additional notes cannot exceed 1000 characters'],
    },
    searchQuery: {
      type: String,
      trim: true,
      maxlength: [120, 'Search query is too long'],
    },
    status: {
      type: String,
      enum: ['PENDING', 'REVIEWING', 'AVAILABLE', 'UNAVAILABLE', 'COMPLETED'],
      default: 'PENDING',
      index: true,
    },
    adminNotes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Admin notes cannot exceed 1000 characters'],
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret: Record<string, any>) => {
        delete ret.__v;
        return ret;
      },
    },
  }
);

ProductRequestSchema.index({ customerEmail: 1, productName: 1, createdAt: -1 });

export const ProductRequest = mongoose.model<IProductRequestDocument, IProductRequestModel>(
  'ProductRequest',
  ProductRequestSchema
);
