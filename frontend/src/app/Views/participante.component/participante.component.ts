import { Component, OnInit } from '@angular/core';
import { ParticipanteService } from '../../Services/participante.service';
import { IParticipante } from '../../Interface/iparticipante.interface';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-participante',
  templateUrl: './participante.component.html',
  standalone: true, 
  imports: [CommonModule, FormsModule], 
  styleUrls: ['./participante.component.css']
})
export class ParticipanteComponent implements OnInit {
  participantes: IParticipante[] = [];

  nuevoParticipante: IParticipante = {
    participanteId: 0,
    nombre: '',
    apellido: '',
    email: '',
    telefono: ''
  };

  constructor(private participanteService: ParticipanteService) {}

  ngOnInit(): void {
    this.cargarParticipantes();
  }

  cargarParticipantes(): void {
    this.participanteService.getParticipantes().subscribe(data => {
      this.participantes = data;
    });
  }

  agregarParticipante(): void {
    this.participanteService.createParticipante(this.nuevoParticipante).subscribe(() => {
      this.cargarParticipantes();

      this.nuevoParticipante = {
        participanteId: 0,
        nombre: '',
        apellido: '',
        email: '',
        telefono: ''
      };
    });
  }

  eliminarParticipante(id: number): void {
    if (confirm('¿Desea eliminar este participante?')) {
      this.participanteService.deleteParticipante(id).subscribe(() => {
        this.cargarParticipantes();
      });
    }
  }
}


