# Learning Management System (LMS) - Complete Full Stack Application

A comprehensive Learning Management System built with **Angular**, **Node.js/Express**, and **MySQL**.

## 🎯 Features

### User Roles
- **Admin**: Manage users, courses, and view reports
- **Instructor**: Create and manage courses, view enrolled students
- **Student**: Browse courses, enroll, track progress

### Modules
1. **Authentication**: Login, Signup, Forgot Password with JWT
2. **Dashboard**: Role-based dashboards for Admin, Instructor, and Student
3. **User Management**: CRUD operations for users (Admin only)
4. **Course Management**: Create, edit, delete courses
5. **Enrollment**: Enroll/unenroll from courses
6. **Progress Tracking**: Track course completion percentage

## 📁 Project Structure

```
final-lms1/
├── backend/                 # Node.js/Express Backend
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Auth middleware
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── .env                # Environment variables
│   ├── server.js           # Entry point
│   └── package.json
│
├── frontend/               # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/ # UI components
│   │   │   ├── services/   # API services
│   │   │   ├── guards/     # Route guards
│   │   │   ├── interceptors/ # HTTP interceptors
│   │   │   ├── app.module.ts
│   │   │   └── app-routing.module.ts
│   │   ├── environments/   # Environment configs
│   │   └── index.html
│   ├── angular.json
│   └── package.json
│
└── database/               # MySQL Scripts
    ├── schema.sql          # Database schema
    └── sample-data.sql     # Sample data
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- Angular CLI (`npm install -g @angular/cli`)

### 1. Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Run the schema script
mysql -u root -p < database/schema.sql

# (Optional) Insert sample data
mysql -u root -p < database/sample-data.sql
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment variables
# Copy .env.example to .env and update with your settings
cp .env.example .env

# Update these values in .env:
# DB_USER=your_mysql_username
# DB_PASSWORD=your_mysql_password
# JWT_SECRET=your_secret_key

# Start the backend server
npm run dev
```

Backend will run on `http://localhost:3000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the Angular development server
npm start
```

Frontend will run on `http://localhost:4200`

## 🔐 Default Test Accounts

After running the sample data script, you can login with:

**Admin:**
- Email: `admin@lms.com`
- Password: `password123`

**Instructor:**
- Email: `john@lms.com`
- Password: `password123`

**Student:**
- Email: `jane@lms.com`
- Password: `password123`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create course (Instructor/Admin)
- `PUT /api/courses/:id` - Update course (Instructor/Admin)
- `DELETE /api/courses/:id` - Delete course (Instructor/Admin)

### Enrollments
- `POST /api/enrollments/enroll` - Enroll in course (Student)
- `POST /api/enrollments/unenroll` - Unenroll from course (Student)
- `GET /api/enrollments/my-enrollments` - Get user's enrollments
- `GET /api/enrollments/course/:courseId` - Get course enrollments (Instructor/Admin)
- `GET /api/enrollments` - Get all enrollments (Admin)

### Progress
- `POST /api/progress` - Update progress (Student)
- `GET /api/progress/my-progress` - Get user's progress
- `GET /api/progress/course/:courseId` - Get course progress
- `GET /api/progress/course/:courseId/all` - Get all students' progress (Instructor/Admin)

## 🛠️ Technologies Used

### Frontend
- **Angular 17** - Frontend framework
- **Angular Material** - UI component library
- **RxJS** - Reactive programming
- **TypeScript** - Programming language

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **dotenv** - Environment configuration

### Database
- **MySQL** - Relational database

## 📝 Key Features Implemented

✅ JWT-based authentication  
✅ Role-based access control  
✅ Password encryption with bcrypt  
✅ Form validation (frontend & backend)  
✅ Responsive design with Angular Material  
✅ RESTful API architecture  
✅ Error handling and loading indicators  
✅ Route guards for protected routes  
✅ HTTP interceptors for token management  
✅ MVC architecture in backend  
✅ Clean folder structure  
✅ Sample dummy data  

## 🔧 Development

### Running Tests
```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
ng test
```

### Building for Production

```bash
# Frontend
cd frontend
ng build --configuration production

# Backend
cd backend
npm run build
```

## 📄 License

This project is for educational purposes.

## 👥 Support

For issues or questions, please create an issue in the repository.
