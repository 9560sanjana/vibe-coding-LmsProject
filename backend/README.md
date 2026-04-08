# LMS Backend API

Node.js/Express backend for the Learning Management System.

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the backend directory:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=lms_db
DB_PORT=3306

JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=24h
```

## Running the Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## API Documentation

See the main README.md for complete API documentation.

## Project Structure

```
backend/
├── config/          # Configuration files
├── controllers/     # Request handlers
├── middleware/      # Custom middleware
├── models/          # Database models
├── routes/          # API routes
└── server.js        # Entry point
```
