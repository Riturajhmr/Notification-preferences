import mongoose, { Schema, Document } from 'mongoose';

/**
 * Topic Model Interface
 * Represents a notification topic belonging to exactly one group
 */
export interface ITopic extends Document {
  name: string;
  groupId: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Topic Schema
 * Defines the structure for notification topics in MongoDB
 */
const TopicSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    groupId: {
      type: Schema.Types.ObjectId,
      ref: 'Group',
      required: true,
      index: true,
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
TopicSchema.index({ organizationId: 1, groupId: 1, name: 1 }, { unique: true });

export const Topic = mongoose.model<ITopic>('Topic', TopicSchema);

