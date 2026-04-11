import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Grade } from '../../models/models';

@Component({
  selector: 'app-grades',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="level">
      <div class="level-left">
        <h1 class="title">
          <span class="icon mr-2"><i class="fas fa-star"></i></span>
          Calificaciones
        </h1>
      </div>
      <div class="level-right">
        <a class="button is-success" routerLink="/calificaciones/nueva">
          <span class="icon"><i class="fas fa-plus"></i></span><span>Nueva Calificación</span>
        </a>
      </div>
    </div>

    @if (loading) {
      <div class="has-text-centered"><span class="icon"><i class="fas fa-spinner fa-spin fa-2x"></i></span></div>
    } @else {
      <div class="table-container">
        <table class="table is-fullwidth is-striped is-hoverable">
          <thead>
            <tr><th>Estudiante</th><th>Curso</th><th>Profesor</th><th>Calificación</th><th>Fecha</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            @for (g of grades; track g.id) {
              <tr>
                <td>{{ g.student?.first_name }} {{ g.student?.last_name }}</td>
                <td>{{ g.course?.name }}</td>
                <td>{{ g.course?.professor?.first_name }} {{ g.course?.professor?.last_name }}</td>
                <td>
                  <span class="tag is-medium" [class.is-success]="g.grade1 >= 60" [class.is-danger]="g.grade1 < 60">
                    {{ g.grade1 }}
                  </span>
                </td>
                <td>{{ g.date_assigned | date:'dd/MM/yyyy' }}</td>
                <td>
                  <div class="buttons are-small">
                    <a class="button is-info" [routerLink]="['/calificaciones', g.id]">
                      <span class="icon"><i class="fas fa-eye"></i></span>
                    </a>
                    <a class="button is-warning" [routerLink]="['/calificaciones', g.id, 'editar']">
                      <span class="icon"><i class="fas fa-edit"></i></span>
                    </a>
                    @if (auth.hasRole('Admin')) {
                      <button class="button is-danger" (click)="confirmDelete(g)">
                        <span class="icon"><i class="fas fa-trash"></i></span>
                      </button>
                    }
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="6" class="has-text-centered">No hay calificaciones registradas.</td></tr>
            }
          </tbody>
        </table>
      </div>
    }

    @if (deleteTarget) {
      <div class="modal is-active">
        <div class="modal-background" (click)="deleteTarget = null"></div>
        <div class="modal-card">
          <header class="modal-card-head">
            <p class="modal-card-title">Confirmar Eliminación</p>
            <button class="delete" (click)="deleteTarget = null"></button>
          </header>
          <section class="modal-card-body">
            ¿Eliminar la calificación de
            <strong>{{ deleteTarget.student?.first_name }} {{ deleteTarget.student?.last_name }}</strong>
            en <strong>{{ deleteTarget.course?.name }}</strong>?
          </section>
          <footer class="modal-card-foot">
            <button class="button is-danger" (click)="doDelete()">Eliminar</button>
            <button class="button" (click)="deleteTarget = null">Cancelar</button>
          </footer>
        </div>
      </div>
    }
  `
})
export class GradesComponent implements OnInit {
  grades: Grade[] = [];
  loading = true;
  deleteTarget: Grade | null = null;

  constructor(private api: ApiService, public auth: AuthService) {}

  ngOnInit() {
    this.api.getGrades().subscribe({
      next: g => { this.grades = g; this.loading = false; },
      error: () => this.loading = false
    });
  }

  confirmDelete(g: Grade) { this.deleteTarget = g; }

  doDelete() {
    if (!this.deleteTarget) return;
    this.api.deleteGrade(this.deleteTarget.id).subscribe(() => {
      this.grades = this.grades.filter(g => g.id !== this.deleteTarget!.id);
      this.deleteTarget = null;
    });
  }
}
