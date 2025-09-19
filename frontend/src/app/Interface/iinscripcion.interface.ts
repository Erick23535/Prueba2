export interface IInscripcion {
  inscripcionId: number;
  eventoId: number;
  participanteId: number;
  fechaInscripcion: string | Date;
  estado: string;
}
