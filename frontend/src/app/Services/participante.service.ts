import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IParticipante } from '../Interface/iparticipante.interface';

@Injectable({
  providedIn: 'root'
})
export class ParticipanteService {
  private apiUrl = 'https://localhost:7254/api/Participante'; 

  constructor(private http: HttpClient) {}

  getParticipantes(): Observable<IParticipante[]> {
    return this.http.get<IParticipante[]>(this.apiUrl);
  }

  getParticipante(id: number): Observable<IParticipante> {
    return this.http.get<IParticipante>(`${this.apiUrl}/${id}`);
  }

  createParticipante(participante: IParticipante): Observable<IParticipante> {
    return this.http.post<IParticipante>(this.apiUrl, participante);
  }

  updateParticipante(id: number, participante: IParticipante): Observable<IParticipante> {
    return this.http.put<IParticipante>(`${this.apiUrl}/${id}`, participante);
  }

  deleteParticipante(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
