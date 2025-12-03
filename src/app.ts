import { injectable, inject } from 'inversify';
import express, { Express } from 'express';
import cors from 'cors';
import { TYPES } from './config/types';
import { OrganizationController } from './controllers/organization.controller';
import { UserController } from './controllers/user.controller';
import { GroupController } from './controllers/group.controller';
import { TopicController } from './controllers/topic.controller';
import { PreferenceController } from './controllers/preference.controller';
import { DecisionController } from './controllers/decision.controller';
import { errorHandler } from './middleware/error-handler.middleware';

/**
 * Main Application class that initializes Express app
 * and sets up all routes and middleware
 */
@injectable()
export class App {
  constructor(
    @inject(TYPES.OrganizationController) private organizationController: OrganizationController,
    @inject(TYPES.UserController) private userController: UserController,
    @inject(TYPES.GroupController) private groupController: GroupController,
    @inject(TYPES.TopicController) private topicController: TopicController,
    @inject(TYPES.PreferenceController) private preferenceController: PreferenceController,
    @inject(TYPES.DecisionController) private decisionController: DecisionController
  ) {}

  /**
   * Initialize Express application with middleware and routes
   */
  initialize(app: Express): void {
    // Middleware
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Health check endpoint
    app.get('/health', (req: express.Request, res: express.Response) => {
      res.json({ status: 'ok', message: 'Notification Preference Service is running' });
    });

    // API Routes
    app.use('/api/organizations', this.organizationController.getRouter());
    app.use('/api/users', this.userController.getRouter());
    app.use('/api/groups', this.groupController.getRouter());
    app.use('/api/topics', this.topicController.getRouter());
    app.use('/api/preferences', this.preferenceController.getRouter());
    app.use('/api/decision', this.decisionController.getRouter());

    // Error handling middleware (must be last)
    app.use(errorHandler);
  }
}

