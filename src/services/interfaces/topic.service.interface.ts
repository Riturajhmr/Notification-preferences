import { ITopic } from '../../models/topic.model';

/**
 * Topic Service Interface
 * Defines business logic operations for notification topics
 */
export interface ITopicService {
  createTopic(name: string, groupId: string, organizationId: string, userId: string): Promise<ITopic>;
  getTopicById(id: string): Promise<ITopic>;
  getTopicsByGroup(groupId: string): Promise<ITopic[]>;
  getTopicsByOrganization(organizationId: string): Promise<ITopic[]>;
}

