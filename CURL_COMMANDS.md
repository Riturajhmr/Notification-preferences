# cURL Commands for Testing

This document contains cURL commands to test all API endpoints. Replace `{{organizationId}}`, `{{userId}}`, etc. with actual IDs from your responses.

## Base URL
```bash
BASE_URL="http://localhost:3000"
```

## 1. Health Check
```bash
curl -X GET $BASE_URL/health
```

## 2. Organizations

### Create Organization
```bash
curl -X POST $BASE_URL/api/organizations \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Acme Corporation"
  }'
```

### Get Organization by ID
```bash
curl -X GET $BASE_URL/api/organizations/{{organizationId}}
```

### Get All Organizations
```bash
curl -X GET $BASE_URL/api/organizations
```

## 3. Users

### Create Admin User
```bash
curl -X POST $BASE_URL/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@acme.com",
    "organizationId": "{{organizationId}}",
    "role": "admin"
  }'
```

### Create Customer User
```bash
curl -X POST $BASE_URL/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "customer@acme.com",
    "organizationId": "{{organizationId}}",
    "role": "customer"
  }'
```

### Get Customers by Organization
```bash
curl -X GET $BASE_URL/api/users/organization/{{organizationId}}/customers
```

### Get All Users by Organization
```bash
curl -X GET $BASE_URL/api/users/organization/{{organizationId}}
```

## 4. Groups

### Create Group - Account & Security
```bash
curl -X POST $BASE_URL/api/groups \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Account & Security",
    "organizationId": "{{organizationId}}",
    "userId": "{{adminUserId}}"
  }'
```

### Create Group - Product Updates
```bash
curl -X POST $BASE_URL/api/groups \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Product Updates",
    "organizationId": "{{organizationId}}",
    "userId": "{{adminUserId}}"
  }'
```

### Get Groups with Topics
```bash
curl -X GET $BASE_URL/api/groups/organization/{{organizationId}}/with-topics
```

## 5. Topics

### Create Topic - billing
```bash
curl -X POST $BASE_URL/api/topics \
  -H "Content-Type: application/json" \
  -d '{
    "name": "billing",
    "groupId": "{{accountSecurityGroupId}}",
    "organizationId": "{{organizationId}}",
    "userId": "{{adminUserId}}"
  }'
```

### Create Topic - login_alerts
```bash
curl -X POST $BASE_URL/api/topics \
  -H "Content-Type: application/json" \
  -d '{
    "name": "login_alerts",
    "groupId": "{{accountSecurityGroupId}}",
    "organizationId": "{{organizationId}}",
    "userId": "{{adminUserId}}"
  }'
```

### Create Topic - new_features
```bash
curl -X POST $BASE_URL/api/topics \
  -H "Content-Type: application/json" \
  -d '{
    "name": "new_features",
    "groupId": "{{productUpdatesGroupId}}",
    "organizationId": "{{organizationId}}",
    "userId": "{{adminUserId}}"
  }'
```

## 6. Preferences

### Set Group Preference - Enable Account & Security
```bash
curl -X PUT $BASE_URL/api/preferences/group \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{{customerUserId}}",
    "groupId": "{{accountSecurityGroupId}}",
    "enabled": true
  }'
```

### Set Topic Channel Preference - billing email ON
```bash
curl -X PUT $BASE_URL/api/preferences/topic-channel \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{{customerUserId}}",
    "topicId": "{{billingTopicId}}",
    "channel": "email",
    "enabled": true
  }'
```

### Set Topic Channel Preference - billing sms OFF
```bash
curl -X PUT $BASE_URL/api/preferences/topic-channel \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{{customerUserId}}",
    "topicId": "{{billingTopicId}}",
    "channel": "sms",
    "enabled": false
  }'
```

### Set Topic Channel Preference - billing push ON
```bash
curl -X PUT $BASE_URL/api/preferences/topic-channel \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{{customerUserId}}",
    "topicId": "{{billingTopicId}}",
    "channel": "push",
    "enabled": true
  }'
```

### Set Group Preference - Disable Product Updates
```bash
curl -X PUT $BASE_URL/api/preferences/group \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{{customerUserId}}",
    "groupId": "{{productUpdatesGroupId}}",
    "enabled": false
  }'
```

### Get User Preferences
```bash
curl -X GET $BASE_URL/api/preferences/user/{{customerUserId}}
```

## 7. Decision Logic Tests

### Test 1: Group Enabled + Channel Enabled → Allowed
```bash
curl -X POST $BASE_URL/api/decision/check \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{{customerUserId}}",
    "topicId": "{{billingTopicId}}",
    "channel": "email"
  }'
```

**Expected Response:**
```json
{
  "allowed": true
}
```

### Test 2: Group Enabled + Channel Disabled → Blocked
```bash
curl -X POST $BASE_URL/api/decision/check \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{{customerUserId}}",
    "topicId": "{{billingTopicId}}",
    "channel": "sms"
  }'
```

**Expected Response:**
```json
{
  "allowed": false
}
```

### Test 3: Group Disabled → Blocked
```bash
curl -X POST $BASE_URL/api/decision/check \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{{customerUserId}}",
    "topicId": "{{newFeaturesTopicId}}",
    "channel": "email"
  }'
```

**Expected Response:**
```json
{
  "allowed": false
}
```

### Test 4: No Preference Set → Blocked (Default)
```bash
curl -X POST $BASE_URL/api/decision/check \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{{customerUserId}}",
    "topicId": "{{loginAlertsTopicId}}",
    "channel": "whatsapp"
  }'
```

**Expected Response:**
```json
{
  "allowed": false
}
```

### Test 5: Group Enabled + Push Enabled → Allowed
```bash
curl -X POST $BASE_URL/api/decision/check \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{{customerUserId}}",
    "topicId": "{{billingTopicId}}",
    "channel": "push"
  }'
```

**Expected Response:**
```json
{
  "allowed": true
}
```

## Complete Test Flow

Here's a complete test flow that creates all necessary data and tests the decision logic:

```bash
# 1. Create Organization
ORG_RESPONSE=$(curl -s -X POST $BASE_URL/api/organizations \
  -H "Content-Type: application/json" \
  -d '{"name": "Acme Corporation"}')
ORG_ID=$(echo $ORG_RESPONSE | grep -o '"_id":"[^"]*' | cut -d'"' -f4)
echo "Organization ID: $ORG_ID"

# 2. Create Admin User
ADMIN_RESPONSE=$(curl -s -X POST $BASE_URL/api/users \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"admin@acme.com\", \"organizationId\": \"$ORG_ID\", \"role\": \"admin\"}")
ADMIN_ID=$(echo $ADMIN_RESPONSE | grep -o '"_id":"[^"]*' | cut -d'"' -f4)
echo "Admin ID: $ADMIN_ID"

# 3. Create Customer User
CUSTOMER_RESPONSE=$(curl -s -X POST $BASE_URL/api/users \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"customer@acme.com\", \"organizationId\": \"$ORG_ID\", \"role\": \"customer\"}")
CUSTOMER_ID=$(echo $CUSTOMER_RESPONSE | grep -o '"_id":"[^"]*' | cut -d'"' -f4)
echo "Customer ID: $CUSTOMER_ID"

# 4. Create Group
GROUP_RESPONSE=$(curl -s -X POST $BASE_URL/api/groups \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Account & Security\", \"organizationId\": \"$ORG_ID\", \"userId\": \"$ADMIN_ID\"}")
GROUP_ID=$(echo $GROUP_RESPONSE | grep -o '"_id":"[^"]*' | cut -d'"' -f4)
echo "Group ID: $GROUP_ID"

# 5. Create Topic
TOPIC_RESPONSE=$(curl -s -X POST $BASE_URL/api/topics \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"billing\", \"groupId\": \"$GROUP_ID\", \"organizationId\": \"$ORG_ID\", \"userId\": \"$ADMIN_ID\"}")
TOPIC_ID=$(echo $TOPIC_RESPONSE | grep -o '"_id":"[^"]*' | cut -d'"' -f4)
echo "Topic ID: $TOPIC_ID"

# 6. Set Group Preference
curl -X PUT $BASE_URL/api/preferences/group \
  -H "Content-Type: application/json" \
  -d "{\"userId\": \"$CUSTOMER_ID\", \"groupId\": \"$GROUP_ID\", \"enabled\": true}"

# 7. Set Topic Channel Preference
curl -X PUT $BASE_URL/api/preferences/topic-channel \
  -H "Content-Type: application/json" \
  -d "{\"userId\": \"$CUSTOMER_ID\", \"topicId\": \"$TOPIC_ID\", \"channel\": \"email\", \"enabled\": true}"

# 8. Test Decision
curl -X POST $BASE_URL/api/decision/check \
  -H "Content-Type: application/json" \
  -d "{\"userId\": \"$CUSTOMER_ID\", \"topicId\": \"$TOPIC_ID\", \"channel\": \"email\"}"
```

