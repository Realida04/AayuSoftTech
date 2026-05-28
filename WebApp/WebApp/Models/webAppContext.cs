using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace WebApp.Models;

public partial class webAppContext : DbContext
{
    public webAppContext()
    {
    }

    public webAppContext(DbContextOptions<webAppContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Image> Images { get; set; }

    public virtual DbSet<Page> Pages { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Data Source=SQL1004.site4now.net;Initial Catalog=db_ac9bd8_nicax5955;User ID=db_ac9bd8_nicax5955_admin;Password=nicax5955;Encrypt=True;TrustServerCertificate=True");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Image>(entity =>
        {
            entity.HasKey(e => e.ImagesId);

            entity.Property(e => e.ImagesId)
                .ValueGeneratedOnAdd();

            entity.HasOne(e => e.Page)
                .WithMany(p => p.Images)
                .HasForeignKey(e => e.PageId)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("Images_Pages_FK");
        });

        modelBuilder.Entity<Page>(entity =>
        {
            entity.HasKey(e => e.PageId).HasName("Pages_PK");

            entity.Property(e => e.PageId).ValueGeneratedOnAdd(); 
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
