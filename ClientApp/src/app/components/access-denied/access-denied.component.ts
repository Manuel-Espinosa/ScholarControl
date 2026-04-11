import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-access-denied',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="has-text-centered mt-6">
      <span class="icon is-large has-text-danger"><i class="fas fa-ban fa-3x"></i></span>
      <h1 class="title mt-4">Acceso Denegado</h1>
      <p class="subtitle">No tienes permiso para acceder a esta sección.</p>
      <a class="button is-success" routerLink="/">Volver al Inicio</a>
    </div>
  `
})
export class AccessDeniedComponent {}
