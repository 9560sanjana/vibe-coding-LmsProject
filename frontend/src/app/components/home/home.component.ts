import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  features = [
    {
      icon: 'school',
      title: 'Quality Courses',
      description: 'Access a wide range of high-quality courses designed by expert instructors.'
    },
    {
      icon: 'groups',
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with years of experience.'
    },
    {
      icon: 'timeline',
      title: 'Track Progress',
      description: 'Monitor your learning journey with detailed progress tracking.'
    },
    {
      icon: 'workspace_premium',
      title: 'Certificates',
      description: 'Earn certificates upon course completion to showcase your skills.'
    }
  ];

  stats = [
    { number: '10,000+', label: 'Students' },
    { number: '500+', label: 'Courses' },
    { number: '100+', label: 'Instructors' },
    { number: '95%', label: 'Success Rate' }
  ];
}
