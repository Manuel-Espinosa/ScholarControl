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
      <div class="has-text-centered"><span class="icon"><i class="fas fa-spinner fa-spin fa-2x"></i></span></div>
    } @else if (grade) {
      <div class="level">
        <div class="level-left">
          <h1 class="title">
            <span class="icon mr-2"><i class="fas fa-star"></i></span>
            Detalle de Calificación
          </h1>
        </div>
        <div class="level-right">
          <div class="buttons">
            @if (auth.hasRole('Admin') || auth.hasRole('Professor')) {
              <a class="button is-warning" [routerLink]="['/calificaciones', grade.id, 'editar']">
                <span class="icon"><i class="fas fa-edit"></i></span><span>Editar</span>
              </a>
            }
            <a class="button is-light" [routerLink]="auth.hasRole('Student') ? '/mis-calificaciones' : '/calificaciones'">
              <span class="icon"><i class="fas fa-arrow-left"></i></span><span>Volver</span>
            </a>
          </div>
        </div>
      </div>

      <div class="box" style="max-width: 500px">
        <p><strong>Estudiante:</strong> {{ grade.student?.first_name }} {{ grade.student?.last_name }}</p>
        <p class="mt-2"><strong>Curso:</strong> {{ grade.course?.name }}</p>
        <p class="mt-2"><strong>Profesor:</strong> {{ grade.course?.professor?.first_name }} {{ grade.course?.professor?.last_name }}</p>
        <p class="mt-2"><strong>Calificación:</strong>
          <span class="tag is-medium ml-2" [class.is-success]="grade.grade1 >= 60" [class.is-danger]="grade.grade1 < 60">
            {{ grade.grade1 }}
          </span>
        </p>
        <p class="mt-2"><strong>Fecha:</strong> {{ grade.date_assigned | date:'dd/MM/yyyy' }}</p>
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
