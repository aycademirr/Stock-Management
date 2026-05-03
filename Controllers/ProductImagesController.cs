using Microsoft.AspNetCore.Mvc;
using StockManagementAPI.DTOs;

namespace StockManagementAPI.Controllers;

/// <summary>Ürün görselleri — products API’sinden ayrı rota ile çakışma / yanlış eşleşme (405 vb.) önlenir.</summary>
[ApiController]
[Route("api/product-images")]
public sealed class ProductImagesController : ControllerBase
{
    private static readonly Dictionary<string, string> AllowedUploadExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        [".jpg"] = ".jpg",
        [".jpeg"] = ".jpeg",
        [".png"] = ".png",
        [".gif"] = ".gif",
        [".webp"] = ".webp",
        [".jfif"] = ".jfif",
        [".bmp"] = ".bmp",
    };

    private const long MaxUploadBytes = 5 * 1024 * 1024;

    private readonly IWebHostEnvironment _env;

    public ProductImagesController(IWebHostEnvironment env)
    {
        _env = env;
    }

    /// <remarks>Alan adı: <c>file</c> (<see cref="IFormFile" />). <c>IFormFile</c> için <c>[FromForm]</c> kullanılmaz — ApiExplorer/Swashbuckle için gerekli.</remarks>
    [HttpPost("upload")]
    [Consumes("multipart/form-data")]
    [RequestSizeLimit(6 * 1024 * 1024)]
    [RequestFormLimits(MultipartBodyLengthLimit = 6 * 1024 * 1024)]
    public async Task<ActionResult<ProductImageUploadResponse>> Upload(
        IFormFile? file,
        CancellationToken cancellationToken)
    {
        if (file is null || file.Length == 0)
            return BadRequest("Dosya seçilmedi.");
        if (file.Length > MaxUploadBytes)
            return BadRequest($"Dosya en fazla {MaxUploadBytes / (1024 * 1024)} MB olmalı.");
        var extOriginal = Path.GetExtension(file.FileName);
        if (string.IsNullOrEmpty(extOriginal) || !AllowedUploadExtensions.TryGetValue(extOriginal, out var canonicalExt))
            return BadRequest("Desteklenmeyen veya eksik uzantı. (jpg, png, gif, webp, jfif, bmp)");
        var contentType = (file.ContentType ?? string.Empty).ToLowerInvariant();
        var mimeOk =
            contentType.StartsWith("image/", StringComparison.Ordinal)
            || contentType.Contains("jfif", StringComparison.Ordinal)
            || string.IsNullOrWhiteSpace(contentType)
            || contentType == "application/octet-stream";
        if (!mimeOk)
            return BadRequest("Yalnızca resim dosyası kabul edilir.");

        var webRoot = _env.WebRootPath;
        if (string.IsNullOrEmpty(webRoot))
            webRoot = Path.Combine(_env.ContentRootPath, "wwwroot");
        var uploadsDir = Path.Combine(webRoot, "uploads", "product-images");
        Directory.CreateDirectory(uploadsDir);
        var name = $"{Guid.NewGuid():N}{canonicalExt}";
        var absolute = Path.Combine(uploadsDir, name);
        try
        {
            await using var stream = System.IO.File.Create(absolute);
            await file.CopyToAsync(stream, cancellationToken);
        }
        catch
        {
            TryDeleteQuiet(absolute);
            throw;
        }

        var relative = $"/uploads/product-images/{name}";
        return Ok(new ProductImageUploadResponse(relative));
    }

    private static void TryDeleteQuiet(string path)
    {
        try
        {
            if (System.IO.File.Exists(path))
                System.IO.File.Delete(path);
        }
        catch
        {
            // yüklemede oluştuysa ara dosya temizliği
        }
    }
}
