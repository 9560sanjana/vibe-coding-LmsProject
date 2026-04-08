import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Enrollment {
  id: number;
  user_id: number;
  course_id: number;
  enrolled_at: Date;
  title?: string;
  description?: string;
  category?: string;
  instructor_name?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  private apiUrl = `${environment.apiUrl}/enrollments`;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  enroll(courseId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/enroll`, { courseId }, { headers: this.getHeaders() });
  }

  unenroll(courseId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/unenroll`, { courseId }, { headers: this.getHeaders() });
  }

  getMyEnrollments(): Observable<any> {
    return this.http.get(`${this.apiUrl}/my-enrollments`, { headers: this.getHeaders() });
  }

  getCourseEnrollments(courseId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/course/${courseId}`, { headers: this.getHeaders() });
  }

  getAllEnrollments(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getHeaders() });
  }
}
