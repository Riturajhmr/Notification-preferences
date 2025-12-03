import { injectable } from 'inversify';
import { IGroupRepository } from './interfaces/group.repository.interface';
import { Group, IGroup } from '../models/group.model';
import mongoose from 'mongoose';

/**
 * Group Repository Implementation
 * Handles all database operations for notification groups
 */
@injectable()
export class GroupRepository implements IGroupRepository {
  /**
   * Create a new notification group
   */
  async create(data: { name: string; organizationId: string }): Promise<IGroup> {
    const group = new Group({
      ...data,
      organizationId: new mongoose.Types.ObjectId(data.organizationId),
    });
    return await group.save();
  }

  /**
   * Find group by ID
   */
  async findById(id: string): Promise<IGroup | null> {
    return await Group.findById(id);
  }

  /**
   * Find all groups in an organization
   */
  async findByOrganizationId(organizationId: string): Promise<IGroup[]> {
    return await Group.find({
      organizationId: new mongoose.Types.ObjectId(organizationId),
    });
  }

  /**
   * Find group by ID and organization ID (for security/validation)
   */
  async findByIdAndOrganizationId(id: string, organizationId: string): Promise<IGroup | null> {
    return await Group.findOne({
      _id: new mongoose.Types.ObjectId(id),
      organizationId: new mongoose.Types.ObjectId(organizationId),
    });
  }
}

