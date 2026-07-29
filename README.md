# SurplusServe

SurplusServe is a full-stack web application that helps food providers, NGOs, and administrators coordinate surplus food redistribution efficiently. The platform supports secure authentication, food donation management, pickup requests, reporting, and role-based dashboards.

## Features

- Role-based access for Admin, Food Provider, and NGO users
- Food donation posting and management
- Pickup request workflow
- Admin monitoring and activity logs
- Notifications and reporting
- Responsive dashboard experience for desktop and mobile

## Project Structure

- backend/: Express.js API, MongoDB connection, authentication, routes, and models
- frontend/: React + Vite client application with role-based pages and UI components

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication
- Multer for file uploads
- Helmet, CORS, and rate limiting

### Frontend
- React
- Vite
- React Router
- React Toastify
- Leaflet / Recharts

## Prerequisites

- Node.js 18+ recommended
- MongoDB instance or connection URI

## Environment Setup

Create a .env file in the backend directory with the following variables:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ALLOWED_ORIGINS=http://localhost:5173
```

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will typically run on http://localhost:5173 and the backend API on http://localhost:5000.

## Available Scripts

### Backend
- npm run dev: start the API with nodemon
- npm start: start the API in production mode

### Frontend
- npm run dev: start the Vite development server
- npm run build: build the production bundle
- npm run preview: preview the production build

## Notes

- The repository intentionally excludes only node_modules so the project files remain portable.
- Uploads are stored under the backend uploads directory.

## License

This project is for educational and demonstration purposes.
