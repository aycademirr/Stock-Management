using Microsoft.EntityFrameworkCore;
using StockManagementAPI.Data;
using StockManagementAPI.DTOs;
using StockManagementAPI.Entities;
using StockManagementAPI.Exceptions;
using StockManagementAPI.Repositories;

namespace StockManagementAPI.Services;

public class StockMovementService : IStockMovementService
{
    private readonly IUnitOfWork _unitOfWork;
    private readonly ApplicationDbContext _db;

    public StockMovementService(IUnitOfWork unitOfWork, ApplicationDbContext db)
    {
        _unitOfWork = unitOfWork;
        _db = db;
    }

    public async Task<IReadOnlyList<StockMovementDto>> GetByProductIdAsync(int productId, CancellationToken cancellationToken = default)
    {
        var list = await _unitOfWork.StockMovements.GetByProductIdAsync(productId, cancellationToken);
        return list.Select(Map).ToList();
    }

    public async Task<IReadOnlyList<StockMovementListItemDto>> GetRecentAsync(
        int take,
        CancellationToken cancellationToken = default)
    {
        var list = await _unitOfWork.StockMovements.GetRecentWithProductAsync(take, cancellationToken);
        return list
            .Select(m => new StockMovementListItemDto(
                m.Id,
                m.ProductId,
                m.Product.Name,
                m.WarehouseId,
                m.Warehouse.Name,
                m.Quantity,
                m.MovementType,
                m.Date))
            .ToList();
    }

    public async Task<StockMovementDto> CreateAsync(CreateStockMovementDto dto, CancellationToken cancellationToken = default)
    {
        var type = dto.MovementType.Trim().ToUpperInvariant();
        if (type is not (MovementTypes.In or MovementTypes.Out))
            throw new BusinessRuleException("MovementType yalnızca IN veya OUT olabilir.");

        if (!await _db.Warehouses.AnyAsync(w => w.Id == dto.WarehouseId, cancellationToken))
            throw new BusinessRuleException("Depo bulunamadı.");

        if (type == MovementTypes.In)
            return await CreateInboundAsync(dto, cancellationToken);
        return await CreateOutboundAsync(dto, cancellationToken);
    }

    private async Task<StockMovementDto> CreateInboundAsync(CreateStockMovementDto dto, CancellationToken cancellationToken)
    {
        if (dto.SupplierId is int sid && !await _db.Suppliers.AnyAsync(s => s.Id == sid, cancellationToken))
            throw new BusinessRuleException("Tedarikçi bulunamadı.");

        var lot = string.IsNullOrWhiteSpace(dto.LotCode) ? "GENEL" : dto.LotCode.Trim();
        if (lot.Length > 80)
            throw new BusinessRuleException("Parti kodu en fazla 80 karakter.");

        var product = await _db.Products.FirstOrDefaultAsync(p => p.Id == dto.ProductId, cancellationToken);
        if (product is null)
            throw new BusinessRuleException("Ürün bulunamadı.");

        var expiry = NormalizeExpiry(dto.ExpiryDate);

        await using var tx = await _db.Database.BeginTransactionAsync(cancellationToken);
        try
        {
            var batch = await _db.StockBatches.FirstOrDefaultAsync(
                b => b.ProductId == dto.ProductId
                     && b.WarehouseId == dto.WarehouseId
                     && b.LotCode == lot
                     && b.ExpiryDate == expiry,
                cancellationToken);

            if (batch is null)
            {
                batch = new StockBatch
                {
                    ProductId = dto.ProductId,
                    WarehouseId = dto.WarehouseId,
                    LotCode = lot,
                    ExpiryDate = expiry,
                    Quantity = dto.Quantity,
                    CreatedUtc = DateTime.UtcNow,
                    SupplierId = dto.SupplierId,
                };
                _db.StockBatches.Add(batch);
            }
            else
            {
                batch.Quantity += dto.Quantity;
            }

            var pws = await _db.ProductWarehouseStocks
                .FirstOrDefaultAsync(
                    p => p.ProductId == dto.ProductId && p.WarehouseId == dto.WarehouseId,
                    cancellationToken);
            if (pws is null)
            {
                pws = new ProductWarehouseStock
                {
                    ProductId = dto.ProductId,
                    WarehouseId = dto.WarehouseId,
                    Quantity = dto.Quantity,
                };
                _db.ProductWarehouseStocks.Add(pws);
            }
            else
            {
                pws.Quantity += dto.Quantity;
            }

            product.StockQuantity += dto.Quantity;

            var movement = new StockMovement
            {
                ProductId = dto.ProductId,
                WarehouseId = dto.WarehouseId,
                SupplierId = dto.SupplierId,
                Quantity = dto.Quantity,
                MovementType = MovementTypes.In,
                Date = DateTime.UtcNow,
            };
            _db.StockMovements.Add(movement);

            await _db.SaveChangesAsync(cancellationToken);
            await tx.CommitAsync(cancellationToken);

            var whName = await _db.Warehouses.AsNoTracking()
                .Where(w => w.Id == dto.WarehouseId).Select(w => w.Name).FirstAsync(cancellationToken);
            string? supName = null;
            if (dto.SupplierId is int s)
            {
                supName = await _db.Suppliers.AsNoTracking()
                    .Where(x => x.Id == s).Select(x => x.Name).FirstOrDefaultAsync(cancellationToken);
            }

            return new StockMovementDto(
                movement.Id,
                movement.ProductId,
                movement.WarehouseId,
                whName,
                movement.SupplierId,
                supName,
                movement.Quantity,
                movement.MovementType,
                movement.Date,
                null);
        }
        catch
        {
            await tx.RollbackAsync(cancellationToken);
            throw;
        }
    }

    private static DateTime? NormalizeExpiry(DateTime? d)
    {
        if (d is null)
            return null;
        return DateTime.SpecifyKind(d.Value.Date, DateTimeKind.Utc);
    }

    private async Task<StockMovementDto> CreateOutboundAsync(CreateStockMovementDto dto, CancellationToken cancellationToken)
    {
        var strategy = (dto.OutboundStrategy ?? OutboundStrategies.Fefo).Trim().ToUpperInvariant();
        if (strategy is not (OutboundStrategies.Fefo or OutboundStrategies.Fifo))
            throw new BusinessRuleException("Çıkış stratejisi FEFO veya FIFO olmalıdır.");

        var product = await _db.Products.FirstOrDefaultAsync(p => p.Id == dto.ProductId, cancellationToken);
        if (product is null)
            throw new BusinessRuleException("Ürün bulunamadı.");

        var pws = await _db.ProductWarehouseStocks
            .FirstOrDefaultAsync(
                p => p.ProductId == dto.ProductId && p.WarehouseId == dto.WarehouseId,
                cancellationToken);
        if (pws is null || pws.Quantity < dto.Quantity)
            throw new BusinessRuleException("Depoda yeterli stok yok.");

        var baseQ = _db.StockBatches
            .Where(b => b.ProductId == dto.ProductId && b.WarehouseId == dto.WarehouseId && b.Quantity > 0);
        var batches = strategy == OutboundStrategies.Fefo
            ? await baseQ
                .OrderBy(b => b.ExpiryDate == null)
                .ThenBy(b => b.ExpiryDate)
                .ThenBy(b => b.CreatedUtc)
                .ToListAsync(cancellationToken)
            : await baseQ.OrderBy(b => b.CreatedUtc).ToListAsync(cancellationToken);
        if (batches.Sum(b => b.Quantity) < dto.Quantity)
            throw new BusinessRuleException("Parti kayıtları toplamı yetersiz; veri tutarsız olabilir.");

        await using var tx = await _db.Database.BeginTransactionAsync(cancellationToken);
        try
        {
            var remaining = dto.Quantity;
            var lineDtos = new List<StockMovementBatchLineDto>();
            foreach (var b in batches)
            {
                if (remaining <= 0)
                    break;
                if (b.Quantity <= 0)
                    continue;
                var take = Math.Min(b.Quantity, remaining);
                b.Quantity -= take;
                lineDtos.Add(new StockMovementBatchLineDto(b.Id, b.LotCode, take, b.ExpiryDate));
                remaining -= take;
            }

            pws.Quantity -= dto.Quantity;
            if (pws.Quantity < 0)
                throw new BusinessRuleException("Stok negatif olamaz.");
            if (pws.Quantity == 0)
                _db.ProductWarehouseStocks.Remove(pws);

            product.StockQuantity -= dto.Quantity;

            var movement = new StockMovement
            {
                ProductId = dto.ProductId,
                WarehouseId = dto.WarehouseId,
                SupplierId = null,
                Quantity = dto.Quantity,
                MovementType = MovementTypes.Out,
                Date = DateTime.UtcNow,
            };
            _db.StockMovements.Add(movement);
            await _db.SaveChangesAsync(cancellationToken);

            foreach (var line in lineDtos)
            {
                _db.StockMovementBatchAllocations.Add(new StockMovementBatchAllocation
                {
                    StockMovementId = movement.Id,
                    StockBatchId = line.StockBatchId,
                    Quantity = line.Quantity,
                });
            }

            await _db.SaveChangesAsync(cancellationToken);
            await tx.CommitAsync(cancellationToken);

            var whName = await _db.Warehouses.AsNoTracking()
                .Where(w => w.Id == dto.WarehouseId).Select(w => w.Name).FirstAsync(cancellationToken);

            return new StockMovementDto(
                movement.Id,
                movement.ProductId,
                movement.WarehouseId,
                whName,
                null,
                null,
                movement.Quantity,
                movement.MovementType,
                movement.Date,
                lineDtos);
        }
        catch
        {
            await tx.RollbackAsync(cancellationToken);
            throw;
        }
    }

    private static StockMovementDto Map(StockMovement m)
    {
        var whName = m.Warehouse?.Name;
        string? supName = m.Supplier?.Name;
        IReadOnlyList<StockMovementBatchLineDto>? lines = null;
        if (m.MovementType == MovementTypes.Out && m.BatchAllocations is { Count: > 0 })
        {
            lines = m.BatchAllocations
                .Select(a => new StockMovementBatchLineDto(
                    a.StockBatchId,
                    a.StockBatch.LotCode,
                    a.Quantity,
                    a.StockBatch.ExpiryDate))
                .ToList();
        }

        return new StockMovementDto(
            m.Id,
            m.ProductId,
            m.WarehouseId,
            whName,
            m.SupplierId,
            supName,
            m.Quantity,
            m.MovementType,
            m.Date,
            lines);
    }
}

