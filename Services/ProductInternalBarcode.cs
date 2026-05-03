namespace StockManagementAPI.Services;

/// <summary>
/// Kullanıcı barkodu girmeyince atanır; 8 hane (2 + 7) — etiket ve aramada aynı değer kullanılır.
/// </summary>
public static class ProductInternalBarcode
{
    public static string ForProductId(int id) => "2" + id.ToString("D7");
}
