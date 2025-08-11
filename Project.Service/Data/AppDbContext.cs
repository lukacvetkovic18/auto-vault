using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Project.Service.Models;

namespace Project.Service.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<VehicleMake> VehicleMakes { get; set; }
        public DbSet<VehicleModel> VehicleModels { get; set; }
        
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // ===== USER =====
            modelBuilder.Entity<User>()
                .Property(u => u.FullName)
                .HasMaxLength(50)
                .IsRequired();

            modelBuilder.Entity<User>()
                .Property(u => u.Email)
                .HasMaxLength(50)
                .IsRequired();

            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();

            // ===== VEHICLE MAKE =====
            modelBuilder.Entity<VehicleMake>()
                .Property(ma => ma.Name)
                .HasMaxLength(20)
                .IsRequired();

            modelBuilder.Entity<VehicleMake>()
                .Property(ma => ma.Abrv)
                .HasMaxLength(3)
                .IsRequired();

            modelBuilder.Entity<VehicleMake>()
                .Property(ma => ma.Country)
                .HasMaxLength(20)
                .IsRequired();

            modelBuilder.Entity<VehicleMake>()
                .HasIndex(ma => ma.Name)
                .IsUnique();

            modelBuilder.Entity<VehicleMake>()
                .HasIndex(ma => ma.Abrv)
                .IsUnique();

            // ===== VEHICLE MODEL =====
            modelBuilder.Entity<VehicleModel>()
                .Property(mo => mo.Name)
                .HasMaxLength(20)
                .IsRequired();

            modelBuilder.Entity<VehicleModel>()
                .Property(mo => mo.Abrv)
                .HasMaxLength(5)
                .IsRequired();

            modelBuilder.Entity<VehicleModel>()
                .Property(mo => mo.ProductionStartYear)
                .IsRequired();

            modelBuilder.Entity<VehicleModel>()
                .HasIndex(mo => mo.Name)
                .IsUnique();

            modelBuilder.Entity<VehicleModel>()
                .HasIndex(mo => mo.Abrv)
                .IsUnique();

            // RELATIONSHIP: VehicleMake - VehicleModel (1-M)
            modelBuilder.Entity<VehicleMake>()
                .HasMany(ma => ma.Models)
                .WithOne(mo => mo.Make)
                .HasForeignKey(mo => mo.MakeId)
                .IsRequired();
        }

    }
}