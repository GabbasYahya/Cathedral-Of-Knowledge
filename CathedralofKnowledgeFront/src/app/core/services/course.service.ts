import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private apiUrl = 'http://localhost:8080/api/cours';

  constructor(private http: HttpClient) {}

  getAllCourses(): Observable<Course[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => {
        if (response._embedded && response._embedded.cours) {
          return response._embedded.cours;
        }
        return response;
      })
    );
  }

  getCourseById(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${id}`);
  }

  createCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(this.apiUrl, course);
  }

  getProfessorByEmail(email: string): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/api/cours/professeurs/search/findByEmail?email=${email}`);
  }

  createProfessor(professor: any): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/api/cours/professeurs`, professor);
  }
}
