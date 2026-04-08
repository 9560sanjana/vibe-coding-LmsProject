# Learning Management System - Setup Guide

## 🎯 Quick Start Guide

### Step 1: Install Prerequisites

1. **Install Node.js** (v16 or higher)
   - Download from: https://nodejs.org/

2. **Install MySQL** (v8.0 or higher)
   - Download from: https://dev.mysql.com/downloads/

3. **Install Angular CLI**
   ```bash
   npm install -g @angular/cli
   ```

### Step 2: Setup Database

1. Open MySQL command line or MySQL Workbench

2. Run the schema script:
   ```bash
   mysql -u root -p < database/schema.sql
   ```

3. (Optional) Load sample data:
   ```bash
   mysql -u root -p < database/sample-data.sql
   ```

### Step 3: Setup Backend

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Edit `.env` and update these values:
   ```
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=lms_db
   JWT_SECRET=your_secret_key_here
   ```

5. Start the backend:
   ```bash
   npm run dev
   ```

   ✅ Backend should now be running on `http://localhost:3000`

### Step 4: Setup Frontend

1. Open a new terminal and navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   ✅ Frontend should now be running on `http://localhost:4200`

### Step 5: Test the Application

1. Open your browser and go to `http://localhost:4200`

2. Try logging in with sample accounts:

   **Admin Account:**
   - Email: `admin@lms.com`
   - Password: `password123`

   **Instructor Account:**
   - Email: `john@lms.com`
   - Password: `password123`

   **Student Account:**
   - Email: `jane@lms.com`
   - Password: `password123`

## 🔍 Troubleshooting

### Backend won't start
- Check if MySQL is running
- Verify database credentials in `.env`
- Make sure port 3000 is not in use

### Frontend won't start
- Make sure Angular CLI is installed globally
- Check if port 4200 is available
- Try deleting `node_modules` and running `npm install` again

### Database connection error
- Verify MySQL is running: `mysql -u root -p`
- Check database name exists: `SHOW DATABASES;`
- Verify credentials in `.env` match your MySQL setup

### CORS errors
- Make sure backend is running on port 3000
- Check `environment.ts` has correct API URL

## 📚 Next Steps

1. Create a new user account via the signup page
2. Explore different user roles (Admin, Instructor, Student)
3. Create courses as an instructor
4. Enroll in courses as a student
5. Track your learning progress

## 🎓 Features to Explore

### As Admin:
- Dashboard with statistics
- User management (Create, Edit, Delete users)
- Course management
- View all enrollments and progress

### As Instructor:
- Create and manage courses
- View enrolled students
- Track student progress

### As Student:
- Browse available courses
- Enroll in courses
- Track learning progress
- Update course completion percentage

## 💡 Development Tips

- Backend API docs: Check `README.md` for all endpoints
- Frontend uses Angular Material for UI
- JWT tokens are stored in localStorage
- Role-based routing is handled by AuthGuard

## 🆘 Need Help?

- Check the main `README.md` for detailed documentation
- Review the API endpoints section
- Check browser console for errors
- Check backend terminal for server errors
