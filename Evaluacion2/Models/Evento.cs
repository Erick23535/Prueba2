using System.ComponentModel.DataAnnotations;

namespace Evaluacion2.Models
{
    public class Evento
    {
        [Key]
        public int EventoId { get; set; }

        [Required]
        [MaxLength(150)]
        public string Nombre { get; set; }

        [Required]
        public DateTime Fecha { get; set; }

        [MaxLength(250)]
        public string Ubicacion { get; set; }

        [MaxLength(1000)]
        public string Descripcion { get; set; }

        public ICollection<Inscripcion> Inscripciones { get; set; } = new List<Inscripcion>();
    }
}
