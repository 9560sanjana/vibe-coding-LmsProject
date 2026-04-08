-- Additional SQL queries for testing and management

-- View all users with their roles
SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC;

-- View all courses with instructor names
SELECT c.*, u.name as instructor_name 
FROM courses c 
LEFT JOIN users u ON c.instructor_id = u.id 
ORDER BY c.created_at DESC;

-- View all enrollments with student and course details
SELECT 
    e.id as enrollment_id,
    u.name as student_name,
    u.email as student_email,
    c.title as course_title,
    c.category,
    e.enrolled_at
FROM enrollments e
JOIN users u ON e.user_id = u.id
JOIN courses c ON e.course_id = c.id
ORDER BY e.enrolled_at DESC;

-- View progress with student and course details
SELECT 
    p.id as progress_id,
    u.name as student_name,
    c.title as course_title,
    p.completion_percentage,
    p.updated_at
FROM progress p
JOIN users u ON p.user_id = u.id
JOIN courses c ON p.course_id = c.id
ORDER BY p.updated_at DESC;

-- Get courses with enrollment counts
SELECT 
    c.id,
    c.title,
    c.category,
    COUNT(e.id) as enrollment_count
FROM courses c
LEFT JOIN enrollments e ON c.id = e.course_id
GROUP BY c.id, c.title, c.category
ORDER BY enrollment_count DESC;

-- Get average progress by course
SELECT 
    c.title,
    COUNT(p.id) as student_count,
    ROUND(AVG(p.completion_percentage), 2) as avg_progress
FROM courses c
LEFT JOIN progress p ON c.id = p.course_id
GROUP BY c.id, c.title
HAVING student_count > 0
ORDER BY avg_progress DESC;

-- Get students enrolled in a specific course (replace 1 with course_id)
SELECT 
    u.id,
    u.name,
    u.email,
    e.enrolled_at,
    COALESCE(p.completion_percentage, 0) as progress
FROM enrollments e
JOIN users u ON e.user_id = u.id
LEFT JOIN progress p ON (e.user_id = p.user_id AND e.course_id = p.course_id)
WHERE e.course_id = 1
ORDER BY e.enrolled_at DESC;

-- Get a student's enrolled courses with progress (replace 3 with user_id)
SELECT 
    c.id,
    c.title,
    c.description,
    c.category,
    c.duration,
    e.enrolled_at,
    COALESCE(p.completion_percentage, 0) as progress
FROM enrollments e
JOIN courses c ON e.course_id = c.id
LEFT JOIN progress p ON (e.user_id = p.user_id AND e.course_id = p.course_id)
WHERE e.user_id = 3
ORDER BY e.enrolled_at DESC;
