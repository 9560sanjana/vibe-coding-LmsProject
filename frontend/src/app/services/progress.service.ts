import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Progress {
  id: number;
  user_id: number;
  course_id: number;
  completion_percentage: number;
  course_title?: string;
  description?: string;
  instructor_name?: string;
  updated_at?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private apiUrl = `${environment.apiUrl}/progress`;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  updateProgress(courseId: number, completionPercentage: number): Observable<any> {
    return this.http.post(this.apiUrl, 
      { courseId, completionPercentage }, 
      { headers: this.getHeaders() }
    );
  }

  getMyProgress(): Observable<any> {
    return this.http.get(`${this.apiUrl}/my-progress`, { headers: this.getHeaders() });
  }

  getCourseProgress(courseId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/course/${courseId}`, { headers: this.getHeaders() });
  }

  getAllCourseProgress(courseId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/course/${courseId}/all`, { headers: this.getHeaders() });
  }

  getAllProgress(): Observable<any> {
    return this.http.get(this.apiUrl, { headers: this.getHeaders() });
  }
}
