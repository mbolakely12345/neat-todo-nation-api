# Mini ToDo App Fullstack - Backend

This is the backend for a full-stack ToDo application built with NestJS, MongoDB, and Redis. It provides a RESTful API for user authentication and managing tasks.

## Features

-   **Authentication:** JWT-based authentication (Signup/Login).
-   **Task Management:** Full CRUD functionality for tasks.
-   **Caching:** Redis caching for task lists to improve performance.
-   **Validation:** DTOs with `class-validator` for request data validation.
-   **Error Handling:** Global exception filter for standardized error responses.

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:

-   [Node.js](https://nodejs.org/) (v16 or higher)
-   [npm](https://www.npmjs.com/)
-   [MongoDB](https://www.mongodb.com/try/download/community)
-   [Redis](https://redis.io/topics/quickstart)

Make sure your MongoDB and Redis servers are running on their default ports (`27017` and `6379` respectively).

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/neat-todo-nation-api.git
cd neat-todo-nation-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root of the project by copying the example:

```bash
cp .env.example .env
```

The default values in the `.env` file are configured for a standard local setup. You can modify them if your MongoDB or Redis instances are running on different hosts or ports.

**.env.example:**
```
# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/neat-todo-nation-api

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT Configuration
JWT_SECRET=a-very-strong-and-long-secret-key-that-is-not-easy-to-guess
JWT_EXPIRATION_TIME=3600s
```

### 4. Run the application

To run the application in development mode with live-reloading:

```bash
npm run start:dev
```

The application will be available at `http://localhost:3000`.

## API Endpoints

All requests and responses are in JSON format. Authenticated routes require a `Bearer` token in the `Authorization` header.

---

### Authentication (`/auth`)

#### `POST /auth/signup`

Registers a new user.

**Request Body:**
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

#### `POST /auth/login`

Logs in an existing user.

**Request Body:**
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Tasks (`/tasks`)

_All task routes are protected and require authentication._

#### `GET /tasks`

Retrieves all tasks for the authenticated user.

**Success Response (200):**
```json
[
  {
    "_id": "60c72b2f9b1e8a001f8e4b3d",
    "title": "My first task",
    "description": "This is a description",
    "status": "pending",
    "priority": "medium",
    "user": "60c72b1f9b1e8a001f8e4b3c"
  }
]
```

---

#### `GET /tasks/:id`

Retrieves a single task by its ID.

**Success Response (200):**
```json
{
  "_id": "60c72b2f9b1e8a001f8e4b3d",
  "title": "My first task",
  "description": "This is a description",
  "status": "pending",
  "priority": "medium",
  "user": "60c72b1f9b1e8a001f8e4b3c"
}
```

---

#### `POST /tasks`

Creates a new task.

**Request Body:**
```json
{
  "title": "A new task",
  "description": "Description for the new task",
  "priority": "high"
}
```

**Success Response (201):**
```json
{
  "_id": "60c72b3f9b1e8a001f8e4b3e",
  "title": "A new task",
  "description": "Description for the new task",
  "status": "pending",
  "priority": "high",
  "user": "60c72b1f9b1e8a001f8e4b3c"
}
```

---

#### `PATCH /tasks/:id`

Updates an existing task.

**Request Body:**
```json
{
  "status": "done",
  "priority": "low"
}
```

**Success Response (200):**
```json
{
  "_id": "60c72b3f9b1e8a001f8e4b3e",
  "title": "A new task",
  "description": "Description for the new task",
  "status": "done",
  "priority": "low",
  "user": "60c72b1f9b1e8a001f8e4b3c"
}
```

---

#### `DELETE /tasks/:id`

Deletes a task.

**Success Response (200):**
```json
{
  "deleted": true
}
```
