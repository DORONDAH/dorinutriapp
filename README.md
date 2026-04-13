# DoriNutriApp
A full-stack nutrition and macro tracking application.

## Architecture
- **Web-Based**: This is a modern web application split into a `client` (Frontend) and `server` (Backend).
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion.
- **Backend**: Node.js, Express, Prisma ORM.

## How to Review & Run Locally

### 1. Prerequisites
- **Node.js**: Version 20 or higher.
- **PostgreSQL**: A running instance (or update `schema.prisma` to use SQLite for quick testing).

### 2. Backend Setup (`/server`)
1. Navigate to the server: `cd server`
2. Install dependencies: `npm install`
3. Configure Environment: Create a `.env` file with your `DATABASE_URL`.
4. Initialize Database: `npx prisma migrate dev`
5. Start Server: `npm run dev` (Starts at `http://localhost:3001`)

### 3. Frontend Setup (`/client`)
1. Navigate to the client: `cd client`
2. Install dependencies: `npm install`
3. Start Client: `npm run dev` (Starts at `http://localhost:5173`)

## Features
- **Dashboard**: Visual macro tracking with animated progress rings.
- **Nutrition Logic**: TDEE and Goal-based macro calculations.
- **Food Logging**: Persistent entry tracking (PostgreSQL).
- **Modern UI**: Clean, mobile-friendly design using Tailwind CSS.
