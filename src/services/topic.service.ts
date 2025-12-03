import { injectable, inject } from 'inversify';
import { TYPES } from '../config/types';
import { ITopicService } from './interfaces/topic.service.interface';
import { ITopicRepository } from '../repositories/interfaces/topic.repository.interface';
import { IGroupRepository } from '../repositories/interfaces/group.repository.interface';
import { IUserService } from './interfaces/user.service.interface';
import { IOrganizationService } from './interfaces/organization.service.interface';
import { ITopic } from '../models/topic.model';
import { UserRole } from '../models/user.model';
import { NotFoundError } from '../errors/not-found.error';
import { ForbiddenError } from '../errors/forbidden.error';

/**
 * Topic Service Implementation
 * Contains business logic for notification topic operations
 * Only admins can create topics
 */
@injectable()
export class TopicService implements ITopicService {
  constructor(
    @inject(TYPES.TopicRepository) private topicRepository: ITopicRepository,
    @inject(TYPES.GroupRepository) private groupRepository: IGroupRepository,
    @inject(TYPES.UserService) private userService: IUserService,
    @inject(TYPES.OrganizationService) private organizationService: IOrganizationService
  ) {}

  /**
   * Create a new notification topic
   * Only admins can create topics
   * Topic must belong to exactly one group
   */
  async createTopic(name: string, groupId: string, organizationId: string, userId: string): Promise<ITopic> {
    if (!name || name.trim().length === 0) {
      throw new Error('Topic name is required');
    }

    // Verify organization exists
    await this.organizationService.getOrganizationById(organizationId);

    // Verify group exists and belongs to the organization
    const group = await this.groupRepository.findByIdAndOrganizationId(groupId, organizationId);
    if (!group) {
      throw new NotFoundError(`Group with ID ${groupId} not found in this organization`);
    }

    // Verify user exists and is an admin
    const user = await this.userService.getUserById(userId);
    if (user.organizationId.toString() !== organizationId) {
      throw new ForbiddenError('User does not belong to this organization');
    }
    if (user.role !== UserRole.ADMIN) {
      throw new ForbiddenError('Only admins can create topics');
    }

    return await this.topicRepository.create({ name: name.trim(), groupId, organizationId });
  }

  /**
   * Get topic by ID
   * Throws NotFoundError if topic doesn't exist
   */
  async getTopicById(id: string): Promise<ITopic> {
    const topic = await this.topicRepository.findById(id);
    if (!topic) {
      throw new NotFoundError(`Topic with ID ${id} not found`);
    }
    return topic;
  }

  /**
   * Get all topics in a group
   */
  async getTopicsByGroup(groupId: string): Promise<ITopic[]> {
    // Verify group exists
    await this.groupRepository.findById(groupId);
    return await this.topicRepository.findByGroupId(groupId);
  }

  /**
   * Get all topics in an organization
   */
  async getTopicsByOrganization(organizationId: string): Promise<ITopic[]> {
    // Verify organization exists
    await this.organizationService.getOrganizationById(organizationId);
    return await this.topicRepository.findByOrganizationId(organizationId);
  }
}

