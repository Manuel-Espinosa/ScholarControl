import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Grade } from '../../models/models';

@Component({
  selector: 'app-mis-calificaciones',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h1 class="page-title mb-6"><i class="fas fa-star text-green-600"></i> Mis Calificaciones</h1>

    @if (mensaje) {
      <div class="alert-warning">{{ mensaje }}</div>
    }

    @if (loading) {
      <div class="text-center py-12 text-gray-400"><i class="fas fa-spinner fa-spin fa-2x"></i></div>
    } @else {
      <div class="card overflow-x-auto p-0">
        <table class="data-table">
          <thead>
            <tr><th>Curso</th><th>Profesor</th><th>Calificación</th><th>Fecha</th><th></th></tr>
          </thead>
          <tbody>
            @for (g of grades; track g.id) {
              <tr>
                <td>{{ g.course?.name }}</td>
                <td>{{ g.course?.professor?.first_name }} {{ g.course?.professor?.last_name }}</td>
                <td>
                  <span class="badge" [class.badge-pass]="g.grade1 >= 60" [class.badge-fail]="g.grade1 < 60">
                    {{ g.grade1 }}
                  </span>
                </td>
                <td>{{ g.date_assigned | date:'dd/MM/yyyy' }}</td>
                <td>
                  <a class="btn btn-info btn-sm" [routerLink]="['/calificaciones', g.id]">
                    <i class="fas fa-eye"></i>
                  </a>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="5" class="text-center text-gray-400 py-6">No tienes calificaciones registradas.</td></tr>
            }
          </tbody>
        </table>
      </div>
    }
  `
})
export class MisCalificacionesComponent implements OnInit {
  grades: Grade[] = [];
  loading = true;
  mensaje = '';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getMisCalificaciones().subscribe({
      next: g => { this.grades = g; this.loading = false; },
      error: (err) => {
        if (err.status === 404) this.mensaje = 'No tienes un perfil de estudiante asignado.';
        this.loading = false;
      }
    });
  }
}
