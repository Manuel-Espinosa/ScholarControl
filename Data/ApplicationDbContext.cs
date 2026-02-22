using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using ScholarControlSystem.Models;

namespace ScholarControlSystem.Data;

public partial class ApplicationDbContext : IdentityDbContext<IdentityUser>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<course> courses { get; set; }

    public virtual DbSet<grade> grades { get; set; }

    public virtual DbSet<professor> professors { get; set; }

    public virtual DbSet<student> students { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<course>(entity =>
        {
            entity.HasOne(d => d.professor).WithMany(p => p.courses).HasForeignKey(d => d.professor_id);
        });

        modelBuilder.Entity<grade>(entity =>
        {
            entity.Property(e => e.date_assigned).HasDefaultValueSql("CURRENT_TIMESTAMP");
            entity.Property(e => e.grade1).HasColumnName("grade");

            entity.HasOne(d => d.course).WithMany(p => p.grades).HasForeignKey(d => d.course_id);

            entity.HasOne(d => d.student).WithMany(p => p.grades).HasForeignKey(d => d.student_id);
        });

        modelBuilder.Entity<professor>(entity =>
        {
            entity.HasIndex(e => e.email, "IX_professors_email").IsUnique();
        });

        modelBuilder.Entity<student>(entity =>
        {
            entity.HasIndex(e => e.email, "IX_students_email").IsUnique();
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
