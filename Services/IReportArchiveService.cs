using StockManagementAPI.DTOs;

namespace StockManagementAPI.Services;

public interface IReportArchiveService
{
    Task<StoredReportListItemDto> SaveCsvAsync(string title, string content, int rowCount, CancellationToken cancellationToken = default);

    Task<IReadOnlyList<StoredReportListItemDto>> ListAsync(CancellationToken cancellationToken = default);

    Task<(byte[] Bytes, string FileName, string ContentType)?> GetDownloadAsync(int id, CancellationToken cancellationToken = default);
}
