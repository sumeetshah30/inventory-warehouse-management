namespace InventorySystem.API.DTOs;
public class StockMovementDto {
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public string SKU { get; set; } = string.Empty;
    public int WarehouseId { get; set; }
    public string WarehouseName { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public string ReferenceNumber { get; set; } = string.Empty;
    public string Notes { get; set; } = string.Empty;
    public decimal UnitCost { get; set; }
    public string CreatedBy { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}
public class CreateMovementDto {
    public int ProductId { get; set; }
    public int WarehouseId { get; set; }
    public string Type { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public int? ToWarehouseId { get; set; }
    public string ReferenceNumber { get; set; } = string.Empty;
    public string Notes { get; set; } = string.Empty;
    public decimal UnitCost { get; set; }
    public string CreatedBy { get; set; } = string.Empty;
}
public class StockLevelDto {
    public int ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public string SKU { get; set; } = string.Empty;
    public int WarehouseId { get; set; }
    public string WarehouseName { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public string Location { get; set; } = string.Empty;
    public int ReorderLevel { get; set; }
    public bool IsLowStock { get; set; }
    public decimal StockValue { get; set; }
}
public class DashboardStatsDto {
    public int TotalProducts { get; set; }
    public int TotalWarehouses { get; set; }
    public int LowStockItems { get; set; }
    public int TotalSuppliers { get; set; }
    public decimal TotalStockValue { get; set; }
    public int PendingPOs { get; set; }
    public int TodayMovements { get; set; }
    public List<StockLevelDto> LowStockAlerts { get; set; } = new();
    public List<StockMovementDto> RecentMovements { get; set; } = new();
}
