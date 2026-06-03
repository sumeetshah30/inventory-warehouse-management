namespace InventorySystem.API.DTOs;
public class SupplierDto {
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string ContactPerson { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string GSTNumber { get; set; } = string.Empty;
    public int LeadTimeDays { get; set; }
    public bool IsActive { get; set; }
    public int TotalProducts { get; set; }
    public int TotalOrders { get; set; }
}
public class CreateSupplierDto {
    public string Name { get; set; } = string.Empty;
    public string ContactPerson { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string GSTNumber { get; set; } = string.Empty;
    public int LeadTimeDays { get; set; } = 7;
}
