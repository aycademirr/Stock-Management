namespace StockManagementAPI.Entities;

/// <summary>Çıkış hareketinin hangi partilerden düşüldüğü (FEFO/FIFO izi).</summary>
public class StockMovementBatchAllocation
{
    public int Id { get; set; }
    public int StockMovementId { get; set; }
    public StockMovement StockMovement { get; set; } = null!;

    public int StockBatchId { get; set; }
    public StockBatch StockBatch { get; set; } = null!;

    public int Quantity { get; set; }
}
