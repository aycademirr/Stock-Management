using Microsoft.AspNetCore.Mvc;
using StockManagementAPI.DTOs;
using StockManagementAPI.Services;

namespace StockManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _dashboardService;

    public DashboardController(IDashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    [HttpGet("summary")]
    public async Task<ActionResult<DashboardSummaryDto>> GetSummary(
        [FromQuery] int threshold = 10,
        CancellationToken cancellationToken = default)
    {
        return Ok(await _dashboardService.GetSummaryAsync(threshold, cancellationToken));
    }

    [HttpGet("category-product-counts")]
    public async Task<ActionResult<IReadOnlyList<CategoryProductCountDto>>> GetCategoryProductCounts(
        CancellationToken cancellationToken = default)
    {
        return Ok(await _dashboardService.GetCategoryProductCountsAsync(cancellationToken));
    }

    [HttpGet("recent-movements")]
    public async Task<ActionResult<IReadOnlyList<DashboardMovementRowDto>>> GetRecentMovements(
        [FromQuery] int take = 8,
        [FromQuery] string? type = null,
        CancellationToken cancellationToken = default)
    {
        return Ok(await _dashboardService.GetRecentMovementsAsync(take, type, cancellationToken));
    }

    [HttpGet("movements-weekly")]
    public async Task<ActionResult<WeeklyMovementsChartDto>> GetWeeklyMovements(
        CancellationToken cancellationToken = default)
    {
        return Ok(await _dashboardService.GetWeeklyMovementBucketsAsync(cancellationToken));
    }

    [HttpGet("movements-daily")]
    public async Task<ActionResult<DailyMovementsSeriesDto>> GetDailyMovements(
        CancellationToken cancellationToken = default)
    {
        return Ok(await _dashboardService.GetLast7DaysDailyMovementsAsync(cancellationToken));
    }

    [HttpGet("movements-hourly-today")]
    public async Task<ActionResult<TodayHourlyMovementsDto>> GetMovementsHourlyToday(
        CancellationToken cancellationToken = default)
    {
        return Ok(await _dashboardService.GetTodayTwoHourBucketsAsync(cancellationToken));
    }
}
