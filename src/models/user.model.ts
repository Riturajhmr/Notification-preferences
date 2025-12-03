import mongoose, { Schema, Document } from 'mongoose';

/**
 * User Role Enum
 * Defines the two possible roles for a user in an organization
 */
export enum UserRole {
  ADMIN = 'admin',
  CUSTOMER = 'customer',
}

/**
 * User Model Interface
 * Represents a user belonging to an organization
 */
export interface IUser extends Document {
  email: string;
  organizationId: mongoose.Types.ObjectId;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User Schema
 * Defines the structure for users in MongoDB
 */
const UserSchema: Schema = new Schema(
  {
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: true,
      index: true,
    },
    role: {
      type: String,
      enum: Object.values(UserRole),
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
UserSchema.index({ organizationId: 1, email: 1 }, { unique: true });

export const User = mongoose.model<IUser>('User', UserSchema);

