# Control Escolar

Sistema web de gestión académica desarrollado con ASP.NET Core 9.0 MVC.

## Descripción

Esta aplicación permite gestionar estudiantes, profesores, cursos y calificaciones. Los administradores tienen acceso completo al sistema, los profesores pueden gestionar sus propios cursos y calificaciones, y los estudiantes pueden consultar sus calificaciones.

## Tecnologías

- ASP.NET Core 9.0 MVC
- Entity Framework Core 9 (database-first)
- SQLite
- ASP.NET Core Identity
- Bulma CSS

## Requisitos

- .NET 9.0 SDK
- Entity Framework Core Tools

Para instalar EF Core Tools:

```bash
dotnet tool install --global dotnet-ef
```

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/Manuel-Espinosa/ScholarControl
cd ScholarControlSystem
```

2. Restaurar dependencias:

```bash
dotnet restore
```

3. Crear la base de datos SQLite con el esquema inicial:

```bash
sqlite3 Data/data.db
```

Dentro del shell de SQLite, ejecutar el siguiente SQL y luego salir con `.quit`:

```sql
PRAGMA foreign_keys = ON;

-- =========================
-- TABLE: professors
-- =========================
CREATE TABLE professors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT
);

-- =========================
-- TABLE: students
-- =========================
CREATE TABLE students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT
);

-- =========================
-- TABLE: courses
-- =========================
CREATE TABLE courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    professor_id INTEGER NOT NULL,
    FOREIGN KEY (professor_id) REFERENCES professors(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

-- =========================
-- TABLE: grades
-- =========================
CREATE TABLE grades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    grade REAL NOT NULL CHECK (grade >= 0 AND grade <= 100),
    date_assigned TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);
```

4. Aplicar migraciones (crea las tablas de Identity en la base de datos existente):

```bash
dotnet ef database update
```

5. Ejecutar la aplicación:

```bash
dotnet run
```

Para desarrollo con hot reload:

```bash
dotnet watch run
```

## URLs de acceso

- HTTP: http://localhost:5277
- HTTPS: https://localhost:7118

## Usuarios por defecto

Al iniciar la aplicación por primera vez se crean automáticamente los siguientes usuarios:

| Rol | Email | Contraseña |
|-----|-------|------------|
| Admin | admin@scholar.com | Admin123! |
| Profesor | joseperez@scholar.com | Prof123! |

## Roles

- **Admin:** Acceso completo — CRUD de estudiantes, profesores, cursos y calificaciones. Es el único rol que puede eliminar registros.
- **Profesor:** Ve y edita sus propios cursos (Mis Cursos), y puede crear y editar calificaciones dentro de sus cursos.
- **Estudiante:** Consulta únicamente sus propias calificaciones (Mis Calificaciones).

Los roles se crean automáticamente al iniciar la aplicación. Al registrarse, el usuario elige entre Profesor o Estudiante, y se crea su perfil correspondiente en la base de datos.

## Datos de ejemplo

Al iniciar por primera vez se generan automáticamente 6 cursos de programación asignados al profesor por defecto:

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
│   ├── HomeController.cs         # Página principal
│   ├── AccountController.cs      # Login, Register, Logout
│   ├── StudentsController.cs     # CRUD estudiantes (Admin)
│   ├── ProfessorsController.cs   # CRUD profesores (Admin)
│   ├── CoursesController.cs      # CRUD cursos (Admin/Profesor)
│   └── GradesController.cs       # CRUD calificaciones (Admin/Profesor/Estudiante)
├── Data/
│   ├── ApplicationDbContext.cs   # DbContext con Identity + modelos scaffolded
│   ├── DbSeeder.cs               # Seeder de roles, usuarios y cursos iniciales
│   └── data.db                   # Base de datos SQLite
├── Migrations/                   # Migraciones de EF Core (solo tablas Identity)
├── Models/
│   ├── course.cs                 # Scaffolded desde data.db
│   ├── grade.cs
│   ├── professor.cs
│   ├── student.cs
│   ├── LoginViewModel.cs
│   └── RegisterViewModel.cs
├── Views/
│   ├── Account/                  # Login, Register, AccesoDenegado
│   ├── Courses/
│   ├── Grades/
│   ├── Home/
│   ├── Professors/
│   ├── Students/
│   └── Shared/_Layout.cshtml     # Layout con Bulma y nav por rol
└── appsettings.Development.json  # Connection string (Data Source=Data/data.db)
```

## Comandos útiles

```bash
# Compilar
dotnet build

# Ejecutar
dotnet run

# Ejecutar con hot reload
dotnet watch run

# Agregar migración
dotnet ef migrations add <Nombre>

# Aplicar migraciones
dotnet ef database update
```
