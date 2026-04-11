import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student, Professor, Course, Grade } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // Students
  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>('/api/students');
  }
  getStudent(id: number): Observable<Student> {
    return this.http.get<Student>(`/api/students/${id}`);
  }
  createStudent(s: Partial<Student>): Observable<Student> {
    return this.http.post<Student>('/api/students', s);
  }
  updateStudent(id: number, s: Partial<Student>): Observable<void> {
    return this.http.put<void>(`/api/students/${id}`, s);
  }
  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`/api/students/${id}`);
  }

  // Professors
  getProfessors(): Observable<Professor[]> {
    return this.http.get<Professor[]>('/api/professors');
  }
  getProfessor(id: number): Observable<Professor> {
    return this.http.get<Professor>(`/api/professors/${id}`);
  }
  createProfessor(p: Partial<Professor>): Observable<Professor> {
    return this.http.post<Professor>('/api/professors', p);
  }
  updateProfessor(id: number, p: Partial<Professor>): Observable<void> {
    return this.http.put<void>(`/api/professors/${id}`, p);
  }
  deleteProfessor(id: number): Observable<void> {
    return this.http.delete<void>(`/api/professors/${id}`);
  }

  // Courses
  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>('/api/courses');
  }
  getMisCursos(): Observable<Course[]> {
    return this.http.get<Course[]>('/api/courses/mis-cursos');
  }
  getCourse(id: number): Observable<Course> {
    return this.http.get<Course>(`/api/courses/${id}`);
  }
  createCourse(c: Partial<Course>): Observable<Course> {
    return this.http.post<Course>('/api/courses', c);
  }
  updateCourse(id: number, c: Partial<Course>): Observable<void> {
    return this.http.put<void>(`/api/courses/${id}`, c);
  }
  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(`/api/courses/${id}`);
  }

  // Grades
  getGrades(): Observable<Grade[]> {
    return this.http.get<Grade[]>('/api/grades');
  }
  getMisCalificaciones(): Observable<Grade[]> {
    return this.http.get<Grade[]>('/api/grades/mis-calificaciones');
  }
  getGrade(id: number): Observable<Grade> {
    return this.http.get<Grade>(`/api/grades/${id}`);
  }
  createGrade(g: Partial<Grade>): Observable<Grade> {
    return this.http.post<Grade>('/api/grades', g);
  }
  updateGrade(id: number, g: Partial<Grade>): Observable<void> {
    return this.http.put<void>(`/api/grades/${id}`, g);
  }
  deleteGrade(id: number): Observable<void> {
    return this.http.delete<void>(`/api/grades/${id}`);
  }
}
