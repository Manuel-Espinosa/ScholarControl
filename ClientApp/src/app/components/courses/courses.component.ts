import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Course } from '../../models/models';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-header">
      <h1 class="page-title"><i class="fas fa-book text-green-600"></i> Cursos</h1>
      @if (auth.hasRole('Admin')) {
        <a class="btn btn-success" routerLink="/cursos/nuevo">
          <i class="fas fa-plus"></i> Nuevo Curso
        </a>
      }
    </div>

    @if (loading) {
      <div class="text-center py-12 text-gray-400"><i class="fas fa-spinner fa-spin fa-2x"></i></div>
    } @else {
      <div class="card overflow-x-auto p-0">
        <table class="data-table">
          <thead>
            <tr><th>Nombre</th><th>Descripción</th><th>Profesor</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            @for (c of courses; track c.id) {
              <tr>
                <td>{{ c.name }}</td>
                <td>{{ c.description || '—' }}</td>
                <td>{{ c.professor?.first_name }} {{ c.professor?.last_name }}</td>
                <td>
                  <div class="flex gap-1">
                    <a class="btn btn-info btn-sm" [routerLink]="['/cursos', c.id]">
                      <i class="fas fa-eye"></i>
                    </a>
                    <a class="btn btn-warning btn-sm" [routerLink]="['/cursos', c.id, 'editar']">
                      <i class="fas fa-edit"></i>
                    </a>
                    @if (auth.hasRole('Admin')) {
                      <button class="btn btn-danger btn-sm" (click)="confirmDelete(c)">
                        <i class="fas fa-trash"></i>
                      </button>
                    }
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="4" class="text-center text-gray-400 py-6">No hay cursos registrados.</td></tr>
            }
          </tbody>
        </table>
      </div>
    }

    @if (deleteTarget) {
      <div class="fixed inset-0 z-50 flex items-center justify-center">
        <div class="fixed inset-0 bg-black/50" (click)="deleteTarget = null"></div>
        <div class="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
          <div class="flex items-center justify-between px-6 py-4 border-b">
            <h3 class="text-lg font-semibold text-gray-900">Confirmar Eliminación</h3>
            <button class="text-gray-400 hover:text-gray-600" (click)="deleteTarget = null">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="px-6 py-4 text-gray-700">
            ¿Eliminar el curso <strong>{{ deleteTarget.name }}</strong>?
          </div>
          <div class="flex gap-2 px-6 py-4 border-t justify-end">
            <button class="btn btn-danger" (click)="doDelete()">Eliminar</button>
            <button class="btn btn-light" (click)="deleteTarget = null">Cancelar</button>
          </div>
        </div>
      </div>
    }
  `
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  loading = true;
  deleteTarget: Course | null = null;

  constructor(private api: ApiService, public auth: AuthService) {}

  ngOnInit() {
    this.api.getCourses().subscribe({
      next: c => { this.courses = c; this.loading = false; },
      error: () => this.loading = false
    });
  }

  confirmDelete(c: Course) { this.deleteTarget = c; }

  doDelete() {
    if (!this.deleteTarget) return;
    this.api.deleteCourse(this.deleteTarget.id).subscribe(() => {
      this.courses = this.courses.filter(c => c.id !== this.deleteTarget!.id);
      this.deleteTarget = null;
    });
  }
}
