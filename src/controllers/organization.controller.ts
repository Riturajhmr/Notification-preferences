import { injectable, inject } from 'inversify';
import { Request, Response, Router } from 'express';
import { TYPES } from '../config/types';
import { IOrganizationService } from '../services/interfaces/organization.service.interface';

/**
 * Organization Controller
 * Handles HTTP requests for organization operations
 */
@injectable()
export class OrganizationController {
  private router: Router;

  constructor(
    @inject(TYPES.OrganizationService) private organizationService: IOrganizationService
  ) {
    this.router = Router();
    this.setupRoutes();
  }

  /**
   * Setup all routes for organization endpoints
   */
  private setupRoutes(): void {
    this.router.post('/', this.createOrganization.bind(this));
    this.router.get('/:id', this.getOrganizationById.bind(this));
    this.router.get('/', this.getAllOrganizations.bind(this));
  }

  /**
   * Get Express router instance
   */
  getRouter(): Router {
    return this.router;
  }

  /**
   * POST /api/organizations
   * Create a new organization
   */
  private async createOrganization(req: Request, res: Response): Promise<void> {
    try {
      const { name } = req.body;
      if (!name) {
        res.status(400).json({ error: 'Organization name is required' });
        return;
      }

      const organization = await this.organizationService.createOrganization(name);
      res.status(201).json(organization);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/organizations/:id
   * Get organization by ID
   */
  private async getOrganizationById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const organization = await this.organizationService.getOrganizationById(id);
      res.json(organization);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/organizations
   * Get all organizations
   */
  private async getAllOrganizations(req: Request, res: Response): Promise<void> {
    try {
      const organizations = await this.organizationService.getAllOrganizations();
      res.json(organizations);
    } catch (error: any) {
      throw error;
    }
  }
}

