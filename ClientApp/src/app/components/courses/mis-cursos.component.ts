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
    <h1 class="title">
      <span class="icon mr-2"><i class="fas fa-book"></i></span>
      Mis Cursos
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
            <tr><th>Nombre</th><th>Descripción</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            @for (c of courses; track c.id) {
              <tr>
                <td>{{ c.name }}</td>
                <td>{{ c.description || '—' }}</td>
                <td>
                  <div class="buttons are-small">
                    <a class="button is-info" [routerLink]="['/cursos', c.id]">
                      <span class="icon"><i class="fas fa-eye"></i></span>
                    </a>
                    <a class="button is-warning" [routerLink]="['/cursos', c.id, 'editar']">
                      <span class="icon"><i class="fas fa-edit"></i></span>
                    </a>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="3" class="has-text-centered">No tienes cursos asignados.</td></tr>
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
