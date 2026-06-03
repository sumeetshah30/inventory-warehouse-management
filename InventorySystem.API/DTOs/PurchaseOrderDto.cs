namespace InventorySystem.API.DTOs;
public class PurchaseOrderDto {
    public int Id { get; set; }
    public string PONumber { get; set; } = string.Empty;
    public int SupplierId { get; set; }
    public string SupplierName { get; set; } = string.Empty;
    public int WarehouseId { get; set; }
    public string WarehouseName { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public DateTime OrderDate { get; set; }
    public DateTime? ExpectedDate { get; set; }
    public decimal TotalAmount { get; set; }
    public string Notes { get; set; } = string.Empty;
    public List<POItemDto> Items { get; set; } = new();
}
public class POItemDto {
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public string SKU { get; set; } = string.Empty;
    public int OrderedQty { get; set; }
    public int ReceivedQty { get; set; }
    public decimal UnitCost { get; set; }
    public decimal TotalCost { get; set; }
}
public class CreatePODto {
    public int SupplierId { get; set; }
    public int WarehouseId { get; set; }
    public DateTime OrderDate { get; set; }
    public DateTime? ExpectedDate { get; set; }
    public string Notes { get; set; } = string.Empty;
    public List<CreatePOItemDto> Items { get; set; } = new();
}
public class CreatePOItemDto {
    public int ProductId { get; set; }
    public int OrderedQty { get; set; }
    public decimal UnitCost { get; set; }
}
