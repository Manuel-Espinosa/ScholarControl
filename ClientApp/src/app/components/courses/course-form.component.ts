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
    <div class="flex justify-center">
      <div class="w-full max-w-lg">
        <div class="card">
          <h1 class="page-title mb-6">
            <i class="fas fa-{{ isEdit ? 'edit' : 'plus' }} text-green-600"></i>
            {{ isEdit ? 'Editar' : 'Nuevo' }} Curso
          </h1>

          @if (error) {
            <div class="alert-danger">{{ error }}</div>
          }

          <form (ngSubmit)="onSubmit()" class="flex flex-col gap-4">
            <div>
              <label class="form-label">Nombre del Curso</label>
              <input class="form-input" type="text" name="name" [(ngModel)]="form.name" required />
            </div>
            <div>
              <label class="form-label">Descripción</label>
              <textarea class="form-input" name="description" [(ngModel)]="form.description" rows="3"></textarea>
            </div>
            @if (auth.hasRole('Admin')) {
              <div>
                <label class="form-label">Profesor</label>
                <select class="form-input" name="professor_id" [(ngModel)]="form.professor_id" required>
                  <option [ngValue]="undefined">-- Selecciona un profesor --</option>
                  @for (p of professors; track p.id) {
                    <option [ngValue]="p.id">{{ p.first_name }} {{ p.last_name }}</option>
                  }
                </select>
              </div>
            }
            <div class="flex gap-2 pt-2">
              <button class="btn btn-success" type="submit" [disabled]="loading">
                @if (loading) { <i class="fas fa-spinner fa-spin"></i> }
                {{ isEdit ? 'Guardar' : 'Crear' }}
              </button>
              <a class="btn btn-light" [routerLink]="auth.hasRole('Admin') ? '/cursos' : '/mis-cursos'">Cancelar</a>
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
