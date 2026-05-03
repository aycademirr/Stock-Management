using System.ComponentModel.DataAnnotations;

namespace StockManagementAPI.DTOs;

public record ProductDto(
    int Id,
    string Name,
    int CategoryId,
    string CategoryName,
    int StockQuantity,
    decimal Price,
    DateTime CreatedDate,
    string? ImageUrl,
    string? Barcode,
    int? SupplierId,
    string? SupplierName);

public class CreateProductDto
{
    [Required]
    [MaxLength(300)]
    public string Name { get; set; } = string.Empty;

    [Range(1, int.MaxValue)]
    public int CategoryId { get; set; }

    [Range(0, int.MaxValue)]
    public int StockQuantity { get; set; }

    [Range(1, int.MaxValue)]
    public int InitialWarehouseId { get; set; } = 1;

    [Range(typeof(decimal), "0", "79228162514264337593543950335")]
    public decimal Price { get; set; }

    [MaxLength(2048)]
    public string? ImageUrl { get; set; }

    [MaxLength(64)]
    public string? Barcode { get; set; }

    public int? SupplierId { get; set; }
}

public class UpdateProductDto
{
    [Required]
    [MaxLength(300)]
    public string Name { get; set; } = string.Empty;

    [Range(1, int.MaxValue)]
    public int CategoryId { get; set; }

    [Range(typeof(decimal), "0", "79228162514264337593543950335")]
    public decimal Price { get; set; }

    [MaxLength(2048)]
    public string? ImageUrl { get; set; }

    [MaxLength(64)]
    public string? Barcode { get; set; }

    public int? SupplierId { get; set; }
}

/// <summary>Yüklenen ürün görselinin istemcide kullanılacak göreli yolu (örn. /uploads/product-images/…).</summary>
public record ProductImageUploadResponse(string RelativeUrl);
