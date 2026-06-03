import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
@Component({ selector:'app-products', standalone:true, imports:[CommonModule,FormsModule],
template:`
<div class="page-header d-flex justify-content-between align-items-center">
  <div><h5 class="mb-0 fw-bold">Products</h5><p class="text-muted small mb-0">Manage your product catalog</p></div>
  <button class="btn btn-primary" (click)="showModal=true;editing=null;resetForm()"><i class="bi bi-plus-lg"></i> Add Product</button>
</div>
<div class="content-area">
  <div class="card p-3 mb-3"><input class="form-control" style="max-width:300px" placeholder="Search products..." [(ngModel)]="search"/></div>
  <div class="card">
    <div class="table-responsive">
      <table class="table data-table mb-0">
        <thead><tr><th class="ps-4">Product</th><th>SKU</th><th>Category</th><th>Unit Price</th><th>Cost</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          <tr *ngFor="let p of filtered" [class.stock-low]="p.isLowStock">
            <td class="ps-4"><div class="fw-semibold small">{{ p.name }}</div><div class="text-muted" style="font-size:.72rem">{{ p.unit }}</div></td>
            <td class="font-monospace small">{{ p.sku }}</td>
            <td class="small">{{ p.categoryName }}</td>
            <td class="fw-semibold">₹{{ p.unitPrice | number:'1.2-2' }}</td>
            <td class="text-muted small">₹{{ p.costPrice | number:'1.2-2' }}</td>
            <td>
              <span class="badge" [class.bg-success]="!p.isLowStock" [class.bg-danger]="p.isLowStock">{{ p.totalStock }}</span>
              <div class="text-muted" style="font-size:.7rem">RL: {{ p.reorderLevel }}</div>
            </td>
            <td><span class="badge" [class.bg-success]="p.isActive" [class.bg-secondary]="!p.isActive">{{ p.isActive ? 'Active' : 'Inactive' }}</span></td>
            <td><button class="btn btn-sm btn-light border" (click)="edit(p)"><i class="bi bi-pencil"></i></button></td>
          </tr>
          <tr *ngIf="filtered.length===0"><td colspan="8" class="text-center text-muted py-5">No products found</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
<!-- Modal -->
<div class="modal d-block" *ngIf="showModal" style="background:rgba(0,0,0,0.5)">
  <div class="modal-dialog modal-lg"><div class="modal-content">
    <div class="modal-header"><h5 class="modal-title">{{ editing ? 'Edit' : 'Add' }} Product</h5><button class="btn-close" (click)="showModal=false"></button></div>
    <div class="modal-body">
      <div class="row g-3">
        <div class="col-md-8"><label class="form-label small fw-semibold">Product Name *</label><input class="form-control" [(ngModel)]="form.name"/></div>
        <div class="col-md-4"><label class="form-label small fw-semibold">SKU *</label><input class="form-control" [(ngModel)]="form.sku"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Category</label>
          <select class="form-select" [(ngModel)]="form.categoryId"><option *ngFor="let c of categories" [value]="c.id">{{ c.name }}</option></select>
        </div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Unit</label><input class="form-control" [(ngModel)]="form.unit"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Unit Price (₹)</label><input type="number" class="form-control" [(ngModel)]="form.unitPrice"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Cost Price (₹)</label><input type="number" class="form-control" [(ngModel)]="form.costPrice"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Reorder Level</label><input type="number" class="form-control" [(ngModel)]="form.reorderLevel"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Reorder Quantity</label><input type="number" class="form-control" [(ngModel)]="form.reorderQuantity"/></div>
        <div class="col-12"><label class="form-label small fw-semibold">Description</label><textarea class="form-control" rows="2" [(ngModel)]="form.description"></textarea></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary btn-sm" (click)="showModal=false">Cancel</button>
      <button class="btn btn-primary btn-sm" (click)="save()">{{ editing ? 'Update' : 'Create' }}</button>
    </div>
  </div></div>
</div>`})
export class ProductsComponent implements OnInit {
  products:any[]=[]; categories:any[]=[]; search=''; showModal=false; editing:any=null;
  form:any={};
  constructor(private api:ApiService) {}
  ngOnInit() { this.load(); this.api.getCategories().subscribe(c=>this.categories=c); }
  load() { this.api.getProducts().subscribe(p=>this.products=p); }
  get filtered() { return this.products.filter(p=>p.name.toLowerCase().includes(this.search.toLowerCase())||p.sku.toLowerCase().includes(this.search.toLowerCase())); }
  resetForm() { this.form={name:'',sku:'',description:'',categoryId:1,unitPrice:0,costPrice:0,unit:'pcs',reorderLevel:10,reorderQuantity:50}; }
  edit(p:any) { this.editing=p; this.form={...p}; this.showModal=true; }
  save() { const req=this.editing?this.api.updateProduct(this.editing.id,this.form):this.api.createProduct(this.form); req.subscribe(()=>{this.load();this.showModal=false;}); }
}