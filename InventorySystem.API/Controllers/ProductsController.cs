using InventorySystem.API.Data;
using InventorySystem.API.DTOs;
using InventorySystem.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.API.Controllers;

[ApiController, Route("api/[controller]"), Authorize]
public class ProductsController : ControllerBase {
    private readonly AppDbContext _ctx;
    public ProductsController(AppDbContext ctx) => _ctx = ctx;

    [HttpGet]
    public async Task<IActionResult> GetAll() {
        var products = await _ctx.Products.Include(p => p.Category).Include(p => p.Supplier).Include(p => p.StockLevels).ToListAsync();
        return Ok(products.Select(p => new ProductDto {
            Id = p.Id, Name = p.Name, SKU = p.SKU, Description = p.Description,
            CategoryId = p.CategoryId, CategoryName = p.Category?.Name ?? "",
            SupplierId = p.SupplierId, SupplierName = p.Supplier?.Name ?? "",
            UnitPrice = p.UnitPrice, CostPrice = p.CostPrice, Unit = p.Unit,
            ReorderLevel = p.ReorderLevel, ReorderQuantity = p.ReorderQuantity, IsActive = p.IsActive,
            TotalStock = p.StockLevels.Sum(s => s.Quantity),
            IsLowStock = p.StockLevels.Sum(s => s.Quantity) <= p.ReorderLevel,
            StockValue = p.StockLevels.Sum(s => s.Quantity) * p.CostPrice
        }));
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateProductDto dto) {
        var product = new Product {
            Name = dto.Name, SKU = dto.SKU, Description = dto.Description,
            CategoryId = dto.CategoryId, SupplierId = dto.SupplierId,
            UnitPrice = dto.UnitPrice, CostPrice = dto.CostPrice, Unit = dto.Unit,
            ReorderLevel = dto.ReorderLevel, ReorderQuantity = dto.ReorderQuantity
        };
        _ctx.Products.Add(product);
        await _ctx.SaveChangesAsync();
        return CreatedAtAction(nameof(GetAll), new { id = product.Id }, product);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] CreateProductDto dto) {
        var p = await _ctx.Products.FindAsync(id);
        if (p == null) return NotFound();
        p.Name = dto.Name; p.SKU = dto.SKU; p.Description = dto.Description;
        p.CategoryId = dto.CategoryId; p.SupplierId = dto.SupplierId;
        p.UnitPrice = dto.UnitPrice; p.CostPrice = dto.CostPrice; p.Unit = dto.Unit;
        p.ReorderLevel = dto.ReorderLevel; p.ReorderQuantity = dto.ReorderQuantity;
        await _ctx.SaveChangesAsync();
        return Ok(p);
    }

    [HttpGet("categories")]
    public async Task<IActionResult> GetCategories() => Ok(await _ctx.Categories.ToListAsync());
}
