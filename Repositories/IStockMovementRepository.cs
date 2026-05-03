using StockManagementAPI.Entities;

namespace StockManagementAPI.Repositories;

public interface IStockMovementRepository
{
    Task<IReadOnlyList<StockMovement>> GetByProductIdAsync(int productId, CancellationToken cancellationToken = default);
    Task<bool> AnyByProductIdAsync(int productId, CancellationToken cancellationToken = default);
    Task<bool> AnyByWarehouseIdAsync(int warehouseId, CancellationToken cancellationToken = default);
    Task AddAsync(StockMovement movement, CancellationToken cancellationToken = default);

    Task<IReadOnlyList<StockMovement>> GetRecentWithProductAsync(
        int take,
        CancellationToken cancellationToken = default);
}
