# Real Estate Landing

Landing page inmobiliaria moderna construida con React, TypeScript y Vite.

El proyecto presenta una marca ficticia (`Altura Real Estate`) con secciones orientadas a conversión: búsqueda de propiedades, catálogo destacado, propuesta de valor, testimonios, FAQ y formulario de contacto.

## Demo del proyecto

Podés correrlo en local siguiendo los pasos de instalación de este README.

## Tecnologías

- React 19
- TypeScript
- Vite
- CSS Modules
- Lucide React (íconos)
- ESLint

## Funcionalidades principales

- Header responsive con menú mobile y estado al hacer scroll.
- Hero con filtros por operación, tipo y ubicación.
- Listado de propiedades con datos mockeados.
- Modal de detalle para cada propiedad.
- Secciones comerciales: propuesta de valor, cómo trabajamos, CTA para propietarios.
- Testimonios y preguntas frecuentes.
- Formulario de contacto con feedback visual de envío simulado.
- Botón flotante de WhatsApp.

## Estructura base

```text
src/
  components/
    common/
    layout/
    ui/
  data/
  sections/
  styles/
  types/
```

## Requisitos

- Node.js 20 o superior (recomendado)
- npm 10 o superior

## Instalación

```bash
npm install
```

## Scripts disponibles

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run build`: compila TypeScript y genera el build de producción.
- `npm run preview`: levanta una vista previa del build.
- `npm run lint`: ejecuta ESLint sobre el proyecto.

## Ejecución en desarrollo

```bash
npm run dev
```

Luego abrí en el navegador la URL que muestra Vite (por defecto suele ser `http://localhost:5173`).

## Build de producción

```bash
npm run build
npm run preview
```

## Estado actual

Este proyecto usa datos simulados en `src/data/mock.ts` y no incluye backend/API real todavía.

## Próximas mejoras sugeridas

- Integrar API real para propiedades y contactos.
- Agregar validación robusta de formularios.
- Incorporar tests (unitarios y de integración).
- Mejorar SEO técnico (metadatos dinámicos, sitemap, Open Graph).

## Licencia

Uso privado / portfolio.
