# Backend API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All task endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### Health Check
```http
GET /health
```
**Response:**
```json
{
  "success": true,
  "message": "Task Manager API is running",
  "timestamp": "2025-11-22T10:00:00.000Z"
}
```

---

### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

---

### Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

---

### Get All Tasks
```http
GET /api/tasks
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "tasks": [
    {
      "id": 1,
      "user_id": 1,
      "title": "Complete project documentation",
      "completed": false,
      "time_spent": null,
      "created_at": "2025-11-22T10:00:00.000Z",
      "completed_at": null,
      "updated_at": "2025-11-22T10:00:00.000Z"
    },
    {
      "id": 2,
      "user_id": 1,
      "title": "Review pull requests",
      "completed": true,
      "time_spent": 2.5,
      "created_at": "2025-11-22T09:00:00.000Z",
      "completed_at": "2025-11-22T11:30:00.000Z",
      "updated_at": "2025-11-22T11:30:00.000Z"
    }
  ]
}
```

---

### Create Task
```http
POST /api/tasks
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "New task title"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Task created successfully",
  "task": {
    "id": 3,
    "user_id": 1,
    "title": "New task title",
    "completed": false,
    "time_spent": null,
    "created_at": "2025-11-22T12:00:00.000Z",
    "completed_at": null,
    "updated_at": "2025-11-22T12:00:00.000Z"
  }
}
```

---

### Update Task
```http
PUT /api/tasks/:id
Authorization: Bearer <token>
```

**Request Body (all fields optional):**
```json
{
  "title": "Updated task title",
  "completed": true,
  "timeSpent": 3.5
}
```

**Response:**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "task": {
    "id": 3,
    "user_id": 1,
    "title": "Updated task title",
    "completed": true,
    "time_spent": 3.5,
    "created_at": "2025-11-22T12:00:00.000Z",
    "completed_at": "2025-11-22T13:00:00.000Z",
    "updated_at": "2025-11-22T13:00:00.000Z"
  }
}
```

---

### Delete Task
```http
DELETE /api/tasks/:id
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "errors": [
    {
      "msg": "Password must be at least 6 characters",
      "param": "password",
      "location": "body"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No authentication token, access denied"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Task not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server error during registration"
}
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  time_spent DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
