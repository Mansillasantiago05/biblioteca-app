import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Libro } from '../libro.model';

@Component({
  selector: 'app-formulario-libro',
  imports: [FormsModule],
  templateUrl: './formulario-libro.html',
  styleUrl: './formulario-libro.css'
})
export class FormularioLibroComponent {
  @Output() agregarLibro = new EventEmitter<Libro>();

  nuevoLibro: Libro = {
    id: 0,
    titulo: '',
    autor: '',
    anio: 0,
    genero: '',
    resumen: ''
  };

  onAgregar() {
    this.agregarLibro.emit(this.nuevoLibro);
    this.nuevoLibro = { id: 0, titulo: '', autor: '', anio: 0, genero: '', resumen: '' };
  }
}