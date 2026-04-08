import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: number;
  instructor_id: number;
  instructor_name?: string;
  created_at?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private apiUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getAllCourses(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getCourseById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  getInstructorCourses(): Observable<any> {
    return this.http.get(`${this.apiUrl}/instructor/my-courses`, { headers: this.getHeaders() });
  }

  createCourse(courseData: any): Observable<any> {
    return this.http.post(this.apiUrl, courseData, { headers: this.getHeaders() });
  }

  updateCourse(id: number, courseData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, courseData, { headers: this.getHeaders() });
  }

  deleteCourse(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
