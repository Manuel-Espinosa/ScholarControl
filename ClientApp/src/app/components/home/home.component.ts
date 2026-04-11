import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="bg-green-600 text-white rounded-lg px-6 py-5 mb-8">
      <h1 class="text-xl font-bold flex items-center gap-2">
        <i class="fas fa-graduation-cap"></i> Control Escolar
      </h1>
      <p class="text-green-100 text-sm mt-1">Sistema de gestión académica</p>
    </div>

    @if (!auth.isAuthenticated()) {
      <div class="flex justify-center">
        <div class="text-center max-w-sm">
          <p class="text-gray-600 mb-6">Inicia sesión para acceder al sistema.</p>
          <div class="flex gap-3 justify-center">
            <a class="btn btn-success" routerLink="/login">
              <i class="fas fa-sign-in-alt"></i> Iniciar Sesión
            </a>
            <a class="btn btn-light" routerLink="/register">
              <i class="fas fa-user-plus"></i> Registrarse
            </a>
          </div>
        </div>
      </div>
    } @else {
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        @if (auth.hasRole('Admin')) {
          <a class="card text-center hover:shadow-lg transition-shadow" routerLink="/estudiantes">
            <i class="fas fa-users fa-2x text-green-600"></i>
            <p class="mt-3 font-semibold text-gray-700">Estudiantes</p>
          </a>
          <a class="card text-center hover:shadow-lg transition-shadow" routerLink="/profesores">
            <i class="fas fa-chalkboard-teacher fa-2x text-green-600"></i>
            <p class="mt-3 font-semibold text-gray-700">Profesores</p>
          </a>
          <a class="card text-center hover:shadow-lg transition-shadow" routerLink="/cursos">
            <i class="fas fa-book fa-2x text-green-600"></i>
            <p class="mt-3 font-semibold text-gray-700">Cursos</p>
          </a>
          <a class="card text-center hover:shadow-lg transition-shadow" routerLink="/calificaciones">
            <i class="fas fa-star fa-2x text-green-600"></i>
            <p class="mt-3 font-semibold text-gray-700">Calificaciones</p>
          </a>
        }
        @if (auth.hasRole('Professor')) {
          <a class="card text-center hover:shadow-lg transition-shadow" routerLink="/mis-cursos">
            <i class="fas fa-book fa-2x text-green-600"></i>
            <p class="mt-3 font-semibold text-gray-700">Mis Cursos</p>
          </a>
          <a class="card text-center hover:shadow-lg transition-shadow" routerLink="/calificaciones">
            <i class="fas fa-star fa-2x text-green-600"></i>
            <p class="mt-3 font-semibold text-gray-700">Calificaciones</p>
          </a>
        }
        @if (auth.hasRole('Student')) {
          <a class="card text-center hover:shadow-lg transition-shadow" routerLink="/mis-calificaciones">
            <i class="fas fa-star fa-2x text-green-600"></i>
            <p class="mt-3 font-semibold text-gray-700">Mis Calificaciones</p>
          </a>
        }
      </div>
    }
  `
})
export class HomeComponent {
  constructor(public auth: AuthService) {}
}
