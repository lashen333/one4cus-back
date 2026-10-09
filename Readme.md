# One4Cus Backend API Documentation

## Overview
This is the backend API for the One4Cus platform built with **Fastify**, a fast and low-overhead web framework for Node.js. The API provides endpoints for managing users, providers, services, opportunities, and draft data with admin controls and public data access.

---

## 📋 API Routes Guide

All routes are prefixed with `/api` in production.



## 🏥 1. Health Module
**Purpose:** Health check endpoint to verify the server is running.

### Endpoints:

#### `GET /api/health`
- **Method:** GET
- **Description:** Returns the health status of the server
- **Authentication:** None
- **Response:** Server health status
- **Use Case:** Monitoring, load balancer health checks, uptime verification

---

## 👥 2. Users Module
**Purpose:** Manage user accounts and profiles in the system.

### Endpoints:

#### `POST /api/users`
- **Method:** POST
- **Description:** Create a new user account
- **Authentication:** JWT Token (required)
- **Body:** User data (name, email, role, etc.)
- **Response:** Created user object with ID
- **Use Case:** User registration, account creation

#### `GET /api/users`
- **Method:** GET
- **Description:** Retrieve a list of all users
- **Authentication:** JWT Token (required)
- **Query Parameters:** (Optional) Pagination, filtering
- **Response:** Array of user objects
- **Use Case:** Admin dashboard, user management, viewing all users

#### `GET /api/users/:id`
- **Method:** GET
- **Description:** Retrieve a specific user by their ID
- **Authentication:** JWT Token (required)
- **Parameters:** `id` - User ID
- **Response:** User object with details
- **Use Case:** User profile view, user information lookup

---

## 🏢 3. Providers Module
**Purpose:** Manage provider profiles (companies, organizations providing services).

### Endpoints:

#### `POST /api/providers`
- **Method:** POST
- **Description:** Create a new provider profile
- **Authentication:** JWT Token (required)
- **Body:** Provider data (name, description, contact info, etc.)
- **Response:** Created provider object with ID
- **Use Case:** Registering new service providers
- **Future Enhancements:** Better slug uniqueness, pagination, filtering

#### `GET /api/providers`
- **Method:** GET
- **Description:** Retrieve a list of all providers
- **Authentication:** JWT Token (required)
- **Query Parameters:** (Optional) Search, pagination, filtering
- **Response:** Array of provider objects
- **Use Case:** Admin panel, provider management, viewing provider directory

#### `GET /api/providers/:id`
- **Method:** GET
- **Description:** Retrieve a specific provider by their ID
- **Authentication:** JWT Token (required)
- **Parameters:** `id` - Provider ID
- **Response:** Provider object with details
- **Use Case:** Viewing provider details, provider profile page (admin view)

---

## 🛠️ 4. Services Module
**Purpose:** Manage service listings (services offered by providers).

### Endpoints:

#### `POST /api/services`
- **Method:** POST
- **Description:** Create a new service listing
- **Authentication:** JWT Token (required)
- **Body:** Service data (name, description, provider association, pricing, etc.)
- **Response:** Created service object with ID
- **Use Case:** Adding new services to a provider

#### `GET /api/services`
- **Method:** GET
- **Description:** Retrieve a list of all services
- **Authentication:** JWT Token (required)
- **Query Parameters:** (Optional) Search, pagination, filtering
- **Response:** Array of service objects
- **Use Case:** Admin panel, service management, viewing service catalog

#### `GET /api/services/:id`
- **Method:** GET
- **Description:** Retrieve a specific service by its ID
- **Authentication:** JWT Token (required)
- **Parameters:** `id` - Service ID
- **Response:** Service object with details
- **Use Case:** Service detail page (admin view), service information lookup

---

## 💼 5. Opportunities Module
**Purpose:** Manage opportunity/deal listings (real opportunities for users).

### Endpoints:

#### `POST /api/opportunities`
- **Method:** POST
- **Description:** Create a new opportunity listing
- **Authentication:** JWT Token (required)
- **Body:** Opportunity data (title, description, provider association, details, etc.)
- **Response:** Created opportunity object with ID
- **Use Case:** Adding new deals or opportunities

#### `GET /api/opportunities`
- **Method:** GET
- **Description:** Retrieve a list of all opportunities
- **Authentication:** JWT Token (required)
- **Query Parameters:** (Optional) Search, pagination, filtering
- **Response:** Array of opportunity objects
- **Use Case:** Admin panel, opportunity management, internal viewing

#### `GET /api/opportunities/:id`
- **Method:** GET
- **Description:** Retrieve a specific opportunity by its ID
- **Authentication:** JWT Token (required)
- **Parameters:** `id` - Opportunity ID
- **Response:** Opportunity object with details
- **Use Case:** Opportunity detail page (admin view), opportunity information lookup

---

## 📥 6. Ingestion Module
**Purpose:** Save AI-extracted draft data from n8n automation workflow.

### Process Flow:
1. Receives screenshot/source metadata from n8n workflow
2. Creates source upload records
3. Generates OCR results from images
4. Creates AI job records
5. Processes and creates AI output data
6. Generates draft records for providers, services, and opportunities
7. Returns draft IDs back to n8n for Google Sheets integration

### Endpoints:

#### `POST /api/ingestion/ai-draft`
- **Method:** POST
- **Description:** Ingest AI-extracted draft data from n8n
- **Authentication:** Internal API Key (required) - Protected endpoint
- **Body:** Screenshot data, metadata, OCR results, AI job information
- **Response:** Array of created draft IDs
- **Use Case:** Automated data ingestion from n8n, receiving AI processing results
- **Security:** Internal API key guard - only n8n or internal services can call
- **Related Records Created:**
  - Source uploads
  - OCR results
  - AI jobs
  - AI outputs
  - Provider, Service, and Opportunity drafts

---

## ✏️ 7. Drafts Module
**Purpose:** Approve, reject, and publish drafts created from ingestion.

### Endpoints:

#### `PATCH /api/drafts/review-status`
- **Method:** PATCH
- **Description:** Review and update draft status (approve/reject/publish)
- **Authentication:** Internal API Key (required) - Protected endpoint
- **Body:** Draft ID, new status, review notes
- **Response:** Updated draft object
- **Use Case:** Admin approval workflow, draft management, publishing to production
- **Security:** Internal API key guard - only authorized services can update draft status

#### `PATCH /api/drafts/sync-sheet-row`
- **Method:** PATCH
- **Description:** Synchronize draft changes back to Google Sheets
- **Authentication:** Internal API Key (required) - Protected endpoint
- **Body:** Draft ID, updated data
- **Response:** Sync confirmation
- **Use Case:** Keeping Google Sheets and database in sync after draft updates
- **Security:** Internal API key guard - prevents unauthorized Google Sheets modifications

---

## 🌐 8. Public Module
**Purpose:** Display only published and admin-approved data to the frontend.

**Note:** These endpoints are used by the frontend application to fetch publicly available data.

### Provider Endpoints:

#### `GET /api/public/providers`
- **Method:** GET
- **Description:** Retrieve list of published providers for public viewing
- **Authentication:** Optional (Public data)
- **Query Parameters:** (Optional) Pagination, filtering
- **Response:** Array of published provider objects
- **Use Case:** Frontend listing page, public provider directory

#### `GET /api/public/providers/:id`
- **Method:** GET
- **Description:** Retrieve specific published provider by ID
- **Authentication:** Optional (Public data)
- **Parameters:** `id` - Provider ID
- **Response:** Published provider object
- **Use Case:** Frontend provider detail page

#### `GET /api/public/providers/slug/:slug`
- **Method:** GET
- **Description:** Retrieve published provider by slug (URL-friendly identifier)
- **Authentication:** Optional (Public data)
- **Parameters:** `slug` - Provider slug
- **Response:** Published provider object
- **Use Case:** Frontend provider detail page with SEO-friendly URLs

### Service Endpoints:

#### `GET /api/public/services`
- **Method:** GET
- **Description:** Retrieve list of published services for public viewing
- **Authentication:** Optional (Public data)
- **Query Parameters:** (Optional) Pagination, filtering
- **Response:** Array of published service objects
- **Use Case:** Frontend service listing page, public service directory

#### `GET /api/public/services/:id`
- **Method:** GET
- **Description:** Retrieve specific published service by ID
- **Authentication:** Optional (Public data)
- **Parameters:** `id` - Service ID
- **Response:** Published service object
- **Use Case:** Frontend service detail page

#### `GET /api/public/services/slug/:slug`
- **Method:** GET
- **Description:** Retrieve published service by slug
- **Authentication:** Optional (Public data)
- **Parameters:** `slug` - Service slug
- **Response:** Published service object
- **Use Case:** Frontend service detail page with SEO-friendly URLs

### Opportunity Endpoints:

#### `GET /api/public/opportunities`
- **Method:** GET
- **Description:** Retrieve list of published opportunities for public viewing
- **Authentication:** Optional (Public data)
- **Query Parameters:** (Optional) Pagination, filtering
- **Response:** Array of published opportunity objects
- **Use Case:** Frontend deals/opportunities listing page

#### `GET /api/opportunities/:id`
- **Method:** GET
- **Description:** Retrieve specific published opportunity by ID
- **Authentication:** Optional (Public data)
- **Parameters:** `id` - Opportunity ID
- **Response:** Published opportunity object
- **Use Case:** Frontend opportunity detail page

#### `GET /api/public/opportunities/slug/:slug`
- **Method:** GET
- **Description:** Retrieve published opportunity by slug
- **Authentication:** Optional (Public data)
- **Parameters:** `slug` - Opportunity slug
- **Response:** Published opportunity object
- **Use Case:** Frontend opportunity detail page with SEO-friendly URLs

---

## 🔐 Authentication

### JWT Token (User Routes)
Most admin routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

### Internal API Key (n8n & Service Routes)
Sensitive internal routes (ingestion, drafts) require an internal API key guard:

---

## 📊 Data Flow Architecture

```
1. User/Admin Creates Data
   ↓
2. Data Stored in Database
   ↓
3. Data Sent to Drafts (Pending Review)
   ↓
4. Admin Reviews & Approves via Drafts Module
   ↓
5. Published Data Available in Public Endpoints
   ↓
6. Frontend Fetches from Public Endpoints
   ↓
7. Users See Published Data
```

---

## 🤝 Request/Response Pattern

### Successful Response (2xx)
```json
{
  "success": true,
  "data": { /* resource object */ },
  "message": "Operation successful"
}
```

### Error Response (4xx/5xx)
```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400
}
```

---

## 🛡️ Security Features

1. **JWT Authentication** - Token-based authentication for user routes
2. **Internal API Key Guard** - Protects internal n8n and service routes
3. **CORS Protection** - Configured CORS plugin for cross-origin requests
4. **Helmet** - Security headers via Helmet plugin
5. **Rate Limiting** - Implemented via sensible plugin

---

## 🚀 Quick Start for Developers

1. **Setup:** Install dependencies with `pnpm install`
2. **Database:** Run migrations with `drizzle-kit push`
3. **Development:** Start server with `npm run dev`
4. **API Docs:** Import this documentation into Postman/Insomnia for testing
5. **Testing:** Use provided schema validation for request/response validation

---

## 📌 Key Concepts

- **Drafts:** Unreviewed data created by ingestion system, pending admin approval
- **Published Data:** Approved drafts ready for public/frontend consumption
- **Slugs:** URL-friendly identifiers (e.g., "acme-inc" instead of ID)
- **Public Endpoints:** Frontend-facing routes showing only approved data
- **Admin Routes:** Backend management routes requiring authentication

---

## 📝 Module Structure

Each module follows a consistent pattern:
```
module/
├── module.route.ts       (Endpoint definitions)
├── module.controller.ts  (Request handlers)
├── module.service.ts     (Business logic)
├── module.repository.ts  (Database queries)
├── module.schema.ts      (Request validation schemas)
└── explain.md           (Module description)
```

---

## 🔄 Workflow Examples

### Example 1: Admin Creates a Provider
1. Admin calls `POST /api/providers` with provider data
2. Backend validates using schema
3. Provider created and stored in database
4. Frontend fetches from `GET /api/public/providers` after approval

### Example 2: n8n Ingestion Workflow
1. n8n automation detects new opportunity image
2. Sends to `POST /api/ingestion/ai-draft` with screenshot + metadata
3. Backend processes, creates drafts, returns draft IDs
4. n8n writes draft IDs to Google Sheets
5. Admin reviews drafts via drafts module
6. Published data appears on frontend

### Example 3: User Views Public Data
1. Frontend calls `GET /api/public/providers`
2. Backend returns only published providers
3. User browses provider details using slugs
4. User clicks on provider to view associated services/opportunities

---

**Last Updated:** 2024
**Framework:** Fastify
**Database:** Drizzle ORM
**Language:** TypeScript
