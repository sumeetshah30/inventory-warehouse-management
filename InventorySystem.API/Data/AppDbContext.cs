using InventorySystem.API.Models;
using Microsoft.EntityFrameworkCore;

namespace InventorySystem.API.Data;

public class AppDbContext : DbContext {
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Warehouse> Warehouses => Set<Warehouse>();
    public DbSet<StockLevel> StockLevels => Set<StockLevel>();
    public DbSet<StockMovement> StockMovements => Set<StockMovement>();
    public DbSet<Supplier> Suppliers => Set<Supplier>();
    public DbSet<PurchaseOrder> PurchaseOrders => Set<PurchaseOrder>();
    public DbSet<PurchaseOrderItem> PurchaseOrderItems => Set<PurchaseOrderItem>();
    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder mb) {
        base.OnModelCreating(mb);
        mb.Entity<StockLevel>().HasIndex(s => new { s.ProductId, s.WarehouseId }).IsUnique();
        mb.Entity<Product>().Property(p => p.UnitPrice).HasPrecision(18,2);
        mb.Entity<Product>().Property(p => p.CostPrice).HasPrecision(18,2);
        mb.Entity<StockMovement>().Property(s => s.UnitCost).HasPrecision(18,2);
        mb.Entity<PurchaseOrder>().Property(p => p.TotalAmount).HasPrecision(18,2);
        mb.Entity<PurchaseOrderItem>().Property(p => p.UnitCost).HasPrecision(18,2);

        mb.Entity<Category>().HasData(
            new Category { Id=1, Name="Electronics", Description="Electronic components and devices" },
            new Category { Id=2, Name="Raw Materials", Description="Manufacturing raw materials" },
            new Category { Id=3, Name="Finished Goods", Description="Ready for dispatch products" },
            new Category { Id=4, Name="Packaging", Description="Packaging materials" }
        );
        mb.Entity<Warehouse>().HasData(
            new Warehouse { Id=1, Name="Main Warehouse", Code="WH-01", Address="123 Industrial Area", City="Bengaluru", ManagerName="Sumeet Shah", IsActive=true },
            new Warehouse { Id=2, Name="Secondary Store", Code="WH-02", Address="456 Logistics Park", City="Pune", ManagerName="Manager B", IsActive=true }
        );
        mb.Entity<User>().HasData(
            new User { Id=1, Name="Admin", Email="admin@inventory.com", PasswordHash=BCrypt.Net.BCrypt.HashPassword("Admin@123"), Role=UserRole.Admin },
            new User { Id=2, Name="Manager", Email="manager@inventory.com", PasswordHash=BCrypt.Net.BCrypt.HashPassword("Manager@123"), Role=UserRole.Manager }
        );
    }
}
