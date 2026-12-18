/** Modelo de datos de cada fotografía de la galería. */
export type Orientation = 'horizontal' | 'vertical' | 'cuadrada';

export interface Photo {
  id: number;
  author: string;
  width: number;   // ancho original en píxeles
  height: number;  // alto original en píxeles
  source: string;  // página original en Unsplash
}

export function orientationOf(p: Photo): Orientation {
  const r = p.width / p.height;
  if (r > 1.1) return 'horizontal';
  if (r < 0.9) return 'vertical';
  return 'cuadrada';
}

/** Construye la URL de Picsum a un ancho dado conservando la proporción original. */
export function photoUrl(p: Photo, w: number): string {
  const h = Math.round((w * p.height) / p.width);
  return `https://picsum.photos/id/${p.id}/${w}/${h}`;
}
