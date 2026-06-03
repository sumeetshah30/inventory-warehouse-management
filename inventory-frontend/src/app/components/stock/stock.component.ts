import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
@Component({ selector:'app-stock', standalone:true, imports:[CommonModule,FormsModule],
template:`
<div class="page-header d-flex justify-content-between align-items-center">
  <div><h5 class="mb-0 fw-bold">Stock Movements</h5><p class="text-muted small mb-0">Receive, dispatch, and transfer stock</p></div>
  <button class="btn btn-primary" (click)="showModal=true;resetForm()"><i class="bi bi-plus-lg"></i> New Movement</button>
</div>
<div class="content-area">
  <ul class="nav nav-tabs mb-3">
    <li class="nav-item"><button class="nav-link" [class.active]="tab==='movements'" (click)="tab='movements'">Movements</button></li>
    <li class="nav-item"><button class="nav-link" [class.active]="tab==='levels'" (click)="tab='levels'">Stock Levels</button></li>
  </ul>
  <div *ngIf="tab==='movements'" class="card">
    <div class="table-responsive">
      <table class="table data-table mb-0">
        <thead><tr><th class="ps-4">Product</th><th>Type</th><th>Warehouse</th><th>Quantity</th><th>Reference</th><th>By</th><th>Date</th></tr></thead>
        <tbody>
          <tr *ngFor="let m of movements">
            <td class="ps-4"><div class="fw-semibold small">{{ m.productName }}</div><div class="text-muted font-monospace" style="font-size:.7rem">{{ m.sku }}</div></td>
            <td><span class="movement-badge badge-{{ m.type.toLowerCase() }}">{{ m.type }}</span></td>
            <td class="small">{{ m.warehouseName }}</td>
            <td class="fw-bold">{{ m.quantity }}</td>
            <td class="small text-muted">{{ m.referenceNumber || '—' }}</td>
            <td class="small">{{ m.createdBy }}</td>
            <td class="small text-muted">{{ m.createdAt | date:'dd MMM HH:mm' }}</td>
          </tr>
          <tr *ngIf="movements.length===0"><td colspan="7" class="text-center text-muted py-5">No movements yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <div *ngIf="tab==='levels'" class="card">
    <div class="table-responsive">
      <table class="table data-table mb-0">
        <thead><tr><th class="ps-4">Product</th><th>SKU</th><th>Warehouse</th><th>Quantity</th><th>Location</th><th>Status</th><th>Value</th></tr></thead>
        <tbody>
          <tr *ngFor="let s of levels" [class.stock-low]="s.isLowStock">
            <td class="ps-4 fw-semibold small">{{ s.productName }}</td>
            <td class="font-monospace small text-muted">{{ s.sku }}</td>
            <td class="small">{{ s.warehouseName }}</td>
            <td><span class="badge" [class.bg-success]="!s.isLowStock" [class.bg-danger]="s.isLowStock">{{ s.quantity }}</span></td>
            <td class="small text-muted">{{ s.location || '—' }}</td>
            <td><span class="badge" [class.bg-danger]="s.isLowStock" [class.bg-success]="!s.isLowStock">{{ s.isLowStock ? 'Low Stock' : 'OK' }}</span></td>
            <td class="small fw-semibold">₹{{ s.stockValue | number:'1.0-0' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
<div class="modal d-block" *ngIf="showModal" style="background:rgba(0,0,0,0.5)">
  <div class="modal-dialog"><div class="modal-content">
    <div class="modal-header"><h5 class="modal-title">New Stock Movement</h5><button class="btn-close" (click)="showModal=false"></button></div>
    <div class="modal-body">
      <div class="row g-3">
        <div class="col-12"><label class="form-label small fw-semibold">Product *</label>
          <select class="form-select" [(ngModel)]="form.productId"><option [value]="0" disabled>Select product</option><option *ngFor="let p of products" [value]="p.id">{{ p.name }} ({{ p.sku }})</option></select>
        </div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Warehouse *</label>
          <select class="form-select" [(ngModel)]="form.warehouseId"><option [value]="0" disabled>Select warehouse</option><option *ngFor="let w of warehouses" [value]="w.id">{{ w.name }}</option></select>
        </div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Movement Type *</label>
          <select class="form-select" [(ngModel)]="form.type">
            <option>GoodsReceipt</option><option>Dispatch</option><option>Transfer</option><option>Adjustment</option><option>Return</option>
          </select>
        </div>
        <div *ngIf="form.type==='Transfer'" class="col-12"><label class="form-label small fw-semibold">To Warehouse</label>
          <select class="form-select" [(ngModel)]="form.toWarehouseId"><option [value]="null">Select destination</option><option *ngFor="let w of warehouses" [value]="w.id">{{ w.name }}</option></select>
        </div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Quantity *</label><input type="number" class="form-control" [(ngModel)]="form.quantity"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Unit Cost (₹)</label><input type="number" class="form-control" [(ngModel)]="form.unitCost"/></div>
        <div class="col-12"><label class="form-label small fw-semibold">Reference Number</label><input class="form-control" [(ngModel)]="form.referenceNumber" placeholder="GRN-001, SO-001..."/></div>
        <div class="col-12"><label class="form-label small fw-semibold">Notes</label><textarea class="form-control" rows="2" [(ngModel)]="form.notes"></textarea></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary btn-sm" (click)="showModal=false">Cancel</button>
      <button class="btn btn-primary btn-sm" (click)="save()">Record Movement</button>
    </div>
  </div></div>
</div>`})
export class StockComponent implements OnInit {
  movements:any[]=[]; levels:any[]=[]; products:any[]=[]; warehouses:any[]=[]; tab='movements'; showModal=false; form:any={};
  constructor(private api:ApiService, private auth:AuthService) {}
  ngOnInit() { this.api.getMovements().subscribe(m=>this.movements=m); this.api.getStockLevels().subscribe(s=>this.levels=s); this.api.getProducts().subscribe(p=>this.products=p); this.api.getWarehouses().subscribe(w=>this.warehouses=w); }
  resetForm() { this.form={productId:0,warehouseId:0,type:'GoodsReceipt',quantity:1,unitCost:0,referenceNumber:'',notes:'',toWarehouseId:null,createdBy:this.auth.getUser()?.name||'System'}; }
  save() { this.api.createMovement(this.form).subscribe(()=>{ this.api.getMovements().subscribe(m=>this.movements=m); this.api.getStockLevels().subscribe(s=>this.levels=s); this.showModal=false; }); }
}