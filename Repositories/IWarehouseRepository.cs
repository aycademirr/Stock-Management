using StockManagementAPI.Entities;

namespace StockManagementAPI.Repositories;

public interface IWarehouseRepository
{
    Task<IReadOnlyList<Warehouse>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<Warehouse?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<Warehouse?> GetByIdForUpdateAsync(int id, CancellationToken cancellationToken = default);
    Task AddAsync(Warehouse entity, CancellationToken cancellationToken = default);
    void Update(Warehouse entity);
    void Remove(Warehouse entity);
    Task<int> GetTotalStockInWarehouseAsync(int warehouseId, CancellationToken cancellationToken = default);
}
