import { injectable, inject } from 'inversify';
import { TYPES } from '../config/types';
import { IDecisionService } from './interfaces/decision.service.interface';
import { IUserService } from './interfaces/user.service.interface';
import { ITopicRepository } from '../repositories/interfaces/topic.repository.interface';
import { IPreferenceRepository } from '../repositories/interfaces/preference.repository.interface';
import { NotificationChannel } from '../models/preference.model';
import { NotFoundError } from '../errors/not-found.error';

/**
 * Decision Service Implementation
 * Core service that implements the decision logic for notifications
 * 
 * Decision Rules:
 * 1. If the group of that topic is disabled for the user → result is allowed: false (blocked)
 * 2. If the group is enabled:
 *    - Look at the topic preferences for that user
 *    - If the specific channel is enabled → allowed: true
 *    - If the specific channel is disabled or not set → allowed: false (default blocked)
 */
@injectable()
export class DecisionService implements IDecisionService {
  constructor(
    @inject(TYPES.UserService) private userService: IUserService,
    @inject(TYPES.TopicRepository) private topicRepository: ITopicRepository,
    @inject(TYPES.PreferenceRepository) private preferenceRepository: IPreferenceRepository
  ) {}

  /**
   * Decide whether a notification should be allowed or blocked
   * This is the core decision logic of the system
   * 
   * @param userId - User ID
   * @param topicId - Topic ID
   * @param channel - Notification channel
   * @returns Decision object with allowed boolean
   */
  async decide(userId: string, topicId: string, channel: NotificationChannel): Promise<{ allowed: boolean }> {
    // Step 1: Validate user exists
    const user = await this.userService.getUserById(userId);

    // Step 2: Validate topic exists
    const topic = await this.topicRepository.findById(topicId);
    if (!topic) {
      throw new NotFoundError(`Topic with ID ${topicId} not found`);
    }

    // Step 3: Validate channel
    if (!Object.values(NotificationChannel).includes(channel)) {
      throw new Error(`Invalid notification channel: ${channel}`);
    }

    // Step 4: Verify topic belongs to user's organization
    if (topic.organizationId.toString() !== user.organizationId.toString()) {
      throw new Error('Topic does not belong to user\'s organization');
    }

    // Step 5: Check group preference (Rule 1)
    // If group is disabled, block all notifications regardless of topic/channel settings
    const groupPreference = await this.preferenceRepository.getGroupPreference(userId, topic.groupId.toString());
    
    // Default behavior: if no preference is set, group is considered enabled (default)
    const groupEnabled = groupPreference?.enabled ?? true;
    
    if (!groupEnabled) {
      // Rule 1: Group disabled → all topics blocked
      return { allowed: false };
    }

    // Step 6: Group is enabled, check topic/channel preference (Rule 2)
    const topicChannelPreference = await this.preferenceRepository.getTopicChannelPreference(
      userId,
      topicId,
      channel
    );

    // Default behavior: if no preference is set, channel is considered disabled (blocked)
    const channelEnabled = topicChannelPreference?.enabled ?? false;

    if (channelEnabled) {
      // Rule 2a: Group enabled + topic/channel enabled → allowed
      return { allowed: true };
    } else {
      // Rule 2b: Group enabled + topic/channel disabled/not set → blocked
      return { allowed: false };
    }
  }
}

