import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  teamMembers = [
    {
      name: 'John Doe',
      role: 'CEO & Founder',
      image: 'account_circle',
      description: 'Visionary leader with 15+ years in education technology'
    },
    {
      name: 'Jane Smith',
      role: 'Head of Curriculum',
      image: 'account_circle',
      description: 'Expert in curriculum design and educational best practices'
    },
    {
      name: 'Mike Johnson',
      role: 'Lead Instructor',
      image: 'account_circle',
      description: 'Passionate educator with expertise in multiple domains'
    },
    {
      name: 'Sarah Williams',
      role: 'Technology Director',
      image: 'account_circle',
      description: 'Building innovative learning experiences'
    }
  ];

  values = [
    {
      icon: 'verified',
      title: 'Quality Education',
      description: 'We are committed to providing the highest quality educational content'
    },
    {
      icon: 'diversity_3',
      title: 'Inclusivity',
      description: 'Learning opportunities accessible to everyone, everywhere'
    },
    {
      icon: 'lightbulb',
      title: 'Innovation',
      description: 'Continuously evolving with the latest teaching methodologies'
    },
    {
      icon: 'support_agent',
      title: 'Support',
      description: 'Dedicated support team to help you succeed'
    }
  ];
}
