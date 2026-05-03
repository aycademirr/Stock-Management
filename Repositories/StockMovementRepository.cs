using Microsoft.EntityFrameworkCore;
using StockManagementAPI.Data;
using StockManagementAPI.Entities;

namespace StockManagementAPI.Repositories;

public class StockMovementRepository : IStockMovementRepository
{
    private readonly ApplicationDbContext _context;

    public StockMovementRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<StockMovement>> GetByProductIdAsync(int productId, CancellationToken cancellationToken = default)
    {
        return await _context.StockMovements
            .AsNoTracking()
            .Include(m => m.Warehouse)
            .Include(m => m.BatchAllocations)
            .ThenInclude(a => a.StockBatch)
            .Where(m => m.ProductId == productId)
            .OrderByDescending(m => m.Date)
            .ToListAsync(cancellationToken);
    }

    public Task<bool> AnyByProductIdAsync(int productId, CancellationToken cancellationToken = default)
    {
        return _context.StockMovements.AnyAsync(m => m.ProductId == productId, cancellationToken);
    }

    public Task<bool> AnyByWarehouseIdAsync(int warehouseId, CancellationToken cancellationToken = default)
    {
        return _context.StockMovements.AnyAsync(m => m.WarehouseId == warehouseId, cancellationToken);
    }

    public async Task AddAsync(StockMovement movement, CancellationToken cancellationToken = default)
    {
        await _context.StockMovements.AddAsync(movement, cancellationToken);
    }

    public async Task<IReadOnlyList<StockMovement>> GetRecentWithProductAsync(
        int take,
        CancellationToken cancellationToken = default)
    {
        take = Math.Clamp(take, 1, 200);
        return await _context.StockMovements
            .AsNoTracking()
            .Include(m => m.Product)
            .Include(m => m.Warehouse)
            .OrderByDescending(m => m.Date)
            .Take(take)
            .ToListAsync(cancellationToken);
    }
}
