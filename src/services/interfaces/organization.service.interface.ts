import { IOrganization } from '../../models/organization.model';

/**
 * Organization Service Interface
 * Defines business logic operations for organizations
 */
export interface IOrganizationService {
  createOrganization(name: string): Promise<IOrganization>;
  getOrganizationById(id: string): Promise<IOrganization>;
  getAllOrganizations(): Promise<IOrganization[]>;
}

