namespace StockManagementAPI.Entities;

public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int CategoryId { get; set; }
    public Category Category { get; set; } = null!;
    public int StockQuantity { get; set; }
    public decimal Price { get; set; }
    public DateTime CreatedDate { get; set; }

    /// <summary>Harici veya uygulama köküne göre resim adresi (https://… veya /assets/…).</summary>
    public string? ImageUrl { get; set; }

    public string? Barcode { get; set; }
    public int? SupplierId { get; set; }
    public Supplier? Supplier { get; set; }

    public ICollection<StockMovement> StockMovements { get; set; } = new List<StockMovement>();
    public ICollection<ProductWarehouseStock> ProductWarehouseStocks { get; set; } = new List<ProductWarehouseStock>();
    public ICollection<StockBatch> StockBatches { get; set; } = new List<StockBatch>();
}
