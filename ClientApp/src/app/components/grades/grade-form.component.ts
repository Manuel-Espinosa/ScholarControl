import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { Grade, Student, Course } from '../../models/models';

@Component({
  selector: 'app-grade-form',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  template: `
    <div class="flex justify-center">
      <div class="w-full max-w-lg">
        <div class="card">
          <h1 class="page-title mb-6">
            <i class="fas fa-{{ isEdit ? 'edit' : 'plus' }} text-green-600"></i>
            {{ isEdit ? 'Editar' : 'Nueva' }} Calificación
          </h1>

          @if (error) {
            <div class="alert-danger">{{ error }}</div>
          }

          <form (ngSubmit)="onSubmit()" class="flex flex-col gap-4">
            @if (!isEdit) {
              <div>
                <label class="form-label">Estudiante</label>
                <select class="form-input" name="student_id" [(ngModel)]="form.student_id" required>
                  <option [ngValue]="undefined">-- Selecciona un estudiante --</option>
                  @for (s of students; track s.id) {
                    <option [ngValue]="s.id">{{ s.first_name }} {{ s.last_name }}</option>
                  }
                </select>
              </div>
              <div>
                <label class="form-label">Curso</label>
                <select class="form-input" name="course_id" [(ngModel)]="form.course_id" required>
                  <option [ngValue]="undefined">-- Selecciona un curso --</option>
                  @for (c of courses; track c.id) {
                    <option [ngValue]="c.id">{{ c.name }}</option>
                  }
                </select>
              </div>
            }
            <div>
              <label class="form-label">Calificación (0-100)</label>
              <input class="form-input" type="number" name="grade1" [(ngModel)]="form.grade1"
                     min="0" max="100" required />
            </div>
            <div class="flex gap-2 pt-2">
              <button class="btn btn-success" type="submit" [disabled]="loading">
                @if (loading) { <i class="fas fa-spinner fa-spin"></i> }
                {{ isEdit ? 'Guardar' : 'Crear' }}
              </button>
              <a class="btn btn-light" routerLink="/calificaciones">Cancelar</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class GradeFormComponent implements OnInit {
  form: Partial<Grade> = { student_id: undefined, course_id: undefined, grade1: undefined };
  students: Student[] = [];
  courses: Course[] = [];
  isEdit = false;
  loading = false;
  error = '';
  private id?: number;

  constructor(private route: ActivatedRoute, private router: Router, private api: ApiService) {}

  ngOnInit() {
    this.api.getStudents().subscribe(s => this.students = s);
    this.api.getCourses().subscribe(c => this.courses = c);

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.id = Number(idParam);
      this.api.getGrade(this.id).subscribe(g => {
        this.form = { student_id: g.student_id, course_id: g.course_id, grade1: g.grade1 };
      });
    }
  }

  onSubmit() {
    this.loading = true;
    this.error = '';
    const op: Observable<unknown> = this.isEdit
      ? this.api.updateGrade(this.id!, {
          id: this.id!,
          grade1: Number(this.form.grade1),
          student_id: Number(this.form.student_id),
          course_id: Number(this.form.course_id)
        })
      : this.api.createGrade({
          student_id: Number(this.form.student_id),
          course_id: Number(this.form.course_id),
          grade1: Number(this.form.grade1)
        });
    op.subscribe({
      next: () => this.router.navigate(['/calificaciones']),
      error: () => { this.error = 'Error al guardar. Verifica los datos.'; this.loading = false; }
    });
  }
}
