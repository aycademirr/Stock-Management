namespace StockManagementAPI.Entities;

/// <summary>CSV vb. dışa aktarılan raporların sunucuda saklanması.</summary>
public class StoredReport
{
    public int Id { get; set; }

    /// <summary>Görünen başlık / dosya adı (uzantısız).</summary>
    public string Title { get; set; } = string.Empty;

    public string ContentType { get; set; } = "text/csv;charset=utf-8";

    /// <summary>Ham CSV metni (UTF-8).</summary>
    public string Content { get; set; } = string.Empty;

    public int RowCount { get; set; }

    public DateTime CreatedUtc { get; set; }
}
