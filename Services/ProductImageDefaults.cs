using System.Globalization;

namespace StockManagementAPI.Services;

/// <summary>
/// Görseller <c>public/assets/products/</c> altında; dosya adları ASCII olabilir (canta.jfif).
/// Veritabanında <see cref="Entities.Product.ImageUrl"/> boşsa ürün adına göre yol üretilir.
/// </summary>
internal static class ProductImageDefaults
{
    private static readonly Dictionary<string, string> ByName = CreateMap();

    private static Dictionary<string, string> CreateMap()
    {
        var cmp = StringComparer.Create(CultureInfo.GetCultureInfo("tr-TR"), true);
        var d = new Dictionary<string, string>(cmp);
        void add(string displayName, string fileName) =>
            d[displayName] = $"assets/products/{fileName}";

        add("Bilgisayar", "bilgisayar.jfif");
        add("Defter", "defter.jfif");
        add("Ekmek", "ekmek.jfif");
        add("Elma", "elma.jfif");
        add("Etek", "etek.jfif");
        add("Halı", "hali.jfif");
        add("Kalem", "kalem.jfif");
        add("Krem", "krem.jfif");
        add("Kulaklık", "kulaklik.jfif");
        add("Lamba", "lamba.jfif");
        add("Laptop", "Laptop.jpg");
        add("Masa", "masa.jfif");
        add("Mont", "mont.jfif");
        add("Pantolon", "pantolon.jfif");
        add("Parfüm", "parfum.jfif");
        add("Powerbank", "powerbank.jfif");
        add("Sandalye", "sandalye.jfif");
        add("Silgi", "silgi.png");
        add("Süt", "sut.jfif");
        add("Telefon", "telefon.jfif");
        add("Tişört", "tisort.jfif");
        add("Çanta", "canta.jfif");
        add("Çikolata", "cikolata.jfif");
        add("Şampuan", "sampuan.jfif");

        return d;
    }

    public static string? UrlForProductName(string? productName)
    {
        if (string.IsNullOrWhiteSpace(productName))
            return null;
        return ByName.TryGetValue(productName.Trim(), out var url) ? url : null;
    }
}
