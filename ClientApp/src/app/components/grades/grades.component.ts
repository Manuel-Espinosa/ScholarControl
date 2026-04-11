import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Grade } from '../../models/models';

@Component({
  selector: 'app-grades',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-header">
      <h1 class="page-title"><i class="fas fa-star text-green-600"></i> Calificaciones</h1>
      <a class="btn btn-success" routerLink="/calificaciones/nueva">
        <i class="fas fa-plus"></i> Nueva Calificación
      </a>
    </div>

    @if (loading) {
      <div class="text-center py-12 text-gray-400"><i class="fas fa-spinner fa-spin fa-2x"></i></div>
    } @else {
      <div class="card overflow-x-auto p-0">
        <table class="data-table">
          <thead>
            <tr><th>Estudiante</th><th>Curso</th><th>Profesor</th><th>Calificación</th><th>Fecha</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            @for (g of grades; track g.id) {
              <tr>
                <td>{{ g.student?.first_name }} {{ g.student?.last_name }}</td>
                <td>{{ g.course?.name }}</td>
                <td>{{ g.course?.professor?.first_name }} {{ g.course?.professor?.last_name }}</td>
                <td>
                  <span class="badge" [class.badge-pass]="g.grade1 >= 60" [class.badge-fail]="g.grade1 < 60">
                    {{ g.grade1 }}
                  </span>
                </td>
                <td>{{ g.date_assigned | date:'dd/MM/yyyy' }}</td>
                <td>
                  <div class="flex gap-1">
                    <a class="btn btn-info btn-sm" [routerLink]="['/calificaciones', g.id]">
                      <i class="fas fa-eye"></i>
                    </a>
                    <a class="btn btn-warning btn-sm" [routerLink]="['/calificaciones', g.id, 'editar']">
                      <i class="fas fa-edit"></i>
                    </a>
                    @if (auth.hasRole('Admin')) {
                      <button class="btn btn-danger btn-sm" (click)="confirmDelete(g)">
                        <i class="fas fa-trash"></i>
                      </button>
                    }
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="6" class="text-center text-gray-400 py-6">No hay calificaciones registradas.</td></tr>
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
            ¿Eliminar la calificación de
            <strong>{{ deleteTarget.student?.first_name }} {{ deleteTarget.student?.last_name }}</strong>
            en <strong>{{ deleteTarget.course?.name }}</strong>?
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
export class GradesComponent implements OnInit {
  grades: Grade[] = [];
  loading = true;
  deleteTarget: Grade | null = null;

  constructor(private api: ApiService, public auth: AuthService) {}

  ngOnInit() {
    this.api.getGrades().subscribe({
      next: g => { this.grades = g; this.loading = false; },
      error: () => this.loading = false
    });
  }

  confirmDelete(g: Grade) { this.deleteTarget = g; }

  doDelete() {
    if (!this.deleteTarget) return;
    this.api.deleteGrade(this.deleteTarget.id).subscribe(() => {
      this.grades = this.grades.filter(g => g.id !== this.deleteTarget!.id);
      this.deleteTarget = null;
    });
  }
}
