using Microsoft.EntityFrameworkCore;
using StockManagementAPI.Data;
using StockManagementAPI.DTOs;
using StockManagementAPI.Entities;
using StockManagementAPI.Exceptions;
using StockManagementAPI.Repositories;

namespace StockManagementAPI.Services;

public class ProductService : IProductService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly ApplicationDbContext _db;

    public ProductService(IUnitOfWork unitOfWork, ApplicationDbContext db)
    {
        _unitOfWork = unitOfWork;
        _db = db;
    }

    public async Task<IReadOnlyList<ProductDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var list = await _unitOfWork.Products.GetAllWithCategoryAsync(cancellationToken);
        return list.Select(Map).ToList();
    }

    public async Task<IReadOnlyList<ProductDto>> GetLowStockAsync(int threshold, CancellationToken cancellationToken = default)
    {
        var list = await _unitOfWork.Products.GetLowStockAsync(threshold, cancellationToken);
        return list.Select(Map).ToList();
    }

    public async Task<ProductDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var p = await _unitOfWork.Products.GetByIdAsync(id, cancellationToken);
        return p is null ? null : Map(p);
    }

    public async Task<ProductDto?> GetByBarcodeAsync(string barcode, CancellationToken cancellationToken = default)
    {
        var p = await _unitOfWork.Products.GetByBarcodeAsync(barcode, cancellationToken);
        return p is null ? null : Map(p);
    }

    public async Task<ProductDto> CreateAsync(CreateProductDto dto, CancellationToken cancellationToken = default)
    {
        var category = await _unitOfWork.Categories.GetByIdAsync(dto.CategoryId, cancellationToken);
        if (category is null)
            throw new BusinessRuleException("Geçersiz kategori.");

        var wh = await _unitOfWork.Warehouses.GetByIdAsync(dto.InitialWarehouseId, cancellationToken);
        if (wh is null)
            throw new BusinessRuleException("Geçersiz depo.");

        if (dto.SupplierId is int sid)
        {
            var sup = await _unitOfWork.Suppliers.GetByIdAsync(sid, cancellationToken);
            if (sup is null)
                throw new BusinessRuleException("Geçersiz tedarikçi.");
        }

        var barcode = NormalizeBarcode(dto.Barcode);
        if (barcode is not null)
            await EnsureBarcodeUniqueAsync(barcode, null, cancellationToken);

        var entity = new Product
        {
            Name = dto.Name.Trim(),
            CategoryId = dto.CategoryId,
            StockQuantity = dto.StockQuantity,
            Price = dto.Price,
            CreatedDate = DateTime.UtcNow,
            ImageUrl = NormalizeImageUrl(dto.ImageUrl),
            Barcode = barcode,
            SupplierId = dto.SupplierId,
        };

        await _unitOfWork.Products.AddAsync(entity, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        if (entity.Barcode is null)
        {
            entity.Barcode = ProductInternalBarcode.ForProductId(entity.Id);
            _unitOfWork.Products.Update(entity);
            await _unitOfWork.SaveChangesAsync(cancellationToken);
        }

        if (entity.StockQuantity > 0)
        {
            _db.ProductWarehouseStocks.Add(new ProductWarehouseStock
            {
                ProductId = entity.Id,
                WarehouseId = dto.InitialWarehouseId,
                Quantity = entity.StockQuantity,
            });
            _db.StockBatches.Add(new StockBatch
            {
                ProductId = entity.Id,
                WarehouseId = dto.InitialWarehouseId,
                LotCode = "AÇILIŞ",
                ExpiryDate = null,
                Quantity = entity.StockQuantity,
                CreatedUtc = DateTime.UtcNow,
                SupplierId = dto.SupplierId,
            });
            await _db.SaveChangesAsync(cancellationToken);
        }

        return Map(entity, category.Name, dto.SupplierId is int s ? await _unitOfWork.Suppliers.GetByIdAsync(s, cancellationToken) : null);
    }

    public async Task<bool> UpdateAsync(int id, UpdateProductDto dto, CancellationToken cancellationToken = default)
    {
        var entity = await _unitOfWork.Products.GetByIdForUpdateAsync(id, cancellationToken);
        if (entity is null)
            return false;

        var category = await _unitOfWork.Categories.GetByIdAsync(dto.CategoryId, cancellationToken);
        if (category is null)
            throw new BusinessRuleException("Geçersiz kategori.");

        if (dto.SupplierId is int sid)
        {
            var sup = await _unitOfWork.Suppliers.GetByIdAsync(sid, cancellationToken);
            if (sup is null)
                throw new BusinessRuleException("Geçersiz tedarikçi.");
        }

        var barcode = NormalizeBarcode(dto.Barcode);
        if (barcode is not null)
            await EnsureBarcodeUniqueAsync(barcode, id, cancellationToken);
        if (barcode is null)
            barcode = ProductInternalBarcode.ForProductId(id);

        entity.Name = dto.Name.Trim();
        entity.CategoryId = dto.CategoryId;
        entity.Price = dto.Price;
        entity.ImageUrl = NormalizeImageUrl(dto.ImageUrl);
        entity.Barcode = barcode;
        entity.SupplierId = dto.SupplierId;
        _unitOfWork.Products.Update(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var entity = await _unitOfWork.Products.GetByIdForUpdateAsync(id, cancellationToken);
        if (entity is null)
            return false;

        var hasMovements = await _unitOfWork.StockMovements.AnyByProductIdAsync(id, cancellationToken);
        if (hasMovements)
            throw new BusinessRuleException("Bu ürüne ait stok hareketleri var; önce hareketleri silin veya ürünü pasifleştirin (şema desteklemiyorsa silinemez).");

        _unitOfWork.Products.Remove(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }

    private async Task EnsureBarcodeUniqueAsync(string barcode, int? exceptProductId, CancellationToken cancellationToken)
    {
        var q = _db.Products.AsNoTracking().Where(p => p.Barcode == barcode);
        if (exceptProductId is int ex)
            q = q.Where(p => p.Id != ex);
        if (await q.AnyAsync(cancellationToken))
            throw new BusinessRuleException("Bu barkod başka bir üründe kullanılıyor.");
    }

    private static string? NormalizeBarcode(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
            return null;
        var t = raw.Trim();
        return t.Length == 0 ? null : t;
    }

    private static ProductDto Map(Product p)
    {
        return new ProductDto(
            p.Id,
            p.Name,
            p.CategoryId,
            p.Category.Name,
            p.StockQuantity,
            p.Price,
            p.CreatedDate,
            ResolveDisplayImageUrl(p.ImageUrl, p.Name),
            p.Barcode,
            p.SupplierId,
            p.Supplier?.Name);
    }

    private static ProductDto Map(Product p, string categoryName, Supplier? supplier)
    {
        return new ProductDto(
            p.Id,
            p.Name,
            p.CategoryId,
            categoryName,
            p.StockQuantity,
            p.Price,
            p.CreatedDate,
            ResolveDisplayImageUrl(p.ImageUrl, p.Name),
            p.Barcode,
            p.SupplierId,
            supplier?.Name);
    }

    private static string? ResolveDisplayImageUrl(string? storedUrl, string productName)
    {
        if (!string.IsNullOrWhiteSpace(storedUrl))
            return storedUrl.Trim();
        return ProductImageDefaults.UrlForProductName(productName);
    }

    private static string? NormalizeImageUrl(string? url)
    {
        if (string.IsNullOrWhiteSpace(url))
            return null;
        var t = url.Trim();
        return t.Length == 0 ? null : t;
    }
}
