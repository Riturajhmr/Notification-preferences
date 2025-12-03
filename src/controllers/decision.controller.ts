import { injectable, inject } from 'inversify';
import { Request, Response, Router } from 'express';
import { TYPES } from '../config/types';
import { IDecisionService } from '../services/interfaces/decision.service.interface';
import { NotificationChannel } from '../models/preference.model';

/**
 * Decision Controller
 * Handles HTTP requests for notification decision logic
 * This is the core endpoint that determines if a notification should be allowed
 */
@injectable()
export class DecisionController {
  private router: Router;

  constructor(
    @inject(TYPES.DecisionService) private decisionService: IDecisionService
  ) {
    this.router = Router();
    this.setupRoutes();
  }

  /**
   * Setup all routes for decision endpoints
   */
  private setupRoutes(): void {
    this.router.post('/check', this.checkNotification.bind(this));
  }

  /**
   * Get Express router instance
   */
  getRouter(): Router {
    return this.router;
  }

  /**
   * POST /api/decision/check
   * Check if a notification should be allowed for a user, topic, and channel
   * Body: { userId, topicId, channel }
   * Returns: { allowed: boolean }
   * 
   * This is the core decision logic endpoint that implements the rules:
   * 1. If group is disabled → blocked
   * 2. If group is enabled → check topic/channel preference
   *    - If channel enabled → allowed
   *    - If channel disabled/not set → blocked (default)
   */
  private async checkNotification(req: Request, res: Response): Promise<void> {
    try {
      const { userId, topicId, channel } = req.body;
      
      if (!userId || !topicId || !channel) {
        res.status(400).json({ 
          error: 'UserId, topicId, and channel are required' 
        });
        return;
      }

      // Validate channel
      if (!Object.values(NotificationChannel).includes(channel)) {
        res.status(400).json({ 
          error: 'Invalid channel. Must be one of: email, sms, push, in_app, chat, whatsapp' 
        });
        return;
      }

      const decision = await this.decisionService.decide(userId, topicId, channel);
      res.json(decision);
    } catch (error: any) {
      throw error;
    }
  }
}

