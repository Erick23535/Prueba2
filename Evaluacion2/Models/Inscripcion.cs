using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Evaluacion2.Models
{
    public class Inscripcion
    {
        [Key]
        public int InscripcionId { get; set; }

        [Required]
        public int EventoId { get; set; }

        [Required]
        public int ParticipanteId { get; set; }

        [Required]
        public DateTime FechaInscripcion { get; set; } = DateTime.UtcNow;

        [MaxLength(50)]
        public string Estado { get; set; } = "Pendiente";

        [ForeignKey(nameof(EventoId))]
        public Evento? Evento { get; set; }  

        [ForeignKey(nameof(ParticipanteId))]
        public Participante? Participante { get; set; } 
    }
}

