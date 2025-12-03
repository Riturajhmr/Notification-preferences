import { injectable } from 'inversify';
import { IOrganizationRepository } from './interfaces/organization.repository.interface';
import { Organization, IOrganization } from '../models/organization.model';

/**
 * Organization Repository Implementation
 * Handles all database operations for organizations
 */
@injectable()
export class OrganizationRepository implements IOrganizationRepository {
  /**
   * Create a new organization
   */
  async create(data: { name: string }): Promise<IOrganization> {
    const organization = new Organization(data);
    return await organization.save();
  }

  /**
   * Find organization by ID
   */
  async findById(id: string): Promise<IOrganization | null> {
    return await Organization.findById(id);
  }

  /**
   * Find all organizations
   */
  async findAll(): Promise<IOrganization[]> {
    return await Organization.find();
  }
}

