import { injectable, inject } from 'inversify';
import { TYPES } from '../config/types';
import { IGroupService } from './interfaces/group.service.interface';
import { IGroupRepository } from '../repositories/interfaces/group.repository.interface';
import { ITopicRepository } from '../repositories/interfaces/topic.repository.interface';
import { IUserService } from './interfaces/user.service.interface';
import { IOrganizationService } from './interfaces/organization.service.interface';
import { IGroup } from '../models/group.model';
import { ITopic } from '../models/topic.model';
import { UserRole } from '../models/user.model';
import { NotFoundError } from '../errors/not-found.error';
import { ForbiddenError } from '../errors/forbidden.error';

/**
 * Group Service Implementation
 * Contains business logic for notification group operations
 * Only admins can create groups
 */
@injectable()
export class GroupService implements IGroupService {
  constructor(
    @inject(TYPES.GroupRepository) private groupRepository: IGroupRepository,
    @inject(TYPES.TopicRepository) private topicRepository: ITopicRepository,
    @inject(TYPES.UserService) private userService: IUserService,
    @inject(TYPES.OrganizationService) private organizationService: IOrganizationService
  ) {}

  /**
   * Create a new notification group
   * Only admins can create groups
   */
  async createGroup(name: string, organizationId: string, userId: string): Promise<IGroup> {
    if (!name || name.trim().length === 0) {
      throw new Error('Group name is required');
    }

    // Verify organization exists
    await this.organizationService.getOrganizationById(organizationId);

    // Verify user exists and is an admin
    const user = await this.userService.getUserById(userId);
    if (user.organizationId.toString() !== organizationId) {
      throw new ForbiddenError('User does not belong to this organization');
    }
    if (user.role !== UserRole.ADMIN) {
      throw new ForbiddenError('Only admins can create groups');
    }

    return await this.groupRepository.create({ name: name.trim(), organizationId });
  }

  /**
   * Get group by ID
   * Throws NotFoundError if group doesn't exist
   */
  async getGroupById(id: string): Promise<IGroup> {
    const group = await this.groupRepository.findById(id);
    if (!group) {
      throw new NotFoundError(`Group with ID ${id} not found`);
    }
    return group;
  }

  /**
   * Get all groups in an organization
   */
  async getGroupsByOrganization(organizationId: string): Promise<IGroup[]> {
    // Verify organization exists
    await this.organizationService.getOrganizationById(organizationId);
    return await this.groupRepository.findByOrganizationId(organizationId);
  }

  /**
   * Get all groups with their topics in an organization
   * This is used to fetch groups and topics together (requirement #2)
   */
  async getGroupsWithTopics(organizationId: string): Promise<Array<IGroup & { topics: ITopic[] }>> {
    // Verify organization exists
    await this.organizationService.getOrganizationById(organizationId);
    
    // Get all groups in the organization
    const groups = await this.groupRepository.findByOrganizationId(organizationId);
    
    // Get all topics in the organization
    const topics = await this.topicRepository.findByOrganizationId(organizationId);
    
    // Group topics by their groupId
    const topicsByGroupId = new Map<string, ITopic[]>();
    topics.forEach(topic => {
      const groupId = topic.groupId.toString();
      if (!topicsByGroupId.has(groupId)) {
        topicsByGroupId.set(groupId, []);
      }
      topicsByGroupId.get(groupId)!.push(topic);
    });
    
    // Combine groups with their topics
    // Cast to the expected type since toObject() returns a plain object that matches IGroup structure
    return groups.map(group => ({
      ...group.toObject(),
      topics: topicsByGroupId.get(group._id.toString()) || [],
    })) as Array<IGroup & { topics: ITopic[] }>;
  }
}

