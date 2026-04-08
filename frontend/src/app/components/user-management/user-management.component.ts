import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {
  users: any[] = [];
  displayedColumns: string[] = ['id', 'name', 'email', 'role', 'created_at', 'actions'];
  loading = true;
  showForm = false;
  userForm: FormGroup;
  editMode = false;
  selectedUserId: number | null = null;
  errorMessage = '';
  successMessage = '';

  roles = [
    { value: 'student', label: 'Student' },
    { value: 'instructor', label: 'Instructor' },
    { value: 'admin', label: 'Admin' }
  ];

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private formBuilder: FormBuilder,
    private router: Router
  ) {
    this.userForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['student', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getAllUsers().subscribe({
      next: (response) => {
        this.users = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.loading = false;
      }
    });
  }

  showAddForm(): void {
    this.showForm = true;
    this.editMode = false;
    this.userForm.reset({ role: 'student' });
    this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
    this.errorMessage = '';
    this.successMessage = '';
  }

  showEditForm(user: any): void {
    this.showForm = true;
    this.editMode = true;
    this.selectedUserId = user.id;
    this.userForm.patchValue({
      name: user.name,
      email: user.email,
      role: user.role
    });
    this.userForm.get('password')?.clearValidators();
    this.userForm.get('password')?.updateValueAndValidity();
    this.errorMessage = '';
    this.successMessage = '';
  }

  cancelForm(): void {
    this.showForm = false;
    this.userForm.reset();
    this.editMode = false;
    this.selectedUserId = null;
    this.errorMessage = '';
    this.successMessage = '';
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      return;
    }

    const userData = this.userForm.value;

    if (this.editMode && this.selectedUserId) {
      // Update user
      const updateData = {
        name: userData.name,
        email: userData.email,
        role: userData.role
      };

      this.userService.updateUser(this.selectedUserId, updateData).subscribe({
        next: (response) => {
          this.successMessage = 'User updated successfully!';
          this.loadUsers();
          setTimeout(() => this.cancelForm(), 2000);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Failed to update user';
        }
      });
    } else {
      // Create user
      this.userService.createUser(userData).subscribe({
        next: (response) => {
          this.successMessage = 'User created successfully!';
          this.loadUsers();
          setTimeout(() => this.cancelForm(), 2000);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Failed to create user';
        }
      });
    }
  }

  deleteUser(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: (response) => {
          this.successMessage = 'User deleted successfully!';
          this.loadUsers();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Failed to delete user';
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/admin/dashboard']);
  }
}
