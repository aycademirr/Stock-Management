using System.ComponentModel.DataAnnotations;

namespace StockManagementAPI.DTOs;

public record StockMovementBatchLineDto(
    int StockBatchId,
    string LotCode,
    int Quantity,
    DateTime? ExpiryDate);

public record StockMovementDto(
    int Id,
    int ProductId,
    int WarehouseId,
    string? WarehouseName,
    int? SupplierId,
    string? SupplierName,
    int Quantity,
    string MovementType,
    DateTime Date,
    IReadOnlyList<StockMovementBatchLineDto>? BatchLines);

public record StockMovementListItemDto(
    int Id,
    int ProductId,
    string ProductName,
    int WarehouseId,
    string WarehouseName,
    int Quantity,
    string MovementType,
    DateTime Date);

public class CreateStockMovementDto
{
    [Range(1, int.MaxValue)]
    public int ProductId { get; set; }

    [Range(1, int.MaxValue)]
    public int WarehouseId { get; set; } = 1;

    [Range(1, int.MaxValue)]
    public int Quantity { get; set; }

    [Required]
    [RegularExpression("^(IN|OUT)$", ErrorMessage = "MovementType must be IN or OUT.")]
    public string MovementType { get; set; } = string.Empty;

    public int? SupplierId { get; set; }

    [MaxLength(80)]
    public string? LotCode { get; set; }

    public DateTime? ExpiryDate { get; set; }

    [MaxLength(5)]
    public string? OutboundStrategy { get; set; }
}
