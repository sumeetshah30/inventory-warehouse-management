using InventorySystem.API.Data;
using InventorySystem.API.DTOs;
using InventorySystem.API.Models;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.API.Services;

public class InventoryService {
    private readonly AppDbContext _ctx;
    public InventoryService(AppDbContext ctx) => _ctx = ctx;

    public async Task<DashboardStatsDto> GetDashboardAsync() {
        var products = await _ctx.Products.Include(p => p.StockLevels).ToListAsync();
        var movements = await _ctx.StockMovements.Include(m => m.Product).Include(m => m.Warehouse).OrderByDescending(m => m.CreatedAt).Take(10).ToListAsync();
        var lowStock = products.Where(p => p.StockLevels.Sum(s => s.Quantity) <= p.ReorderLevel).ToList();

        return new DashboardStatsDto {
            TotalProducts = products.Count,
            TotalWarehouses = await _ctx.Warehouses.CountAsync(),
            LowStockItems = lowStock.Count,
            TotalSuppliers = await _ctx.Suppliers.CountAsync(),
            TotalStockValue = products.Sum(p => p.StockLevels.Sum(s => s.Quantity) * p.CostPrice),
            PendingPOs = await _ctx.PurchaseOrders.CountAsync(po => po.Status == POStatus.Ordered || po.Status == POStatus.Approved),
            TodayMovements = await _ctx.StockMovements.CountAsync(m => m.CreatedAt.Date == DateTime.UtcNow.Date),
            LowStockAlerts = lowStock.Take(5).Select(p => new StockLevelDto {
                ProductId = p.Id, ProductName = p.Name, SKU = p.SKU,
                Quantity = p.StockLevels.Sum(s => s.Quantity),
                ReorderLevel = p.ReorderLevel, IsLowStock = true,
                StockValue = p.StockLevels.Sum(s => s.Quantity) * p.CostPrice
            }).ToList(),
            RecentMovements = movements.Select(m => new StockMovementDto {
                Id = m.Id, ProductId = m.ProductId, ProductName = m.Product?.Name ?? "",
                SKU = m.Product?.SKU ?? "", WarehouseId = m.WarehouseId,
                WarehouseName = m.Warehouse?.Name ?? "", Type = m.Type.ToString(),
                Quantity = m.Quantity, ReferenceNumber = m.ReferenceNumber,
                CreatedBy = m.CreatedBy, CreatedAt = m.CreatedAt
            }).ToList()
        };
    }

    public async Task<StockMovementDto> CreateMovementAsync(CreateMovementDto dto) {
        if (!Enum.TryParse<MovementType>(dto.Type, true, out var type))
            throw new ArgumentException("Invalid movement type");

        var movement = new StockMovement {
            ProductId = dto.ProductId, WarehouseId = dto.WarehouseId,
            Type = type, Quantity = dto.Quantity, ToWarehouseId = dto.ToWarehouseId,
            ReferenceNumber = dto.ReferenceNumber, Notes = dto.Notes,
            UnitCost = dto.UnitCost, CreatedBy = dto.CreatedBy
        };

        // Update stock levels
        var stockLevel = await _ctx.StockLevels.FirstOrDefaultAsync(s => s.ProductId == dto.ProductId && s.WarehouseId == dto.WarehouseId);
        if (stockLevel == null) {
            stockLevel = new StockLevel { ProductId = dto.ProductId, WarehouseId = dto.WarehouseId, Quantity = 0 };
            _ctx.StockLevels.Add(stockLevel);
        }

        if (type == MovementType.GoodsReceipt || type == MovementType.Return)
            stockLevel.Quantity += dto.Quantity;
        else if (type == MovementType.Dispatch)
            stockLevel.Quantity = Math.Max(0, stockLevel.Quantity - dto.Quantity);
        else if (type == MovementType.Transfer && dto.ToWarehouseId.HasValue) {
            stockLevel.Quantity = Math.Max(0, stockLevel.Quantity - dto.Quantity);
            var destLevel = await _ctx.StockLevels.FirstOrDefaultAsync(s => s.ProductId == dto.ProductId && s.WarehouseId == dto.ToWarehouseId);
            if (destLevel == null) {
                destLevel = new StockLevel { ProductId = dto.ProductId, WarehouseId = dto.ToWarehouseId.Value, Quantity = 0 };
                _ctx.StockLevels.Add(destLevel);
            }
            destLevel.Quantity += dto.Quantity;
        } else if (type == MovementType.Adjustment)
            stockLevel.Quantity = Math.Max(0, stockLevel.Quantity + dto.Quantity);

        stockLevel.LastUpdated = DateTime.UtcNow;
        _ctx.StockMovements.Add(movement);
        await _ctx.SaveChangesAsync();

        var product = await _ctx.Products.FindAsync(dto.ProductId);
        var warehouse = await _ctx.Warehouses.FindAsync(dto.WarehouseId);
        return new StockMovementDto {
            Id = movement.Id, ProductId = movement.ProductId, ProductName = product?.Name ?? "",
            SKU = product?.SKU ?? "", WarehouseId = movement.WarehouseId,
            WarehouseName = warehouse?.Name ?? "", Type = movement.Type.ToString(),
            Quantity = movement.Quantity, ReferenceNumber = movement.ReferenceNumber,
            CreatedBy = movement.CreatedBy, CreatedAt = movement.CreatedAt
        };
    }

    public async Task<IEnumerable<StockLevelDto>> GetStockLevelsAsync() {
        var levels = await _ctx.StockLevels.Include(s => s.Product).Include(s => s.Warehouse).ToListAsync();
        return levels.Select(s => new StockLevelDto {
            ProductId = s.ProductId, ProductName = s.Product?.Name ?? "",
            SKU = s.Product?.SKU ?? "", WarehouseId = s.WarehouseId,
            WarehouseName = s.Warehouse?.Name ?? "", Quantity = s.Quantity,
            Location = s.Location, ReorderLevel = s.Product?.ReorderLevel ?? 0,
            IsLowStock = s.Quantity <= (s.Product?.ReorderLevel ?? 0),
            StockValue = s.Quantity * (s.Product?.CostPrice ?? 0)
        });
    }
}
