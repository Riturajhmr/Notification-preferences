# Notification Preference Management Service

A backend service for managing user notification preferences, similar to LinkedIn, Facebook, or Twitter. Built with Node.js, TypeScript, Express, MongoDB, and Inversify (IoC container).

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Data Models](#data-models)
- [Decision Logic](#decision-logic)
- [Testing](#testing)

## Overview

This service allows organizations to:
- Create organizations and users (Admin/Customer roles)
- Define notification groups and topics
- Allow customers to configure preferences per topic, per channel
- Make decisions about whether notifications should be allowed or blocked

### Core Features

1. **Organizations & Users**: Users belong to organizations with roles (Admin/Customer)
2. **Notification Groups**: Categories of notifications (e.g., "Account & Security", "Product Updates")
3. **Notification Topics**: Specific notification types within groups (e.g., "billing", "login_alerts")
4. **Channels**: Fixed channels - email, sms, push, in_app, chat, whatsapp
5. **Preferences**: Group-level and topic/channel-level preferences per customer
6. **Decision Logic**: Determines if a notification should be allowed based on preferences

## Architecture

The project follows a **layered architecture** with clear separation of concerns:

```
┌─────────────────┐
│   Controllers   │  ← HTTP request handling
├─────────────────┤
│    Services     │  ← Business logic
├─────────────────┤
│  Repositories   │  ← Data access
├─────────────────┤
│     Models      │  ← Data structures
└─────────────────┘
```

### Key Principles

- **SOLID Principles**: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion
- **Dependency Injection**: Using Inversify IoC container for loose coupling
- **Repository Pattern**: Abstracts data access logic
- **Service Layer**: Contains all business logic
- **Error Handling**: Centralized error handling middleware

## Technology Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB (NoSQL) with Mongoose
- **IoC Container**: Inversify
- **Validation**: express-validator, class-validator

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd atul
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/notification-preferences
   PORT=3000
   NODE_ENV=development
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system. If using local MongoDB:
   ```bash
   # On Windows (if installed as service, it should be running automatically)
   # On Linux/Mac
   mongod
   ```

5. **Build the project**
   ```bash
   npm run build
   ```

6. **Run the server**
   ```bash
   # Production mode
   npm start
   
   # Development mode (with auto-reload)
   npm run dev
   ```

7. **Verify the server is running**
   
   Visit `http://localhost:3000/health` in your browser or use curl:
   ```bash
   curl http://localhost:3000/health
   ```

   Expected response:
   ```json
   {
     "status": "ok",
     "message": "Notification Preference Service is running"
   }
   ```

## API Endpoints

### Organizations

#### Create Organization
```http
POST /api/organizations
Content-Type: application/json

{
  "name": "Acme Corp"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Acme Corp",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Get Organization by ID
```http
GET /api/organizations/:id
```

#### Get All Organizations
```http
GET /api/organizations
```

### Users

#### Create User
```http
POST /api/users
Content-Type: application/json

{
  "email": "admin@acme.com",
  "organizationId": "507f1f77bcf86cd799439011",
  "role": "admin"
}
```

**Roles**: `admin` or `customer`

#### Get User by ID
```http
GET /api/users/:id
```

#### Get Users by Organization
```http
GET /api/users/organization/:organizationId
```

#### Get Customers by Organization
```http
GET /api/users/organization/:organizationId/customers
```

### Groups

#### Create Group (Admin Only)
```http
POST /api/groups
Content-Type: application/json

{
  "name": "Account & Security",
  "organizationId": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012"
}
```

#### Get Group by ID
```http
GET /api/groups/:id
```

#### Get Groups by Organization
```http
GET /api/groups/organization/:organizationId
```

#### Get Groups with Topics
```http
GET /api/groups/organization/:organizationId/with-topics
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Account & Security",
    "organizationId": "507f1f77bcf86cd799439011",
    "topics": [
      {
        "_id": "507f1f77bcf86cd799439014",
        "name": "billing",
        "groupId": "507f1f77bcf86cd799439013"
      }
    ]
  }
]
```

### Topics

#### Create Topic (Admin Only)
```http
POST /api/topics
Content-Type: application/json

{
  "name": "billing",
  "groupId": "507f1f77bcf86cd799439013",
  "organizationId": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012"
}
```

#### Get Topic by ID
```http
GET /api/topics/:id
```

#### Get Topics by Group
```http
GET /api/topics/group/:groupId
```

#### Get Topics by Organization
```http
GET /api/topics/organization/:organizationId
```

### Preferences

#### Set Group Preference (Customer Only)
```http
PUT /api/preferences/group
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439015",
  "groupId": "507f1f77bcf86cd799439013",
  "enabled": true
}
```

#### Set Topic Channel Preference (Customer Only)
```http
PUT /api/preferences/topic-channel
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439015",
  "topicId": "507f1f77bcf86cd799439014",
  "channel": "email",
  "enabled": true
}
```

**Channels**: `email`, `sms`, `push`, `in_app`, `chat`, `whatsapp`

#### Get User Preferences
```http
GET /api/preferences/user/:userId
```

**Response:**
```json
{
  "userId": "507f1f77bcf86cd799439015",
  "organizationId": "507f1f77bcf86cd799439011",
  "groups": [
    {
      "id": "507f1f77bcf86cd799439013",
      "name": "Account & Security",
      "enabled": true,
      "topics": [
        {
          "id": "507f1f77bcf86cd799439014",
          "name": "billing",
          "channels": {
            "email": true,
            "sms": false,
            "push": true,
            "in_app": false,
            "chat": false,
            "whatsapp": false
          }
        }
      ]
    }
  ]
}
```

### Decision

#### Check Notification Decision
```http
POST /api/decision/check
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439015",
  "topicId": "507f1f77bcf86cd799439014",
  "channel": "email"
}
```

**Response:**
```json
{
  "allowed": true
}
```

## Data Models

### Organization
```typescript
{
  _id: ObjectId,
  name: string,
  createdAt: Date,
  updatedAt: Date
}
```

### User
```typescript
{
  _id: ObjectId,
  email: string,
  organizationId: ObjectId,
  role: "admin" | "customer",
  createdAt: Date,
  updatedAt: Date
}
```

### Group
```typescript
{
  _id: ObjectId,
  name: string,
  organizationId: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

### Topic
```typescript
{
  _id: ObjectId,
  name: string,
  groupId: ObjectId,
  organizationId: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

### Group Preference
```typescript
{
  _id: ObjectId,
  userId: ObjectId,
  groupId: ObjectId,
  organizationId: ObjectId,
  enabled: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Topic Channel Preference
```typescript
{
  _id: ObjectId,
  userId: ObjectId,
  topicId: ObjectId,
  organizationId: ObjectId,
  channel: "email" | "sms" | "push" | "in_app" | "chat" | "whatsapp",
  enabled: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Decision Logic

The core decision logic determines whether a notification should be allowed or blocked. The logic is implemented in `DecisionService.decide()`.

### Rules

1. **Group Disabled → Blocked**
   - If the group containing the topic is disabled for the user, the notification is **blocked** (allowed: false)
   - This applies regardless of individual topic/channel settings

2. **Group Enabled → Check Topic/Channel**
   - If the group is enabled, check the topic/channel preference
   - If the specific channel is enabled → **allowed** (allowed: true)
   - If the specific channel is disabled or not set → **blocked** (allowed: false)

### Default Behavior

- **Group Preference**: If no preference is set, the group is considered **enabled** (default)
- **Topic/Channel Preference**: If no preference is set, the channel is considered **disabled** (blocked by default)

### Decision Flow

```
┌─────────────────┐
│  User, Topic,   │
│    Channel      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Validate Input │
└────────┬────────┘
         │
         ▼
┌─────────────────┐      No
│ Group Enabled?  ├───────┼───→ Blocked
└────────┬────────┘       │
      Yes│                │
         ▼                │
┌─────────────────┐       │
│ Channel Enabled?├──No───┘
└────────┬────────┘
      Yes│
         ▼
    Allowed
```

### Example Scenarios

#### Scenario 1: Group Disabled
- Group "Marketing" is disabled for user
- Topic "offers" has email channel enabled
- **Result**: `{ allowed: false }` (group disabled overrides topic settings)

#### Scenario 2: Group Enabled, Channel Enabled
- Group "Account & Security" is enabled
- Topic "billing" has email channel enabled
- **Result**: `{ allowed: true }`

#### Scenario 3: Group Enabled, Channel Disabled
- Group "Account & Security" is enabled
- Topic "billing" has email channel disabled
- **Result**: `{ allowed: false }`

#### Scenario 4: Group Enabled, No Preference Set
- Group "Account & Security" is enabled
- Topic "billing" has no email channel preference set
- **Result**: `{ allowed: false }` (default blocked)

## Testing

### Using Postman Collection

A Postman collection is provided in `postman/notification-preferences.postman_collection.json`. 

**To import:**
1. Open Postman
2. Click **Import**
3. Select **Upload Files**
4. Choose `postman/notification-preferences.postman_collection.json`
5. Click **Import**

**Set Environment Variable:**
- The collection uses `baseUrl` variable (default: `http://localhost:3000`)
- Update it in Postman if your server runs on a different port

**Run tests in order:**
1. Health Check
2. Organizations → Create Organization
3. Users → Create Admin User, Create Customer User
4. Groups → Create Groups
5. Topics → Create Topics
6. Preferences → Set Preferences
7. Decision Logic → Run all 5 decision tests

### Manual Testing with cURL

See `CURL_COMMANDS.md` for complete cURL commands to test all endpoints.

### Test Cases

The following test cases should be verified:

1. ✅ Create organization and users
2. ✅ Admin creates groups and topics
3. ✅ Customer sets group preferences
4. ✅ Customer sets topic/channel preferences
5. ✅ Fetch customers of organization
6. ✅ Fetch all groups and topics under organization
7. ✅ Fetch user preferences in grouped structure
8. ✅ Decision: Group disabled → blocked
9. ✅ Decision: Group enabled + channel enabled → allowed
10. ✅ Decision: Group enabled + channel disabled → blocked
11. ✅ Decision: No preference set → blocked (default)
12. ✅ Invalid user/topic/channel → proper error handling

## Project Structure

```
src/
├── config/              # Inversify configuration and types
├── controllers/         # HTTP request handlers
├── database/            # Database connection
├── errors/              # Custom error classes
├── middleware/          # Express middleware
├── models/              # Mongoose models
├── repositories/         # Data access layer
│   └── interfaces/      # Repository interfaces
├── services/            # Business logic layer
│   └── interfaces/      # Service interfaces
├── app.ts              # Application setup
└── index.ts            # Entry point
```

## Error Handling

The service uses centralized error handling:

- **404 Not Found**: Resource doesn't exist
- **403 Forbidden**: Unauthorized action (e.g., customer trying to create groups)
- **400 Bad Request**: Invalid input or validation errors
- **409 Conflict**: Duplicate resource (e.g., user already exists)
- **500 Internal Server Error**: Unexpected errors

## Notes

- Only **admins** can create groups and topics
- Only **customers** can set preferences
- Each topic belongs to exactly **one group**
- Preferences are stored at two levels:
  1. **Group level**: Enable/disable entire group
  2. **Topic/Channel level**: Enable/disable specific channel for a topic
- Default behavior: Groups are enabled by default, channels are disabled by default

## License

ISC

