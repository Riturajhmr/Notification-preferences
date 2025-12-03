import mongoose, { Schema, Document } from 'mongoose';

/**
 * Organization Model Interface
 * Represents an organization in the system
 */
export interface IOrganization extends Document {
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Organization Schema
 * Defines the structure for organizations in MongoDB
 */
const OrganizationSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

export const Organization = mongoose.model<IOrganization>('Organization', OrganizationSchema);

