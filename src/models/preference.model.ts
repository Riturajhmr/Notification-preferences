import mongoose, { Schema, Document } from 'mongoose';

/**
 * Notification Channel Enum
 * Fixed channels supported by the system
 */
export enum NotificationChannel {
  EMAIL = 'email',
  SMS = 'sms',
  PUSH = 'push',
  IN_APP = 'in_app',
  CHAT = 'chat',
  WHATSAPP = 'whatsapp',
}

/**
 * Group Preference Model Interface
 * Stores whether a group is enabled or disabled for a customer
 */
export interface IGroupPreference extends Document {
  userId: mongoose.Types.ObjectId;
  groupId: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Topic Channel Preference Model Interface
 * Stores channel preferences (ON/OFF) for each topic for a customer
 */
export interface ITopicChannelPreference extends Document {
  userId: mongoose.Types.ObjectId;
  topicId: mongoose.Types.ObjectId;
  organizationId: mongoose.Types.ObjectId;
  channel: NotificationChannel;
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Group Preference Schema
 * Defines the structure for group-level preferences
 */
const GroupPreferenceSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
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
    enabled: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
GroupPreferenceSchema.index({ userId: 1, groupId: 1 }, { unique: true });

/**
 * Topic Channel Preference Schema
 * Defines the structure for topic/channel-level preferences
 */
const TopicChannelPreferenceSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    topicId: {
      type: Schema.Types.ObjectId,
      ref: 'Topic',
      required: true,
      index: true,
    },
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: 'Organization',
      required: true,
      index: true,
    },
    channel: {
      type: String,
      enum: Object.values(NotificationChannel),
      required: true,
    },
    enabled: {
      type: Boolean,
      required: true,
      default: false, // Default is blocked (false)
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
TopicChannelPreferenceSchema.index({ userId: 1, topicId: 1, channel: 1 }, { unique: true });

export const GroupPreference = mongoose.model<IGroupPreference>('GroupPreference', GroupPreferenceSchema);
export const TopicChannelPreference = mongoose.model<ITopicChannelPreference>('TopicChannelPreference', TopicChannelPreferenceSchema);

