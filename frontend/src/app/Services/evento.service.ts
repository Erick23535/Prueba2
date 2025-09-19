import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IEvento } from '../Interface/ievento.interface';

@Injectable({
  providedIn: 'root'
})
export class EventoService {
  private apiUrl = 'https://localhost:7254/api/Evento'; 

  constructor(private http: HttpClient) {}

  getEventos(): Observable<IEvento[]> {
    return this.http.get<IEvento[]>(this.apiUrl);
  }

  getEvento(id: number): Observable<IEvento> {
    return this.http.get<IEvento>(`${this.apiUrl}/${id}`);
  }

  createEvento(evento: IEvento): Observable<IEvento> {
    return this.http.post<IEvento>(this.apiUrl, evento);
  }

  updateEvento(id: number, evento: IEvento): Observable<IEvento> {
    return this.http.put<IEvento>(`${this.apiUrl}/${id}`, evento);
  }

  deleteEvento(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
