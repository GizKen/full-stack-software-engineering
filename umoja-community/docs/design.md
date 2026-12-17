# Umoja Community API – Design Document

## 1. Project Overview

Umoja Community API is a RESTful backend application built using NestJS and TypeScript. It allows users to create, retrieve, and search for communities.

The first version uses an in-memory array to store community information.

## 2. Objectives

- Allow users to create new communities.
- Retrieve all registered communities.
- Search communities by name.
- Retrieve an individual community using its ID.
- Return appropriate HTTP errors when a community does not exist.

## 3. User Stories

1. As a visitor, I want to view all available communities so that I can discover groups that interest me.
2. As a visitor, I want to search communities by name so that I can find a particular community.
3. As a user, I want to view a specific community using its ID so that I can access its information.
4. As a user, I want to create a community so that other people can discover it.
5. As a user, I want to receive a clear error when a community does not exist.

## 4. User Roles

| Role | Responsibilities |
|---|---|
| Visitor | View and search available communities. |
| Community Creator | Submit new community information. |
| Administrator | Oversee community records and platform management. |

Note: Authentication and role-based authorization are outside the scope of this first implementation.

## 5. Data Model

### Community Entity

Each community contains the following fields:

| Field | Data Type | Description |
|---|---|---|
| id | string | Unique community identifier (UUID). |
| name | string | Name of the community. |
| description | string | Description of the community. |
| type | string | Category or type of community. |
| createdAt | Date | Date and time the community was created. |

## 6. API Endpoints

Base URL: `/api`

| Method | Endpoint | Description | Expected Response |
|---|---|---|---|
| GET | /communities | Retrieve all communities. | 200 OK |
| GET | /communities?search=keyword | Search communities by name. | 200 OK |
| GET | /communities/:id | Retrieve a community by ID. | 200 OK or 404 Not Found |
| POST | /communities | Create a new community. | 201 Created |

### POST Request Example

```json
{
  "name": "Umoja Developers",
  "description": "A community for software developers.",
  "type": "Technology"
}
```

### Successful Response Example

```json
{
  "id": "generated-uuid",
  "name": "Umoja Developers",
  "description": "A community for software developers.",
  "type": "Technology",
  "createdAt": "2026-12-17T09:00:00.000Z"
}
```

## 7. Error Handling

- HTTP 404: Returned when a requested community ID does not exist.
- HTTP 400: Returned when request validation fails, where validation is configured.
- HTTP 201: Returned when a community is successfully created.

## 8. Technical Architecture

The application follows NestJS modular architecture:

- CommunitiesController: Handles incoming HTTP requests.
- CommunitiesService: Contains community business logic.
- Community Interface: Defines the structure of community data.
- CommunitiesModule: Registers the controller and service.

## 9. Data Storage

The first implementation uses an in-memory array inside CommunitiesService.

This approach is suitable for demonstrating basic CRUD operations. Data is temporary and will be lost when the application restarts.

## 10. Testing Strategy

The application will be tested using:

- Unit tests for CommunitiesService.
- Unit tests for CommunitiesController.
- End-to-end tests for community API endpoints.
- Tests for search functionality.
- Tests for successful community creation.
- Tests for missing community IDs and HTTP 404 responses.

## 11. Future Improvements

- Integrate MongoDB for persistent storage.
- Implement user authentication and authorization.
- Add request validation.
- Introduce community membership management.
- Add pagination and advanced search functionality.
