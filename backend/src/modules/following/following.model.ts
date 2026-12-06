import mongoose, { Schema, Document, Model } from 'mongoose';

export type FollowEntityType = 'category';

export interface IFollowingDocument extends Document {
  userId: string;
  entityType: FollowEntityType;
  entityId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IFollowingModel extends Model<IFollowingDocument> {}

const FollowingSchema = new Schema<IFollowingDocument>(
  {
    userId: {
      type: String,
      required: [true, 'User ID is required'],
      index: true,
      trim: true
    },
    entityType: {
      type: String,
      enum: ['category'],
      default: 'category',
      required: true
    },
    entityId: {
      type: String,
      required: [true, 'Entity ID is required'],
      trim: true
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret: Record<string, any>) => {
        delete ret.__v;
        return ret;
      }
    }
  }
);

// Prevent duplicate follow records for the same user + entity
FollowingSchema.index({ userId: 1, entityType: 1, entityId: 1 }, { unique: true });

export const Following = mongoose.model<IFollowingDocument, IFollowingModel>('Following', FollowingSchema);
