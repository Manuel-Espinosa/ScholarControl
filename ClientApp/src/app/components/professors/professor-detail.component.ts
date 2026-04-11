import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Professor } from '../../models/models';

@Component({
  selector: 'app-professor-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (loading) {
      <div class="text-center py-12 text-gray-400"><i class="fas fa-spinner fa-spin fa-2x"></i></div>
    } @else if (professor) {
      <div class="page-header">
        <h1 class="page-title"><i class="fas fa-chalkboard-teacher text-green-600"></i> {{ professor.first_name }} {{ professor.last_name }}</h1>
        <div class="flex gap-2">
          <a class="btn btn-warning" [routerLink]="['/profesores', professor.id, 'editar']">
            <i class="fas fa-edit"></i> Editar
          </a>
          <a class="btn btn-light" routerLink="/profesores">
            <i class="fas fa-arrow-left"></i> Volver
          </a>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <div class="card">
          <p class="text-sm text-gray-700"><i class="fas fa-envelope mr-2 text-gray-400"></i><strong>Correo:</strong> {{ professor.email }}</p>
          <p class="text-sm text-gray-700 mt-3"><i class="fas fa-phone mr-2 text-gray-400"></i><strong>Teléfono:</strong> {{ professor.phone || '—' }}</p>
          @if (professor.country) {
            <p class="text-sm text-gray-700 mt-3"><i class="fas fa-globe mr-2 text-gray-400"></i><strong>País:</strong> {{ professor.country }}</p>
          }
        </div>
        <div class="card md:col-span-2 p-0 overflow-x-auto">
          <div class="px-6 py-4 border-b">
            <h2 class="font-semibold text-gray-800">Cursos Asignados</h2>
          </div>
          <table class="data-table">
            <thead><tr><th>Nombre del Curso</th><th>Descripción</th></tr></thead>
            <tbody>
              @for (c of professor.courses; track c.id) {
                <tr>
                  <td><a class="text-green-600 hover:underline" [routerLink]="['/cursos', c.id]">{{ c.name }}</a></td>
                  <td>{{ c.description || '—' }}</td>
                </tr>
              } @empty {
                <tr><td colspan="2" class="text-center text-gray-400 py-4">Sin cursos asignados.</td></tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    }
  `
})
export class ProfessorDetailComponent implements OnInit {
  professor: Professor | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getProfessor(id).subscribe({
      next: p => { this.professor = p; this.loading = false; },
      error: () => this.loading = false
    });
  }
}
