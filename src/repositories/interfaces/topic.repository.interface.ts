import { ITopic } from '../../models/topic.model';

/**
 * Topic Repository Interface
 * Defines data access operations for notification topics
 */
export interface ITopicRepository {
  create(data: { name: string; groupId: string; organizationId: string }): Promise<ITopic>;
  findById(id: string): Promise<ITopic | null>;
  findByGroupId(groupId: string): Promise<ITopic[]>;
  findByOrganizationId(organizationId: string): Promise<ITopic[]>;
  findByIdAndOrganizationId(id: string, organizationId: string): Promise<ITopic | null>;
}

