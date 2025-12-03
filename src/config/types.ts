/**
 * Dependency Injection Types
 * Used for Inversify IoC container bindings
 */
export const TYPES = {
  // App
  App: Symbol.for('App'),

  // Database
  Database: Symbol.for('Database'),

  // Repositories
  OrganizationRepository: Symbol.for('OrganizationRepository'),
  UserRepository: Symbol.for('UserRepository'),
  GroupRepository: Symbol.for('GroupRepository'),
  TopicRepository: Symbol.for('TopicRepository'),
  PreferenceRepository: Symbol.for('PreferenceRepository'),

  // Services
  OrganizationService: Symbol.for('OrganizationService'),
  UserService: Symbol.for('UserService'),
  GroupService: Symbol.for('GroupService'),
  TopicService: Symbol.for('TopicService'),
  PreferenceService: Symbol.for('PreferenceService'),
  DecisionService: Symbol.for('DecisionService'),

  // Controllers
  OrganizationController: Symbol.for('OrganizationController'),
  UserController: Symbol.for('UserController'),
  GroupController: Symbol.for('GroupController'),
  TopicController: Symbol.for('TopicController'),
  PreferenceController: Symbol.for('PreferenceController'),
  DecisionController: Symbol.for('DecisionController'),
};

