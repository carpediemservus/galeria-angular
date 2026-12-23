# Galería · Angular

Galería de imágenes SPA desarrollada con Angular 22 (componentes standalone y signals) para la Actividad 2 de Desarrollo Front-End.

**Demo:** https://carpediemservus.github.io/galeria-angular/

## Componentes
- `Gallery` – componente principal. Contiene el array de imágenes, filtros por orientación y favoritas, búsqueda, cambio de disposición y orden aleatorio.
- `ImageCard` – cada imagen individual: carga diferida con *skeleton*, `srcset`, botón de favorita.
- `Lightbox` – visor ampliado con teclado (← → Esc F Z), botones, gestos táctiles y zoom.

## Desarrollo
```bash
npm install
npx ng serve
```

## Pruebas
16 pruebas unitarias con Vitest (filtros, búsqueda, favoritas, visor, navegación por teclado y modelo de datos):
```bash
npx ng test --watch=false
```

## Despliegue
```bash
npx ng deploy --base-href=/galeria-angular/
```

Imágenes de Unsplash servidas por Picsum Photos.
