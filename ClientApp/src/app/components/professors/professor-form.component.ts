import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { ApiService, Country } from '../../services/api.service';
import { Professor } from '../../models/models';

@Component({
  selector: 'app-professor-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="flex justify-center">
      <div class="w-full max-w-lg">
        <div class="card">
          <h1 class="page-title mb-6">
            <i class="fas fa-{{ isEdit ? 'edit' : 'plus' }} text-green-600"></i>
            {{ isEdit ? 'Editar' : 'Nuevo' }} Profesor
          </h1>

          @if (error) {
            <div class="alert-danger">{{ error }}</div>
          }

          <form (ngSubmit)="onSubmit()" class="flex flex-col gap-4">
            <div>
              <label class="form-label">Nombre</label>
              <input class="form-input" type="text" name="first_name" [(ngModel)]="form.first_name" required />
            </div>
            <div>
              <label class="form-label">Apellido</label>
              <input class="form-input" type="text" name="last_name" [(ngModel)]="form.last_name" required />
            </div>
            <div>
              <label class="form-label">Correo electrónico</label>
              <input class="form-input" type="email" name="email" [(ngModel)]="form.email" required />
            </div>
            <div>
              <label class="form-label">Teléfono</label>
              <input class="form-input" type="text" name="phone" [(ngModel)]="form.phone" />
            </div>
            <div>
              <label class="form-label">País</label>
              @if (loadingCountries) {
                <div class="form-input text-gray-400 flex items-center gap-2">
                  <i class="fas fa-spinner fa-spin"></i> Cargando países...
                </div>
              } @else {
                <select class="form-input" name="country" [(ngModel)]="form.country">
                  <option value="">-- Selecciona un país --</option>
                  @for (c of countries; track c.code) {
                    <option [value]="c.name">{{ c.flag }} {{ c.name }}</option>
                  }
                </select>
              }
            </div>
            <div class="flex gap-2 pt-2">
              <button class="btn btn-success" type="submit" [disabled]="loading">
                @if (loading) { <i class="fas fa-spinner fa-spin"></i> }
                {{ isEdit ? 'Guardar' : 'Crear' }}
              </button>
              <a class="btn btn-light" routerLink="/profesores">Cancelar</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class ProfessorFormComponent implements OnInit {
  form: Partial<Professor> = { first_name: '', last_name: '', email: '', phone: '', country: '' };
  countries: Country[] = [];
  isEdit = false;
  loading = false;
  loadingCountries = true;
  error = '';
  private id?: number;

  constructor(private route: ActivatedRoute, private router: Router, private api: ApiService) {}

  ngOnInit() {
    this.api.getCountries().subscribe({
      next: c => { this.countries = c; this.loadingCountries = false; },
      error: () => this.loadingCountries = false
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.id = Number(idParam);
      this.api.getProfessor(this.id).subscribe(p => {
        this.form = { first_name: p.first_name, last_name: p.last_name, email: p.email, phone: p.phone, country: p.country };
      });
    }
  }

  onSubmit() {
    this.loading = true;
    this.error = '';
    const op: Observable<unknown> = this.isEdit
      ? this.api.updateProfessor(this.id!, this.form)
      : this.api.createProfessor(this.form);
    op.subscribe({
      next: () => this.router.navigate(['/profesores']),
      error: () => { this.error = 'Error al guardar. Verifica los datos.'; this.loading = false; }
    });
  }
}
