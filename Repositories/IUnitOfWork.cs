namespace StockManagementAPI.Repositories;

public interface IUnitOfWork
{
    ICategoryRepository Categories { get; }
    IProductRepository Products { get; }
    IStockMovementRepository StockMovements { get; }
    IWarehouseRepository Warehouses { get; }
    ISupplierRepository Suppliers { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
