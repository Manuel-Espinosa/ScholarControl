import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="columns is-centered mt-5">
      <div class="column is-4">
        <div class="box">
          <h1 class="title has-text-centered">
            <span class="icon mr-2"><i class="fas fa-sign-in-alt"></i></span>
            Iniciar Sesión
          </h1>

          @if (error) {
            <div class="notification is-danger is-light">{{ error }}</div>
          }

          <form (ngSubmit)="onSubmit()">
            <div class="field">
              <label class="label">Correo electrónico</label>
              <div class="control has-icons-left">
                <input class="input" type="email" name="email"
                       [(ngModel)]="form.email" required placeholder="correo@ejemplo.com" />
                <span class="icon is-left"><i class="fas fa-envelope"></i></span>
              </div>
            </div>

            <div class="field">
              <label class="label">Contraseña</label>
              <div class="control has-icons-left">
                <input class="input" type="password" name="password"
                       [(ngModel)]="form.password" required />
                <span class="icon is-left"><i class="fas fa-lock"></i></span>
              </div>
            </div>

            <div class="field">
              <label class="checkbox">
                <input type="checkbox" name="rememberMe" [(ngModel)]="form.rememberMe" />
                Recordarme
              </label>
            </div>

            <div class="field">
              <button class="button is-success is-fullwidth" type="submit" [disabled]="loading">
                @if (loading) { <span class="icon"><i class="fas fa-spinner fa-spin"></i></span> }
                <span>Entrar</span>
              </button>
            </div>
          </form>

          <p class="has-text-centered mt-3">
            ¿No tienes cuenta? <a routerLink="/register">Regístrate</a>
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
