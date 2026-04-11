import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { Professor } from '../../models/models';

@Component({
  selector: 'app-professor-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="columns is-centered">
      <div class="column is-6">
        <div class="box">
          <h1 class="title">
            <span class="icon mr-2"><i class="fas fa-{{ isEdit ? 'edit' : 'plus' }}"></i></span>
            {{ isEdit ? 'Editar' : 'Nuevo' }} Profesor
          </h1>

          @if (error) {
            <div class="notification is-danger is-light">{{ error }}</div>
          }

          <form (ngSubmit)="onSubmit()">
            <div class="field">
              <label class="label">Nombre</label>
              <div class="control"><input class="input" type="text" name="first_name" [(ngModel)]="form.first_name" required /></div>
            </div>
            <div class="field">
              <label class="label">Apellido</label>
              <div class="control"><input class="input" type="text" name="last_name" [(ngModel)]="form.last_name" required /></div>
            </div>
            <div class="field">
              <label class="label">Correo electrónico</label>
              <div class="control has-icons-left">
                <input class="input" type="email" name="email" [(ngModel)]="form.email" required />
                <span class="icon is-left"><i class="fas fa-envelope"></i></span>
              </div>
            </div>
            <div class="field">
              <label class="label">Teléfono</label>
              <div class="control has-icons-left">
                <input class="input" type="text" name="phone" [(ngModel)]="form.phone" />
                <span class="icon is-left"><i class="fas fa-phone"></i></span>
              </div>
            </div>
            <div class="buttons">
              <button class="button is-success" type="submit" [disabled]="loading">
                @if (loading) { <span class="icon"><i class="fas fa-spinner fa-spin"></i></span> }
                <span>{{ isEdit ? 'Guardar' : 'Crear' }}</span>
              </button>
              <a class="button is-light" routerLink="/profesores">Cancelar</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class ProfessorFormComponent implements OnInit {
  form: Partial<Professor> = { first_name: '', last_name: '', email: '', phone: '' };
  isEdit = false;
  loading = false;
  error = '';
  private id?: number;

  constructor(private route: ActivatedRoute, private router: Router, private api: ApiService) {}

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.id = Number(idParam);
      this.api.getProfessor(this.id).subscribe(p => {
        this.form = { first_name: p.first_name, last_name: p.last_name, email: p.email, phone: p.phone };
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
