import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="navbar is-success" role="navigation" aria-label="main navigation">
      <div class="navbar-brand">
        <a class="navbar-item has-text-weight-bold" routerLink="/">
          <span class="icon mr-2"><i class="fas fa-graduation-cap"></i></span>
          Control Escolar
        </a>
        <a role="button" class="navbar-burger" [class.is-active]="menuOpen"
           (click)="menuOpen = !menuOpen" aria-label="menu">
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </a>
      </div>

      <div class="navbar-menu" [class.is-active]="menuOpen">
        <div class="navbar-start">
          @if (auth.isAuthenticated()) {
            @if (auth.hasRole('Admin')) {
              <a class="navbar-item" routerLink="/estudiantes">Estudiantes</a>
              <a class="navbar-item" routerLink="/profesores">Profesores</a>
              <a class="navbar-item" routerLink="/cursos">Cursos</a>
              <a class="navbar-item" routerLink="/calificaciones">Calificaciones</a>
            }
            @if (auth.hasRole('Professor')) {
              <a class="navbar-item" routerLink="/mis-cursos">Mis Cursos</a>
              <a class="navbar-item" routerLink="/calificaciones">Calificaciones</a>
            }
            @if (auth.hasRole('Student')) {
              <a class="navbar-item" routerLink="/mis-calificaciones">Mis Calificaciones</a>
            }
          }
        </div>

        <div class="navbar-end">
          <div class="navbar-item">
            @if (auth.isAuthenticated()) {
              <div class="buttons">
                <span class="button is-light is-static">
                  <span class="icon"><i class="fas fa-user"></i></span>
                  <span>{{ auth.user()?.email }}</span>
                </span>
                <button class="button is-light" (click)="logout()">
                  <span class="icon"><i class="fas fa-sign-out-alt"></i></span>
                  <span>Cerrar Sesión</span>
                </button>
              </div>
            } @else {
              <div class="buttons">
                <a class="button is-light" routerLink="/login">
                  <span class="icon"><i class="fas fa-sign-in-alt"></i></span>
                  <span>Iniciar Sesión</span>
                </a>
                <a class="button is-white" routerLink="/register">
                  <span class="icon"><i class="fas fa-user-plus"></i></span>
                  <span>Registrarse</span>
                </a>
              </div>
            }
          </div>
        </div>
      </div>
    </nav>

    <main class="section">
      <div class="container">
        <router-outlet />
      </div>
    </main>

    <footer class="footer py-4">
      <div class="content has-text-centered">
        <p>&copy; 2026 - Control Escolar</p>
      </div>
    </footer>
  `
})
export class App {
  menuOpen = false;

  constructor(public auth: AuthService, private router: Router) {}

  logout() {
    this.auth.logout().subscribe(() => this.router.navigate(['/login']));
  }
}
