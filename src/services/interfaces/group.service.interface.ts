import { IGroup } from '../../models/group.model';
import { ITopic } from '../../models/topic.model';

/**
 * Group Service Interface
 * Defines business logic operations for notification groups
 */
export interface IGroupService {
  createGroup(name: string, organizationId: string, userId: string): Promise<IGroup>;
  getGroupById(id: string): Promise<IGroup>;
  getGroupsByOrganization(organizationId: string): Promise<IGroup[]>;
  getGroupsWithTopics(organizationId: string): Promise<Array<IGroup & { topics: ITopic[] }>>;
}

