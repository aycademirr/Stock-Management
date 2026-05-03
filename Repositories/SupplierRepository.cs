using Microsoft.EntityFrameworkCore;
using StockManagementAPI.Data;
using StockManagementAPI.Entities;

namespace StockManagementAPI.Repositories;

public class SupplierRepository : ISupplierRepository
{
    private readonly ApplicationDbContext _context;

    public SupplierRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<Supplier>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Suppliers
            .AsNoTracking()
            .OrderBy(s => s.Name)
            .ToListAsync(cancellationToken);
    }

    public Task<Supplier?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return _context.Suppliers.AsNoTracking().FirstOrDefaultAsync(s => s.Id == id, cancellationToken);
    }

    public Task<Supplier?> GetByIdForUpdateAsync(int id, CancellationToken cancellationToken = default)
    {
        return _context.Suppliers.FirstOrDefaultAsync(s => s.Id == id, cancellationToken);
    }

    public async Task AddAsync(Supplier entity, CancellationToken cancellationToken = default)
    {
        await _context.Suppliers.AddAsync(entity, cancellationToken);
    }

    public void Update(Supplier entity)
    {
        _context.Suppliers.Update(entity);
    }

    public void Remove(Supplier entity)
    {
        _context.Suppliers.Remove(entity);
    }

    public Task<int> CountProductsAsync(int supplierId, CancellationToken cancellationToken = default)
    {
        return _context.Products.CountAsync(p => p.SupplierId == supplierId, cancellationToken);
    }
}
