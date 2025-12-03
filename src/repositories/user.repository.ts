import { injectable } from 'inversify';
import { IUserRepository } from './interfaces/user.repository.interface';
import { User, IUser, UserRole } from '../models/user.model';
import mongoose from 'mongoose';

/**
 * User Repository Implementation
 * Handles all database operations for users
 */
@injectable()
export class UserRepository implements IUserRepository {
  /**
   * Create a new user
   */
  async create(data: { email: string; organizationId: string; role: UserRole }): Promise<IUser> {
    const user = new User({
      ...data,
      organizationId: new mongoose.Types.ObjectId(data.organizationId),
    });
    return await user.save();
  }

  /**
   * Find user by ID
   */
  async findById(id: string): Promise<IUser | null> {
    return await User.findById(id);
  }

  /**
   * Find user by email and organization ID
   */
  async findByEmailAndOrganization(email: string, organizationId: string): Promise<IUser | null> {
    return await User.findOne({
      email: email.toLowerCase(),
      organizationId: new mongoose.Types.ObjectId(organizationId),
    });
  }

  /**
   * Find all users in an organization
   */
  async findByOrganizationId(organizationId: string): Promise<IUser[]> {
    return await User.find({
      organizationId: new mongoose.Types.ObjectId(organizationId),
    });
  }

  /**
   * Find users by organization ID and role
   */
  async findByOrganizationIdAndRole(organizationId: string, role: UserRole): Promise<IUser[]> {
    return await User.find({
      organizationId: new mongoose.Types.ObjectId(organizationId),
      role,
    });
  }
}

