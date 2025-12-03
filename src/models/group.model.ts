import mongoose, { Schema, Document } from 'mongoose';

/**
 * Group Model Interface
 * Represents a notification group under an organization
 */
export interface IGroup extends Document {
  name: string;
  organizationId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Group Schema
 * Defines the structure for notification groups in MongoDB
 */
const GroupSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
GroupSchema.index({ organizationId: 1, name: 1 }, { unique: true });

export const Group = mongoose.model<IGroup>('Group', GroupSchema);

