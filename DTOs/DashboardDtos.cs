namespace StockManagementAPI.DTOs;

public record DashboardSummaryDto(
    int TotalProducts,
    int CriticalStockCount,
    int TodayInboundMovements,
    int TotalCategories,
    int ProductsCreatedLast7Days,
    int StockMovementsLast7Days,
    int ProductsCreatedToday,
    int ProductsCreatedYesterday,
    string? TopMovedProductName,
    int TopMovedProductMovementCount,
    int YesterdayInboundMovements,
    int ProductsCreatedThisCalendarMonth,
    int ProductsCreatedLastCalendarMonth,
    decimal TotalInventoryValue,
    int TodayOutboundMovements,
    int YesterdayOutboundMovements);

public record CategoryProductCountDto(
    int CategoryId,
    string CategoryName,
    int ProductCount,
    int TotalStock);

public record DashboardMovementRowDto(
    int Id,
    string ProductName,
    string MovementType,
    int Quantity,
    DateTime Date);

public record WeekMovementBucketDto(
    string Label,
    int InQuantity,
    int OutQuantity);

public record WeeklyMovementsChartDto(
    IReadOnlyList<WeekMovementBucketDto> Weeks);

public record DailyMovementDto(
    string Label,
    int InQuantity,
    int OutQuantity);

public record DailyMovementsSeriesDto(
    IReadOnlyList<DailyMovementDto> Days);

public record HourlyBucketDto(
    string Label,
    int InQuantity,
    int OutQuantity);

public record TodayHourlyMovementsDto(
    IReadOnlyList<HourlyBucketDto> Buckets);
