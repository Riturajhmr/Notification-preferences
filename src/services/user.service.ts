import { injectable, inject } from 'inversify';
import { TYPES } from '../config/types';
import { IUserService } from './interfaces/user.service.interface';
import { IUserRepository } from '../repositories/interfaces/user.repository.interface';
import { IOrganizationService } from './interfaces/organization.service.interface';
import { IUser, UserRole } from '../models/user.model';
import { NotFoundError } from '../errors/not-found.error';

/**
 * User Service Implementation
 * Contains business logic for user operations
 */
@injectable()
export class UserService implements IUserService {
  constructor(
    @inject(TYPES.UserRepository) private userRepository: IUserRepository,
    @inject(TYPES.OrganizationService) private organizationService: IOrganizationService
  ) {}

  /**
   * Create a new user in an organization
   * Validates that the organization exists before creating the user
   */
  async createUser(email: string, organizationId: string, role: UserRole): Promise<IUser> {
    // Validate email format
    if (!email || !email.includes('@')) {
      throw new Error('Valid email is required');
    }

    // Validate role
    if (!Object.values(UserRole).includes(role)) {
      throw new Error('Invalid user role');
    }

    // Verify organization exists
    await this.organizationService.getOrganizationById(organizationId);

    // Check if user already exists in this organization
    const existingUser = await this.userRepository.findByEmailAndOrganization(email, organizationId);
    if (existingUser) {
      throw new Error(`User with email ${email} already exists in this organization`);
    }

    return await this.userRepository.create({ email, organizationId, role });
  }

  /**
   * Get user by ID
   * Throws NotFoundError if user doesn't exist
   */
  async getUserById(id: string): Promise<IUser> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundError(`User with ID ${id} not found`);
    }
    return user;
  }

  /**
   * Get all users in an organization
   */
  async getUsersByOrganization(organizationId: string): Promise<IUser[]> {
    // Verify organization exists
    await this.organizationService.getOrganizationById(organizationId);
    return await this.userRepository.findByOrganizationId(organizationId);
  }

  /**
   * Get all customers in an organization
   */
  async getCustomersByOrganization(organizationId: string): Promise<IUser[]> {
    // Verify organization exists
    await this.organizationService.getOrganizationById(organizationId);
    return await this.userRepository.findByOrganizationIdAndRole(organizationId, UserRole.CUSTOMER);
  }
}

