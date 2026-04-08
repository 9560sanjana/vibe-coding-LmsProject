import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CourseService } from '../../services/course.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-course-management',
  templateUrl: './course-management.component.html',
  styleUrls: ['./course-management.component.css']
})
export class CourseManagementComponent implements OnInit {
  courses: any[] = [];
  loading = true;
  showForm = false;
  courseForm: FormGroup;
  editMode = false;
  selectedCourseId: number | null = null;
  errorMessage = '';
  successMessage = '';
  userRole: string | null = '';

  categories = ['Web Development', 'Programming', 'Database', 'Design', 'Data Science', 'Mobile Development', 'Security'];

  constructor(
    private courseService: CourseService,
    private authService: AuthService,
    private formBuilder: FormBuilder,
    private router: Router
  ) {
    this.courseForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      category: ['', Validators.required],
      duration: [0, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.userRole = this.authService.getUserRole();
    this.loadCourses();
  }

  loadCourses(): void {
    this.loading = true;
    const loadFunction = this.userRole === 'admin' 
      ? this.courseService.getAllCourses() 
      : this.courseService.getInstructorCourses();

    loadFunction.subscribe({
      next: (response) => {
        this.courses = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
        this.loading = false;
      }
    });
  }

  showAddForm(): void {
    this.showForm = true;
    this.editMode = false;
    this.courseForm.reset();
    this.errorMessage = '';
    this.successMessage = '';
  }

  showEditForm(course: any): void {
    this.showForm = true;
    this.editMode = true;
    this.selectedCourseId = course.id;
    this.courseForm.patchValue({
      title: course.title,
      description: course.description,
      category: course.category,
      duration: course.duration
    });
    this.errorMessage = '';
    this.successMessage = '';
  }

  cancelForm(): void {
    this.showForm = false;
    this.courseForm.reset();
    this.editMode = false;
    this.selectedCourseId = null;
    this.errorMessage = '';
    this.successMessage = '';
  }

  onSubmit(): void {
    if (this.courseForm.invalid) {
      return;
    }

    const courseData = this.courseForm.value;

    if (this.editMode && this.selectedCourseId) {
      this.courseService.updateCourse(this.selectedCourseId, courseData).subscribe({
        next: (response) => {
          this.successMessage = 'Course updated successfully!';
          this.loadCourses();
          setTimeout(() => this.cancelForm(), 2000);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Failed to update course';
        }
      });
    } else {
      this.courseService.createCourse(courseData).subscribe({
        next: (response) => {
          this.successMessage = 'Course created successfully!';
          this.loadCourses();
          setTimeout(() => this.cancelForm(), 2000);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Failed to create course';
        }
      });
    }
  }

  deleteCourse(id: number): void {
    if (confirm('Are you sure you want to delete this course?')) {
      this.courseService.deleteCourse(id).subscribe({
        next: (response) => {
          this.successMessage = 'Course deleted successfully!';
          this.loadCourses();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Failed to delete course';
        }
      });
    }
  }

  goBack(): void {
    if (this.userRole === 'admin') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/instructor/dashboard']);
    }
  }
}
