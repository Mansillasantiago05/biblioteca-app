import { Component, Input } from '@angular/core';
import { Libro } from '../libro.model';

@Component({
  selector: 'app-detalle-libro',
  imports: [],
  templateUrl: './detalle-libro.html',
  styleUrl: './detalle-libro.css'
})
export class DetalleLibroComponent {
  @Input() libro: Libro | null = null;
}