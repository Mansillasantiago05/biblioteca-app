import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Libro } from '../libro.model';

@Component({
  selector: 'app-lista-libros',
  imports: [],
  templateUrl: './lista-libros.html',
  styleUrl: './lista-libros.css'
})
export class ListaLibrosComponent {
  @Input() libros: Libro[] | null = []; // Ahora puede ser null porque async al principio no tiene nada
  @Output() seleccionarLibro = new EventEmitter<Libro>();
  @Output() eliminarLibro = new EventEmitter<number>();

  onSeleccionar(libro: Libro) {
    this.seleccionarLibro.emit(libro);
  }

  onEliminar(id: number, event: Event) {
    event.stopPropagation();
    this.eliminarLibro.emit(id);
  }
}