-- Learning Management System (LMS) Database Schema
-- Drop database if exists and create new one
DROP DATABASE IF EXISTS lms_db;
CREATE DATABASE lms_db;
USE lms_db;

-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'instructor', 'student') NOT NULL DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Courses Table
CREATE TABLE courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    duration INT DEFAULT 0 COMMENT 'Duration in hours',
    instructor_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (instructor_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_instructor (instructor_id),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Enrollments Table
CREATE TABLE enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE KEY unique_enrollment (user_id, course_id),
    INDEX idx_user (user_id),
    INDEX idx_course (course_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Progress Table
CREATE TABLE progress (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    completion_percentage DECIMAL(5,2) DEFAULT 0.00 CHECK (completion_percentage >= 0 AND completion_percentage <= 100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE KEY unique_progress (user_id, course_id),
    INDEX idx_user (user_id),
    INDEX idx_course (course_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert sample data
-- Sample Users (password is 'password123' hashed with bcrypt - $2a$10$...)
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@lms.com', '$2a$10$YourHashedPasswordHere', 'admin'),
('John Instructor', 'instructor@lms.com', '$2a$10$YourHashedPasswordHere', 'instructor'),
('Jane Student', 'student@lms.com', '$2a$10$YourHashedPasswordHere', 'student'),
('Bob Smith', 'bob@lms.com', '$2a$10$YourHashedPasswordHere', 'instructor'),
('Alice Johnson', 'alice@lms.com', '$2a$10$YourHashedPasswordHere', 'student');

-- Sample Courses
INSERT INTO courses (title, description, category, duration, instructor_id) VALUES
('Introduction to Web Development', 'Learn the basics of HTML, CSS, and JavaScript', 'Web Development', 40, 2),
('Advanced JavaScript', 'Deep dive into JavaScript concepts and frameworks', 'Programming', 60, 2),
('Database Design', 'Master SQL and database design principles', 'Database', 30, 4),
('Python for Beginners', 'Start your programming journey with Python', 'Programming', 35, 4),
('UI/UX Design Fundamentals', 'Learn to create beautiful and functional user interfaces', 'Design', 25, 2);

-- Sample Enrollments
INSERT INTO enrollments (user_id, course_id) VALUES
(3, 1), -- Jane enrolled in Web Development
(3, 2), -- Jane enrolled in Advanced JavaScript
(5, 1), -- Alice enrolled in Web Development
(5, 3), -- Alice enrolled in Database Design
(5, 4); -- Alice enrolled in Python

-- Sample Progress
INSERT INTO progress (user_id, course_id, completion_percentage) VALUES
(3, 1, 75.50),  -- Jane's progress in Web Development
(3, 2, 30.00),  -- Jane's progress in Advanced JavaScript
(5, 1, 50.00),  -- Alice's progress in Web Development
(5, 3, 90.00),  -- Alice's progress in Database Design
(5, 4, 15.00);  -- Alice's progress in Python

-- Display table information
SHOW TABLES;
SELECT 'Database schema created successfully!' as Status;
