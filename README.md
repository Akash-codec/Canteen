# School Canteen App

A modern MERN stack application for managing school canteen orders and students.

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (Local installation or Atlas URI)

## Installation

### 1. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd Backend
npm install
```

### 2. Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

## Running the Application

You need to run both the backend and frontend servers concurrently.

### 1. Start the Backend Server

from the `Backend` directory:

```bash
npm run dev
```

_The backend server will typically run on `http://localhost:5000` (or similar, check console output)._

### 2. Start the Frontend Development Server

from the `frontend` directory:

```bash
npm run dev
```

_The frontend will running on `http://localhost:5173`._

## Features

- **Student Management**: Add new students with auto-generated referral codes.
- **Snack Menu**: Browse and search for snacks.
- **Ordering System**: Place orders directly from a student's profile or the menu.
- **Order History**: View past orders for each student.
