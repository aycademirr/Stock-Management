using Microsoft.AspNetCore.Mvc;
using StockManagementAPI.DTOs;
using StockManagementAPI.Services;

namespace StockManagementAPI.Controllers;

[ApiController]
[Route("api/reports-archive")]
public class ReportsArchiveController : ControllerBase
{
    private readonly IReportArchiveService _reports;

    public ReportsArchiveController(IReportArchiveService reports)
    {
        _reports = reports;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<StoredReportListItemDto>>> List(CancellationToken cancellationToken)
    {
        var list = await _reports.ListAsync(cancellationToken);
        return Ok(list);
    }

    [HttpGet("{id:int}/download")]
    public async Task<IActionResult> Download(int id, CancellationToken cancellationToken)
    {
        var file = await _reports.GetDownloadAsync(id, cancellationToken);
        if (file is null)
            return NotFound();
        return File(file.Value.Bytes, file.Value.ContentType, file.Value.FileName);
    }

    [HttpPost("csv")]
    public async Task<ActionResult<StoredReportListItemDto>> SaveCsv(
        [FromBody] SaveStoredReportRequestDto dto,
        CancellationToken cancellationToken)
    {
        var saved = await _reports.SaveCsvAsync(dto.Title, dto.Content, dto.RowCount, cancellationToken);
        return Ok(saved);
    }
}
