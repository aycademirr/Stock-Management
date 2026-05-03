using QRCoder;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;
using StockManagementAPI.Repositories;

namespace StockManagementAPI.Services;

public class ProductLabelService : IProductLabelService
{
    private readonly IUnitOfWork _unitOfWork;

    public ProductLabelService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
        QuestPDF.Settings.License = LicenseType.Community;
    }

    public async Task<byte[]?> GenerateLabelPdfAsync(int productId, CancellationToken cancellationToken = default)
    {
        var p = await _unitOfWork.Products.GetByIdAsync(productId, cancellationToken);
        if (p is null)
            return null;

        var code = string.IsNullOrWhiteSpace(p.Barcode)
            ? ProductInternalBarcode.ForProductId(p.Id)
            : p.Barcode.Trim();
        var payload = $"STOCK|{p.Id}|{p.Name}|{code}";
        byte[] png;
        using (var gen = new QRCodeGenerator())
        using (var data = gen.CreateQrCode(payload, QRCodeGenerator.ECCLevel.M))
        using (var qr = new PngByteQRCode(data))
        {
            png = qr.GetGraphic(3);
        }

        var doc = Document.Create(container =>
        {
            container.Page(page =>
            {
                page.Size(200, 120, Unit.Millimetre);
                page.Margin(8);
                page.Content().Column(c =>
                {
                    c.Item().Text(p.Name).FontSize(12).Bold();
                    c.Item().PaddingTop(2).Text($"Barkod no: {code}").FontSize(9);
                    c.Item().PaddingTop(4).Row(r =>
                    {
                        r.AutoItem()
                            .Width(32)
                            .Image(png)
                            .FitArea();
                        r.RelativeItem().AlignMiddle().Text(
                            $"Kategori: {p.Category.Name}\nStok: {p.StockQuantity}  |  Fiyat: {p.Price:0.00} ₺")
                            .FontSize(8);
                    });
                });
            });
        });

        return doc.GeneratePdf();
    }
}
