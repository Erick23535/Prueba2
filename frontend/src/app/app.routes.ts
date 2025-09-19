
import { Routes } from '@angular/router';
import { EventoComponent } from './Views/evento.component/evento.component';
import { ParticipanteComponent } from './Views/participante.component/participante.component';
import { InscripcionComponent } from './Views/inscripcion.component/inscripcion.component';

export const routes: Routes = [
  { path: 'eventos', component: EventoComponent },
  { path: 'participantes', component: ParticipanteComponent },
  { path: 'inscripciones', component: InscripcionComponent },
  { path: '', redirectTo: '/eventos', pathMatch: 'full' }
];
