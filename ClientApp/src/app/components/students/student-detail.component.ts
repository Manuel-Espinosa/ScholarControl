import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Student } from '../../models/models';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (loading) {
      <div class="text-center py-12 text-gray-400"><i class="fas fa-spinner fa-spin fa-2x"></i></div>
    } @else if (student) {
      <div class="page-header">
        <h1 class="page-title"><i class="fas fa-user text-green-600"></i> {{ student.first_name }} {{ student.last_name }}</h1>
        <div class="flex gap-2">
          <a class="btn btn-warning" [routerLink]="['/estudiantes', student.id, 'editar']">
            <i class="fas fa-edit"></i> Editar
          </a>
          <a class="btn btn-light" routerLink="/estudiantes">
            <i class="fas fa-arrow-left"></i> Volver
          </a>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <div class="card">
          <p class="text-sm text-gray-700"><i class="fas fa-envelope mr-2 text-gray-400"></i><strong>Correo:</strong> {{ student.email }}</p>
          <p class="text-sm text-gray-700 mt-3"><i class="fas fa-phone mr-2 text-gray-400"></i><strong>Teléfono:</strong> {{ student.phone || '—' }}</p>
          @if (student.country) {
            <p class="text-sm text-gray-700 mt-3"><i class="fas fa-globe mr-2 text-gray-400"></i><strong>País:</strong> {{ student.country }}</p>
          }
        </div>
        <div class="card md:col-span-2 p-0 overflow-x-auto">
          <div class="px-6 py-4 border-b">
            <h2 class="font-semibold text-gray-800">Calificaciones</h2>
          </div>
          <table class="data-table">
            <thead><tr><th>Curso</th><th>Calificación</th><th>Fecha</th></tr></thead>
            <tbody>
              @for (g of student.grades; track g.id) {
                <tr>
                  <td>{{ g.course?.name }}</td>
                  <td>
                    <span class="badge" [class.badge-pass]="g.grade1 >= 60" [class.badge-fail]="g.grade1 < 60">
                      {{ g.grade1 }}
                    </span>
                  </td>
                  <td>{{ g.date_assigned | date:'dd/MM/yyyy' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="3" class="text-center text-gray-400 py-4">Sin calificaciones.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    }
  `
})
export class StudentDetailComponent implements OnInit {
  student: Student | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getStudent(id).subscribe({
      next: s => { this.student = s; this.loading = false; },
      error: () => this.loading = false
    });
  }
}
