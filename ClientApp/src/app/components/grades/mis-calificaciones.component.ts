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
    <h1 class="title">
      <span class="icon mr-2"><i class="fas fa-star"></i></span>
      Mis Calificaciones
    </h1>

    @if (mensaje) {
      <div class="notification is-warning is-light">{{ mensaje }}</div>
    }

    @if (loading) {
      <div class="has-text-centered"><span class="icon"><i class="fas fa-spinner fa-spin fa-2x"></i></span></div>
    } @else {
      <div class="table-container">
        <table class="table is-fullwidth is-striped is-hoverable">
          <thead>
            <tr><th>Curso</th><th>Profesor</th><th>Calificación</th><th>Fecha</th><th></th></tr>
          </thead>
          <tbody>
            @for (g of grades; track g.id) {
              <tr>
                <td>{{ g.course?.name }}</td>
                <td>{{ g.course?.professor?.first_name }} {{ g.course?.professor?.last_name }}</td>
                <td>
                  <span class="tag is-medium" [class.is-success]="g.grade1 >= 60" [class.is-danger]="g.grade1 < 60">
                    {{ g.grade1 }}
                  </span>
                </td>
                <td>{{ g.date_assigned | date:'dd/MM/yyyy' }}</td>
                <td>
                  <a class="button is-small is-info" [routerLink]="['/calificaciones', g.id]">
                    <span class="icon"><i class="fas fa-eye"></i></span>
                  </a>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="5" class="has-text-centered">No tienes calificaciones registradas.</td></tr>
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
