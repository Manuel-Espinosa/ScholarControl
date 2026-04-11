import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Course, Professor } from '../../models/models';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  template: `
    <div class="columns is-centered">
      <div class="column is-6">
        <div class="box">
          <h1 class="title">
            <span class="icon mr-2"><i class="fas fa-{{ isEdit ? 'edit' : 'plus' }}"></i></span>
            {{ isEdit ? 'Editar' : 'Nuevo' }} Curso
          </h1>

          @if (error) {
            <div class="notification is-danger is-light">{{ error }}</div>
          }

          <form (ngSubmit)="onSubmit()">
            <div class="field">
              <label class="label">Nombre del Curso</label>
              <div class="control"><input class="input" type="text" name="name" [(ngModel)]="form.name" required /></div>
            </div>
            <div class="field">
              <label class="label">Descripción</label>
              <div class="control">
                <textarea class="textarea" name="description" [(ngModel)]="form.description"></textarea>
              </div>
            </div>
            @if (auth.hasRole('Admin')) {
              <div class="field">
                <label class="label">Profesor</label>
                <div class="control">
                  <div class="select is-fullwidth">
                    <select name="professor_id" [(ngModel)]="form.professor_id" required>
                      <option [ngValue]="undefined">-- Selecciona un profesor --</option>
                      @for (p of professors; track p.id) {
                        <option [ngValue]="p.id">{{ p.first_name }} {{ p.last_name }}</option>
                      }
                    </select>
                  </div>
                </div>
              </div>
            }
            <div class="buttons">
              <button class="button is-success" type="submit" [disabled]="loading">
                @if (loading) { <span class="icon"><i class="fas fa-spinner fa-spin"></i></span> }
                <span>{{ isEdit ? 'Guardar' : 'Crear' }}</span>
              </button>
              <a class="button is-light" [routerLink]="auth.hasRole('Admin') ? '/cursos' : '/mis-cursos'">Cancelar</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class CourseFormComponent implements OnInit {
  form: Partial<Course> = { name: '', description: '', professor_id: undefined };
  professors: Professor[] = [];
  isEdit = false;
  loading = false;
  error = '';
  private id?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    if (this.auth.hasRole('Admin')) {
      this.api.getProfessors().subscribe(p => this.professors = p);
    }
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.id = Number(idParam);
      this.api.getCourse(this.id).subscribe(c => {
        this.form = { name: c.name, description: c.description, professor_id: c.professor_id };
      });
    }
  }

  onSubmit() {
    this.loading = true;
    this.error = '';
    const op: Observable<unknown> = this.isEdit
      ? this.api.updateCourse(this.id!, this.form)
      : this.api.createCourse(this.form);
    op.subscribe({
      next: () => this.router.navigate([this.auth.hasRole('Admin') ? '/cursos' : '/mis-cursos']),
      error: () => { this.error = 'Error al guardar. Verifica los datos.'; this.loading = false; }
    });
  }
}
