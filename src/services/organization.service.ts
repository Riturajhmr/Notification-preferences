import { injectable, inject } from 'inversify';
import { TYPES } from '../config/types';
import { IOrganizationService } from './interfaces/organization.service.interface';
import { IOrganizationRepository } from '../repositories/interfaces/organization.repository.interface';
import { IOrganization } from '../models/organization.model';
import { NotFoundError } from '../errors/not-found.error';

/**
 * Organization Service Implementation
 * Contains business logic for organization operations
 */
@injectable()
export class OrganizationService implements IOrganizationService {
  constructor(
    @inject(TYPES.OrganizationRepository) private organizationRepository: IOrganizationRepository
  ) {}

  /**
   * Create a new organization
   */
  async createOrganization(name: string): Promise<IOrganization> {
    if (!name || name.trim().length === 0) {
      throw new Error('Organization name is required');
    }
    return await this.organizationRepository.create({ name: name.trim() });
  }

  /**
   * Get organization by ID
   * Throws NotFoundError if organization doesn't exist
   */
  async getOrganizationById(id: string): Promise<IOrganization> {
    const organization = await this.organizationRepository.findById(id);
    if (!organization) {
      throw new NotFoundError(`Organization with ID ${id} not found`);
    }
    return organization;
  }

  /**
   * Get all organizations
   */
  async getAllOrganizations(): Promise<IOrganization[]> {
    return await this.organizationRepository.findAll();
  }
}

