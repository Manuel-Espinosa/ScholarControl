# Control Escolar

Sistema web de gestión académica con backend ASP.NET Core 9.0 y frontend Angular 21.

## Descripción

Permite gestionar estudiantes, profesores, cursos y calificaciones con control de acceso por roles. La interfaz es un SPA en Angular que consume una API REST, usando Bulma CSS para los estilos.

## Tecnologías

- **Backend:** ASP.NET Core 9.0, Entity Framework Core 9, SQLite, ASP.NET Core Identity
- **Frontend:** Angular 21 (standalone components), Bulma CSS, Font Awesome

## Requisitos

- .NET 9.0 SDK
- Node.js 18+ y npm
- Entity Framework Core Tools (`dotnet tool install --global dotnet-ef`)

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/Manuel-Espinosa/ScholarControl
cd ScholarControlSystem
```

### 2. Crear la base de datos SQLite

```bash
sqlite3 Data/data.db
```

Ejecutar dentro del shell de SQLite y salir con `.quit`:

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE professors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT
);

CREATE TABLE students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT
);

CREATE TABLE courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    professor_id INTEGER NOT NULL,
    FOREIGN KEY (professor_id) REFERENCES professors(id) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE grades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    grade REAL NOT NULL CHECK (grade >= 0 AND grade <= 100),
    date_assigned TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE ON UPDATE CASCADE
);
```

### 3. Aplicar migraciones de Identity

```bash
dotnet ef database update
```

### 4. Instalar dependencias de Angular

```bash
cd ClientApp
npm install
cd ..
```

## Ejecución

### Desarrollo (dos terminales)

**Terminal 1 — Backend ASP.NET Core:**
```bash
dotnet run
# API disponible en http://localhost:5277
```

**Terminal 2 — Frontend Angular:**
```bash
cd ClientApp
npm start
# App disponible en http://localhost:4200
```

> Angular en puerto 4200 redirige automáticamente las llamadas a `/api` al backend en 5277 mediante `proxy.conf.json`.

### Producción (servidor único)

```bash
cd ClientApp
npm run build       # Genera los archivos en ../wwwroot/
cd ..
dotnet run          # Sirve backend + frontend desde el mismo proceso
# App disponible en http://localhost:5277
```

## URLs de acceso

| Modo | URL |
|------|-----|
| Desarrollo (Angular) | http://localhost:4200 |
| Desarrollo (API) | http://localhost:5277 |
| Producción | http://localhost:5277 |

## Usuarios por defecto

Al iniciar la aplicación por primera vez se crean automáticamente:

| Rol | Email | Contraseña |
|-----|-------|------------|
| Admin | admin@scholar.com | Admin123! |
| Profesor | joseperez@scholar.com | Prof123! |

## Roles y permisos

| Rol | Acceso |
|-----|--------|
| **Admin** | CRUD completo de estudiantes, profesores, cursos y calificaciones. Único rol que puede eliminar registros. |
| **Profesor** | Ve y edita sus propios cursos (*Mis Cursos*), crea y edita calificaciones dentro de sus cursos. |
| **Estudiante** | Consulta únicamente sus propias calificaciones (*Mis Calificaciones*). |

Al registrarse, el usuario elige entre Profesor o Estudiante y se crea su perfil en la base de datos.

## Datos de ejemplo

Al iniciar por primera vez se crean automáticamente 6 cursos asignados al profesor por defecto:

- Introducción a la Programación
- Programación Orientada a Objetos
- Estructuras de Datos
- Algoritmos y Complejidad
- Desarrollo Web
- Bases de Datos

## Estructura del proyecto

```
ScholarControlSystem/
├── Controllers/
│   ├── Api/                          # API REST para Angular
│   │   ├── AccountApiController.cs   # /api/account — login, logout, register, info
│   │   ├── StudentsApiController.cs  # /api/students
│   │   ├── ProfessorsApiController.cs# /api/professors
│   │   ├── CoursesApiController.cs   # /api/courses + /api/courses/mis-cursos
│   │   └── GradesApiController.cs    # /api/grades + /api/grades/mis-calificaciones
│   ├── AccountController.cs          # (Razor, legado)
│   ├── StudentsController.cs
│   ├── ProfessorsController.cs
│   ├── CoursesController.cs
│   └── GradesController.cs
├── ClientApp/                        # Proyecto Angular
│   ├── src/app/
│   │   ├── models/models.ts          # Interfaces TypeScript
│   │   ├── services/
│   │   │   ├── auth.service.ts       # Estado de autenticación (signals)
│   │   │   └── api.service.ts        # Llamadas HTTP a la API
│   │   ├── guards/auth.guard.ts      # Guards por autenticación y rol
│   │   ├── components/
│   │   │   ├── home/
│   │   │   ├── login/ register/
│   │   │   ├── students/
│   │   │   ├── professors/
│   │   │   ├── courses/
│   │   │   └── grades/
│   │   ├── app.ts                    # Componente raíz con navbar
│   │   ├── app.routes.ts             # Rutas con lazy loading
│   │   └── app.config.ts
│   ├── proxy.conf.json               # Proxy /api → localhost:5277 (dev)
│   └── package.json
├── Data/
│   ├── ApplicationDbContext.cs
│   ├── DbSeeder.cs
│   └── data.db
├── Migrations/
├── Models/
├── Views/                            # Vistas Razor (legado, no en uso)
├── wwwroot/                          # Build de Angular (generado con npm run build)
├── Program.cs
└── appsettings.Development.json
```

## Comandos útiles

```bash
# Compilar backend
dotnet build

# Ejecutar backend
dotnet run

# Compilar frontend Angular
cd ClientApp && npm run build

# Iniciar frontend en modo desarrollo
cd ClientApp && npm start

# Agregar migración de EF Core
dotnet ef migrations add <Nombre>

# Aplicar migraciones
dotnet ef database update
```
