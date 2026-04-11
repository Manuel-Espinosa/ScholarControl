import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Professor } from '../../models/models';

@Component({
  selector: 'app-professor-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (loading) {
      <div class="has-text-centered"><span class="icon"><i class="fas fa-spinner fa-spin fa-2x"></i></span></div>
    } @else if (professor) {
      <div class="level">
        <div class="level-left">
          <h1 class="title">
            <span class="icon mr-2"><i class="fas fa-chalkboard-teacher"></i></span>
            {{ professor.first_name }} {{ professor.last_name }}
          </h1>
        </div>
        <div class="level-right">
          <div class="buttons">
            <a class="button is-warning" [routerLink]="['/profesores', professor.id, 'editar']">
              <span class="icon"><i class="fas fa-edit"></i></span><span>Editar</span>
            </a>
            <a class="button is-light" routerLink="/profesores">
              <span class="icon"><i class="fas fa-arrow-left"></i></span><span>Volver</span>
            </a>
          </div>
        </div>
      </div>

      <div class="columns">
        <div class="column is-4">
          <div class="box">
            <p><strong><i class="fas fa-envelope mr-2"></i>Correo:</strong> {{ professor.email }}</p>
            <p class="mt-2"><strong><i class="fas fa-phone mr-2"></i>Teléfono:</strong> {{ professor.phone || '—' }}</p>
          </div>
        </div>
        <div class="column">
          <h2 class="subtitle"><strong>Cursos Asignados</strong></h2>
          <table class="table is-fullwidth is-striped">
            <thead><tr><th>Nombre del Curso</th><th>Descripción</th></tr></thead>
            <tbody>
              @for (c of professor.courses; track c.id) {
                <tr>
                  <td><a [routerLink]="['/cursos', c.id]">{{ c.name }}</a></td>
                  <td>{{ c.description || '—' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="2" class="has-text-centered">Sin cursos asignados.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    }
  `
})
export class ProfessorDetailComponent implements OnInit {
  professor: Professor | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getProfessor(id).subscribe({
      next: p => { this.professor = p; this.loading = false; },
      error: () => this.loading = false
    });
  }
}
