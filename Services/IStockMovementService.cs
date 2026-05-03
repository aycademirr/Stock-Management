using StockManagementAPI.DTOs;

namespace StockManagementAPI.Services;

public interface IStockMovementService
{
    Task<IReadOnlyList<StockMovementDto>> GetByProductIdAsync(int productId, CancellationToken cancellationToken = default);

    Task<IReadOnlyList<StockMovementListItemDto>> GetRecentAsync(
        int take,
        CancellationToken cancellationToken = default);

    Task<StockMovementDto> CreateAsync(CreateStockMovementDto dto, CancellationToken cancellationToken = default);
}
