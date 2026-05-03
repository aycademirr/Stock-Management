using Microsoft.EntityFrameworkCore;
using StockManagementAPI.Data;
using StockManagementAPI.DTOs;
using StockManagementAPI.Entities;

namespace StockManagementAPI.Services;

public sealed class ReportArchiveService : IReportArchiveService
{
    private readonly ApplicationDbContext _db;

    public ReportArchiveService(ApplicationDbContext db)
    {
        _db = db;
    }

    public async Task<StoredReportListItemDto> SaveCsvAsync(
        string title,
        string content,
        int rowCount,
        CancellationToken cancellationToken = default)
    {
        var t = (title ?? string.Empty).Trim();
        if (t.Length == 0)
            t = "urun-raporu";
        if (t.Length > 250)
            t = t[..250];

        var entity = new StoredReport
        {
            Title = t,
            Content = content ?? string.Empty,
            ContentType = "text/csv;charset=utf-8",
            RowCount = Math.Max(0, rowCount),
            CreatedUtc = DateTime.UtcNow,
        };
        _db.StoredReports.Add(entity);
        await _db.SaveChangesAsync(cancellationToken);
        return new StoredReportListItemDto(entity.Id, entity.Title, entity.RowCount, entity.CreatedUtc);
    }

    public async Task<IReadOnlyList<StoredReportListItemDto>> ListAsync(CancellationToken cancellationToken = default)
    {
        return await _db.StoredReports
            .AsNoTracking()
            .OrderByDescending(r => r.CreatedUtc)
            .Select(r => new StoredReportListItemDto(r.Id, r.Title, r.RowCount, r.CreatedUtc))
            .ToListAsync(cancellationToken);
    }

    public async Task<(byte[] Bytes, string FileName, string ContentType)?> GetDownloadAsync(
        int id,
        CancellationToken cancellationToken = default)
    {
        var r = await _db.StoredReports.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
        if (r is null)
            return null;
        var bytes = System.Text.Encoding.UTF8.GetBytes(r.Content);
        var safe = string.Join("_", r.Title.Split(Path.GetInvalidFileNameChars(), StringSplitOptions.RemoveEmptyEntries));
        if (string.IsNullOrWhiteSpace(safe))
            safe = "rapor";
        return (bytes, $"{safe}-{r.Id:0000}.csv", r.ContentType);
    }
}
