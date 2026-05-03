namespace StockManagementAPI.DTOs;

public record SaveStoredReportRequestDto(string Title, string Content, int RowCount);

public record StoredReportListItemDto(int Id, string Title, int RowCount, DateTime CreatedUtc);
