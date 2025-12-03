import { injectable, inject } from 'inversify';
import { Request, Response, Router } from 'express';
import { TYPES } from '../config/types';
import { IGroupService } from '../services/interfaces/group.service.interface';

/**
 * Group Controller
 * Handles HTTP requests for notification group operations
 */
@injectable()
export class GroupController {
  private router: Router;

  constructor(
    @inject(TYPES.GroupService) private groupService: IGroupService
  ) {
    this.router = Router();
    this.setupRoutes();
  }

  /**
   * Setup all routes for group endpoints
   */
  private setupRoutes(): void {
    this.router.post('/', this.createGroup.bind(this));
    this.router.get('/:id', this.getGroupById.bind(this));
    this.router.get('/organization/:organizationId', this.getGroupsByOrganization.bind(this));
    this.router.get('/organization/:organizationId/with-topics', this.getGroupsWithTopics.bind(this));
  }

  /**
   * Get Express router instance
   */
  getRouter(): Router {
    return this.router;
  }

  /**
   * POST /api/groups
   * Create a new notification group (Admin only)
   * Body: { name, organizationId, userId }
   */
  private async createGroup(req: Request, res: Response): Promise<void> {
    try {
      const { name, organizationId, userId } = req.body;
      
      if (!name || !organizationId || !userId) {
        res.status(400).json({ error: 'Name, organizationId, and userId are required' });
        return;
      }

      const group = await this.groupService.createGroup(name, organizationId, userId);
      res.status(201).json(group);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/groups/:id
   * Get group by ID
   */
  private async getGroupById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const group = await this.groupService.getGroupById(id);
      res.json(group);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/groups/organization/:organizationId
   * Get all groups in an organization
   */
  private async getGroupsByOrganization(req: Request, res: Response): Promise<void> {
    try {
      const { organizationId } = req.params;
      const groups = await this.groupService.getGroupsByOrganization(organizationId);
      res.json(groups);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/groups/organization/:organizationId/with-topics
   * Get all groups with their topics in an organization
   * This endpoint satisfies requirement #2: Fetch all groups and its topic under an organization
   */
  private async getGroupsWithTopics(req: Request, res: Response): Promise<void> {
    try {
      const { organizationId } = req.params;
      const groupsWithTopics = await this.groupService.getGroupsWithTopics(organizationId);
      res.json(groupsWithTopics);
    } catch (error: any) {
      throw error;
    }
  }
}

