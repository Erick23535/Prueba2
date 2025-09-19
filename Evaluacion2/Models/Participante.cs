using System.ComponentModel.DataAnnotations;

namespace Evaluacion2.Models
{
    public class Participante
    {
        [Key]
        public int ParticipanteId { get; set; }

        [Required]
        [MaxLength(80)]
        public string Nombre { get; set; }

        [Required]
        [MaxLength(80)]
        public string Apellido { get; set; }

        [Required]
        [EmailAddress]
        [MaxLength(150)]
        public string Email { get; set; }

        [Phone]
        [MaxLength(30)]
        public string Telefono { get; set; }

        public ICollection<Inscripcion> Inscripciones { get; set; } = new List<Inscripcion>();
    }
}
