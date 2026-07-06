# Task Tracker - Full-Stack Application (Frontend)

## Project Description
Task Tracker is a full-stack task management application. Users can register for an account, log in, and manage their personal tasks through a React interface. This repository contains the React frontend. The Express/MongoDB backend is in a separate repository: https://github.com/FVZ06/task-tracker-api

## Technologies Used
- React (with Vite)
- JavaScript (JSX)
- CSS
- Fetch API
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt

## Features
- User registration and login
- JWT authentication with protected task routes
- Create, view, update, and delete tasks
- Mark tasks complete or incomplete
- Loading and error messages
- Conditional rendering based on login status
- Responsive CSS styling

## Backend API Routes
- GET /api/health - Confirms the API is running
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Log in and receive a JWT token
- GET /api/tasks - Get tasks for the logged-in user (protected)
- POST /api/tasks - Create a new task (protected)
- PUT /api/tasks/:id - Update a task (protected)
- DELETE /api/tasks/:id - Delete a task (protected)

## How to Run the Backend Locally
1. Clone the backend repository: https://github.com/FVZ06/task-tracker-api
2. Run `npm install`
3. Create a `.env` file (see Environment Variables below)
4. Run `npm run dev`
5. The API runs at http://localhost:5000

## How to Run the Frontend Locally
1. Clone this repository
2. Run `npm install`
3. Run `npm run dev`
4. Open http://localhost:5173 in my browser
5. The backend must be running at the same time in a separate terminal

## Environment Variables (Backend)
The backend requires a `.env` file with the following variables. Do not commit this file to GitHub.
- `PORT` - The port the server runs on (example: 5000)
- `MONGO_URI` - Your MongoDB connection string
- `JWT_SECRET` - A secret key for signing JWT tokens

## Known Issues / Future Improvements
- The JWT token is stored in React state, so refreshing the page logs the user out
- Tasks could include additional fields such as due dates or priority in the future