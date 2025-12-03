import { injectable } from 'inversify';
import { ITopicRepository } from './interfaces/topic.repository.interface';
import { Topic, ITopic } from '../models/topic.model';
import mongoose from 'mongoose';

/**
 * Topic Repository Implementation
 * Handles all database operations for notification topics
 */
@injectable()
export class TopicRepository implements ITopicRepository {
  /**
   * Create a new notification topic
   */
  async create(data: { name: string; groupId: string; organizationId: string }): Promise<ITopic> {
    const topic = new Topic({
      ...data,
      groupId: new mongoose.Types.ObjectId(data.groupId),
      organizationId: new mongoose.Types.ObjectId(data.organizationId),
    });
    return await topic.save();
  }

  /**
   * Find topic by ID
   */
  async findById(id: string): Promise<ITopic | null> {
    return await Topic.findById(id);
  }

  /**
   * Find all topics in a group
   */
  async findByGroupId(groupId: string): Promise<ITopic[]> {
    return await Topic.find({
      groupId: new mongoose.Types.ObjectId(groupId),
    });
  }

  /**
   * Find all topics in an organization
   */
  async findByOrganizationId(organizationId: string): Promise<ITopic[]> {
    return await Topic.find({
      organizationId: new mongoose.Types.ObjectId(organizationId),
    });
  }

  /**
   * Find topic by ID and organization ID (for security/validation)
   */
  async findByIdAndOrganizationId(id: string, organizationId: string): Promise<ITopic | null> {
    return await Topic.findOne({
      _id: new mongoose.Types.ObjectId(id),
      organizationId: new mongoose.Types.ObjectId(organizationId),
    });
  }
}

