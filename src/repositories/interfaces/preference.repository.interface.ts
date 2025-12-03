import { IGroupPreference, ITopicChannelPreference, NotificationChannel } from '../../models/preference.model';

/**
 * Preference Repository Interface
 * Defines data access operations for user preferences
 */
export interface IPreferenceRepository {
  // Group Preferences
  setGroupPreference(userId: string, groupId: string, organizationId: string, enabled: boolean): Promise<IGroupPreference>;
  getGroupPreference(userId: string, groupId: string): Promise<IGroupPreference | null>;
  getGroupPreferencesByUser(userId: string): Promise<IGroupPreference[]>;
  
  // Topic Channel Preferences
  setTopicChannelPreference(
    userId: string,
    topicId: string,
    organizationId: string,
    channel: NotificationChannel,
    enabled: boolean
  ): Promise<ITopicChannelPreference>;
  getTopicChannelPreference(userId: string, topicId: string, channel: NotificationChannel): Promise<ITopicChannelPreference | null>;
  getTopicChannelPreferencesByUser(userId: string): Promise<ITopicChannelPreference[]>;
  getTopicChannelPreferencesByUserAndTopic(userId: string, topicId: string): Promise<ITopicChannelPreference[]>;
}

