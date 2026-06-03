using InventorySystem.API.Data;
using InventorySystem.API.DTOs;
using InventorySystem.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.API.Controllers;

[ApiController, Route("api/[controller]"), Authorize]
public class SuppliersController : ControllerBase {
    private readonly AppDbContext _ctx;
    public SuppliersController(AppDbContext ctx) => _ctx = ctx;

    [HttpGet]
    public async Task<IActionResult> GetAll() {
        var suppliers = await _ctx.Suppliers.Include(s => s.Products).Include(s => s.PurchaseOrders).ToListAsync();
        return Ok(suppliers.Select(s => new SupplierDto {
            Id = s.Id, Name = s.Name, ContactPerson = s.ContactPerson, Email = s.Email,
            Phone = s.Phone, Address = s.Address, GSTNumber = s.GSTNumber,
            LeadTimeDays = s.LeadTimeDays, IsActive = s.IsActive,
            TotalProducts = s.Products.Count, TotalOrders = s.PurchaseOrders.Count
        }));
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateSupplierDto dto) {
        var s = new Supplier {
            Name = dto.Name, ContactPerson = dto.ContactPerson, Email = dto.Email,
            Phone = dto.Phone, Address = dto.Address, GSTNumber = dto.GSTNumber, LeadTimeDays = dto.LeadTimeDays
        };
        _ctx.Suppliers.Add(s);
        await _ctx.SaveChangesAsync();
        return CreatedAtAction(nameof(GetAll), new { id = s.Id }, s);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] CreateSupplierDto dto) {
        var s = await _ctx.Suppliers.FindAsync(id);
        if (s == null) return NotFound();
        s.Name = dto.Name; s.ContactPerson = dto.ContactPerson; s.Email = dto.Email;
        s.Phone = dto.Phone; s.Address = dto.Address; s.GSTNumber = dto.GSTNumber; s.LeadTimeDays = dto.LeadTimeDays;
        await _ctx.SaveChangesAsync();
        return Ok(s);
    }
}
