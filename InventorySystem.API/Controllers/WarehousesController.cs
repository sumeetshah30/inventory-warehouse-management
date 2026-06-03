using InventorySystem.API.Data;
using InventorySystem.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.API.Controllers;

[ApiController, Route("api/[controller]"), Authorize]
public class WarehousesController : ControllerBase {
    private readonly AppDbContext _ctx;
    public WarehousesController(AppDbContext ctx) => _ctx = ctx;

    [HttpGet] public async Task<IActionResult> GetAll() => Ok(await _ctx.Warehouses.ToListAsync());

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Warehouse dto) {
        var w = new Warehouse { Name = dto.Name, Code = dto.Code, Address = dto.Address, City = dto.City, ManagerName = dto.ManagerName };
        _ctx.Warehouses.Add(w);
        await _ctx.SaveChangesAsync();
        return CreatedAtAction(nameof(GetAll), new { id = w.Id }, w);
    }
}
