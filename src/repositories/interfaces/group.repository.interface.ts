import { IGroup } from '../../models/group.model';

/**
 * Group Repository Interface
 * Defines data access operations for notification groups
 */
export interface IGroupRepository {
  create(data: { name: string; organizationId: string }): Promise<IGroup>;
  findById(id: string): Promise<IGroup | null>;
  findByOrganizationId(organizationId: string): Promise<IGroup[]>;
  findByIdAndOrganizationId(id: string, organizationId: string): Promise<IGroup | null>;
}

