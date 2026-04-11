import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Grade } from '../../models/models';

@Component({
  selector: 'app-grade-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (loading) {
      <div class="text-center py-12 text-gray-400"><i class="fas fa-spinner fa-spin fa-2x"></i></div>
    } @else if (grade) {
      <div class="page-header">
        <h1 class="page-title"><i class="fas fa-star text-green-600"></i> Detalle de Calificación</h1>
        <div class="flex gap-2">
          @if (auth.hasRole('Admin') || auth.hasRole('Professor')) {
            <a class="btn btn-warning" [routerLink]="['/calificaciones', grade.id, 'editar']">
              <i class="fas fa-edit"></i> Editar
            </a>
          }
          <a class="btn btn-light" [routerLink]="auth.hasRole('Student') ? '/mis-calificaciones' : '/calificaciones'">
            <i class="fas fa-arrow-left"></i> Volver
          </a>
        </div>
      </div>

      <div class="card max-w-lg flex flex-col gap-3">
        <p class="text-sm text-gray-700"><strong>Estudiante:</strong> {{ grade.student?.first_name }} {{ grade.student?.last_name }}</p>
        <p class="text-sm text-gray-700"><strong>Curso:</strong> {{ grade.course?.name }}</p>
        <p class="text-sm text-gray-700"><strong>Profesor:</strong> {{ grade.course?.professor?.first_name }} {{ grade.course?.professor?.last_name }}</p>
        <p class="text-sm text-gray-700 flex items-center gap-2">
          <strong>Calificación:</strong>
          <span class="badge" [class.badge-pass]="grade.grade1 >= 60" [class.badge-fail]="grade.grade1 < 60">
            {{ grade.grade1 }}
          </span>
        </p>
        <p class="text-sm text-gray-700"><strong>Fecha:</strong> {{ grade.date_assigned | date:'dd/MM/yyyy' }}</p>
      </div>
    }
  `
})
export class GradeDetailComponent implements OnInit {
  grade: Grade | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private api: ApiService, public auth: AuthService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getGrade(id).subscribe({
      next: g => { this.grade = g; this.loading = false; },
      error: () => this.loading = false
    });
  }
}
