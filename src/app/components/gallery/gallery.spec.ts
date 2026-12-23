import { TestBed } from '@angular/core/testing';
import { Gallery } from './gallery';

describe('Gallery', () => {
  let el: HTMLElement;
  let fixture: ReturnType<typeof TestBed.createComponent<Gallery>>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [Gallery] }).compileComponents();
    fixture = TestBed.createComponent(Gallery);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  const cards = () => el.querySelectorAll('app-image-card').length;
  const chip = (text: string) =>
    [...el.querySelectorAll<HTMLButtonElement>('.chip')].find(b => b.textContent!.includes(text))!;

  it('genera una tarjeta por cada elemento del array', () => {
    expect(cards()).toBe(30);
    expect(el.querySelector('.status')!.textContent).toContain('30 de 30');
  });

  it('filtra por orientación y muestra los contadores correctos', async () => {
    expect(chip('Verticales').textContent).toContain('5');
    chip('Verticales').click();
    await fixture.whenStable();
    expect(cards()).toBe(5);
    chip('Cuadradas').click();
    await fixture.whenStable();
    expect(cards()).toBe(1);
  });

  it('busca por autor sin distinguir mayúsculas', async () => {
    const input = el.querySelector<HTMLInputElement>('input[type=search]')!;
    input.value = 'shustov';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(cards()).toBe(2);
  });

  it('muestra el estado vacío cuando no hay resultados', async () => {
    const input = el.querySelector<HTMLInputElement>('input[type=search]')!;
    input.value = 'nadie';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(cards()).toBe(0);
    expect(el.querySelector('.empty')).not.toBeNull();
  });

  it('guarda las favoritas en localStorage y las filtra', async () => {
    el.querySelector<HTMLButtonElement>('app-image-card .fav')!.click();
    await fixture.whenStable();
    expect(JSON.parse(localStorage.getItem('galeria-favoritas')!)).toEqual([60]);
    chip('Favoritas').click();
    await fixture.whenStable();
    expect(cards()).toBe(1);
  });

  it('abre el visor al hacer clic y lo cierra con Escape', async () => {
    el.querySelectorAll<HTMLButtonElement>('app-image-card .open')[2].click();
    await fixture.whenStable();
    expect(el.querySelector('app-lightbox')).not.toBeNull();
    expect(el.querySelector('.count')!.textContent).toContain('3 / 30');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(el.querySelector('app-lightbox')).toBeNull();
  });

  it('cierra el visor si se quita la última favorita estando en ese filtro', async () => {
    el.querySelector<HTMLButtonElement>('app-image-card .fav')!.click();
    await fixture.whenStable();
    chip('Favoritas').click();
    await fixture.whenStable();
    el.querySelector<HTMLButtonElement>('app-image-card .open')!.click();
    await fixture.whenStable();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'f' }));
    await fixture.whenStable();
    expect(el.querySelector('app-lightbox')).toBeNull();
    expect(el.querySelector('.empty')).not.toBeNull();
  });
});
