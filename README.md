# 📦 Inventory & Warehouse Management System

A full-stack, production-ready Inventory & Warehouse Management System built with **ASP.NET Core Web API**, **Angular 17**, **Entity Framework Core**, **SQL Server**, and **Bootstrap 5**.

![.NET](https://img.shields.io/badge/.NET-8.0-512BD4?style=flat-square&logo=dotnet)
![Angular](https://img.shields.io/badge/Angular-17-DD0031?style=flat-square&logo=angular)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap)
![SQL Server](https://img.shields.io/badge/SQL_Server-2022-CC2927?style=flat-square&logo=microsoftsqlserver)

---

## ✨ Features

- 📦 **Product & SKU Management** — Full product catalog with categories, SKU codes, reorder levels
- 🏭 **Warehouse & Location Tracking** — Multi-warehouse support, zone/aisle/shelf location management
- 📊 **Stock Level Dashboard** — Real-time stock quantities, low-stock alerts, valuation reports
- 📥 **Goods Receipt (GRN)** — Receive stock from suppliers, update quantities automatically
- 📤 **Stock Dispatch** — Issue stock for orders, track outgoing movements
- 🔄 **Stock Transfer** — Move inventory between warehouses with full audit trail
- 🧾 **Purchase Orders** — Raise POs to suppliers, track approval and fulfilment status
- 👥 **Supplier Management** — Supplier profiles, contact details, order history
- 📈 **Reports** — Stock valuation, movement history, top products, reorder report
- 🔐 **JWT Authentication** — Role-based access (Admin / Warehouse Manager / Staff)

---

## 🏗️ Architecture

```
inventory-warehouse-management/
├── InventorySystem.API/               # ASP.NET Core Web API (.NET 8)
│   ├── Controllers/
│   │   ├── AuthController.cs
│   │   ├── ProductsController.cs
│   │   ├── WarehousesController.cs
│   │   ├── StockMovementsController.cs
│   │   ├── PurchaseOrdersController.cs
│   │   └── SuppliersController.cs
│   ├── Models/                        # Domain entities
│   ├── DTOs/                          # Request/Response objects
│   ├── Services/                      # Business logic
│   ├── Interfaces/                    # Service contracts
│   └── Data/                          # EF Core DbContext
│
└── inventory-frontend/                # Angular 17 SPA
    └── src/app/
        ├── components/
        │   ├── dashboard/             # Stock overview & KPIs
        │   ├── products/              # Product catalog
        │   ├── warehouses/            # Warehouse management
        │   ├── stock-movements/       # GRN, dispatch, transfer
        │   ├── purchase-orders/       # PO management
        │   └── suppliers/             # Supplier directory
        ├── services/
        ├── guards/
        └── interceptors/
```

---

## 🚀 Getting Started

### Backend

```bash
cd InventorySystem.API
dotnet restore
# Update connection string in appsettings.json
dotnet ef database update
dotnet run
```

### Frontend

```bash
cd inventory-frontend
npm install
ng serve
```

### Default Login
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@inventory.com | Admin@123 |
| Manager | manager@inventory.com | Manager@123 |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | ASP.NET Core 8 Web API |
| ORM | Entity Framework Core 8 |
| Database | SQL Server |
| Auth | JWT Bearer Tokens |
| Frontend | Angular 17 |
| UI | Bootstrap 5.3 + Bootstrap Icons |
| Architecture | Clean Architecture, SOLID, Repository Pattern |

---

*Built by [Sumeet Shah](https://github.com/sumeetshah30) — Software Engineer*
