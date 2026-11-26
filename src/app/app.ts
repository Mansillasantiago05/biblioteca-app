import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para que ande | async
import { Observable } from 'rxjs';
import { ListaLibrosComponent } from './lista-libros/lista-libros';
import { DetalleLibroComponent } from './detalle-libro/detalle-libro';
import { FormularioLibroComponent } from './formulario-libro/formulario-libro';
import { LibrosService } from './libros.service';
import { Libro } from './libro.model';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule, // <- para el | async
    ListaLibrosComponent,
    DetalleLibroComponent,
    FormularioLibroComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  libros$!: Observable<Libro[]>; // $ = es un Observable, no es la lista todavía
  libro$!: Observable<Libro> | null; // $ = es un Observable de un libro

  private librosService = inject(LibrosService);

  ngOnInit() {
    this.libros$ = this.librosService.getLibros(); // No hago subscribe, solo guardo el Observable
  }

  onSeleccionarLibro(libro: Libro) {
    this.libro$ = this.librosService.getLibroPorId(libro.id); // Tampoco subscribe, guardo el Observable
  }

  onAgregarLibro(nuevoLibro: Libro) {
    this.librosService.agregarLibro(nuevoLibro).subscribe(() => {
      this.libros$ = this.librosService.getLibros(); // Vuelvo a pedir la lista
    });
  }

  onEliminarLibro(id: number) {
    this.librosService.eliminarLibro(id).subscribe(() => {
      this.libro$ = null;
      this.libros$ = this.librosService.getLibros();
    });
  }
}