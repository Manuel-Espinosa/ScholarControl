import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Professor } from '../../models/models';

@Component({
  selector: 'app-professors',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-header">
      <h1 class="page-title"><i class="fas fa-chalkboard-teacher text-green-600"></i> Profesores</h1>
      <a class="btn btn-success" routerLink="/profesores/nuevo">
        <i class="fas fa-plus"></i> Nuevo Profesor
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
            @for (p of professors; track p.id) {
              <tr>
                <td>{{ p.first_name }}</td>
                <td>{{ p.last_name }}</td>
                <td>{{ p.email }}</td>
                <td>{{ p.phone }}</td>
                <td>
                  <div class="flex gap-1">
                    <a class="btn btn-info btn-sm" [routerLink]="['/profesores', p.id]">
                      <i class="fas fa-eye"></i>
                    </a>
                    <a class="btn btn-warning btn-sm" [routerLink]="['/profesores', p.id, 'editar']">
                      <i class="fas fa-edit"></i>
                    </a>
                    <button class="btn btn-danger btn-sm" (click)="confirmDelete(p)">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="5" class="text-center text-gray-400 py-6">No hay profesores registrados.</td></tr>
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
            ¿Eliminar al profesor <strong>{{ deleteTarget.first_name }} {{ deleteTarget.last_name }}</strong>?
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
export class ProfessorsComponent implements OnInit {
  professors: Professor[] = [];
  loading = true;
  deleteTarget: Professor | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getProfessors().subscribe({
      next: p => { this.professors = p; this.loading = false; },
      error: () => this.loading = false
    });
  }

  confirmDelete(p: Professor) { this.deleteTarget = p; }

  doDelete() {
    if (!this.deleteTarget) return;
    this.api.deleteProfessor(this.deleteTarget.id).subscribe(() => {
      this.professors = this.professors.filter(p => p.id !== this.deleteTarget!.id);
      this.deleteTarget = null;
    });
  }
}
