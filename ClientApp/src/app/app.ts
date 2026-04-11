import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="bg-green-600 text-white shadow-md" role="navigation" aria-label="main navigation">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        <!-- Brand -->
        <a class="font-bold text-white flex items-center gap-2 hover:text-green-100" routerLink="/">
          <i class="fas fa-graduation-cap"></i>
          Control Escolar
        </a>

        <!-- Burger (mobile) -->
        <button class="md:hidden text-white focus:outline-none" (click)="menuOpen = !menuOpen" aria-label="menu">
          <i class="fas" [class.fa-bars]="!menuOpen" [class.fa-times]="menuOpen"></i>
        </button>

        <!-- Desktop menu -->
        <div class="hidden md:flex items-center gap-1 flex-1 ml-6">
          @if (auth.isAuthenticated()) {
            @if (auth.hasRole('Admin')) {
              <a class="px-3 py-1.5 rounded text-sm text-white hover:bg-green-700" routerLink="/estudiantes">Estudiantes</a>
              <a class="px-3 py-1.5 rounded text-sm text-white hover:bg-green-700" routerLink="/profesores">Profesores</a>
              <a class="px-3 py-1.5 rounded text-sm text-white hover:bg-green-700" routerLink="/cursos">Cursos</a>
              <a class="px-3 py-1.5 rounded text-sm text-white hover:bg-green-700" routerLink="/calificaciones">Calificaciones</a>
            }
            @if (auth.hasRole('Professor')) {
              <a class="px-3 py-1.5 rounded text-sm text-white hover:bg-green-700" routerLink="/mis-cursos">Mis Cursos</a>
              <a class="px-3 py-1.5 rounded text-sm text-white hover:bg-green-700" routerLink="/calificaciones">Calificaciones</a>
            }
            @if (auth.hasRole('Student')) {
              <a class="px-3 py-1.5 rounded text-sm text-white hover:bg-green-700" routerLink="/mis-calificaciones">Mis Calificaciones</a>
            }
          }
        </div>

        <!-- Desktop auth buttons -->
        <div class="hidden md:flex items-center gap-2">
          @if (auth.isAuthenticated()) {
            <span class="btn btn-static text-sm">
              <i class="fas fa-user"></i>
              <span>{{ auth.user()?.email }}</span>
            </span>
            <button class="btn btn-light text-sm" (click)="logout()">
              <i class="fas fa-sign-out-alt"></i>
              <span>Cerrar Sesión</span>
            </button>
          } @else {
            <a class="btn btn-light text-sm" routerLink="/login">
              <i class="fas fa-sign-in-alt"></i>
              <span>Iniciar Sesión</span>
            </a>
            <a class="btn btn-white text-sm" routerLink="/register">
              <i class="fas fa-user-plus"></i>
              <span>Registrarse</span>
            </a>
          }
        </div>
      </div>

      <!-- Mobile menu -->
      @if (menuOpen) {
        <div class="md:hidden bg-green-700 px-4 pb-3 flex flex-col gap-1">
          @if (auth.isAuthenticated()) {
            @if (auth.hasRole('Admin')) {
              <a class="block px-3 py-2 rounded text-sm text-white hover:bg-green-600" routerLink="/estudiantes" (click)="menuOpen=false">Estudiantes</a>
              <a class="block px-3 py-2 rounded text-sm text-white hover:bg-green-600" routerLink="/profesores" (click)="menuOpen=false">Profesores</a>
              <a class="block px-3 py-2 rounded text-sm text-white hover:bg-green-600" routerLink="/cursos" (click)="menuOpen=false">Cursos</a>
              <a class="block px-3 py-2 rounded text-sm text-white hover:bg-green-600" routerLink="/calificaciones" (click)="menuOpen=false">Calificaciones</a>
            }
            @if (auth.hasRole('Professor')) {
              <a class="block px-3 py-2 rounded text-sm text-white hover:bg-green-600" routerLink="/mis-cursos" (click)="menuOpen=false">Mis Cursos</a>
              <a class="block px-3 py-2 rounded text-sm text-white hover:bg-green-600" routerLink="/calificaciones" (click)="menuOpen=false">Calificaciones</a>
            }
            @if (auth.hasRole('Student')) {
              <a class="block px-3 py-2 rounded text-sm text-white hover:bg-green-600" routerLink="/mis-calificaciones" (click)="menuOpen=false">Mis Calificaciones</a>
            }
            <hr class="border-green-500 my-1">
            <span class="text-sm text-green-200 px-3">{{ auth.user()?.email }}</span>
            <button class="text-left px-3 py-2 rounded text-sm text-white hover:bg-green-600" (click)="logout(); menuOpen=false">
              <i class="fas fa-sign-out-alt mr-1"></i> Cerrar Sesión
            </button>
          } @else {
            <a class="block px-3 py-2 rounded text-sm text-white hover:bg-green-600" routerLink="/login" (click)="menuOpen=false">Iniciar Sesión</a>
            <a class="block px-3 py-2 rounded text-sm text-white hover:bg-green-600" routerLink="/register" (click)="menuOpen=false">Registrarse</a>
          }
        </div>
      }
    </nav>

    <main class="flex-1 py-8">
      <div class="max-w-7xl mx-auto px-4">
        <router-outlet />
      </div>
    </main>

    <footer class="border-t border-gray-200 bg-white py-4 text-center text-sm text-gray-500">
      &copy; 2026 - Control Escolar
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
