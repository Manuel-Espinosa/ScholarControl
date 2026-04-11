import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero is-success is-small">
      <div class="hero-body" style="padding: 1.5rem 2rem;">
        <p class="title is-4">
          <span class="icon mr-2"><i class="fas fa-graduation-cap"></i></span>
          Control Escolar
        </p>
        <p class="subtitle is-6">Sistema de gestión académica</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        @if (!auth.isAuthenticated()) {
          <div class="columns is-centered">
            <div class="column is-half has-text-centered">
              <p class="mb-5">Inicia sesión para acceder al sistema.</p>
              <div class="buttons is-centered">
                <a class="button is-success is-medium" routerLink="/login">
                  <span class="icon"><i class="fas fa-sign-in-alt"></i></span>
                  <span>Iniciar Sesión</span>
                </a>
                <a class="button is-light is-medium" routerLink="/register">
                  <span class="icon"><i class="fas fa-user-plus"></i></span>
                  <span>Registrarse</span>
                </a>
              </div>
            </div>
          </div>
        } @else {
          <div class="columns is-multiline is-centered">
            @if (auth.hasRole('Admin')) {
              <div class="column is-one-quarter">
                <a class="box has-text-centered" routerLink="/estudiantes">
                  <span class="icon is-large has-text-success"><i class="fas fa-users fa-2x"></i></span>
                  <p class="mt-2 has-text-weight-semibold">Estudiantes</p>
                </a>
              </div>
              <div class="column is-one-quarter">
                <a class="box has-text-centered" routerLink="/profesores">
                  <span class="icon is-large has-text-success"><i class="fas fa-chalkboard-teacher fa-2x"></i></span>
                  <p class="mt-2 has-text-weight-semibold">Profesores</p>
                </a>
              </div>
              <div class="column is-one-quarter">
                <a class="box has-text-centered" routerLink="/cursos">
                  <span class="icon is-large has-text-success"><i class="fas fa-book fa-2x"></i></span>
                  <p class="mt-2 has-text-weight-semibold">Cursos</p>
                </a>
              </div>
              <div class="column is-one-quarter">
                <a class="box has-text-centered" routerLink="/calificaciones">
                  <span class="icon is-large has-text-success"><i class="fas fa-star fa-2x"></i></span>
                  <p class="mt-2 has-text-weight-semibold">Calificaciones</p>
                </a>
              </div>
            }
            @if (auth.hasRole('Professor')) {
              <div class="column is-one-third">
                <a class="box has-text-centered" routerLink="/mis-cursos">
                  <span class="icon is-large has-text-success"><i class="fas fa-book fa-2x"></i></span>
                  <p class="mt-2 has-text-weight-semibold">Mis Cursos</p>
                </a>
              </div>
              <div class="column is-one-third">
                <a class="box has-text-centered" routerLink="/calificaciones">
                  <span class="icon is-large has-text-success"><i class="fas fa-star fa-2x"></i></span>
                  <p class="mt-2 has-text-weight-semibold">Calificaciones</p>
                </a>
              </div>
            }
            @if (auth.hasRole('Student')) {
              <div class="column is-one-third">
                <a class="box has-text-centered" routerLink="/mis-calificaciones">
                  <span class="icon is-large has-text-success"><i class="fas fa-star fa-2x"></i></span>
                  <p class="mt-2 has-text-weight-semibold">Mis Calificaciones</p>
                </a>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `
})
export class HomeComponent {
  constructor(public auth: AuthService) {}
}
