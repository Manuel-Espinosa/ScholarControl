import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Course } from '../../models/models';

@Component({
  selector: 'app-mis-cursos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1 class="page-title mb-6"><i class="fas fa-book text-green-600"></i> Mis Cursos</h1>

    @if (mensaje) {
      <div class="alert-warning">{{ mensaje }}</div>
    }

    @if (loading) {
      <div class="text-center py-12 text-gray-400"><i class="fas fa-spinner fa-spin fa-2x"></i></div>
    } @else {
      <div class="card overflow-x-auto p-0">
        <table class="data-table">
          <thead>
            <tr><th>Nombre</th><th>Descripción</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            @for (c of courses; track c.id) {
              <tr>
                <td>{{ c.name }}</td>
                <td>{{ c.description || '—' }}</td>
                <td>
                  <div class="flex gap-1">
                    <a class="btn btn-info btn-sm" [routerLink]="['/cursos', c.id]">
                      <i class="fas fa-eye"></i>
                    </a>
                    <a class="btn btn-warning btn-sm" [routerLink]="['/cursos', c.id, 'editar']">
                      <i class="fas fa-edit"></i>
                    </a>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="3" class="text-center text-gray-400 py-6">No tienes cursos asignados.</td></tr>
            }
          </tbody>
        </table>
      </div>
    }
  `
})
export class MisCursosComponent implements OnInit {
  courses: Course[] = [];
  loading = true;
  mensaje = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getMisCursos().subscribe({
      next: c => { this.courses = c; this.loading = false; },
      error: (err) => {
        if (err.status === 404) this.mensaje = 'No tienes un perfil de profesor asignado.';
        this.loading = false;
      }
    });
  }
}
