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
      <div class="has-text-centered"><span class="icon"><i class="fas fa-spinner fa-spin fa-2x"></i></span></div>
    } @else if (student) {
      <div class="level">
        <div class="level-left">
          <h1 class="title">
            <span class="icon mr-2"><i class="fas fa-user"></i></span>
            {{ student.first_name }} {{ student.last_name }}
          </h1>
        </div>
        <div class="level-right">
          <div class="buttons">
            <a class="button is-warning" [routerLink]="['/estudiantes', student.id, 'editar']">
              <span class="icon"><i class="fas fa-edit"></i></span><span>Editar</span>
            </a>
            <a class="button is-light" routerLink="/estudiantes">
              <span class="icon"><i class="fas fa-arrow-left"></i></span><span>Volver</span>
            </a>
          </div>
        </div>
      </div>

      <div class="columns">
        <div class="column is-4">
          <div class="box">
            <p><strong><i class="fas fa-envelope mr-2"></i>Correo:</strong> {{ student.email }}</p>
            <p class="mt-2"><strong><i class="fas fa-phone mr-2"></i>Teléfono:</strong> {{ student.phone || '—' }}</p>
          </div>
        </div>
        <div class="column">
          <h2 class="subtitle"><strong>Calificaciones</strong></h2>
          <table class="table is-fullwidth is-striped">
            <thead>
              <tr><th>Curso</th><th>Calificación</th><th>Fecha</th></tr>
            </thead>
            <tbody>
              @for (g of student.grades; track g.id) {
                <tr>
                  <td>{{ g.course?.name }}</td>
                  <td>
                    <span class="tag" [class.is-success]="g.grade1 >= 60" [class.is-danger]="g.grade1 < 60">
                      {{ g.grade1 }}
                    </span>
                  </td>
                  <td>{{ g.date_assigned | date:'dd/MM/yyyy' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="3" class="has-text-centered">Sin calificaciones.</td></tr>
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
