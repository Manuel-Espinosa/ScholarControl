import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Course } from '../../models/models';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (loading) {
      <div class="has-text-centered"><span class="icon"><i class="fas fa-spinner fa-spin fa-2x"></i></span></div>
    } @else if (course) {
      <div class="level">
        <div class="level-left">
          <h1 class="title">
            <span class="icon mr-2"><i class="fas fa-book"></i></span>
            {{ course.name }}
          </h1>
        </div>
        <div class="level-right">
          <div class="buttons">
            <a class="button is-warning" [routerLink]="['/cursos', course.id, 'editar']">
              <span class="icon"><i class="fas fa-edit"></i></span><span>Editar</span>
            </a>
            <a class="button is-light" [routerLink]="auth.hasRole('Admin') ? '/cursos' : '/mis-cursos'">
              <span class="icon"><i class="fas fa-arrow-left"></i></span><span>Volver</span>
            </a>
          </div>
        </div>
      </div>

      <div class="columns">
        <div class="column is-4">
          <div class="box">
            <p><strong>Descripción:</strong> {{ course.description || '—' }}</p>
            <p class="mt-2"><strong>Profesor:</strong> {{ course.professor?.first_name }} {{ course.professor?.last_name }}</p>
          </div>
        </div>
        <div class="column">
          <h2 class="subtitle"><strong>Estudiantes y Calificaciones</strong></h2>
          <table class="table is-fullwidth is-striped">
            <thead><tr><th>Estudiante</th><th>Calificación</th><th>Fecha</th></tr></thead>
            <tbody>
              @for (g of course.grades; track g.id) {
                <tr>
                  <td>{{ g.student?.first_name }} {{ g.student?.last_name }}</td>
                  <td>
                    <span class="tag" [class.is-success]="g.grade1 >= 60" [class.is-danger]="g.grade1 < 60">
                      {{ g.grade1 }}
                    </span>
                  </td>
                  <td>{{ g.date_assigned | date:'dd/MM/yyyy' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="3" class="has-text-centered">Sin calificaciones registradas.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    }
  `
})
export class CourseDetailComponent implements OnInit {
  course: Course | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private api: ApiService, public auth: AuthService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getCourse(id).subscribe({
      next: c => { this.course = c; this.loading = false; },
      error: () => this.loading = false
    });
  }
}
