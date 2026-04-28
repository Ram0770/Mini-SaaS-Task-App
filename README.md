# FocusForge

FocusForge is a mini SaaS task management platform built with production-minded structure and a productivity-first product layer. It combines private workspaces, weighted focus scores, and completion streaks so the experience goes beyond a basic todo list.

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose
- Auth: JWT, bcrypt, persisted token sessions
- Frontend: React, Vite, Tailwind CSS, Axios
- Deployment targets: Render, Vercel, MongoDB Atlas

## Project Structure

```text
FocusForge/
|-- backend/
|   |-- src/
|   |   |-- config/
|   |   |-- controllers/
|   |   |-- middlewares/
|   |   |-- models/
|   |   |-- routes/
|   |   |-- services/
|   |   `-- utils/
|   |-- .env.example
|   `-- package.json
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- context/
|   |   |-- hooks/
|   |   |-- layouts/
|   |   |-- pages/
|   |   `-- styles/
|   |-- .env.example
|   |-- package.json
|   |-- tailwind.config.js
|   `-- vite.config.js
`-- README.md
```

## Backend Highlights

- JWT auth with bcrypt password hashing
- Persisted session records using JWT `jti`
- Ownership-safe task queries on every protected route
- Centralized error handling
- Productivity stats:
  - Daily Focus Score = sum of today's completed task focus values
  - Completion Streak = consecutive days with at least one completed task

## API Endpoints

### Auth

- `POST /api/auth/signup`
- `POST /api/auth/login`

### Tasks

- `GET /api/tasks`
- `GET /api/tasks/stats`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

All task routes require `Authorization: Bearer <token>`.

## Local Setup

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Set these values in `backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/focusforge
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Set this value in `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Deployment

### Backend on Render

- Create a new Web Service from the `backend` directory
- Build command: `npm install`
- Start command: `npm start`
- Add environment variables from `.env.example`

### Frontend on Vercel

- Import the repository and set the root directory to `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Add `VITE_API_BASE_URL` pointing to the deployed Render backend

### MongoDB Atlas

- Create an Atlas cluster
- Add the connection string as `MONGODB_URI`
- Whitelist your deployment IPs or allow trusted access for hosted services

## Notes on Architecture

- MongoDB is modeled with relational discipline by enforcing user ownership and using explicit references
- Session persistence allows token invalidation patterns to scale cleanly
- Services own productivity metrics so controllers stay thin
- The React app uses composable UI pieces with centralized auth and toast state

## Suggested Next Improvements

- Add refresh tokens and logout endpoint
- Add task filtering, search, and pagination
- Add unit and integration tests
- Add rate limiting and request validation
