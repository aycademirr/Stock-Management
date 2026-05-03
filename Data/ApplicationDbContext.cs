using Microsoft.EntityFrameworkCore;
using StockManagementAPI.Entities;

namespace StockManagementAPI.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Supplier> Suppliers => Set<Supplier>();
    public DbSet<Warehouse> Warehouses => Set<Warehouse>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<ProductWarehouseStock> ProductWarehouseStocks => Set<ProductWarehouseStock>();
    public DbSet<StockBatch> StockBatches => Set<StockBatch>();
    public DbSet<StockMovement> StockMovements => Set<StockMovement>();
    public DbSet<StockMovementBatchAllocation> StockMovementBatchAllocations => Set<StockMovementBatchAllocation>();
    public DbSet<StoredReport> StoredReports => Set<StoredReport>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Category>(e =>
        {
            e.ToTable("Category");
            e.Property(c => c.Name).HasMaxLength(200).IsRequired();
            e.HasIndex(c => c.Name).IsUnique();
        });

        modelBuilder.Entity<Supplier>(e =>
        {
            e.ToTable("Supplier");
            e.Property(s => s.Name).HasMaxLength(200).IsRequired();
            e.Property(s => s.Phone).HasMaxLength(50);
            e.Property(s => s.Email).HasMaxLength(200);
        });

        modelBuilder.Entity<Warehouse>(e =>
        {
            e.ToTable("Warehouse");
            e.Property(w => w.Name).HasMaxLength(200).IsRequired();
            e.Property(w => w.Code).HasMaxLength(50);
        });

        modelBuilder.Entity<Product>(e =>
        {
            e.ToTable("Product");
            e.Property(p => p.Name).HasMaxLength(300).IsRequired();
            e.Property(p => p.ImageUrl).HasMaxLength(2048);
            e.Property(p => p.Barcode).HasMaxLength(64);
            e.Property(p => p.Price).HasPrecision(18, 2);
            e.HasIndex(p => p.Barcode).IsUnique().HasFilter("[Barcode] IS NOT NULL AND [Barcode] <> ''");
            e.HasOne(p => p.Category)
                .WithMany(c => c.Products)
                .HasForeignKey(p => p.CategoryId)
                .OnDelete(DeleteBehavior.Restrict);
            e.HasOne(p => p.Supplier)
                .WithMany(s => s.Products)
                .HasForeignKey(p => p.SupplierId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<ProductWarehouseStock>(e =>
        {
            e.ToTable("ProductWarehouseStock");
            e.HasKey(p => new { p.ProductId, p.WarehouseId });
            e.HasOne(p => p.Product)
                .WithMany(x => x.ProductWarehouseStocks)
                .HasForeignKey(p => p.ProductId)
                .OnDelete(DeleteBehavior.Cascade);
            e.HasOne(p => p.Warehouse)
                .WithMany(w => w.ProductStocks)
                .HasForeignKey(p => p.WarehouseId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<StockBatch>(e =>
        {
            e.ToTable("StockBatch");
            e.Property(b => b.LotCode).HasMaxLength(80).IsRequired();
            e.HasIndex(b => new { b.ProductId, b.WarehouseId });
            e.HasOne(b => b.Product)
                .WithMany(p => p.StockBatches)
                .HasForeignKey(b => b.ProductId)
                .OnDelete(DeleteBehavior.Cascade);
            e.HasOne(b => b.Warehouse)
                .WithMany(w => w.Batches)
                .HasForeignKey(b => b.WarehouseId)
                .OnDelete(DeleteBehavior.Restrict);
            e.HasOne(b => b.Supplier)
                .WithMany()
                .HasForeignKey(b => b.SupplierId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<StockMovement>(e =>
        {
            e.ToTable("StockMovement");
            e.Property(m => m.MovementType).HasMaxLength(3).IsRequired();
            e.HasOne(m => m.Product)
                .WithMany(p => p.StockMovements)
                .HasForeignKey(m => m.ProductId)
                .OnDelete(DeleteBehavior.Restrict);
            e.HasOne(m => m.Warehouse)
                .WithMany(w => w.StockMovements)
                .HasForeignKey(m => m.WarehouseId)
                .OnDelete(DeleteBehavior.Restrict);
            e.HasOne(m => m.Supplier)
                .WithMany()
                .HasForeignKey(m => m.SupplierId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<StockMovementBatchAllocation>(e =>
        {
            e.ToTable("StockMovementBatchAllocation");
            e.HasOne(a => a.StockMovement)
                .WithMany(m => m.BatchAllocations)
                .HasForeignKey(a => a.StockMovementId)
                .OnDelete(DeleteBehavior.Cascade);
            e.HasOne(a => a.StockBatch)
                .WithMany(b => b.Allocations)
                .HasForeignKey(a => a.StockBatchId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<StoredReport>(e =>
        {
            e.ToTable("StoredReport");
            e.Property(r => r.Title).HasMaxLength(250).IsRequired();
            e.Property(r => r.ContentType).HasMaxLength(120).IsRequired();
            e.Property(r => r.Content).IsRequired();
        });
    }
}
