import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-access-denied',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="text-center mt-16">
      <i class="fas fa-ban fa-4x text-red-500"></i>
      <h1 class="text-3xl font-bold text-gray-900 mt-6">Acceso Denegado</h1>
      <p class="text-gray-500 mt-2 mb-6">No tienes permiso para acceder a esta sección.</p>
      <a class="btn btn-success" routerLink="/">Volver al Inicio</a>
    </div>
  `
})
export class AccessDeniedComponent {}
