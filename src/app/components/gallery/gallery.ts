import { Component, computed, signal } from '@angular/core';
import { ImageCard } from '../image-card/image-card';
import { Lightbox } from '../lightbox/lightbox';
import { Orientation, Photo, orientationOf } from '../../models/photo';

type Filter = 'todas' | Orientation | 'favoritas';
type Layout = 'mosaico' | 'cuadricula';

const STORAGE_KEY = 'galeria-favoritas';

/** Componente principal: contiene el array de imágenes, los filtros y el visor. */
@Component({
  selector: 'app-gallery',
  imports: [ImageCard, Lightbox],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  /** Array de imágenes de la galería (fuente: Unsplash vía Picsum). */
  protected readonly photos = signal<Photo[]>([
    { id: 60, author: 'Vadim Sherbakov', width: 1920, height: 1200, source: 'https://unsplash.com/photos/Hi9GSwWkCJk' },
    { id: 62, author: 'Daniel Genser', width: 2000, height: 1333, source: 'https://unsplash.com/photos/PzPbh-faPgU' },
    { id: 63, author: 'Justin Leibow', width: 5000, height: 2813, source: 'https://unsplash.com/photos/ZJsseAxEcqM' },
    { id: 64, author: 'Alexander Shustov', width: 4326, height: 2884, source: 'https://unsplash.com/photos/AHBiSKaENwc' },
    { id: 67, author: 'Rula Sibai', width: 2848, height: 4288, source: 'https://unsplash.com/photos/QbkGwv3xtmQ' },
    { id: 68, author: 'Cristian Moscoso', width: 4608, height: 3072, source: 'https://unsplash.com/photos/2SfRAWkinpU' },
    { id: 70, author: 'Dorothy Lin', width: 3011, height: 2000, source: 'https://unsplash.com/photos/OokBLPrkCNk' },
    { id: 71, author: 'Jon Eckert', width: 5000, height: 3333, source: 'https://unsplash.com/photos/IoIbdFdGCnQ' },
    { id: 74, author: 'Isaak Dury', width: 4288, height: 2848, source: 'https://unsplash.com/photos/YhZbnxqtooM' },
    { id: 75, author: 'Jassy Onyae', width: 1999, height: 2998, source: 'https://unsplash.com/photos/1gBUXhf0PtA' },
    { id: 76, author: 'Alexander Shustov', width: 4912, height: 3264, source: 'https://unsplash.com/photos/OxzhYtL-00Y' },
    { id: 78, author: 'Paul Evans', width: 1584, height: 2376, source: 'https://unsplash.com/photos/CtkDsu4w-Rs' },
    { id: 79, author: 'Dorothy Lin', width: 2000, height: 3011, source: 'https://unsplash.com/photos/TIr6EwYMRUM' },
    { id: 80, author: 'Sonja Langford', width: 3888, height: 2592, source: 'https://unsplash.com/photos/Y2PYfopoz-k' },
    { id: 82, author: 'Rula Sibai', width: 1500, height: 997, source: 'https://unsplash.com/photos/-vq7mi4oF0s' },
    { id: 83, author: 'Julie Geiger', width: 2560, height: 1920, source: 'https://unsplash.com/photos/dYshDcTI1Js' },
    { id: 88, author: 'Barcelona', width: 1280, height: 1707, source: 'https://unsplash.com/photos/muC_6gTMLR4' },
    { id: 91, author: 'Jennifer Trovato', width: 3504, height: 2336, source: 'https://unsplash.com/photos/baRYCsjO6z4' },
    { id: 95, author: 'Kundan Ramisetti', width: 2048, height: 2048, source: 'https://unsplash.com/photos/87TJNWkepvI' },
    { id: 96, author: 'Pawel Kadysz', width: 4752, height: 3168, source: 'https://unsplash.com/photos/CuFYW1c97w8' },
    { id: 99, author: 'Jon Toney', width: 4912, height: 3264, source: 'https://unsplash.com/photos/xyDQNmT6vSs' },
    { id: 100, author: 'Tina Rataj', width: 2500, height: 1656, source: 'https://unsplash.com/photos/pwaaqfoMibI' },
    { id: 102, author: 'Ben Moore', width: 4320, height: 3240, source: 'https://unsplash.com/photos/pJILiyPdrXI' },
    { id: 103, author: 'Ilham Rahmansyah', width: 2592, height: 1936, source: 'https://unsplash.com/photos/DwTZwZYi9Ww' },
    { id: 104, author: 'Dyaa Eldin', width: 3840, height: 2160, source: 'https://unsplash.com/photos/2fl-ocJ5MOA' },
    { id: 106, author: 'Arvee Marie', width: 2592, height: 1728, source: 'https://unsplash.com/photos/YnfGtpt2gf4' },
    { id: 110, author: 'Kenneth Thewissen', width: 5000, height: 3333, source: 'https://unsplash.com/photos/D76DklsG-5U' },
    { id: 116, author: 'Anton Sulsky', width: 3504, height: 2336, source: 'https://unsplash.com/photos/YcfCXxo7rpc' },
    { id: 119, author: 'Nadir Balcikli', width: 3264, height: 2176, source: 'https://unsplash.com/photos/wE9nUW7tMmk' },
    { id: 122, author: 'Vadim Sherbakov', width: 4147, height: 2756, source: 'https://unsplash.com/photos/xS_RzdD5CFE' },
  ]);

  protected readonly filters: { value: Filter; label: string }[] = [
    { value: 'todas', label: 'Todas' },
    { value: 'horizontal', label: 'Horizontales' },
    { value: 'vertical', label: 'Verticales' },
    { value: 'cuadrada', label: 'Cuadradas' },
    { value: 'favoritas', label: '♥ Favoritas' },
  ];

  protected readonly filter = signal<Filter>('todas');
  protected readonly search = signal('');
  protected readonly layout = signal<Layout>('mosaico');
  protected readonly favorites = signal<Set<number>>(this.loadFavorites());
  protected readonly selected = signal<number | null>(null);

  /** Lista resultante tras aplicar filtro y búsqueda; se recalcula sola al cambiar cualquier señal. */
  protected readonly visible = computed(() => {
    const f = this.filter();
    const q = this.search().trim().toLowerCase();
    const favs = this.favorites();
    return this.photos().filter(p =>
      (f === 'todas' || (f === 'favoritas' ? favs.has(p.id) : orientationOf(p) === f)) &&
      (!q || p.author.toLowerCase().includes(q) || String(p.id) === q),
    );
  });

  protected readonly counts = computed(() => {
    const c: Record<string, number> = { todas: this.photos().length, favoritas: this.favorites().size };
    for (const p of this.photos()) c[orientationOf(p)] = (c[orientationOf(p)] ?? 0) + 1;
    return c;
  });

  protected readonly authors = computed(() => new Set(this.photos().map(p => p.author)).size);

  protected openPhoto(photo: Photo): void {
    this.selected.set(this.visible().indexOf(photo));
    document.body.style.overflow = 'hidden';
  }

  protected closeViewer(): void {
    this.selected.set(null);
    document.body.style.overflow = '';
  }

  protected toggleFavorite(photo: Photo): void {
    this.favorites.update(prev => {
      const next = new Set(prev);
      next.has(photo.id) ? next.delete(photo.id) : next.add(photo.id);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...next])); } catch { /* almacenamiento no disponible */ }
      return next;
    });
    // Si el visor está abierto sobre "Favoritas" y la lista se reduce, se ajusta el índice.
    const sel = this.selected();
    if (sel !== null) {
      const len = this.visible().length;
      if (len === 0) this.closeViewer();
      else if (sel >= len) this.selected.set(len - 1);
    }
  }

  protected shuffle(): void {
    this.photos.update(list => {
      const a = [...list];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    });
  }

  protected onSearch(e: Event): void {
    this.search.set((e.target as HTMLInputElement).value);
  }

  private loadFavorites(): Set<number> {
    try {
      return new Set<number>(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'));
    } catch {
      return new Set();
    }
  }
}
