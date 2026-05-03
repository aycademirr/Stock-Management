using Microsoft.EntityFrameworkCore;
using StockManagementAPI.Data;
using StockManagementAPI.Entities;

namespace StockManagementAPI.Repositories;

public class WarehouseRepository : IWarehouseRepository
{
    private readonly ApplicationDbContext _context;

    public WarehouseRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<Warehouse>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Warehouses
            .AsNoTracking()
            .OrderBy(w => w.Name)
            .ToListAsync(cancellationToken);
    }

    public Task<Warehouse?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return _context.Warehouses.AsNoTracking().FirstOrDefaultAsync(w => w.Id == id, cancellationToken);
    }

    public Task<Warehouse?> GetByIdForUpdateAsync(int id, CancellationToken cancellationToken = default)
    {
        return _context.Warehouses.FirstOrDefaultAsync(w => w.Id == id, cancellationToken);
    }

    public async Task AddAsync(Warehouse entity, CancellationToken cancellationToken = default)
    {
        await _context.Warehouses.AddAsync(entity, cancellationToken);
    }

    public void Update(Warehouse entity)
    {
        _context.Warehouses.Update(entity);
    }

    public void Remove(Warehouse entity)
    {
        _context.Warehouses.Remove(entity);
    }

    public async Task<int> GetTotalStockInWarehouseAsync(int warehouseId, CancellationToken cancellationToken = default)
    {
        return await _context.ProductWarehouseStocks
            .Where(p => p.WarehouseId == warehouseId)
            .SumAsync(p => p.Quantity, cancellationToken);
    }
}
