import { NotificationChannel } from '../../models/preference.model';

/**
 * Decision Service Interface
 * Core service for determining if a notification should be allowed
 */
export interface IDecisionService {
  /**
   * Decide whether a notification should be allowed or blocked
   * @param userId - User ID
   * @param topicId - Topic ID
   * @param channel - Notification channel
   * @returns Decision object with allowed boolean
   */
  decide(userId: string, topicId: string, channel: NotificationChannel): Promise<{ allowed: boolean }>;
}

