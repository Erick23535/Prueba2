import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IInscripcion } from '../Interface/iinscripcion.interface';

@Injectable({
  providedIn: 'root'
})
export class InscripcionService {
  private apiUrl = 'https://localhost:7254/api/Inscripcion'; 

  constructor(private http: HttpClient) {}

  getInscripciones(): Observable<IInscripcion[]> {
    return this.http.get<IInscripcion[]>(this.apiUrl);
  }

  getInscripcion(id: number): Observable<IInscripcion> {
    return this.http.get<IInscripcion>(`${this.apiUrl}/${id}`);
  }

  createInscripcion(inscripcion: IInscripcion): Observable<IInscripcion> {
    return this.http.post<IInscripcion>(this.apiUrl, inscripcion);
  }

  updateInscripcion(id: number, inscripcion: IInscripcion): Observable<IInscripcion> {
    return this.http.put<IInscripcion>(`${this.apiUrl}/${id}`, inscripcion);
  }

  deleteInscripcion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
