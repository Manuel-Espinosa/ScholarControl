import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService, Country } from '../../services/api.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="flex justify-center mt-8">
      <div class="w-full max-w-md">
        <div class="card">
          <h1 class="text-2xl font-bold text-center text-gray-900 mb-6">
            <i class="fas fa-user-plus mr-2 text-green-600"></i>Registrarse
          </h1>

          @if (error) {
            <div class="alert-danger">{{ error }}</div>
          }

          <form (ngSubmit)="onSubmit()" class="flex flex-col gap-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="form-label">Nombre</label>
                <input class="form-input" type="text" name="firstName" [(ngModel)]="form.firstName" required />
              </div>
              <div>
                <label class="form-label">Apellido</label>
                <input class="form-input" type="text" name="lastName" [(ngModel)]="form.lastName" required />
              </div>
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

            <div>
              <label class="form-label">Contraseña</label>
              <input class="form-input" type="password" name="password" [(ngModel)]="form.password" required />
            </div>

            <div>
              <label class="form-label">Confirmar Contraseña</label>
              <input class="form-input" type="password" name="confirmPassword" [(ngModel)]="form.confirmPassword" required />
            </div>

            <div>
              <label class="form-label">Rol</label>
              <select class="form-input" name="role" [(ngModel)]="form.role" required>
                <option value="">-- Selecciona un rol --</option>
                <option value="Professor">Profesor</option>
                <option value="Student">Estudiante</option>
              </select>
            </div>

            <button class="btn btn-success btn-full" type="submit" [disabled]="loading">
              @if (loading) { <i class="fas fa-spinner fa-spin"></i> }
              Registrarse
            </button>
          </form>

          <p class="text-center text-sm text-gray-600 mt-4">
            ¿Ya tienes cuenta? <a class="text-green-600 hover:underline" routerLink="/login">Inicia sesión</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent implements OnInit {
  form = { email: '', password: '', confirmPassword: '', role: '', firstName: '', lastName: '', phone: '', country: '' };
  countries: Country[] = [];
  error = '';
  loading = false;
  loadingCountries = true;

  constructor(private auth: AuthService, private router: Router, private api: ApiService) {}

  ngOnInit() {
    this.api.getCountries().subscribe({
      next: c => { this.countries = c; this.loadingCountries = false; },
      error: () => this.loadingCountries = false
    });
  }

  onSubmit() {
    this.error = '';
    if (this.form.password !== this.form.confirmPassword) {
      this.error = 'Las contraseñas no coinciden.';
      return;
    }
    this.loading = true;
    this.auth.register(this.form).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => {
        this.error = err.error?.message || 'Error al registrar. Verifica los datos.';
        this.loading = false;
      }
    });
  }
}
