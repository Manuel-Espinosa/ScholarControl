import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="columns is-centered mt-5">
      <div class="column is-5">
        <div class="box">
          <h1 class="title has-text-centered">
            <span class="icon mr-2"><i class="fas fa-user-plus"></i></span>
            Registrarse
          </h1>

          @if (error) {
            <div class="notification is-danger is-light">{{ error }}</div>
          }

          <form (ngSubmit)="onSubmit()">
            <div class="columns">
              <div class="column">
                <div class="field">
                  <label class="label">Nombre</label>
                  <div class="control">
                    <input class="input" type="text" name="firstName" [(ngModel)]="form.firstName" required />
                  </div>
                </div>
              </div>
              <div class="column">
                <div class="field">
                  <label class="label">Apellido</label>
                  <div class="control">
                    <input class="input" type="text" name="lastName" [(ngModel)]="form.lastName" required />
                  </div>
                </div>
              </div>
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

            <div class="field">
              <label class="label">Contraseña</label>
              <div class="control has-icons-left">
                <input class="input" type="password" name="password" [(ngModel)]="form.password" required />
                <span class="icon is-left"><i class="fas fa-lock"></i></span>
              </div>
            </div>

            <div class="field">
              <label class="label">Confirmar Contraseña</label>
              <div class="control has-icons-left">
                <input class="input" type="password" name="confirmPassword" [(ngModel)]="form.confirmPassword" required />
                <span class="icon is-left"><i class="fas fa-lock"></i></span>
              </div>
            </div>

            <div class="field">
              <label class="label">Rol</label>
              <div class="control">
                <div class="select is-fullwidth">
                  <select name="role" [(ngModel)]="form.role" required>
                    <option value="">-- Selecciona un rol --</option>
                    <option value="Professor">Profesor</option>
                    <option value="Student">Estudiante</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="field">
              <button class="button is-success is-fullwidth" type="submit" [disabled]="loading">
                @if (loading) { <span class="icon"><i class="fas fa-spinner fa-spin"></i></span> }
                <span>Registrarse</span>
              </button>
            </div>
          </form>

          <p class="has-text-centered mt-3">
            ¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  form = { email: '', password: '', confirmPassword: '', role: '', firstName: '', lastName: '', phone: '' };
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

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
