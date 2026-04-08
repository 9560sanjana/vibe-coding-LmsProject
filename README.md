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

## � Case Study: Building a Modern LMS

### Project Overview
This Learning Management System demonstrates a complete full-stack application architecture with modern technologies and best practices.

### Problem Statement
Educational institutions need a robust platform to manage courses, track student progress, and facilitate online learning with role-based access control.

### Solution Architecture
- **Frontend**: Angular SPA with Material Design for responsive UI
- **Backend**: RESTful API with Express.js following MVC pattern
- **Database**: MySQL with normalized schema and foreign key relationships
- **Security**: JWT authentication, bcrypt password hashing, role-based access

### Implementation Highlights
1. **Scalable Architecture**: Modular design allows easy feature additions
2. **Security First**: Multi-layer security with middleware, guards, and validation
3. **User Experience**: Responsive design, loading states, error handling
4. **Best Practices**: Clean code, separation of concerns, reusable components

### Metrics
- **Total Components**: 10+ Angular components
- **API Endpoints**: 20+ REST endpoints
- **Database Tables**: 4 normalized tables
- **Lines of Code**: 6,500+ lines
- **Development Time**: Structured development process

### Learning Outcomes
- Full-stack development with MEAN stack (MySQL variant)
- Authentication and authorization patterns
- RESTful API design
- Database design and relationships
- Modern frontend development with Angular

---

## 🔄 Version Control

This project uses Git for version control.

### Repository Setup
```bash
# Clone the repository
git clone <repository-url>
cd final-lms1

# Check status
git status

# View commit history
git log --oneline
```

### Branching Strategy
```bash
# Main branch (production-ready code)
main

# Development branch
git checkout -b develop

# Feature branches
git checkout -b feature/feature-name

# Bug fix branches
git checkout -b bugfix/bug-name
```

### Contributing Workflow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add: new feature description"

# Push to remote
git push origin feature/new-feature

# Create Pull Request on GitHub/GitLab
```

### Commit Message Convention
```
Add: New feature
Fix: Bug fix
Update: Modify existing feature
Remove: Delete feature
Docs: Documentation changes
Style: Code formatting
Refactor: Code restructuring
Test: Add tests
```

---

## 🎨 Screenshots & Demo

### Login Page
Authentication with email and password

### Admin Dashboard
- User statistics
- Course overview
- System management

### Student Dashboard
- Available courses
- Enrolled courses
- Progress tracking

### Course Management
- Create/Edit courses
- View enrolled students
- Manage content

---

## 🔒 Security Best Practices

1. **Password Security**
   - Passwords hashed with bcrypt (10 rounds)
   - Never stored in plain text
   - Strong password validation

2. **JWT Tokens**
   - Secure token generation
   - Token expiration (24 hours)
   - Token validation on protected routes

3. **Input Validation**
   - Server-side validation
   - Client-side validation
   - SQL injection prevention

4. **Access Control**
   - Role-based permissions
   - Route guards
   - API middleware protection

---

## 🚀 Deployment Guide

### Production Deployment

#### Frontend (Angular)
```bash
# Build for production
cd frontend
ng build --configuration production

# Deploy to hosting (Netlify, Vercel, AWS S3)
# Upload dist/ folder
```

#### Backend (Node.js)
```bash
# Use PM2 for process management
npm install -g pm2

cd backend
pm2 start server.js --name lms-backend
pm2 save
pm2 startup
```

#### Database (MySQL)
```bash
# Production database setup
mysql -u root -p production_lms < database/schema.sql

# Configure .env for production
NODE_ENV=production
DB_HOST=your-production-host
DB_USER=your-production-user
DB_PASSWORD=your-secure-password
JWT_SECRET=your-production-secret
```

### Environment Variables
Create `.env` file in backend directory:
```
NODE_ENV=production
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=lms_db
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=24h
```

---

## 📚 Documentation Files

- **README.md** - This file, project overview and setup
- **INSTRUCTIONS.md** - Development prompts and common patterns
- **SETUP.md** - Detailed setup instructions
- **PROJECT_SUMMARY.md** - Complete project summary
- **database/queries.sql** - Helpful SQL queries for testing

---

## 🆘 Troubleshooting

### Common Issues

**Issue**: Cannot connect to MySQL database
```bash
# Solution: Check MySQL service is running
# Windows
net start MySQL80

# Verify credentials in .env file
# Test connection
mysql -u root -p
```

**Issue**: Port 3000 already in use
```bash
# Solution: Change port in backend/.env or kill process
# Windows
netstat -ano | findstr :3000
taskkill /PID <process_id> /F
```

**Issue**: Angular compilation errors
```bash
# Solution: Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

**Issue**: CORS errors
```bash
# Solution: Verify CORS configuration in backend/server.js
# Ensure frontend URL is allowed in CORS origin
```

---

## 📈 Future Enhancements

See ADVANCED_FEATURES.md for detailed roadmap.

Quick preview:
- Video content integration
- Real-time chat
- Assignment submission
- Quiz system
- Certificate generation
- Email notifications
- Advanced analytics

---

## 📄 License

This project is for educational purposes.

## 👥 Authors & Contributors

- Initial Development: [Your Name]
- Version: 1.0.0
- Last Updated: April 2026

## 🤝 Support

For issues or questions:
- Create an issue in the repository
- Check INSTRUCTIONS.md for common patterns
- Review documentation files

---

## 🌟 Acknowledgments

- Angular Team for excellent framework
- Express.js community
- MySQL documentation
- Open source community

**Made with ❤️ for learning and education**
