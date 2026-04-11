import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Student } from '../../models/models';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-header">
      <h1 class="page-title"><i class="fas fa-users text-green-600"></i> Estudiantes</h1>
      <a class="btn btn-success" routerLink="/estudiantes/nuevo">
        <i class="fas fa-plus"></i> Nuevo Estudiante
      </a>
    </div>

    @if (loading) {
      <div class="text-center py-12 text-gray-400"><i class="fas fa-spinner fa-spin fa-2x"></i></div>
    } @else {
      <div class="card overflow-x-auto p-0">
        <table class="data-table">
          <thead>
            <tr><th>Nombre</th><th>Apellido</th><th>Correo</th><th>Teléfono</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            @for (student of students; track student.id) {
              <tr>
                <td>{{ student.first_name }}</td>
                <td>{{ student.last_name }}</td>
                <td>{{ student.email }}</td>
                <td>{{ student.phone }}</td>
                <td>
                  <div class="flex gap-1">
                    <a class="btn btn-info btn-sm" [routerLink]="['/estudiantes', student.id]">
                      <i class="fas fa-eye"></i>
                    </a>
                    <a class="btn btn-warning btn-sm" [routerLink]="['/estudiantes', student.id, 'editar']">
                      <i class="fas fa-edit"></i>
                    </a>
                    <button class="btn btn-danger btn-sm" (click)="confirmDelete(student)">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="5" class="text-center text-gray-400 py-6">No hay estudiantes registrados.</td></tr>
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
            ¿Estás seguro de que deseas eliminar a
            <strong>{{ deleteTarget.first_name }} {{ deleteTarget.last_name }}</strong>?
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
export class StudentsComponent implements OnInit {
  students: Student[] = [];
  loading = true;
  deleteTarget: Student | null = null;

  constructor(private api: ApiService, public auth: AuthService) {}

  ngOnInit() {
    this.api.getStudents().subscribe({
      next: s => { this.students = s; this.loading = false; },
      error: () => this.loading = false
    });
  }

  confirmDelete(s: Student) { this.deleteTarget = s; }

  doDelete() {
    if (!this.deleteTarget) return;
    this.api.deleteStudent(this.deleteTarget.id).subscribe(() => {
      this.students = this.students.filter(s => s.id !== this.deleteTarget!.id);
      this.deleteTarget = null;
    });
  }
}
