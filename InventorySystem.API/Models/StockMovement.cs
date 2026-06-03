namespace InventorySystem.API.Models;
public class StockMovement {
    public int Id { get; set; }
    public int ProductId { get; set; }
    public Product Product { get; set; } = null!;
    public int WarehouseId { get; set; }
    public Warehouse Warehouse { get; set; } = null!;
    public MovementType Type { get; set; }
    public int Quantity { get; set; }
    public int? FromWarehouseId { get; set; }
    public int? ToWarehouseId { get; set; }
    public string ReferenceNumber { get; set; } = string.Empty;
    public string Notes { get; set; } = string.Empty;
    public decimal UnitCost { get; set; }
    public int? PurchaseOrderId { get; set; }
    public string CreatedBy { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
public enum MovementType { GoodsReceipt, Dispatch, Transfer, Adjustment, Return }
