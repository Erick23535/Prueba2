import { Component, OnInit } from '@angular/core';
import { EventoService } from '../../Services/evento.service';
import { IEvento } from '../../Interface/ievento.interface';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-evento',
  templateUrl: './evento.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  styleUrls: ['./evento.component.css']
})
export class EventoComponent implements OnInit {
  eventos: IEvento[] = [];

  nuevoEvento: IEvento = {
    eventoId: 0,
    nombre: '',
    fecha: new Date(),
    ubicacion: '',
    descripcion: ''
  };

  constructor(private eventoService: EventoService) {}

  ngOnInit(): void {
    this.cargarEventos();
  }

  cargarEventos(): void {
    this.eventoService.getEventos().subscribe(data => {
      this.eventos = data;
    });
  }

  agregar(): void {
    this.eventoService.createEvento(this.nuevoEvento).subscribe(
      (eventoCreado) => {
        this.eventos.push(eventoCreado);

        this.nuevoEvento = {
          eventoId: 0,
          nombre: '',
          fecha: new Date(),
          ubicacion: '',
          descripcion: ''
        };
      },
      (error) => {
        console.error('Error al crear el evento:', error);
      }
    );
  }

  eliminarEvento(id: number): void {
    if (confirm('¿Desea eliminar este evento?')) {
      this.eventoService.deleteEvento(id).subscribe(() => {
        this.cargarEventos();
      }, error => {
        console.error('Error al eliminar el evento:', error);
      });
    }
  }
}





