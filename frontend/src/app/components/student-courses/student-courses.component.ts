import { Component, OnInit } from '@angular/core';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-courses',
  templateUrl: './student-courses.component.html',
  styleUrls: ['./student-courses.component.css']
})
export class StudentCoursesComponent implements OnInit {
  allCourses: any[] = [];
  enrolledCourseIds: number[] = [];
  loading = true;
  errorMessage = '';
  successMessage = '';

  constructor(
    private courseService: CourseService,
    private enrollmentService: EnrollmentService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.enrollmentService.getMyEnrollments().subscribe({
      next: (response) => {
        this.enrolledCourseIds = response.data?.map((e: any) => e.course_id) || [];
        this.loadCourses();
      },
      error: (error) => {
        console.error('Error loading enrollments:', error);
        this.loadCourses();
      }
    });
  }

  loadCourses(): void {
    this.courseService.getAllCourses().subscribe({
      next: (response) => {
        this.allCourses = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
        this.loading = false;
      }
    });
  }

  isEnrolled(courseId: number): boolean {
    return this.enrolledCourseIds.includes(courseId);
  }

  enrollCourse(courseId: number): void {
    this.enrollmentService.enroll(courseId).subscribe({
      next: (response) => {
        this.successMessage = 'Successfully enrolled in the course!';
        this.enrolledCourseIds.push(courseId);
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to enroll in course';
        setTimeout(() => this.errorMessage = '', 3000);
      }
    });
  }

  unenrollCourse(courseId: number): void {
    if (confirm('Are you sure you want to unenroll from this course?')) {
      this.enrollmentService.unenroll(courseId).subscribe({
        next: (response) => {
          this.successMessage = 'Successfully unenrolled from the course!';
          this.enrolledCourseIds = this.enrolledCourseIds.filter(id => id !== courseId);
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Failed to unenroll from course';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/student/dashboard']);
  }
}
