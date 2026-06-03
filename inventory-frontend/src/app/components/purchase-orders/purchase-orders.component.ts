import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
@Component({ selector:'app-purchase-orders', standalone:true, imports:[CommonModule,FormsModule],
template:`
<div class="page-header d-flex justify-content-between align-items-center">
  <div><h5 class="mb-0 fw-bold">Purchase Orders</h5><p class="text-muted small mb-0">Manage procurement</p></div>
  <button class="btn btn-primary" (click)="showModal=true;resetForm()"><i class="bi bi-plus-lg"></i> New PO</button>
</div>
<div class="content-area">
  <div class="card">
    <div class="table-responsive">
      <table class="table data-table mb-0">
        <thead><tr><th class="ps-4">PO Number</th><th>Supplier</th><th>Warehouse</th><th>Order Date</th><th>Expected</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let po of orders">
            <td class="ps-4 fw-semibold font-monospace small">{{ po.poNumber }}</td>
            <td class="small fw-semibold">{{ po.supplierName }}</td>
            <td class="small text-muted">{{ po.warehouseName }}</td>
            <td class="small">{{ po.orderDate | date:'dd MMM yyyy' }}</td>
            <td class="small">{{ po.expectedDate ? (po.expectedDate | date:'dd MMM yyyy') : '—' }}</td>
            <td class="fw-bold">₹{{ po.totalAmount | number:'1.0-0' }}</td>
            <td><span class="badge" [ngClass]="statusClass(po.status)">{{ po.status }}</span></td>
            <td>
              <select class="form-select form-select-sm" style="width:130px" (change)="changeStatus(po.id,$any($event.target).value)">
                <option value="">Change status</option>
                <option>Approved</option><option>Ordered</option><option>Received</option><option>Cancelled</option>
              </select>
            </td>
          </tr>
          <tr *ngIf="orders.length===0"><td colspan="8" class="text-center text-muted py-5">No purchase orders yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
<div class="modal d-block" *ngIf="showModal" style="background:rgba(0,0,0,0.5)">
  <div class="modal-dialog modal-lg"><div class="modal-content">
    <div class="modal-header"><h5 class="modal-title">New Purchase Order</h5><button class="btn-close" (click)="showModal=false"></button></div>
    <div class="modal-body">
      <div class="row g-3 mb-3">
        <div class="col-md-6"><label class="form-label small fw-semibold">Supplier *</label>
          <select class="form-select" [(ngModel)]="form.supplierId"><option [value]="0" disabled>Select supplier</option><option *ngFor="let s of suppliers" [value]="s.id">{{ s.name }}</option></select>
        </div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Warehouse *</label>
          <select class="form-select" [(ngModel)]="form.warehouseId"><option [value]="0" disabled>Select warehouse</option><option *ngFor="let w of warehouses" [value]="w.id">{{ w.name }}</option></select>
        </div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Order Date</label><input type="date" class="form-control" [(ngModel)]="form.orderDate"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Expected Date</label><input type="date" class="form-control" [(ngModel)]="form.expectedDate"/></div>
        <div class="col-12"><label class="form-label small fw-semibold">Notes</label><textarea class="form-control" rows="2" [(ngModel)]="form.notes"></textarea></div>
      </div>
      <h6 class="fw-bold mb-2">Line Items</h6>
      <div *ngFor="let item of form.items; let i=index" class="row g-2 mb-2 align-items-center">
        <div class="col-md-5">
          <select class="form-select form-select-sm" [(ngModel)]="item.productId"><option [value]="0" disabled>Select product</option><option *ngFor="let p of products" [value]="p.id">{{ p.name }}</option></select>
        </div>
        <div class="col-md-3"><input type="number" class="form-control form-control-sm" placeholder="Qty" [(ngModel)]="item.orderedQty"/></div>
        <div class="col-md-3"><input type="number" class="form-control form-control-sm" placeholder="Unit cost ₹" [(ngModel)]="item.unitCost"/></div>
        <div class="col-md-1"><button class="btn btn-sm btn-link text-danger" (click)="form.items.splice(i,1)"><i class="bi bi-x"></i></button></div>
      </div>
      <button class="btn btn-sm btn-outline-primary" (click)="form.items.push({productId:0,orderedQty:1,unitCost:0})"><i class="bi bi-plus"></i> Add Item</button>
    </div>
    <div class="modal-footer"><button class="btn btn-secondary btn-sm" (click)="showModal=false">Cancel</button><button class="btn btn-primary btn-sm" (click)="save()">Create PO</button></div>
  </div></div>
</div>`})
export class PurchaseOrdersComponent implements OnInit {
  orders:any[]=[]; suppliers:any[]=[]; warehouses:any[]=[]; products:any[]=[]; showModal=false; form:any={};
  constructor(private api:ApiService) {}
  ngOnInit() { this.load(); this.api.getSuppliers().subscribe(s=>this.suppliers=s); this.api.getWarehouses().subscribe(w=>this.warehouses=w); this.api.getProducts().subscribe(p=>this.products=p); }
  load() { this.api.getPOs().subscribe(o=>this.orders=o); }
  resetForm() { this.form={supplierId:0,warehouseId:0,orderDate:new Date().toISOString().split('T')[0],expectedDate:'',notes:'',items:[{productId:0,orderedQty:1,unitCost:0}]}; }
  save() { this.api.createPO(this.form).subscribe(()=>{ this.load(); this.showModal=false; }); }
  changeStatus(id:number,status:string) { if(status) this.api.updatePOStatus(id,status).subscribe(()=>this.load()); }
  statusClass(s:string) { return {'bg-secondary':s==='Draft','bg-primary':s==='Approved','bg-info':s==='Ordered','bg-warning':s==='PartiallyReceived','bg-success':s==='Received','bg-danger':s==='Cancelled'}; }
}