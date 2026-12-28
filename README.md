# Task Manager

A simple task management application where users can create an account and manage their personal tasks.

Users can add new tasks, update existing tasks, delete tasks, search for tasks, and filter or sort them.

## Technologies Used

- **Frontend:** React, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Validation:** Zod
- **Authentication:** JWT (JSON Web Token)

## Features

- User registration and login.
- Secure password storage using bcrypt.
- Create, edit, and delete tasks.
- View all your tasks.
- Search tasks by title.
- Filter tasks by status and priority.
- Sort tasks by due date.
- View task counts by status.
- Each user can access only their own tasks.

## Project Setup

### Requirements

Before starting, make sure you have installed:

- Node.js
- MongoDB (local installation or MongoDB Atlas)

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### 2. Set Up the Backend

Open the server folder:

```bash
cd server
npm install
```

Create a `.env` file by copying the example file:

```bash
cp .env.example .env
```

Open `.env` and configure your MongoDB connection URL and JWT secret.

Example:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_url
JWT_SECRET=your_secret_key
```

Use the actual variable names from your `.env.example` file.

### 3. Start the Backend

```bash
npm run dev
```

The backend API will start on:

```text
http://localhost:4000
```

### 4. Set Up the Frontend

Open another terminal and navigate to the client folder:

```bash
cd client
npm install
npm run dev
```

The React application will start at:

```text
http://localhost:5173
```

Open this URL in your browser to use the application.

## API Endpoints

All task-related endpoints require a valid login token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create a new account |
| POST | `/api/auth/login` | Log in to your account |
| GET | `/api/tasks` | Get all your tasks |
| GET | `/api/tasks/stats` | Get task counts |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks/:id` | Get a specific task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Task Details

Each task contains the following information:

| Field | Description |
|---|---|
| Title | Task name (required) |
| Description | Additional task details |
| Status | To Do, In Progress, or Done |
| Priority | Low, Medium, or High |
| Due Date | Date by which the task should be completed |

## How Authentication Works

1. A user creates an account using their name, email, and password.
2. The password is securely hashed before being stored.
3. After login, the backend generates a JWT token.
4. The frontend stores the login session.
5. The token is sent with task API requests to verify the user.

## Project Structure

```text
project/
│
├── client/          # React frontend
│
└── server/          # Express backend
    └── src/
        ├── controllers/
        ├── middleware/
        ├── models/
        ├── routes/
        ├── services/
        └── validators/
```

## Project Goal

This project was built to practise full-stack web development, including React, REST APIs, user authentication, database operations, and basic application security.