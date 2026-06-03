import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
@Component({ selector:'app-dashboard', standalone:true, imports:[CommonModule,RouterLink],
template:`
<div class="page-header d-flex justify-content-between align-items-center">
  <div><h5 class="mb-0 fw-bold">Dashboard</h5><p class="text-muted small mb-0">Warehouse overview & key metrics</p></div>
  <a routerLink="/stock" class="btn btn-primary d-flex align-items-center gap-2"><i class="bi bi-plus-lg"></i> Stock Movement</a>
</div>
<div class="content-area">
  <div *ngIf="loading" class="text-center py-5"><div class="spinner-border text-primary"></div></div>
  <ng-container *ngIf="!loading && stats">
    <div class="row g-4 mb-4">
      <div class="col-md-3"><div class="stat-card card bg-white">
        <div class="d-flex justify-content-between align-items-start mb-2">
          <div class="small text-muted fw-semibold text-uppercase" style="letter-spacing:.05em;font-size:.7rem">Total Products</div>
          <div class="bg-primary bg-opacity-10 rounded-2 p-2"><i class="bi bi-box-seam text-primary"></i></div>
        </div>
        <div class="h4 fw-bold mb-1">{{ stats.totalProducts }}</div>
        <div class="small text-primary">{{ stats.totalWarehouses }} warehouses</div>
      </div></div>
      <div class="col-md-3"><div class="stat-card card bg-white">
        <div class="d-flex justify-content-between align-items-start mb-2">
          <div class="small text-muted fw-semibold text-uppercase" style="letter-spacing:.05em;font-size:.7rem">Stock Value</div>
          <div class="bg-success bg-opacity-10 rounded-2 p-2"><i class="bi bi-currency-rupee text-success"></i></div>
        </div>
        <div class="h4 fw-bold mb-1">₹{{ stats.totalStockValue | number:'1.0-0' }}</div>
        <div class="small text-success">Total inventory value</div>
      </div></div>
      <div class="col-md-3"><div class="stat-card card bg-white">
        <div class="d-flex justify-content-between align-items-start mb-2">
          <div class="small text-muted fw-semibold text-uppercase" style="letter-spacing:.05em;font-size:.7rem">Low Stock Alerts</div>
          <div class="bg-danger bg-opacity-10 rounded-2 p-2"><i class="bi bi-exclamation-triangle text-danger"></i></div>
        </div>
        <div class="h4 fw-bold mb-1">{{ stats.lowStockItems }}</div>
        <div class="small text-danger">Need reordering</div>
      </div></div>
      <div class="col-md-3"><div class="stat-card card bg-white">
        <div class="d-flex justify-content-between align-items-start mb-2">
          <div class="small text-muted fw-semibold text-uppercase" style="letter-spacing:.05em;font-size:.7rem">Pending POs</div>
          <div class="bg-warning bg-opacity-10 rounded-2 p-2"><i class="bi bi-clipboard-check text-warning"></i></div>
        </div>
        <div class="h4 fw-bold mb-1">{{ stats.pendingPOs }}</div>
        <div class="small text-warning">{{ stats.todayMovements }} movements today</div>
      </div></div>
    </div>
    <div class="row g-4">
      <div class="col-md-6"><div class="card p-4">
        <h6 class="fw-bold mb-3 d-flex align-items-center gap-2"><i class="bi bi-exclamation-triangle text-danger"></i> Low Stock Alerts</h6>
        <div class="table-responsive">
          <table class="table table-sm data-table mb-0">
            <thead><tr><th>Product</th><th>SKU</th><th>Stock</th><th>Reorder Level</th></tr></thead>
            <tbody>
              <tr *ngFor="let item of stats.lowStockAlerts" class="stock-low">
                <td class="fw-semibold small">{{ item.productName }}</td>
                <td class="small text-muted">{{ item.sku }}</td>
                <td><span class="badge bg-danger">{{ item.quantity }}</span></td>
                <td class="small text-muted">{{ item.reorderLevel }}</td>
              </tr>
              <tr *ngIf="stats.lowStockAlerts.length===0"><td colspan="4" class="text-center text-muted py-3">All stock levels healthy ✓</td></tr>
            </tbody>
          </table>
        </div>
      </div></div>
      <div class="col-md-6"><div class="card p-4">
        <h6 class="fw-bold mb-3 d-flex align-items-center gap-2"><i class="bi bi-clock-history"></i> Recent Movements</h6>
        <div class="table-responsive">
          <table class="table table-sm data-table mb-0">
            <thead><tr><th>Product</th><th>Type</th><th>Qty</th><th>Date</th></tr></thead>
            <tbody>
              <tr *ngFor="let m of stats.recentMovements">
                <td class="small fw-semibold">{{ m.productName }}</td>
                <td><span class="movement-badge badge-{{ m.type.toLowerCase() }}">{{ m.type }}</span></td>
                <td class="fw-bold">{{ m.quantity }}</td>
                <td class="small text-muted">{{ m.createdAt | date:'dd MMM' }}</td>
              </tr>
              <tr *ngIf="stats.recentMovements.length===0"><td colspan="4" class="text-center text-muted py-3">No movements yet</td></tr>
            </tbody>
          </table>
        </div>
      </div></div>
    </div>
  </ng-container>
</div>`})
export class DashboardComponent implements OnInit {
  stats:any; loading=true;
  constructor(private api:ApiService) {}
  ngOnInit() { this.api.getDashboard().subscribe({ next:(s)=>{ this.stats=s; this.loading=false; }, error:()=>{ this.loading=false; } }); }
}