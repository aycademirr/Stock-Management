using StockManagementAPI.DTOs;

namespace StockManagementAPI.Services;

public interface IDashboardService
{
    Task<DashboardSummaryDto> GetSummaryAsync(int lowStockThreshold, CancellationToken cancellationToken = default);

    Task<IReadOnlyList<CategoryProductCountDto>> GetCategoryProductCountsAsync(CancellationToken cancellationToken = default);

    Task<IReadOnlyList<DashboardMovementRowDto>> GetRecentMovementsAsync(
        int take,
        string? movementType = null,
        CancellationToken cancellationToken = default);

    Task<WeeklyMovementsChartDto> GetWeeklyMovementBucketsAsync(CancellationToken cancellationToken = default);

    Task<DailyMovementsSeriesDto> GetLast7DaysDailyMovementsAsync(CancellationToken cancellationToken = default);

    Task<TodayHourlyMovementsDto> GetTodayTwoHourBucketsAsync(CancellationToken cancellationToken = default);
}
