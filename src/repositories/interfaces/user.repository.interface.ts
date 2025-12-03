import { IUser, UserRole } from '../../models/user.model';

/**
 * User Repository Interface
 * Defines data access operations for users
 */
export interface IUserRepository {
  create(data: { email: string; organizationId: string; role: UserRole }): Promise<IUser>;
  findById(id: string): Promise<IUser | null>;
  findByEmailAndOrganization(email: string, organizationId: string): Promise<IUser | null>;
  findByOrganizationId(organizationId: string): Promise<IUser[]>;
  findByOrganizationIdAndRole(organizationId: string, role: UserRole): Promise<IUser[]>;
}

