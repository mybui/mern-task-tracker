# Task Tracker - MERN Application

A full-stack task management app with user authentication and task CRUD operations.

## Quick Start

```bash
docker-compose up --build
```

Open http://localhost:3000

## Features

- User registration and login with JWT authentication
- Create, update, delete tasks
- Tasks are isolated per user
- Persistent MongoDB storage

## Tech Stack

- Frontend: React, Redux Toolkit, React Router, Axios
- Backend: Express.js, Node.js, Mongoose
- Database: MongoDB
- Auth: JWT + bcryptjs
- Deployment: Docker Compose

## Project Structure

```
backend/
  ├── config/db.js
  ├── models/
  ├── controllers/
  ├── middleware/auth.js
  ├── routes/
  └── server.js

frontend/
  ├── src/
  │   ├── app/store.js
  │   ├── features/ (authSlice, taskSlice)
  │   ├── components/ (Header, TaskForm, TaskItem)
  │   ├── pages/ (Login, Register, Dashboard)
  │   ├── App.js
  │   └── index.css

docker-compose.yml
```

## API Routes

Users:
- `POST /api/users` - Register
- `POST /api/users/login` - Login
- `GET /api/users/me` - Get current user (protected)

Tasks:
- `GET /api/tasks` - Get user's tasks (protected)
- `POST /api/tasks` - Create task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)

## Ports

- Frontend: http://localhost:3000
- Backend: http://localhost:5001
- MongoDB: localhost:27017

## Stop

```bash
docker-compose down
```
