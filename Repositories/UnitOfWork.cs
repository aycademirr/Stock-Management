using StockManagementAPI.Data;

namespace StockManagementAPI.Repositories;

public class UnitOfWork : IUnitOfWork
{
    private readonly ApplicationDbContext _context;
    private ICategoryRepository? _categories;
    private IProductRepository? _products;
    private IStockMovementRepository? _stockMovements;
    private IWarehouseRepository? _warehouses;
    private ISupplierRepository? _suppliers;

    public UnitOfWork(ApplicationDbContext context)
    {
        _context = context;
    }

    public ICategoryRepository Categories =>
        _categories ??= new CategoryRepository(_context);

    public IProductRepository Products =>
        _products ??= new ProductRepository(_context);

    public IStockMovementRepository StockMovements =>
        _stockMovements ??= new StockMovementRepository(_context);

    public IWarehouseRepository Warehouses =>
        _warehouses ??= new WarehouseRepository(_context);

    public ISupplierRepository Suppliers =>
        _suppliers ??= new SupplierRepository(_context);

    public Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        return _context.SaveChangesAsync(cancellationToken);
    }
}
