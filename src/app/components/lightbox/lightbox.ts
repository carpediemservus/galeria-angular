import { Component, computed, effect, ElementRef, input, model, output, signal, viewChild } from '@angular/core';
import { Photo, photoUrl } from '../../models/photo';

/** Visor a pantalla completa con navegación por teclado, botones y gestos táctiles. */
@Component({
  selector: 'app-lightbox',
  templateUrl: './lightbox.html',
  styleUrl: './lightbox.css',
  host: {
    '(document:keydown)': 'onKey($event)',
  },
})
export class Lightbox {
  readonly photos = input.required<Photo[]>();
  readonly index = model.required<number>();
  readonly favorites = input<Set<number>>(new Set());
  readonly closed = output<void>();
  readonly toggleFavorite = output<Photo>();

  protected readonly loading = signal(true);
  protected readonly zoomed = signal(false);
  protected readonly direction = signal<'next' | 'prev'>('next');
  private touchX = 0;
  private readonly dialog = viewChild<ElementRef<HTMLElement>>('dialog');

  protected readonly current = computed(() => this.photos()[this.index()]);
  protected readonly src = computed(() => photoUrl(this.current(), 1600));
  protected readonly preview = computed(() => photoUrl(this.current(), 600));
  protected readonly isFavorite = computed(() => this.favorites().has(this.current().id));

  constructor() {
    // Cada vez que cambia la imagen se reinicia el estado de carga y zoom.
    effect(() => {
      this.current();
      this.loading.set(true);
      this.zoomed.set(false);
    });
    // Foco inicial en el diálogo para la navegación por teclado.
    effect(() => this.dialog()?.nativeElement.focus());
  }

  next(): void {
    this.direction.set('next');
    this.index.update(i => (i + 1) % this.photos().length);
  }

  prev(): void {
    this.direction.set('prev');
    this.index.update(i => (i - 1 + this.photos().length) % this.photos().length);
  }

  protected onKey(e: KeyboardEvent): void {
    switch (e.key) {
      case 'ArrowRight': this.next(); break;
      case 'ArrowLeft': this.prev(); break;
      case 'Escape': this.closed.emit(); break;
      case 'f': case 'F': this.toggleFavorite.emit(this.current()); break;
      case 'z': case 'Z': this.zoomed.update(z => !z); break;
      default: return;
    }
    e.preventDefault();
  }

  protected onTouchStart(e: TouchEvent): void { this.touchX = e.changedTouches[0].clientX; }

  protected onTouchEnd(e: TouchEvent): void {
    const dx = e.changedTouches[0].clientX - this.touchX;
    if (Math.abs(dx) > 50) (dx < 0 ? this.next() : this.prev());
  }

  protected onBackdrop(e: MouseEvent): void {
    if (e.target === e.currentTarget) this.closed.emit();
  }
}
