using System.Globalization;
using Microsoft.EntityFrameworkCore;
using StockManagementAPI.Data;
using StockManagementAPI.DTOs;
using StockManagementAPI.Entities;

namespace StockManagementAPI.Services;

public class DashboardService : IDashboardService
{
    private static TimeZoneInfo? _reportingTz;

    /// <summary>Takvim günü için Türkiye saati; yoksa UTC.</summary>
    private static TimeZoneInfo ReportingTz =>
        _reportingTz ??= ResolveReportingTimeZone();

    private readonly ApplicationDbContext _db;

    public DashboardService(ApplicationDbContext db)
    {
        _db = db;
    }

    private static TimeZoneInfo ResolveReportingTimeZone()
    {
        foreach (var id in new[] { "Europe/Istanbul", "Turkey Standard Time" })
        {
            try
            {
                return TimeZoneInfo.FindSystemTimeZoneById(id);
            }
            catch (TimeZoneNotFoundException)
            {
            }
            catch (InvalidTimeZoneException)
            {
            }
        }

        return TimeZoneInfo.Utc;
    }

    private static DateTime LocalTodayCalendarDate()
    {
        var local = TimeZoneInfo.ConvertTimeFromUtc(DateTime.UtcNow, ReportingTz);
        return local.Date;
    }

    private static DateTime LocalDayStartUtc(DateTime localCalendarDate)
    {
        var unspecified = DateTime.SpecifyKind(localCalendarDate, DateTimeKind.Unspecified);
        return TimeZoneInfo.ConvertTimeToUtc(unspecified, ReportingTz);
    }

    public async Task<DashboardSummaryDto> GetSummaryAsync(
        int lowStockThreshold,
        CancellationToken cancellationToken = default)
    {
        var total = await _db.Products.AsNoTracking().CountAsync(cancellationToken);
        var critical = await _db.Products.AsNoTracking()
            .CountAsync(p => p.StockQuantity < lowStockThreshold, cancellationToken);

        var todayLocal = LocalTodayCalendarDate();
        var todayStartUtc = LocalDayStartUtc(todayLocal);
        var todayEndUtc = todayStartUtc.AddDays(1);
        var yesterdayStartUtc = todayStartUtc.AddDays(-1);
        var weekStartUtc = todayStartUtc.AddDays(-7);

        var todayIn = await _db.StockMovements.AsNoTracking()
            .Where(m => m.MovementType == MovementTypes.In && m.Date >= todayStartUtc && m.Date < todayEndUtc)
            .SumAsync(m => m.Quantity, cancellationToken);

        var yesterdayIn = await _db.StockMovements.AsNoTracking()
            .Where(m => m.MovementType == MovementTypes.In && m.Date >= yesterdayStartUtc && m.Date < todayStartUtc)
            .SumAsync(m => m.Quantity, cancellationToken);

        var todayOut = await _db.StockMovements.AsNoTracking()
            .Where(m => m.MovementType == MovementTypes.Out && m.Date >= todayStartUtc && m.Date < todayEndUtc)
            .SumAsync(m => m.Quantity, cancellationToken);

        var yesterdayOut = await _db.StockMovements.AsNoTracking()
            .Where(m => m.MovementType == MovementTypes.Out && m.Date >= yesterdayStartUtc && m.Date < todayStartUtc)
            .SumAsync(m => m.Quantity, cancellationToken);

        var totalInventoryValue = await _db.Products.AsNoTracking()
            .SumAsync(p => p.Price * p.StockQuantity, cancellationToken);

        var totalCategories = await _db.Categories.AsNoTracking().CountAsync(cancellationToken);
        var productsLast7 = await _db.Products.AsNoTracking()
            .CountAsync(p => p.CreatedDate >= weekStartUtc, cancellationToken);
        var movementsLast7 = await _db.StockMovements.AsNoTracking()
            .CountAsync(m => m.Date >= weekStartUtc, cancellationToken);

        var productsToday = await _db.Products.AsNoTracking()
            .CountAsync(p => p.CreatedDate >= todayStartUtc && p.CreatedDate < todayEndUtc, cancellationToken);
        var productsYesterday = await _db.Products.AsNoTracking()
            .CountAsync(
                p => p.CreatedDate >= yesterdayStartUtc && p.CreatedDate < todayStartUtc,
                cancellationToken);

        var utc = DateTime.UtcNow;
        var thisMonthStart = new DateTime(utc.Year, utc.Month, 1, 0, 0, 0, DateTimeKind.Utc);
        var lastMonthStart = thisMonthStart.AddMonths(-1);
        var productsThisCalMonth = await _db.Products.AsNoTracking()
            .CountAsync(p => p.CreatedDate >= thisMonthStart, cancellationToken);
        var productsLastCalMonth = await _db.Products.AsNoTracking()
            .CountAsync(
                p => p.CreatedDate >= lastMonthStart && p.CreatedDate < thisMonthStart,
                cancellationToken);

        string? topName = null;
        var topCount = 0;
        var topGroup = await _db.StockMovements.AsNoTracking()
            .GroupBy(m => m.ProductId)
            .Select(g => new { ProductId = g.Key, Cnt = g.Count() })
            .OrderByDescending(x => x.Cnt)
            .FirstOrDefaultAsync(cancellationToken);
        if (topGroup is not null)
        {
            topCount = topGroup.Cnt;
            topName = await _db.Products.AsNoTracking()
                .Where(p => p.Id == topGroup.ProductId)
                .Select(p => p.Name)
                .FirstOrDefaultAsync(cancellationToken);
        }

        return new DashboardSummaryDto(
            total,
            critical,
            todayIn,
            totalCategories,
            productsLast7,
            movementsLast7,
            productsToday,
            productsYesterday,
            topName,
            topCount,
            yesterdayIn,
            productsThisCalMonth,
            productsLastCalMonth,
            totalInventoryValue,
            todayOut,
            yesterdayOut);
    }

    public async Task<IReadOnlyList<CategoryProductCountDto>> GetCategoryProductCountsAsync(
        CancellationToken cancellationToken = default)
    {
        return await _db.Categories.AsNoTracking()
            .OrderBy(c => c.Name)
            .Select(c => new CategoryProductCountDto(
                c.Id,
                c.Name,
                c.Products.Count,
                c.Products.Sum(p => (int?)p.StockQuantity) ?? 0))
            .ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<DashboardMovementRowDto>> GetRecentMovementsAsync(
        int take,
        string? movementType = null,
        CancellationToken cancellationToken = default)
    {
        take = Math.Clamp(take, 1, 100);
        var normalized = movementType?.Trim().ToUpperInvariant();
        var filterIn = normalized == MovementTypes.In;
        var filterOut = normalized == MovementTypes.Out;

        var query = _db.StockMovements.AsNoTracking().AsQueryable();
        if (filterIn)
            query = query.Where(m => m.MovementType == MovementTypes.In);
        else if (filterOut)
            query = query.Where(m => m.MovementType == MovementTypes.Out);

        return await query
            .OrderByDescending(m => m.Date)
            .Take(take)
            .Select(m => new DashboardMovementRowDto(
                m.Id,
                m.Product.Name,
                m.MovementType,
                m.Quantity,
                m.Date))
            .ToListAsync(cancellationToken);
    }

    public async Task<WeeklyMovementsChartDto> GetWeeklyMovementBucketsAsync(
        CancellationToken cancellationToken = default)
    {
        var end = DateTime.UtcNow.Date.AddDays(1);
        var start = end.AddDays(-42);
        var moves = await _db.StockMovements.AsNoTracking()
            .Where(m => m.Date >= start && m.Date < end)
            .Select(m => new { m.Date, m.MovementType, m.Quantity })
            .ToListAsync(cancellationToken);

        var buckets = new List<WeekMovementBucketDto>(6);
        for (var w = 0; w < 6; w++)
        {
            var segStart = start.AddDays(w * 7);
            var segEnd = segStart.AddDays(7);
            var inQty = moves.Where(m =>
                    m.MovementType == MovementTypes.In && m.Date >= segStart && m.Date < segEnd)
                .Sum(m => m.Quantity);
            var outQty = moves.Where(m =>
                    m.MovementType == MovementTypes.Out && m.Date >= segStart && m.Date < segEnd)
                .Sum(m => m.Quantity);
            var label = $"{segStart:dd.MM}–{segEnd.AddDays(-1):dd.MM}";
            buckets.Add(new WeekMovementBucketDto(label, inQty, outQty));
        }

        return new WeeklyMovementsChartDto(buckets);
    }

    public async Task<DailyMovementsSeriesDto> GetLast7DaysDailyMovementsAsync(
        CancellationToken cancellationToken = default)
    {
        var culture = new CultureInfo("tr-TR");
        var todayLocal = LocalTodayCalendarDate();
        var rangeStartUtc = LocalDayStartUtc(todayLocal.AddDays(-6));
        var rangeEndUtc = LocalDayStartUtc(todayLocal.AddDays(1));
        var moves = await _db.StockMovements.AsNoTracking()
            .Where(m => m.Date >= rangeStartUtc && m.Date < rangeEndUtc)
            .Select(m => new { m.Date, m.MovementType, m.Quantity })
            .ToListAsync(cancellationToken);

        var days = new List<DailyMovementDto>(7);
        for (var i = 6; i >= 0; i--)
        {
            var localDay = todayLocal.AddDays(-i);
            var dayStartUtc = LocalDayStartUtc(localDay);
            var nextUtc = dayStartUtc.AddDays(1);
            var inQty = moves.Where(m =>
                    m.MovementType == MovementTypes.In && m.Date >= dayStartUtc && m.Date < nextUtc)
                .Sum(m => m.Quantity);
            var outQty = moves.Where(m =>
                    m.MovementType == MovementTypes.Out && m.Date >= dayStartUtc && m.Date < nextUtc)
                .Sum(m => m.Quantity);
            var raw = culture.DateTimeFormat.GetAbbreviatedDayName(localDay.DayOfWeek);
            var label = string.IsNullOrEmpty(raw)
                ? localDay.ToString("ddd", culture)
                : char.ToUpperInvariant(raw[0]) + raw[1..];
            days.Add(new DailyMovementDto(label, inQty, outQty));
        }

        return new DailyMovementsSeriesDto(days);
    }

    public async Task<TodayHourlyMovementsDto> GetTodayTwoHourBucketsAsync(
        CancellationToken cancellationToken = default)
    {
        var todayLocal = LocalTodayCalendarDate();
        var dayStartUtc = LocalDayStartUtc(todayLocal);
        var dayEndUtc = dayStartUtc.AddDays(1);

        var moves = await _db.StockMovements.AsNoTracking()
            .Where(m => m.Date >= dayStartUtc && m.Date < dayEndUtc)
            .Select(m => new { m.Date, m.MovementType, m.Quantity })
            .ToListAsync(cancellationToken);

        var inArr = new int[12];
        var outArr = new int[12];
        foreach (var m in moves)
        {
            var utc = m.Date.Kind switch
            {
                DateTimeKind.Utc => m.Date,
                DateTimeKind.Local => m.Date.ToUniversalTime(),
                _ => DateTime.SpecifyKind(m.Date, DateTimeKind.Utc),
            };
            var local = TimeZoneInfo.ConvertTimeFromUtc(utc, ReportingTz);
            var idx = Math.Clamp(local.Hour / 2, 0, 11);
            if (m.MovementType == MovementTypes.In)
                inArr[idx] += m.Quantity;
            else if (m.MovementType == MovementTypes.Out)
                outArr[idx] += m.Quantity;
        }

        var buckets = new List<HourlyBucketDto>(12);
        for (var i = 0; i < 12; i++)
        {
            var label = $"{i * 2:00}–{(i + 1) * 2:00}";
            buckets.Add(new HourlyBucketDto(label, inArr[i], outArr[i]));
        }

        return new TodayHourlyMovementsDto(buckets);
    }
}
