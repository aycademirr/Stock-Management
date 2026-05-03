namespace StockManagementAPI.Services;

public interface IProductLabelService
{
    Task<byte[]?> GenerateLabelPdfAsync(int productId, CancellationToken cancellationToken = default);
}
