using InventorySystem.API.Data;
using InventorySystem.API.DTOs;
using InventorySystem.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.API.Controllers;

[ApiController, Route("api/[controller]"), Authorize]
public class PurchaseOrdersController : ControllerBase {
    private readonly AppDbContext _ctx;
    public PurchaseOrdersController(AppDbContext ctx) => _ctx = ctx;

    [HttpGet]
    public async Task<IActionResult> GetAll() {
        var pos = await _ctx.PurchaseOrders.Include(p => p.Supplier).Include(p => p.Warehouse).Include(p => p.Items).ThenInclude(i => i.Product).OrderByDescending(p => p.CreatedAt).ToListAsync();
        return Ok(pos.Select(MapToDto));
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreatePODto dto) {
        var count = await _ctx.PurchaseOrders.CountAsync();
        var po = new PurchaseOrder {
            PONumber = $"PO-{DateTime.UtcNow.Year}-{(count + 1):D4}",
            SupplierId = dto.SupplierId, WarehouseId = dto.WarehouseId,
            OrderDate = dto.OrderDate, ExpectedDate = dto.ExpectedDate,
            Notes = dto.Notes, Status = POStatus.Draft,
            Items = dto.Items.Select(i => new PurchaseOrderItem {
                ProductId = i.ProductId, OrderedQty = i.OrderedQty, UnitCost = i.UnitCost
            }).ToList()
        };
        po.TotalAmount = po.Items.Sum(i => i.OrderedQty * i.UnitCost);
        _ctx.PurchaseOrders.Add(po);
        await _ctx.SaveChangesAsync();
        return CreatedAtAction(nameof(GetAll), new { id = po.Id }, MapToDto(po));
    }

    [HttpPatch("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] string status) {
        var po = await _ctx.PurchaseOrders.FindAsync(id);
        if (po == null) return NotFound();
        if (Enum.TryParse<POStatus>(status, true, out var s)) { po.Status = s; await _ctx.SaveChangesAsync(); }
        return Ok(po);
    }

    private static PurchaseOrderDto MapToDto(PurchaseOrder p) => new() {
        Id = p.Id, PONumber = p.PONumber, SupplierId = p.SupplierId,
        SupplierName = p.Supplier?.Name ?? "", WarehouseId = p.WarehouseId,
        WarehouseName = p.Warehouse?.Name ?? "", Status = p.Status.ToString(),
        OrderDate = p.OrderDate, ExpectedDate = p.ExpectedDate,
        TotalAmount = p.TotalAmount, Notes = p.Notes,
        Items = p.Items?.Select(i => new POItemDto {
            Id = i.Id, ProductId = i.ProductId, ProductName = i.Product?.Name ?? "",
            SKU = i.Product?.SKU ?? "", OrderedQty = i.OrderedQty,
            ReceivedQty = i.ReceivedQty, UnitCost = i.UnitCost,
            TotalCost = i.OrderedQty * i.UnitCost
        }).ToList() ?? new()
    };
}
