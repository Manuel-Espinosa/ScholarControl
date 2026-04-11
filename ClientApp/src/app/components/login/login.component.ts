import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="flex justify-center mt-8">
      <div class="w-full max-w-sm">
        <div class="card">
          <h1 class="text-2xl font-bold text-center text-gray-900 mb-6">
            <i class="fas fa-sign-in-alt mr-2 text-green-600"></i>Iniciar Sesión
          </h1>

          @if (error) {
            <div class="alert-danger">{{ error }}</div>
          }

          <form (ngSubmit)="onSubmit()" class="flex flex-col gap-4">
            <div>
              <label class="form-label">Correo electrónico</label>
              <input class="form-input" type="email" name="email"
                     [(ngModel)]="form.email" required placeholder="correo@ejemplo.com" />
            </div>

            <div>
              <label class="form-label">Contraseña</label>
              <input class="form-input" type="password" name="password"
                     [(ngModel)]="form.password" required />
            </div>

            <label class="flex items-center gap-2 text-sm text-gray-700">
              <input type="checkbox" name="rememberMe" [(ngModel)]="form.rememberMe" class="rounded" />
              Recordarme
            </label>

            <button class="btn btn-success btn-full" type="submit" [disabled]="loading">
              @if (loading) { <i class="fas fa-spinner fa-spin"></i> }
              Entrar
            </button>
          </form>

          <p class="text-center text-sm text-gray-600 mt-4">
            ¿No tienes cuenta? <a class="text-green-600 hover:underline" routerLink="/register">Regístrate</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  form = { email: '', password: '', rememberMe: false };
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.error = '';
    this.loading = true;
    this.auth.login(this.form).subscribe({
      next: () => this.router.navigate(['/']),
      error: () => {
        this.error = 'Credenciales incorrectas.';
        this.loading = false;
      }
    });
  }
}
