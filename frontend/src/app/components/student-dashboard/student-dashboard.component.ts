import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.css']
})
export class StudentDashboardComponent implements OnInit {
  currentUser: any;
  enrolledCourses: any[] = [];
  availableCourses: any[] = [];
  myProgress: any[] = [];
  loading = true;

  constructor(
    private authService: AuthService,
    private courseService: CourseService,
    private enrollmentService: EnrollmentService,
    private progressService: ProgressService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadData();
  }

  loadData(): void {
    // Load enrolled courses
    this.enrollmentService.getMyEnrollments().subscribe({
      next: (response) => {
        this.enrolledCourses = response.data || [];
      }
    });

    // Load progress
    this.progressService.getMyProgress().subscribe({
      next: (response) => {
        this.myProgress = response.data || [];
      }
    });

    // Load available courses
    this.courseService.getAllCourses().subscribe({
      next: (response) => {
        this.availableCourses = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
        this.loading = false;
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  getProgressForCourse(courseId: number): number {
    const progress = this.myProgress.find(p => p.course_id === courseId);
    return progress ? progress.completion_percentage : 0;
  }
}
