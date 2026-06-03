namespace InventorySystem.API.Models;
public class PurchaseOrder {
    public int Id { get; set; }
    public string PONumber { get; set; } = string.Empty;
    public int SupplierId { get; set; }
    public Supplier Supplier { get; set; } = null!;
    public int WarehouseId { get; set; }
    public Warehouse Warehouse { get; set; } = null!;
    public POStatus Status { get; set; } = POStatus.Draft;
    public DateTime OrderDate { get; set; }
    public DateTime? ExpectedDate { get; set; }
    public DateTime? ReceivedDate { get; set; }
    public decimal TotalAmount { get; set; }
    public string Notes { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public ICollection<PurchaseOrderItem> Items { get; set; } = new List<PurchaseOrderItem>();
}
public class PurchaseOrderItem {
    public int Id { get; set; }
    public int PurchaseOrderId { get; set; }
    public PurchaseOrder PurchaseOrder { get; set; } = null!;
    public int ProductId { get; set; }
    public Product Product { get; set; } = null!;
    public int OrderedQty { get; set; }
    public int ReceivedQty { get; set; }
    public decimal UnitCost { get; set; }
    public decimal TotalCost => OrderedQty * UnitCost;
}
public enum POStatus { Draft, Approved, Ordered, PartiallyReceived, Received, Cancelled }
