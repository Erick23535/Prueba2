using Microsoft.EntityFrameworkCore;
using Evaluacion2.Models; 

namespace Evaluacion2.Data
{
    public class ServerDbContext : DbContext
    {
        public ServerDbContext(DbContextOptions<ServerDbContext> options) : base(options)
        {
        }
        public DbSet<Evento> Eventos { get; set; }
        public DbSet<Participante> Participantes { get; set; }
        public DbSet<Inscripcion> Inscripciones { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Evento>().ToTable("Eventos");
            modelBuilder.Entity<Participante>().ToTable("Participantes");
            modelBuilder.Entity<Inscripcion>().ToTable("Inscripciones");

            modelBuilder.Entity<Inscripcion>()
                .HasIndex(i => new { i.EventoId, i.ParticipanteId })
                .IsUnique();

            modelBuilder.Entity<Inscripcion>()
                .HasOne(i => i.Evento)
                .WithMany(e => e.Inscripciones)
                .HasForeignKey(i => i.EventoId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Inscripcion>()
                .HasOne(i => i.Participante)
                .WithMany(p => p.Inscripciones)
                .HasForeignKey(i => i.ParticipanteId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
