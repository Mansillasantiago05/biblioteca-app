import {Injectable, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { Libro } from './libro.model';

@Injectable({
    providedIn: 'root'
})
export class LibrosService {
    private apiUrl = 'http://localhost:3000/libros';
    private httpClient = inject(HttpClient);

    getLibros(): Observable<Libro[]> {
        return this.httpClient.get<Libro[]>(this.apiUrl);
    }

    getLibroPorId(id: number): Observable<Libro> {
        return this.httpClient.get<Libro>(`${this.apiUrl}/${id}`);
    }

    agregarLibro(libro: Libro): Observable<Libro> {
        return this.httpClient.post<Libro>(this.apiUrl, libro);
    }

    eliminarLibro(id: number): Observable<void> {
        return this.httpClient.delete<void>(`${this.apiUrl}/${id}`);
    }
}


