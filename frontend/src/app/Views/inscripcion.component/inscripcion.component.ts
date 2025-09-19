import { Component, OnInit } from '@angular/core';
import { InscripcionService } from '../../Services/inscripcion.service';
import { EventoService } from '../../Services/evento.service';
import { ParticipanteService } from '../../Services/participante.service';
import { IInscripcion } from '../../Interface/iinscripcion.interface';
import { IEvento } from '../../Interface/ievento.interface';
import { IParticipante } from '../../Interface/iparticipante.interface';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inscripcion',
  templateUrl: './inscripcion.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  styleUrls: ['./inscripcion.component.css']
})
export class InscripcionComponent implements OnInit {
  inscripciones: IInscripcion[] = [];
  eventos: IEvento[] = [];
  participantes: IParticipante[] = [];

  nuevaInscripcion: Partial<IInscripcion> = {
    eventoId: 0,
    participanteId: 0,
    fechaInscripcion: new Date(),
    estado: 'Pendiente'
  };

  constructor(
    private inscripcionService: InscripcionService,
    private eventoService: EventoService,
    private participanteService: ParticipanteService
  ) {}

  ngOnInit(): void {
    this.cargarInscripciones();
    this.cargarEventos();
    this.cargarParticipantes();
  }

  cargarInscripciones(): void {
    this.inscripcionService.getInscripciones().subscribe(data => {
      this.inscripciones = data;
    });
  }

  cargarEventos(): void {
    this.eventoService.getEventos().subscribe(data => {
      this.eventos = data;
    });
  }

  cargarParticipantes(): void {
    this.participanteService.getParticipantes().subscribe(data => {
      this.participantes = data;
    });
  }

  agregarInscripcion(): void {
    const eventoId = Number(this.nuevaInscripcion.eventoId);
    const participanteId = Number(this.nuevaInscripcion.participanteId);

    if (eventoId === 0 || participanteId === 0) {
      alert('Seleccione un evento y un participante válido.');
      return;
    }

    const inscripcionParaGuardar: IInscripcion = {
      inscripcionId: 0,
      eventoId: eventoId,
      participanteId: participanteId,
      fechaInscripcion: new Date(this.nuevaInscripcion.fechaInscripcion!).toISOString() as any,
      estado: this.nuevaInscripcion.estado || 'Pendiente'
    };

    this.inscripcionService.createInscripcion(inscripcionParaGuardar)
      .subscribe({
        next: (inscripcionCreada) => {
          this.inscripciones.push(inscripcionCreada);
          this.resetForm();
        },
        error: (err) => {
          console.error('Error al crear inscripción:', err);
          alert('Error al crear inscripción: ' + (err.error || err.message));
        }
      });
  }

  eliminarInscripcion(id: number): void {
    if (confirm('¿Desea eliminar esta inscripción?')) {
      this.inscripcionService.deleteInscripcion(id).subscribe(() => {
        this.cargarInscripciones();
      });
    }
  }

  obtenerNombreEvento(eventoId: number): string {
    const evento = this.eventos.find(e => e.eventoId === eventoId);
    return evento ? evento.nombre : 'Evento desconocido';
  }

  obtenerNombreParticipante(participanteId: number): string {
    const participante = this.participantes.find(p => p.participanteId === participanteId);
    return participante ? `${participante.nombre} ${participante.apellido}` : 'Participante desconocido';
  }

  resetForm(): void {
    this.nuevaInscripcion = {
      eventoId: 0,
      participanteId: 0,
      fechaInscripcion: new Date(),
      estado: 'Pendiente'
    };
  }
}



