namespace StockManagementAPI.Entities;

/// <summary>Parti / lot: ürün + depo bazında SKT ve miktar.</summary>
public class StockBatch
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public Product Product { get; set; } = null!;

    public int WarehouseId { get; set; }
    public Warehouse Warehouse { get; set; } = null!;

    public string LotCode { get; set; } = string.Empty;
    public DateTime? ExpiryDate { get; set; }
    public int Quantity { get; set; }
    public DateTime CreatedUtc { get; set; }

    public int? SupplierId { get; set; }
    public Supplier? Supplier { get; set; }

    public ICollection<StockMovementBatchAllocation> Allocations { get; set; } =
        new List<StockMovementBatchAllocation>();
}
