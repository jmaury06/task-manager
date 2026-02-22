# Task Manager

Aplicación de gestión de tareas desarrollada con React, React Router v6 y Context API.

## Tecnologías

- **React 18** con Hooks y Functional Components
- **React Router v6** para navegación SPA
- **React Context API** + `useReducer` para estado global
- **CSS Modules** con diseño responsive (dark theme)
- **Vitest** + React Testing Library para pruebas unitarias
- **Vite** como bundler

## Funcionalidades

- **Lista de tareas** con paginación (5 por página) y filtros por estado
- **Detalle de tarea** con línea de tiempo del historial de estados
- **Formulario** para crear/editar tareas con campos dinámicos de notas
- **Gestión de estados** (new → active → resolved → closed)
- **Marcar como completada** directamente desde la lista
- **Validación** de formularios (título, descripción, fecha, al menos una nota)
- **Error Boundary** y sistema de notificaciones Toast
- **Optimización de rendimiento** con `React.memo` y `useMemo`

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Tests

```bash
npm test
```

## Build

```bash
npm run build
```

## Estructura del Proyecto

```
src/
├── assets/         # Datos seed (db.json)
├── components/     # Componentes reutilizables
├── context/        # React Context (estado global)
├── hooks/          # Custom hooks
├── pages/          # Páginas/vistas
├── services/       # Capa de servicios (CRUD localStorage)
└── __tests__/      # Pruebas unitarias
```

## Autor

**Jairo Maury** — FullStack Dev
