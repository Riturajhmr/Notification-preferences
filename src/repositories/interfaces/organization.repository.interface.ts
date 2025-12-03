import { IOrganization } from '../../models/organization.model';

/**
 * Organization Repository Interface
 * Defines data access operations for organizations
 */
export interface IOrganizationRepository {
  create(data: { name: string }): Promise<IOrganization>;
  findById(id: string): Promise<IOrganization | null>;
  findAll(): Promise<IOrganization[]>;
}

