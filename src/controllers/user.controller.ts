import { injectable, inject } from 'inversify';
import { Request, Response, Router } from 'express';
import { TYPES } from '../config/types';
import { IUserService } from '../services/interfaces/user.service.interface';
import { UserRole } from '../models/user.model';

/**
 * User Controller
 * Handles HTTP requests for user operations
 */
@injectable()
export class UserController {
  private router: Router;

  constructor(
    @inject(TYPES.UserService) private userService: IUserService
  ) {
    this.router = Router();
    this.setupRoutes();
  }

  /**
   * Setup all routes for user endpoints
   */
  private setupRoutes(): void {
    this.router.post('/', this.createUser.bind(this));
    this.router.get('/:id', this.getUserById.bind(this));
    this.router.get('/organization/:organizationId', this.getUsersByOrganization.bind(this));
    this.router.get('/organization/:organizationId/customers', this.getCustomersByOrganization.bind(this));
  }

  /**
   * Get Express router instance
   */
  getRouter(): Router {
    return this.router;
  }

  /**
   * POST /api/users
   * Create a new user
   */
  private async createUser(req: Request, res: Response): Promise<void> {
    try {
      const { email, organizationId, role } = req.body;
      
      if (!email || !organizationId || !role) {
        res.status(400).json({ error: 'Email, organizationId, and role are required' });
        return;
      }

      if (!Object.values(UserRole).includes(role)) {
        res.status(400).json({ error: 'Invalid role. Must be "admin" or "customer"' });
        return;
      }

      const user = await this.userService.createUser(email, organizationId, role);
      res.status(201).json(user);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/users/:id
   * Get user by ID
   */
  private async getUserById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const user = await this.userService.getUserById(id);
      res.json(user);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/users/organization/:organizationId
   * Get all users in an organization
   */
  private async getUsersByOrganization(req: Request, res: Response): Promise<void> {
    try {
      const { organizationId } = req.params;
      const users = await this.userService.getUsersByOrganization(organizationId);
      res.json(users);
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/users/organization/:organizationId/customers
   * Get all customers in an organization
   */
  private async getCustomersByOrganization(req: Request, res: Response): Promise<void> {
    try {
      const { organizationId } = req.params;
      const customers = await this.userService.getCustomersByOrganization(organizationId);
      res.json(customers);
    } catch (error: any) {
      throw error;
    }
  }
}

