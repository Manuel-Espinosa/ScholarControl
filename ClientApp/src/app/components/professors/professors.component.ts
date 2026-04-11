import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Professor } from '../../models/models';

@Component({
  selector: 'app-professors',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="level">
      <div class="level-left">
        <h1 class="title">
          <span class="icon mr-2"><i class="fas fa-chalkboard-teacher"></i></span>
          Profesores
        </h1>
      </div>
      <div class="level-right">
        <a class="button is-success" routerLink="/profesores/nuevo">
          <span class="icon"><i class="fas fa-plus"></i></span><span>Nuevo Profesor</span>
        </a>
      </div>
    </div>

    @if (loading) {
      <div class="has-text-centered"><span class="icon"><i class="fas fa-spinner fa-spin fa-2x"></i></span></div>
    } @else {
      <div class="table-container">
        <table class="table is-fullwidth is-striped is-hoverable">
          <thead>
            <tr><th>Nombre</th><th>Apellido</th><th>Correo</th><th>Teléfono</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            @for (p of professors; track p.id) {
              <tr>
                <td>{{ p.first_name }}</td>
                <td>{{ p.last_name }}</td>
                <td>{{ p.email }}</td>
                <td>{{ p.phone }}</td>
                <td>
                  <div class="buttons are-small">
                    <a class="button is-info" [routerLink]="['/profesores', p.id]">
                      <span class="icon"><i class="fas fa-eye"></i></span>
                    </a>
                    <a class="button is-warning" [routerLink]="['/profesores', p.id, 'editar']">
                      <span class="icon"><i class="fas fa-edit"></i></span>
                    </a>
                    <button class="button is-danger" (click)="confirmDelete(p)">
                      <span class="icon"><i class="fas fa-trash"></i></span>
                    </button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="5" class="has-text-centered">No hay profesores registrados.</td></tr>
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
            ¿Eliminar al profesor <strong>{{ deleteTarget.first_name }} {{ deleteTarget.last_name }}</strong>?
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
export class ProfessorsComponent implements OnInit {
  professors: Professor[] = [];
  loading = true;
  deleteTarget: Professor | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getProfessors().subscribe({
      next: p => { this.professors = p; this.loading = false; },
      error: () => this.loading = false
    });
  }

  confirmDelete(p: Professor) { this.deleteTarget = p; }

  doDelete() {
    if (!this.deleteTarget) return;
    this.api.deleteProfessor(this.deleteTarget.id).subscribe(() => {
      this.professors = this.professors.filter(p => p.id !== this.deleteTarget!.id);
      this.deleteTarget = null;
    });
  }
}
