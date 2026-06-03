using InventorySystem.API.DTOs;
using InventorySystem.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using InventorySystem.API.Data;
using InventorySystem.API.Models;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.API.Controllers;

[ApiController, Route("api/[controller]"), Authorize]
public class StockMovementsController : ControllerBase {
    private readonly InventoryService _svc;
    private readonly AppDbContext _ctx;
    public StockMovementsController(InventoryService svc, AppDbContext ctx) { _svc = svc; _ctx = ctx; }

    [HttpGet("dashboard")] public async Task<IActionResult> Dashboard() => Ok(await _svc.GetDashboardAsync());
    [HttpGet("levels")] public async Task<IActionResult> Levels() => Ok(await _svc.GetStockLevelsAsync());

    [HttpGet]
    public async Task<IActionResult> GetAll() {
        var movements = await _ctx.StockMovements.Include(m => m.Product).Include(m => m.Warehouse).OrderByDescending(m => m.CreatedAt).Take(100).ToListAsync();
        return Ok(movements.Select(m => new StockMovementDto {
            Id = m.Id, ProductId = m.ProductId, ProductName = m.Product?.Name ?? "",
            SKU = m.Product?.SKU ?? "", WarehouseId = m.WarehouseId,
            WarehouseName = m.Warehouse?.Name ?? "", Type = m.Type.ToString(),
            Quantity = m.Quantity, ReferenceNumber = m.ReferenceNumber,
            Notes = m.Notes, UnitCost = m.UnitCost, CreatedBy = m.CreatedBy, CreatedAt = m.CreatedAt
        }));
    }

    [HttpPost] public async Task<IActionResult> Create([FromBody] CreateMovementDto dto) {
        var result = await _svc.CreateMovementAsync(dto);
        return CreatedAtAction(nameof(GetAll), result);
    }
}
