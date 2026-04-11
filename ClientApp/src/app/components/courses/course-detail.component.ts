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
      <div class="text-center py-12 text-gray-400"><i class="fas fa-spinner fa-spin fa-2x"></i></div>
    } @else if (course) {
      <div class="page-header">
        <h1 class="page-title"><i class="fas fa-book text-green-600"></i> {{ course.name }}</h1>
        <div class="flex gap-2">
          <a class="btn btn-warning" [routerLink]="['/cursos', course.id, 'editar']">
            <i class="fas fa-edit"></i> Editar
          </a>
          <a class="btn btn-light" [routerLink]="auth.hasRole('Admin') ? '/cursos' : '/mis-cursos'">
            <i class="fas fa-arrow-left"></i> Volver
          </a>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <div class="card">
          <p class="text-sm text-gray-700"><strong>Descripción:</strong> {{ course.description || '—' }}</p>
          <p class="text-sm text-gray-700 mt-3"><strong>Profesor:</strong> {{ course.professor?.first_name }} {{ course.professor?.last_name }}</p>
        </div>
        <div class="card md:col-span-2 p-0 overflow-x-auto">
          <div class="px-6 py-4 border-b">
            <h2 class="font-semibold text-gray-800">Estudiantes y Calificaciones</h2>
          </div>
          <table class="data-table">
            <thead><tr><th>Estudiante</th><th>Calificación</th><th>Fecha</th></tr></thead>
            <tbody>
              @for (g of course.grades; track g.id) {
                <tr>
                  <td>{{ g.student?.first_name }} {{ g.student?.last_name }}</td>
                  <td>
                    <span class="badge" [class.badge-pass]="g.grade1 >= 60" [class.badge-fail]="g.grade1 < 60">
                      {{ g.grade1 }}
                    </span>
                  </td>
                  <td>{{ g.date_assigned | date:'dd/MM/yyyy' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="3" class="text-center text-gray-400 py-4">Sin calificaciones registradas.</td></tr>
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
