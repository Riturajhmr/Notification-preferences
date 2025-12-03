import { injectable } from 'inversify';
import { IPreferenceRepository } from './interfaces/preference.repository.interface';
import {
  GroupPreference,
  IGroupPreference,
  TopicChannelPreference,
  ITopicChannelPreference,
  NotificationChannel,
} from '../models/preference.model';
import mongoose from 'mongoose';

/**
 * Preference Repository Implementation
 * Handles all database operations for user preferences
 */
@injectable()
export class PreferenceRepository implements IPreferenceRepository {
  /**
   * Set or update group preference for a user
   * Uses upsert to create if not exists, update if exists
   */
  async setGroupPreference(
    userId: string,
    groupId: string,
    organizationId: string,
    enabled: boolean
  ): Promise<IGroupPreference> {
    return await GroupPreference.findOneAndUpdate(
      {
        userId: new mongoose.Types.ObjectId(userId),
        groupId: new mongoose.Types.ObjectId(groupId),
      },
      {
        userId: new mongoose.Types.ObjectId(userId),
        groupId: new mongoose.Types.ObjectId(groupId),
        organizationId: new mongoose.Types.ObjectId(organizationId),
        enabled,
      },
      {
        upsert: true,
        new: true,
      }
    );
  }

  /**
   * Get group preference for a user
   */
  async getGroupPreference(userId: string, groupId: string): Promise<IGroupPreference | null> {
    return await GroupPreference.findOne({
      userId: new mongoose.Types.ObjectId(userId),
      groupId: new mongoose.Types.ObjectId(groupId),
    });
  }

  /**
   * Get all group preferences for a user
   */
  async getGroupPreferencesByUser(userId: string): Promise<IGroupPreference[]> {
    return await GroupPreference.find({
      userId: new mongoose.Types.ObjectId(userId),
    });
  }

  /**
   * Set or update topic channel preference for a user
   * Uses upsert to create if not exists, update if exists
   */
  async setTopicChannelPreference(
    userId: string,
    topicId: string,
    organizationId: string,
    channel: NotificationChannel,
    enabled: boolean
  ): Promise<ITopicChannelPreference> {
    return await TopicChannelPreference.findOneAndUpdate(
      {
        userId: new mongoose.Types.ObjectId(userId),
        topicId: new mongoose.Types.ObjectId(topicId),
        channel,
      },
      {
        userId: new mongoose.Types.ObjectId(userId),
        topicId: new mongoose.Types.ObjectId(topicId),
        organizationId: new mongoose.Types.ObjectId(organizationId),
        channel,
        enabled,
      },
      {
        upsert: true,
        new: true,
      }
    );
  }

  /**
   * Get topic channel preference for a user
   */
  async getTopicChannelPreference(
    userId: string,
    topicId: string,
    channel: NotificationChannel
  ): Promise<ITopicChannelPreference | null> {
    return await TopicChannelPreference.findOne({
      userId: new mongoose.Types.ObjectId(userId),
      topicId: new mongoose.Types.ObjectId(topicId),
      channel,
    });
  }

  /**
   * Get all topic channel preferences for a user
   */
  async getTopicChannelPreferencesByUser(userId: string): Promise<ITopicChannelPreference[]> {
    return await TopicChannelPreference.find({
      userId: new mongoose.Types.ObjectId(userId),
    });
  }

  /**
   * Get all topic channel preferences for a user and specific topic
   */
  async getTopicChannelPreferencesByUserAndTopic(userId: string, topicId: string): Promise<ITopicChannelPreference[]> {
    return await TopicChannelPreference.find({
      userId: new mongoose.Types.ObjectId(userId),
      topicId: new mongoose.Types.ObjectId(topicId),
    });
  }
}

