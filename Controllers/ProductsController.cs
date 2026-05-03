using Microsoft.AspNetCore.Mvc;
using StockManagementAPI.DTOs;
using StockManagementAPI.Services;

namespace StockManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _productService;
    private readonly IProductLabelService _productLabelService;

    public ProductsController(IProductService productService, IProductLabelService productLabelService)
    {
        _productService = productService;
        _productLabelService = productLabelService;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<ProductDto>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await _productService.GetAllAsync(cancellationToken));
    }

    [HttpGet("low-stock")]
    public async Task<ActionResult<IReadOnlyList<ProductDto>>> GetLowStock(
        [FromQuery] int threshold = 10,
        CancellationToken cancellationToken = default)
    {
        return Ok(await _productService.GetLowStockAsync(threshold, cancellationToken));
    }

    [HttpGet("by-barcode/{code}")]
    public async Task<ActionResult<ProductDto>> GetByBarcode(string code, CancellationToken cancellationToken)
    {
        var dto = await _productService.GetByBarcodeAsync(code, cancellationToken);
        return dto is null ? NotFound() : Ok(dto);
    }

    [HttpGet("{id:int}/label")]
    public async Task<IActionResult> GetLabel(int id, CancellationToken cancellationToken)
    {
        var pdf = await _productLabelService.GenerateLabelPdfAsync(id, cancellationToken);
        return pdf is null ? NotFound() : File(pdf, "application/pdf", $"urun-{id}.pdf");
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ProductDto>> GetById(int id, CancellationToken cancellationToken)
    {
        var dto = await _productService.GetByIdAsync(id, cancellationToken);
        return dto is null ? NotFound() : Ok(dto);
    }

    [HttpPost]
    public async Task<ActionResult<ProductDto>> Create([FromBody] CreateProductDto dto, CancellationToken cancellationToken)
    {
        var created = await _productService.CreateAsync(dto, cancellationToken);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateProductDto dto, CancellationToken cancellationToken)
    {
        var ok = await _productService.UpdateAsync(id, dto, cancellationToken);
        return ok ? NoContent() : NotFound();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        var ok = await _productService.DeleteAsync(id, cancellationToken);
        return ok ? NoContent() : NotFound();
    }
}
