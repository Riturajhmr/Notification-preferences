import { Container } from 'inversify';
import { TYPES } from './types';
import { App } from '../app';

// Repositories
import { IOrganizationRepository } from '../repositories/interfaces/organization.repository.interface';
import { OrganizationRepository } from '../repositories/organization.repository';
import { IUserRepository } from '../repositories/interfaces/user.repository.interface';
import { UserRepository } from '../repositories/user.repository';
import { IGroupRepository } from '../repositories/interfaces/group.repository.interface';
import { GroupRepository } from '../repositories/group.repository';
import { ITopicRepository } from '../repositories/interfaces/topic.repository.interface';
import { TopicRepository } from '../repositories/topic.repository';
import { IPreferenceRepository } from '../repositories/interfaces/preference.repository.interface';
import { PreferenceRepository } from '../repositories/preference.repository';

// Services
import { IOrganizationService } from '../services/interfaces/organization.service.interface';
import { OrganizationService } from '../services/organization.service';
import { IUserService } from '../services/interfaces/user.service.interface';
import { UserService } from '../services/user.service';
import { IGroupService } from '../services/interfaces/group.service.interface';
import { GroupService } from '../services/group.service';
import { ITopicService } from '../services/interfaces/topic.service.interface';
import { TopicService } from '../services/topic.service';
import { IPreferenceService } from '../services/interfaces/preference.service.interface';
import { PreferenceService } from '../services/preference.service';
import { IDecisionService } from '../services/interfaces/decision.service.interface';
import { DecisionService } from '../services/decision.service';

// Controllers
import { OrganizationController } from '../controllers/organization.controller';
import { UserController } from '../controllers/user.controller';
import { GroupController } from '../controllers/group.controller';
import { TopicController } from '../controllers/topic.controller';
import { PreferenceController } from '../controllers/preference.controller';
import { DecisionController } from '../controllers/decision.controller';

// Database
import { Database } from '../database/database';

/**
 * Inversify IoC Container Configuration
 * This sets up dependency injection for all services, repositories, and controllers
 */
export const container = new Container();

// Database
container.bind<Database>(TYPES.Database).to(Database).inSingletonScope();

// Repositories
container.bind<IOrganizationRepository>(TYPES.OrganizationRepository).to(OrganizationRepository);
container.bind<IUserRepository>(TYPES.UserRepository).to(UserRepository);
container.bind<IGroupRepository>(TYPES.GroupRepository).to(GroupRepository);
container.bind<ITopicRepository>(TYPES.TopicRepository).to(TopicRepository);
container.bind<IPreferenceRepository>(TYPES.PreferenceRepository).to(PreferenceRepository);

// Services
container.bind<IOrganizationService>(TYPES.OrganizationService).to(OrganizationService);
container.bind<IUserService>(TYPES.UserService).to(UserService);
container.bind<IGroupService>(TYPES.GroupService).to(GroupService);
container.bind<ITopicService>(TYPES.TopicService).to(TopicService);
container.bind<IPreferenceService>(TYPES.PreferenceService).to(PreferenceService);
container.bind<IDecisionService>(TYPES.DecisionService).to(DecisionService);

// Controllers
container.bind<OrganizationController>(TYPES.OrganizationController).to(OrganizationController);
container.bind<UserController>(TYPES.UserController).to(UserController);
container.bind<GroupController>(TYPES.GroupController).to(GroupController);
container.bind<TopicController>(TYPES.TopicController).to(TopicController);
container.bind<PreferenceController>(TYPES.PreferenceController).to(PreferenceController);
container.bind<DecisionController>(TYPES.DecisionController).to(DecisionController);

// App
container.bind<App>(TYPES.App).to(App);

