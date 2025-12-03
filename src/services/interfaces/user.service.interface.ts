import { IUser, UserRole } from '../../models/user.model';

/**
 * User Service Interface
 * Defines business logic operations for users
 */
export interface IUserService {
  createUser(email: string, organizationId: string, role: UserRole): Promise<IUser>;
  getUserById(id: string): Promise<IUser>;
  getUsersByOrganization(organizationId: string): Promise<IUser[]>;
  getCustomersByOrganization(organizationId: string): Promise<IUser[]>;
}

