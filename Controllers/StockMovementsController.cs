using Microsoft.AspNetCore.Mvc;
using StockManagementAPI.DTOs;
using StockManagementAPI.Services;

namespace StockManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StockMovementsController : ControllerBase
{
    private readonly IStockMovementService _stockMovementService;

    public StockMovementsController(IStockMovementService stockMovementService)
    {
        _stockMovementService = stockMovementService;
    }

    [HttpGet("recent")]
    public async Task<ActionResult<IReadOnlyList<StockMovementListItemDto>>> GetRecent(
        [FromQuery] int take = 50,
        CancellationToken cancellationToken = default)
    {
        return Ok(await _stockMovementService.GetRecentAsync(take, cancellationToken));
    }

    [HttpGet("by-product/{productId:int}")]
    public async Task<ActionResult<IReadOnlyList<StockMovementDto>>> GetByProduct(
        int productId,
        CancellationToken cancellationToken)
    {
        return Ok(await _stockMovementService.GetByProductIdAsync(productId, cancellationToken));
    }

    [HttpPost]
    public async Task<ActionResult<StockMovementDto>> Create(
        [FromBody] CreateStockMovementDto dto,
        CancellationToken cancellationToken)
    {
        var created = await _stockMovementService.CreateAsync(dto, cancellationToken);
        return CreatedAtAction(nameof(GetByProduct), new { productId = created.ProductId }, created);
    }
}
