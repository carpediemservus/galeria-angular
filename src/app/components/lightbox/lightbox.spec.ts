import { TestBed } from '@angular/core/testing';
import { Lightbox } from './lightbox';
import { Photo } from '../../models/photo';

const photos: Photo[] = [1, 2, 3].map(id => ({ id, author: 'Autor ' + id, width: 1600, height: 1000, source: '#' }));

describe('Lightbox', () => {
  async function setup(index = 0) {
    await TestBed.configureTestingModule({ imports: [Lightbox] }).compileComponents();
    const fixture = TestBed.createComponent(Lightbox);
    fixture.componentRef.setInput('photos', photos);
    fixture.componentRef.setInput('index', index);
    await fixture.whenStable();
    return fixture;
  }
  const key = (k: string) => document.dispatchEvent(new KeyboardEvent('keydown', { key: k }));

  it('avanza y retrocede con las flechas del teclado', async () => {
    const f = await setup(0);
    key('ArrowRight');
    await f.whenStable();
    expect(f.nativeElement.querySelector('.count').textContent).toContain('2 / 3');
    key('ArrowLeft');
    await f.whenStable();
    expect(f.nativeElement.querySelector('.count').textContent).toContain('1 / 3');
  });

  it('da la vuelta al llegar al final o al principio', async () => {
    const f = await setup(2);
    f.componentInstance.next();
    expect(f.componentInstance.index()).toBe(0);
    f.componentInstance.prev();
    expect(f.componentInstance.index()).toBe(2);
  });

  it('pide una imagen de 1600 px de ancho con la proporción original', async () => {
    const f = await setup(0);
    expect(f.nativeElement.querySelector('img.photo').getAttribute('src')).toBe('https://picsum.photos/id/1/1600/1000');
  });

  it('emite closed con Escape y toggleFavorite con F', async () => {
    const f = await setup(1);
    let closed = false; let fav: Photo | undefined;
    f.componentInstance.closed.subscribe(() => (closed = true));
    f.componentInstance.toggleFavorite.subscribe(p => (fav = p));
    key('f'); key('Escape');
    expect(fav?.id).toBe(2);
    expect(closed).toBe(true);
  });
});
