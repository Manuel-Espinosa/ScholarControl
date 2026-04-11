import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Course } from '../../models/models';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="level">
      <div class="level-left">
        <h1 class="title">
          <span class="icon mr-2"><i class="fas fa-book"></i></span>
          Cursos
        </h1>
      </div>
      <div class="level-right">
        @if (auth.hasRole('Admin')) {
          <a class="button is-success" routerLink="/cursos/nuevo">
            <span class="icon"><i class="fas fa-plus"></i></span><span>Nuevo Curso</span>
          </a>
        }
      </div>
    </div>

    @if (loading) {
      <div class="has-text-centered"><span class="icon"><i class="fas fa-spinner fa-spin fa-2x"></i></span></div>
    } @else {
      <div class="table-container">
        <table class="table is-fullwidth is-striped is-hoverable">
          <thead>
            <tr><th>Nombre</th><th>Descripción</th><th>Profesor</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            @for (c of courses; track c.id) {
              <tr>
                <td>{{ c.name }}</td>
                <td>{{ c.description || '—' }}</td>
                <td>{{ c.professor?.first_name }} {{ c.professor?.last_name }}</td>
                <td>
                  <div class="buttons are-small">
                    <a class="button is-info" [routerLink]="['/cursos', c.id]">
                      <span class="icon"><i class="fas fa-eye"></i></span>
                    </a>
                    <a class="button is-warning" [routerLink]="['/cursos', c.id, 'editar']">
                      <span class="icon"><i class="fas fa-edit"></i></span>
                    </a>
                    @if (auth.hasRole('Admin')) {
                      <button class="button is-danger" (click)="confirmDelete(c)">
                        <span class="icon"><i class="fas fa-trash"></i></span>
                      </button>
                    }
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="4" class="has-text-centered">No hay cursos registrados.</td></tr>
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
            ¿Eliminar el curso <strong>{{ deleteTarget.name }}</strong>?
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
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  loading = true;
  deleteTarget: Course | null = null;

  constructor(private api: ApiService, public auth: AuthService) {}

  ngOnInit() {
    this.api.getCourses().subscribe({
      next: c => { this.courses = c; this.loading = false; },
      error: () => this.loading = false
    });
  }

  confirmDelete(c: Course) { this.deleteTarget = c; }

  doDelete() {
    if (!this.deleteTarget) return;
    this.api.deleteCourse(this.deleteTarget.id).subscribe(() => {
      this.courses = this.courses.filter(c => c.id !== this.deleteTarget!.id);
      this.deleteTarget = null;
    });
  }
}
