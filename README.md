<div align="center">
    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/laravel/laravel-original.svg" width="100" alt="Laravel Logo">
    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" width="100" alt="React Logo">
</div>

<div align="center">

# Project & Task Manager

### Prueba Técnica - Laravel + React + TypeScript + Inertia

</div>

---

# 🚀 Acerca del Proyecto

Task Manager es una aplicación web desarrollada como prueba técnica para la gestión de proyectos y tareas de un usuario.

La aplicación permite a usuarios autenticados administrar proyectos, registrar tareas asociadas y realizar seguimiento de su estado mediante una interfaz dinámica desarrollada con React e Inertia.js.

El objetivo principal es demostrar buenas prácticas de desarrollo Full Stack utilizando Laravel como backend y React con TypeScript como frontend.

---

# ✨ Funcionalidades

## Gestión de Proyectos

* Crear proyectos.
* Editar proyectos.
* Eliminar proyectos.
* Listar proyectos del usuario autenticado.

## Gestión de Tareas

* Crear tareas.
* Editar tareas.
* Eliminar tareas.
* Asociar tareas a proyectos.
* Cambio rápido de estado.
* Actualización visual inmediata en la interfaz.

## Dashboard

* Total de proyectos.
* Total de tareas.
* Total de tareas completadas.
* Visualización agrupada por proyecto.

## Seguridad

* Autenticación de usuarios.
* Policies para autorización.
* Validación mediante Form Requests.
* Restricción de acceso a recursos propios.

---

# 🛠 Tecnologías

## Backend

* Laravel 12
* PHP 8.3
* MySQL

## Frontend

* React 19
* TypeScript 5
* Inertia.js
* Tailwind CSS 4

## UI / UX

* Lucide React
* Sonner
* Tailwind CSS

## Herramientas de Desarrollo

* Composer
* NPM
* Vite
* Git

---

# 🏗 Arquitectura

La solución fue desarrollada bajo una arquitectura monolítica moderna utilizando Laravel e Inertia.js.

## Backend

Se implementó una estructura basada en:

* Controllers
* Form Requests
* Policies
* Models
* Resource Routes

### Controllers

Encargados de la lógica de negocio.

* ProjectController
* TaskController

### Form Requests

Validaciones centralizadas.

* StoreProjectRequest
* UpdateProjectRequest
* StoreTaskRequest
* UpdateTaskRequest

### Policies

Control de acceso basado en propiedad de recursos.

* ProjectPolicy
* TaskPolicy

---

## Frontend

La interfaz fue desarrollada utilizando React y TypeScript.

Se aplicó separación de responsabilidades mediante componentes reutilizables.

### Componentes

```text
resources/js/components/dashboard

├── project-card.tsx
├── project-form.tsx
├── stats-card.tsx
├── task-card.tsx
└── task-form.tsx
```

### Hooks

```text
resources/js/hooks

├── use-projects.ts
└── use-task.ts
```

Estos hooks encapsulan la comunicación con el backend y el manejo de estados de carga.

---

# ⚙️ Requisitos del Entorno

Para ejecutar correctamente el proyecto se requiere:

* PHP >= 8.3
* Composer
* Node.js >= 20
* NPM >= 10
* MySQL 8+
* Extensiones PHP requeridas por Laravel

```text
OpenSSL
PDO
Mbstring
Tokenizer
XML
Ctype
JSON
Fileinfo
```

---

# 📦 Instalación

## Clonar repositorio

```bash
git clone <url-repositorio>

cd webapp-task
```

## Instalar dependencias

```bash
composer install

npm install
```

---

# 🔐 Configuración

Copiar el archivo de configuración:

```bash
cp .env.example .env
```

Completar las variables correspondientes.

La configuración utilizada para la evaluación se encuentra disponible dentro del enlace compartido junto con la entrega.

---

# 🗄 Base de Datos

Crear la base de datos correspondiente.

Ejecutar:

```bash
php artisan migrate

php artisan db:seed
```

Los usuarios de prueba incluidos para la evaluación se encuentran documentados en el material entregado.

---

# 🔑 Generar Clave de Aplicación

```bash
php artisan key:generate
```

---

# ▶️ Ejecución

Servidor Laravel:

```bash
php artisan serve
```

Frontend:

```bash
npm run dev
```

Para compilación de producción:

```bash
npm run build
```

---

# 📋 Decisiones Técnicas

## Laravel + Inertia.js

Se eligió Inertia.js para mantener una experiencia SPA sin necesidad de implementar una API REST separada.

## React + TypeScript

TypeScript permite:

* Mejor mantenibilidad.
* Tipado estático.
* Menor cantidad de errores en tiempo de ejecución.

## Componentización

La interfaz fue dividida en componentes reutilizables para mejorar:

* Escalabilidad.
* Reutilización.
* Organización del código.

## Hooks Personalizados

La lógica de proyectos y tareas se centralizó mediante hooks personalizados:

```text
useProjects()
useTasks()
```

Facilitando la reutilización y el mantenimiento.

## Actualización Dinámica

La interfaz actualiza la información sin recargar la página completa utilizando Inertia.js y manejo local de estado mediante React.

---

# 🔒 Seguridad Implementada

* Autenticación de usuarios.
* Policies para autorización.
* Validación mediante Form Requests.
* Restricción de acceso por propietario.
* Protección CSRF incluida por Laravel.

---

# 🚧 Mejoras Futuras

* React Query.
* Paginación.
* Filtros avanzados.
* Búsqueda de proyectos y tareas.
* Confirmaciones mediante modal.
* Dashboard analítico.
* Pruebas unitarias.
* Pruebas de integración.
* Dockerización del proyecto.
* Cobertura automatizada de testing.

---

# 👨‍💻 Autor

Desarrollado como parte de una prueba técnica utilizando Laravel, React, TypeScript e Inertia.js.

---

Gracias por revisar este proyecto.
