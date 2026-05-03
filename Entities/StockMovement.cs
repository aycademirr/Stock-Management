using System.ComponentModel.DataAnnotations.Schema;

namespace StockManagementAPI.Entities;

public class StockMovement
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public Product Product { get; set; } = null!;
    public int WarehouseId { get; set; }
    public Warehouse Warehouse { get; set; } = null!;
    public int? SupplierId { get; set; }
    public Supplier? Supplier { get; set; }
    public int Quantity { get; set; }
    public string MovementType { get; set; } = string.Empty;

    [Column("Date")]
    public DateTime Date { get; set; }

    public ICollection<StockMovementBatchAllocation> BatchAllocations { get; set; } =
        new List<StockMovementBatchAllocation>();
}
