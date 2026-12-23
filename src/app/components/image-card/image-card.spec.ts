import { TestBed } from '@angular/core/testing';
import { ImageCard } from './image-card';
import { orientationOf, photoUrl } from '../../models/photo';

const photo = { id: 67, author: 'Rula Sibai', width: 2848, height: 4288, source: '#' };

describe('ImageCard', () => {
  async function setup(favorite = false) {
    await TestBed.configureTestingModule({ imports: [ImageCard] }).compileComponents();
    const f = TestBed.createComponent(ImageCard);
    f.componentRef.setInput('photo', photo);
    f.componentRef.setInput('favorite', favorite);
    await f.whenStable();
    return f;
  }

  it('muestra el autor y usa la proporción real como aspect-ratio', async () => {
    const f = await setup();
    const el: HTMLElement = f.nativeElement;
    expect(el.querySelector('.author')!.textContent).toBe('Rula Sibai');
    expect(el.querySelector<HTMLElement>('.card')!.style.aspectRatio).toBe('2848 / 4288');
    expect(el.querySelector('img')!.getAttribute('loading')).toBe('lazy');
  });

  it('emite open al hacer clic en la imagen', async () => {
    const f = await setup();
    let opened = false;
    f.componentInstance.open.subscribe(() => (opened = true));
    f.nativeElement.querySelector('.open').click();
    expect(opened).toBe(true);
  });

  it('el botón de favorita emite su evento sin abrir el visor', async () => {
    const f = await setup(true);
    let opened = false; let toggled = false;
    f.componentInstance.open.subscribe(() => (opened = true));
    f.componentInstance.toggleFavorite.subscribe(() => (toggled = true));
    const fav: HTMLButtonElement = f.nativeElement.querySelector('.fav');
    expect(fav.getAttribute('aria-pressed')).toBe('true');
    fav.click();
    expect(toggled).toBe(true);
    expect(opened).toBe(false);
  });
});

describe('modelo Photo', () => {
  it('clasifica la orientación según la proporción', () => {
    expect(orientationOf(photo)).toBe('vertical');
    expect(orientationOf({ ...photo, width: 2048, height: 2048 })).toBe('cuadrada');
    expect(orientationOf({ ...photo, width: 1920, height: 1200 })).toBe('horizontal');
  });

  it('calcula el alto de la URL manteniendo la proporción', () => {
    expect(photoUrl({ ...photo, width: 1920, height: 1200 }, 600)).toBe('https://picsum.photos/id/67/600/375');
  });
});
