import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { InstructorDashboardComponent } from './components/instructor-dashboard/instructor-dashboard.component';
import { StudentDashboardComponent } from './components/student-dashboard/student-dashboard.component';
import { UserManagementComponent } from './components/user-management/user-management.component';
import { CourseManagementComponent } from './components/course-management/course-management.component';
import { StudentCoursesComponent } from './components/student-courses/student-courses.component';
import { ProgressTrackingComponent } from './components/progress-tracking/progress-tracking.component';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  
  // Admin routes
  { 
    path: 'admin/dashboard', 
    component: AdminDashboardComponent, 
    canActivate: [AuthGuard], 
    data: { roles: ['admin'] } 
  },
  { 
    path: 'admin/users', 
    component: UserManagementComponent, 
    canActivate: [AuthGuard], 
    data: { roles: ['admin'] } 
  },
  { 
    path: 'admin/courses', 
    component: CourseManagementComponent, 
    canActivate: [AuthGuard], 
    data: { roles: ['admin'] } 
  },
  
  // Instructor routes
  { 
    path: 'instructor/dashboard', 
    component: InstructorDashboardComponent, 
    canActivate: [AuthGuard], 
    data: { roles: ['instructor'] } 
  },
  { 
    path: 'instructor/courses', 
    component: CourseManagementComponent, 
    canActivate: [AuthGuard], 
    data: { roles: ['instructor'] } 
  },
  
  // Student routes
  { 
    path: 'student/dashboard', 
    component: StudentDashboardComponent, 
    canActivate: [AuthGuard], 
    data: { roles: ['student'] } 
  },
  { 
    path: 'student/courses', 
    component: StudentCoursesComponent, 
    canActivate: [AuthGuard], 
    data: { roles: ['student'] } 
  },
  { 
    path: 'student/my-courses', 
    component: StudentCoursesComponent, 
    canActivate: [AuthGuard], 
    data: { roles: ['student'] } 
  },
  { 
    path: 'student/progress', 
    component: ProgressTrackingComponent, 
    canActivate: [AuthGuard], 
    data: { roles: ['student'] } 
  },
  
  // Fallback route
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
