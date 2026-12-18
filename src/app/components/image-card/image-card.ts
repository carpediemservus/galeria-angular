import { Component, computed, input, output, signal } from '@angular/core';
import { Photo, orientationOf, photoUrl } from '../../models/photo';

/** Componente que representa una imagen individual dentro de la galería. */
@Component({
  selector: 'app-image-card',
  templateUrl: './image-card.html',
  styleUrl: './image-card.css',
  host: { '[class.loaded]': 'loaded()' },
})
export class ImageCard {
  readonly photo = input.required<Photo>();
  readonly favorite = input(false);
  readonly position = input(0);

  readonly open = output<Photo>();
  readonly toggleFavorite = output<Photo>();

  protected readonly loaded = signal(false);
  protected readonly orientation = computed(() => orientationOf(this.photo()));
  protected readonly src = computed(() => photoUrl(this.photo(), 600));
  protected readonly srcset = computed(
    () => `${photoUrl(this.photo(), 400)} 400w, ${photoUrl(this.photo(), 600)} 600w, ${photoUrl(this.photo(), 900)} 900w`,
  );
  protected readonly ratio = computed(() => `${this.photo().width} / ${this.photo().height}`);

  protected onFavorite(event: Event): void {
    event.stopPropagation(); // evita que el clic en el corazón abra el visor
    this.toggleFavorite.emit(this.photo());
  }
}
