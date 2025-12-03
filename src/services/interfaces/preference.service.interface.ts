import { NotificationChannel } from '../../models/preference.model';

/**
 * Preference Service Interface
 * Defines business logic operations for user preferences
 */
export interface IPreferenceService {
  setGroupPreference(userId: string, groupId: string, enabled: boolean): Promise<void>;
  setTopicChannelPreference(userId: string, topicId: string, channel: NotificationChannel, enabled: boolean): Promise<void>;
  getUserPreferences(userId: string): Promise<any>;
}

