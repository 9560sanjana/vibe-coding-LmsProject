import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  contactForm!: FormGroup;
  submitted = false;
  successMessage = '';

  contactInfo = [
    {
      icon: 'email',
      title: 'Email',
      value: 'support@lms.com',
      link: 'mailto:support@lms.com'
    },
    {
      icon: 'phone',
      title: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: 'location_on',
      title: 'Address',
      value: '123 Education Street, Learning City, LC 12345',
      link: '#'
    },
    {
      icon: 'schedule',
      title: 'Business Hours',
      value: 'Mon-Fri: 9AM - 6PM EST',
      link: '#'
    }
  ];

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.contactForm = this.formBuilder.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.contactForm.invalid) {
      return;
    }

    // Simulate sending the message
    this.successMessage = 'Thank you for contacting us! We will get back to you soon.';
    this.contactForm.reset();
    this.submitted = false;

    // Clear success message after 5 seconds
    setTimeout(() => {
      this.successMessage = '';
    }, 5000);
  }
}
