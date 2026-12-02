import { Component, signal } from '@angular/core';

interface Tutoria {
  id: number;
  materia: string;
  estado: 'Pendiente' | 'Confirmada';
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected tutorias = signal<Tutoria[]>([
    { id: 1, materia: 'Bases de Datos', estado: 'Confirmada' },
    { id: 2, materia: 'Ingeniería de Software', estado: 'Pendiente' },
    { id: 3, materia: 'Aplicaciones Web', estado: 'Confirmada' }
  ]);
  protected error = signal('');

  agregar(event: SubmitEvent, materia: string): void {
    event.preventDefault();
    const nombre = materia.trim();
    if (!nombre) {
      this.error.set('Escribe el nombre de la materia antes de agregarla.');
      return;
    }

    this.error.set('');
    this.tutorias.update((lista) => [
      ...lista,
      { id: Date.now(), materia: nombre, estado: 'Pendiente' }
    ]);
  }

  cambiarEstado(id: number): void {
    this.tutorias.update((lista) =>
      lista.map((tutoria) =>
        tutoria.id === id
          ? {
              ...tutoria,
              estado: tutoria.estado === 'Pendiente' ? 'Confirmada' : 'Pendiente'
            }
          : tutoria
      )
    );
  }
}
