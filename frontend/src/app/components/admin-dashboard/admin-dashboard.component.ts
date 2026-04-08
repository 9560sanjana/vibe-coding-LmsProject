import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  currentUser: any;
  stats = {
    totalUsers: 0,
    totalCourses: 0,
    totalEnrollments: 0
  };
  loading = true;

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private courseService: CourseService,
    private enrollmentService: EnrollmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadStats();
  }

  loadStats(): void {
    this.userService.getAllUsers().subscribe({
      next: (response) => {
        this.stats.totalUsers = response.data?.length || 0;
      }
    });

    this.courseService.getAllCourses().subscribe({
      next: (response) => {
        this.stats.totalCourses = response.data?.length || 0;
      }
    });

    this.enrollmentService.getAllEnrollments().subscribe({
      next: (response) => {
        this.stats.totalEnrollments = response.data?.length || 0;
        this.loading = false;
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
