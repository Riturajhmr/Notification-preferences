import { injectable, inject } from 'inversify';
import { Request, Response, Router } from 'express';
import { TYPES } from '../config/types';
import { IPreferenceService } from '../services/interfaces/preference.service.interface';
import { NotificationChannel } from '../models/preference.model';

/**
 * Preference Controller
 * Handles HTTP requests for user preference operations
 */
@injectable()
export class PreferenceController {
  private router: Router;

  constructor(
    @inject(TYPES.PreferenceService) private preferenceService: IPreferenceService
  ) {
    this.router = Router();
    this.setupRoutes();
  }

  /**
   * Setup all routes for preference endpoints
   */
  private setupRoutes(): void {
    this.router.put('/group', this.setGroupPreference.bind(this));
    this.router.put('/topic-channel', this.setTopicChannelPreference.bind(this));
    this.router.get('/user/:userId', this.getUserPreferences.bind(this));
  }

  /**
   * Get Express router instance
   */
  getRouter(): Router {
    return this.router;
  }

  /**
   * PUT /api/preferences/group
   * Set group preference (enable/disable) for a customer
   * Body: { userId, groupId, enabled }
   */
  private async setGroupPreference(req: Request, res: Response): Promise<void> {
    try {
      const { userId, groupId, enabled } = req.body;
      
      if (userId === undefined || groupId === undefined || enabled === undefined) {
        res.status(400).json({ error: 'UserId, groupId, and enabled are required' });
        return;
      }

      if (typeof enabled !== 'boolean') {
        res.status(400).json({ error: 'Enabled must be a boolean' });
        return;
      }

      await this.preferenceService.setGroupPreference(userId, groupId, enabled);
      res.json({ message: 'Group preference updated successfully' });
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * PUT /api/preferences/topic-channel
   * Set topic channel preference (enable/disable) for a customer
   * Body: { userId, topicId, channel, enabled }
   */
  private async setTopicChannelPreference(req: Request, res: Response): Promise<void> {
    try {
      const { userId, topicId, channel, enabled } = req.body;
      
      if (userId === undefined || topicId === undefined || channel === undefined || enabled === undefined) {
        res.status(400).json({ error: 'UserId, topicId, channel, and enabled are required' });
        return;
      }

      if (!Object.values(NotificationChannel).includes(channel)) {
        res.status(400).json({ 
          error: 'Invalid channel. Must be one of: email, sms, push, in_app, chat, whatsapp' 
        });
        return;
      }

      if (typeof enabled !== 'boolean') {
        res.status(400).json({ error: 'Enabled must be a boolean' });
        return;
      }

      await this.preferenceService.setTopicChannelPreference(userId, topicId, channel, enabled);
      res.json({ message: 'Topic channel preference updated successfully' });
    } catch (error: any) {
      throw error;
    }
  }

  /**
   * GET /api/preferences/user/:userId
   * Get all preferences for a user in grouped structure
   */
  private async getUserPreferences(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const preferences = await this.preferenceService.getUserPreferences(userId);
      res.json(preferences);
    } catch (error: any) {
      throw error;
    }
  }
}

