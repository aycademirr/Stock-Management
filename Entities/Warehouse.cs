namespace StockManagementAPI.Entities;

public class Warehouse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Code { get; set; }

    public ICollection<ProductWarehouseStock> ProductStocks { get; set; } = new List<ProductWarehouseStock>();
    public ICollection<StockBatch> Batches { get; set; } = new List<StockBatch>();
    public ICollection<StockMovement> StockMovements { get; set; } = new List<StockMovement>();
}
