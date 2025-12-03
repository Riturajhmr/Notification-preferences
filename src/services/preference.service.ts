import { injectable, inject } from 'inversify';
import { TYPES } from '../config/types';
import { IPreferenceService } from './interfaces/preference.service.interface';
import { IPreferenceRepository } from '../repositories/interfaces/preference.repository.interface';
import { IUserService } from './interfaces/user.service.interface';
import { IGroupRepository } from '../repositories/interfaces/group.repository.interface';
import { ITopicRepository } from '../repositories/interfaces/topic.repository.interface';
import { NotificationChannel } from '../models/preference.model';
import { UserRole } from '../models/user.model';
import { NotFoundError } from '../errors/not-found.error';
import { ForbiddenError } from '../errors/forbidden.error';

/**
 * Preference Service Implementation
 * Contains business logic for user preference operations
 * Only customers can set preferences
 */
@injectable()
export class PreferenceService implements IPreferenceService {
  constructor(
    @inject(TYPES.PreferenceRepository) private preferenceRepository: IPreferenceRepository,
    @inject(TYPES.UserService) private userService: IUserService,
    @inject(TYPES.GroupRepository) private groupRepository: IGroupRepository,
    @inject(TYPES.TopicRepository) private topicRepository: ITopicRepository
  ) {}

  /**
   * Set group preference (enable/disable) for a customer
   * Only customers can set preferences
   */
  async setGroupPreference(userId: string, groupId: string, enabled: boolean): Promise<void> {
    // Verify user exists and is a customer
    const user = await this.userService.getUserById(userId);
    if (user.role !== UserRole.CUSTOMER) {
      throw new ForbiddenError('Only customers can set preferences');
    }

    // Verify group exists
    const group = await this.groupRepository.findById(groupId);
    if (!group) {
      throw new NotFoundError(`Group with ID ${groupId} not found`);
    }

    // Verify group belongs to user's organization
    if (group.organizationId.toString() !== user.organizationId.toString()) {
      throw new ForbiddenError('Group does not belong to user\'s organization');
    }

    await this.preferenceRepository.setGroupPreference(
      userId,
      groupId,
      user.organizationId.toString(),
      enabled
    );
  }

  /**
   * Set topic channel preference (enable/disable) for a customer
   * Only customers can set preferences
   */
  async setTopicChannelPreference(
    userId: string,
    topicId: string,
    channel: NotificationChannel,
    enabled: boolean
  ): Promise<void> {
    // Verify user exists and is a customer
    const user = await this.userService.getUserById(userId);
    if (user.role !== UserRole.CUSTOMER) {
      throw new ForbiddenError('Only customers can set preferences');
    }

    // Verify topic exists
    const topic = await this.topicRepository.findById(topicId);
    if (!topic) {
      throw new NotFoundError(`Topic with ID ${topicId} not found`);
    }

    // Verify topic belongs to user's organization
    if (topic.organizationId.toString() !== user.organizationId.toString()) {
      throw new ForbiddenError('Topic does not belong to user\'s organization');
    }

    // Validate channel
    if (!Object.values(NotificationChannel).includes(channel)) {
      throw new Error('Invalid notification channel');
    }

    await this.preferenceRepository.setTopicChannelPreference(
      userId,
      topicId,
      user.organizationId.toString(),
      channel,
      enabled
    );
  }

  /**
   * Get all preferences for a user in a grouped structure
   * Returns: Group → Topics → Channel preferences
   */
  async getUserPreferences(userId: string): Promise<any> {
    // Verify user exists
    const user = await this.userService.getUserById(userId);

    // Get all groups in the organization
    const groups = await this.groupRepository.findByOrganizationId(user.organizationId.toString());
    
    // Get all topics in the organization
    const topics = await this.topicRepository.findByOrganizationId(user.organizationId.toString());

    // Get all group preferences for the user
    const groupPreferences = await this.preferenceRepository.getGroupPreferencesByUser(userId);
    const groupPreferenceMap = new Map(
      groupPreferences.map(gp => [gp.groupId.toString(), gp.enabled])
    );

    // Get all topic channel preferences for the user
    const topicChannelPreferences = await this.preferenceRepository.getTopicChannelPreferencesByUser(userId);
    const topicChannelPreferenceMap = new Map(
      topicChannelPreferences.map(tcp => [
        `${tcp.topicId.toString()}_${tcp.channel}`,
        tcp.enabled
      ])
    );

    // Build grouped structure
    const result = groups.map(group => {
      const groupEnabled = groupPreferenceMap.get(group._id.toString()) ?? true; // Default enabled
      
      const groupTopics = topics
        .filter(topic => topic.groupId.toString() === group._id.toString())
        .map(topic => {
          const channelPreferences: Record<string, boolean> = {};
          
          // Initialize all channels as disabled (default)
          Object.values(NotificationChannel).forEach(channel => {
            const key = `${topic._id.toString()}_${channel}`;
            channelPreferences[channel] = topicChannelPreferenceMap.get(key) ?? false;
          });

          return {
            id: topic._id.toString(),
            name: topic.name,
            channels: channelPreferences,
          };
        });

      return {
        id: group._id.toString(),
        name: group.name,
        enabled: groupEnabled,
        topics: groupTopics,
      };
    });

    return {
      userId: user._id.toString(),
      organizationId: user.organizationId.toString(),
      groups: result,
    };
  }
}

