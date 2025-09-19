import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; 
import { EventoComponent } from './Views/evento.component/evento.component';
import { ParticipanteComponent } from './Views/participante.component/participante.component';
import { InscripcionComponent } from './Views/inscripcion.component/inscripcion.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule, 
    EventoComponent,
    ParticipanteComponent,
    InscripcionComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  mostrarEventos = false;
  mostrarParticipantes = false;
  mostrarInscripciones = false;

  toggleEventos() {
    this.mostrarEventos = true;
    this.mostrarParticipantes = false;
    this.mostrarInscripciones = false;
  }

  toggleParticipantes() {
    this.mostrarEventos = false;
    this.mostrarParticipantes = true;
    this.mostrarInscripciones = false;
  }

  toggleInscripciones() {
    this.mostrarEventos = false;
    this.mostrarParticipantes = false;
    this.mostrarInscripciones = true;
  }
}




