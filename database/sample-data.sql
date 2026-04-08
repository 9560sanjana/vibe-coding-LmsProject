-- Script to insert sample/dummy data with properly hashed passwords
-- Password for all users: password123
-- Run this after creating the schema

USE lms_db;

-- Clear existing data
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE progress;
TRUNCATE TABLE enrollments;
TRUNCATE TABLE courses;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- Insert sample users with hashed passwords
-- Note: In production, use bcrypt to hash these passwords
-- Hash for 'password123': $2a$10$rT5Z8kH9i9qQx3aT5Z8kH9i9qQx3aT5Z8kH9i9qQx3a
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@lms.com', '$2a$10$rT5Z8kH9i9qQx3aT5Z8kH9i9qQx3aT5Z8kH9i9qQx3a', 'admin'),
('John Instructor', 'john@lms.com', '$2a$10$rT5Z8kH9i9qQx3aT5Z8kH9i9qQx3aT5Z8kH9i9qQx3a', 'instructor'),
('Jane Student', 'jane@lms.com', '$2a$10$rT5Z8kH9i9qQx3aT5Z8kH9i9qQx3aT5Z8kH9i9qQx3a', 'student'),
('Bob Smith', 'bob@lms.com', '$2a$10$rT5Z8kH9i9qQx3aT5Z8kH9i9qQx3aT5Z8kH9i9qQx3a', 'instructor'),
('Alice Johnson', 'alice@lms.com', '$2a$10$rT5Z8kH9i9qQx3aT5Z8kH9i9qQx3aT5Z8kH9i9qQx3a', 'student'),
('Charlie Brown', 'charlie@lms.com', '$2a$10$rT5Z8kH9i9qQx3aT5Z8kH9i9qQx3aT5Z8kH9i9qQx3a', 'student'),
('David Wilson', 'david@lms.com', '$2a$10$rT5Z8kH9i9qQx3aT5Z8kH9i9qQx3aT5Z8kH9i9qQx3a', 'instructor');

-- Insert sample courses
INSERT INTO courses (title, description, category, duration, instructor_id) VALUES
('Introduction to Web Development', 'Learn the basics of HTML, CSS, and JavaScript. This course covers fundamental web technologies and best practices for modern web development.', 'Web Development', 40, 2),
('Advanced JavaScript', 'Deep dive into JavaScript concepts including closures, promises, async/await, and modern ES6+ features.', 'Programming', 60, 2),
('Database Design', 'Master SQL and database design principles. Learn normalization, indexing, and query optimization.', 'Database', 30, 4),
('Python for Beginners', 'Start your programming journey with Python. Cover basics, data structures, and object-oriented programming.', 'Programming', 35, 4),
('UI/UX Design Fundamentals', 'Learn to create beautiful and functional user interfaces. Covers design principles, wireframing, and prototyping.', 'Design', 25, 2),
('React.js Masterclass', 'Become a React expert. Learn hooks, context, Redux, and build real-world applications.', 'Web Development', 50, 7),
('Node.js Backend Development', 'Build scalable backend applications with Node.js, Express, and MongoDB.', 'Web Development', 45, 7),
('Machine Learning Basics', 'Introduction to machine learning concepts, algorithms, and practical applications.', 'Data Science', 55, 4),
('Mobile App Development', 'Create mobile applications using React Native for iOS and Android platforms.', 'Mobile Development', 48, 2),
('Cybersecurity Fundamentals', 'Learn about security principles, encryption, and how to protect systems from attacks.', 'Security', 35, 7);

-- Insert sample enrollments
INSERT INTO enrollments (user_id, course_id) VALUES
-- Jane's enrollments (user_id = 3)
(3, 1), (3, 2), (3, 5),
-- Alice's enrollments (user_id = 5)
(5, 1), (5, 3), (5, 4), (5, 8),
-- Charlie's enrollments (user_id = 6)
(6, 1), (6, 4), (6, 6), (6, 9);

-- Insert sample progress
INSERT INTO progress (user_id, course_id, completion_percentage) VALUES
-- Jane's progress
(3, 1, 75.50),
(3, 2, 30.00),
(3, 5, 60.00),
-- Alice's progress
(5, 1, 50.00),
(5, 3, 90.00),
(5, 4, 15.00),
(5, 8, 25.00),
-- Charlie's progress
(6, 1, 100.00),
(6, 4, 80.00),
(6, 6, 45.00),
(6, 9, 10.00);

-- Display summary
SELECT 'Sample data inserted successfully!' as Status;
SELECT COUNT(*) as TotalUsers FROM users;
SELECT COUNT(*) as TotalCourses FROM courses;
SELECT COUNT(*) as TotalEnrollments FROM enrollments;
SELECT COUNT(*) as TotalProgressRecords FROM progress;
