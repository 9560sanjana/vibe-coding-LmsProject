# LMS Frontend

Angular frontend for the Learning Management System.

## Installation

```bash
npm install
```

## Development Server

```bash
ng serve
```

Navigate to `http://localhost:4200/`

## Build

```bash
ng build --configuration production
```

## Project Structure

```
frontend/src/
├── app/
│   ├── components/      # UI Components
│   ├── services/        # API Services
│   ├── guards/          # Route Guards
│   ├── interceptors/    # HTTP Interceptors
│   ├── app.module.ts    # Main Module
│   └── app-routing.module.ts  # Routing
├── environments/        # Environment configs
└── assets/             # Static files
```

## Features

- Role-based dashboards
- Authentication with JWT
- Reactive forms with validation
- Angular Material UI
- Responsive design
