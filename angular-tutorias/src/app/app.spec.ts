import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the workshop title', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Sistema de Gestión de Tutorías');
  });

  it('should add a tutoring subject and update the total', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const input = compiled.querySelector<HTMLInputElement>('#materia')!;
    input.value = 'Programación';
    const form = compiled.querySelector('form')!;

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(compiled.querySelector('.resumen strong')?.textContent).toBe('4');
    expect(compiled.textContent).toContain('Programación');
  });

  it('should change a tutoring status', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const firstButton = compiled.querySelector<HTMLButtonElement>('.tarjeta button')!;

    firstButton.click();
    fixture.detectChanges();

    expect(compiled.querySelector('.tarjeta p')?.textContent).toContain('Pendiente');
  });
});
