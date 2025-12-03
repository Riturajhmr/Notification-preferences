import { injectable, inject } from 'inversify';
import { Request, Response, Router } from 'express';
import { TYPES } from '../config/types';
import { ITopicService } from '../services/interfaces/topic.service.interface';

/**
 * Topic Controller
 * Handles HTTP requests for notification topic operations
 */
@injectable()
export class TopicController {
  private router: Router;

  constructor(
    @inject(TYPES.TopicService) private topicService: ITopicService
  ) {
    this.router = Router();
    this.setupRoutes();
  }

  /**
   * Setup all routes for topic endpoints
   */
  private setupRoutes(): void {
    this.router.post('/', this.createTopic.bind(this));
    this.router.get('/:id', this.getTopicById.bind(this));
    this.router.get('/group/:groupId', this.getTopicsByGroup.bind(this));
    this.router.get('/organization/:organizationId', this.getTopicsByOrganization.bind(this));
  }

  /**
   * Get Express router instance
   */
  getRouter(): Router {
    return this.router;
  }

  /**
   * POST /api/topics
   * Create a new notification topic (Admin only)
   * Body: { name, groupId, organizationId, userId }
   */
  private async createTopic(req: Request, res: Response): Promise<void> {
    try {
      const { name, groupId, organizationId, userId } = req.body;
      
      if (!name || !groupId || !organizationId || !userId) {
        res.status(400).json({ error: 'Name, groupId, organizationId, and userId are required' });
        return;
      }

      const topic = await this.topicService.createTopic(name, groupId, organizationId, userId);
      res.status(201).json(topic);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/topics/:id
   * Get topic by ID
   */
  private async getTopicById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const topic = await this.topicService.getTopicById(id);
      res.json(topic);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/topics/group/:groupId
   * Get all topics in a group
   */
  private async getTopicsByGroup(req: Request, res: Response): Promise<void> {
    try {
      const { groupId } = req.params;
      const topics = await this.topicService.getTopicsByGroup(groupId);
      res.json(topics);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/topics/organization/:organizationId
   * Get all topics in an organization
   */
  private async getTopicsByOrganization(req: Request, res: Response): Promise<void> {
    try {
      const { organizationId } = req.params;
      const topics = await this.topicService.getTopicsByOrganization(organizationId);
      res.json(topics);
    } catch (error: any) {
      throw error;
    }
  }
}

