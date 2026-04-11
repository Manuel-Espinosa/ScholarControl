import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent) },
  { path: 'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent) },
  { path: 'acceso-denegado', loadComponent: () => import('./components/access-denied/access-denied.component').then(m => m.AccessDeniedComponent) },

  // Estudiantes (Admin only)
  { path: 'estudiantes', canActivate: [roleGuard(['Admin'])], loadComponent: () => import('./components/students/students.component').then(m => m.StudentsComponent) },
  { path: 'estudiantes/nuevo', canActivate: [roleGuard(['Admin'])], loadComponent: () => import('./components/students/student-form.component').then(m => m.StudentFormComponent) },
  { path: 'estudiantes/:id', canActivate: [roleGuard(['Admin'])], loadComponent: () => import('./components/students/student-detail.component').then(m => m.StudentDetailComponent) },
  { path: 'estudiantes/:id/editar', canActivate: [roleGuard(['Admin'])], loadComponent: () => import('./components/students/student-form.component').then(m => m.StudentFormComponent) },

  // Profesores (Admin only)
  { path: 'profesores', canActivate: [roleGuard(['Admin'])], loadComponent: () => import('./components/professors/professors.component').then(m => m.ProfessorsComponent) },
  { path: 'profesores/nuevo', canActivate: [roleGuard(['Admin'])], loadComponent: () => import('./components/professors/professor-form.component').then(m => m.ProfessorFormComponent) },
  { path: 'profesores/:id', canActivate: [roleGuard(['Admin'])], loadComponent: () => import('./components/professors/professor-detail.component').then(m => m.ProfessorDetailComponent) },
  { path: 'profesores/:id/editar', canActivate: [roleGuard(['Admin'])], loadComponent: () => import('./components/professors/professor-form.component').then(m => m.ProfessorFormComponent) },

  // Cursos (Admin + Professor)
  { path: 'cursos', canActivate: [roleGuard(['Admin'])], loadComponent: () => import('./components/courses/courses.component').then(m => m.CoursesComponent) },
  { path: 'cursos/nuevo', canActivate: [roleGuard(['Admin'])], loadComponent: () => import('./components/courses/course-form.component').then(m => m.CourseFormComponent) },
  { path: 'cursos/:id', canActivate: [roleGuard(['Admin', 'Professor'])], loadComponent: () => import('./components/courses/course-detail.component').then(m => m.CourseDetailComponent) },
  { path: 'cursos/:id/editar', canActivate: [roleGuard(['Admin', 'Professor'])], loadComponent: () => import('./components/courses/course-form.component').then(m => m.CourseFormComponent) },
  { path: 'mis-cursos', canActivate: [roleGuard(['Professor'])], loadComponent: () => import('./components/courses/mis-cursos.component').then(m => m.MisCursosComponent) },

  // Calificaciones
  { path: 'calificaciones', canActivate: [roleGuard(['Admin', 'Professor'])], loadComponent: () => import('./components/grades/grades.component').then(m => m.GradesComponent) },
  { path: 'calificaciones/nueva', canActivate: [roleGuard(['Admin', 'Professor'])], loadComponent: () => import('./components/grades/grade-form.component').then(m => m.GradeFormComponent) },
  { path: 'calificaciones/:id', canActivate: [authGuard], loadComponent: () => import('./components/grades/grade-detail.component').then(m => m.GradeDetailComponent) },
  { path: 'calificaciones/:id/editar', canActivate: [roleGuard(['Admin', 'Professor'])], loadComponent: () => import('./components/grades/grade-form.component').then(m => m.GradeFormComponent) },
  { path: 'mis-calificaciones', canActivate: [roleGuard(['Student'])], loadComponent: () => import('./components/grades/mis-calificaciones.component').then(m => m.MisCalificacionesComponent) },

  { path: '**', redirectTo: '' }
];
