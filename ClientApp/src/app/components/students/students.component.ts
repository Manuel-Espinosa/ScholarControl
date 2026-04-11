import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Student } from '../../models/models';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="level">
      <div class="level-left">
        <h1 class="title">
          <span class="icon mr-2"><i class="fas fa-users"></i></span>
          Estudiantes
        </h1>
      </div>
      <div class="level-right">
        <a class="button is-success" routerLink="/estudiantes/nuevo">
          <span class="icon"><i class="fas fa-plus"></i></span>
          <span>Nuevo Estudiante</span>
        </a>
      </div>
    </div>

    @if (loading) {
      <div class="has-text-centered"><span class="icon"><i class="fas fa-spinner fa-spin fa-2x"></i></span></div>
    } @else {
      <div class="table-container">
        <table class="table is-fullwidth is-striped is-hoverable">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (student of students; track student.id) {
              <tr>
                <td>{{ student.first_name }}</td>
                <td>{{ student.last_name }}</td>
                <td>{{ student.email }}</td>
                <td>{{ student.phone }}</td>
                <td>
                  <div class="buttons are-small">
                    <a class="button is-info" [routerLink]="['/estudiantes', student.id]">
                      <span class="icon"><i class="fas fa-eye"></i></span>
                    </a>
                    <a class="button is-warning" [routerLink]="['/estudiantes', student.id, 'editar']">
                      <span class="icon"><i class="fas fa-edit"></i></span>
                    </a>
                    <button class="button is-danger" (click)="confirmDelete(student)">
                      <span class="icon"><i class="fas fa-trash"></i></span>
                    </button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="5" class="has-text-centered">No hay estudiantes registrados.</td></tr>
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
            ¿Estás seguro de que deseas eliminar a <strong>{{ deleteTarget.first_name }} {{ deleteTarget.last_name }}</strong>?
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
export class StudentsComponent implements OnInit {
  students: Student[] = [];
  loading = true;
  deleteTarget: Student | null = null;

  constructor(private api: ApiService, public auth: AuthService) {}

  ngOnInit() {
    this.api.getStudents().subscribe({
      next: s => { this.students = s; this.loading = false; },
      error: () => this.loading = false
    });
  }

  confirmDelete(s: Student) { this.deleteTarget = s; }

  doDelete() {
    if (!this.deleteTarget) return;
    this.api.deleteStudent(this.deleteTarget.id).subscribe(() => {
      this.students = this.students.filter(s => s.id !== this.deleteTarget!.id);
      this.deleteTarget = null;
    });
  }
}
