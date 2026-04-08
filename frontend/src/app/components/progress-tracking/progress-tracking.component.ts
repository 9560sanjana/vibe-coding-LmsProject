import { Component, OnInit } from '@angular/core';
import { ProgressService } from '../../services/progress.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-progress-tracking',
  templateUrl: './progress-tracking.component.html',
  styleUrls: ['./progress-tracking.component.css']
})
export class ProgressTrackingComponent implements OnInit {
  progressData: any[] = [];
  loading = true;

  constructor(
    private progressService: ProgressService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProgress();
  }

  loadProgress(): void {
    this.progressService.getMyProgress().subscribe({
      next: (response) => {
        this.progressData = response.data || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading progress:', error);
        this.loading = false;
      }
    });
  }

  updateProgress(courseId: number, currentProgress: number): void {
    const newProgress = prompt(`Enter new progress percentage (0-100):`, currentProgress.toString());
    
    if (newProgress !== null) {
      const progressValue = parseFloat(newProgress);
      
      if (isNaN(progressValue) || progressValue < 0 || progressValue > 100) {
        alert('Please enter a valid number between 0 and 100');
        return;
      }

      this.progressService.updateProgress(courseId, progressValue).subscribe({
        next: (response) => {
          alert('Progress updated successfully!');
          this.loadProgress();
        },
        error: (error) => {
          alert(error.error?.message || 'Failed to update progress');
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/student/dashboard']);
  }
}
