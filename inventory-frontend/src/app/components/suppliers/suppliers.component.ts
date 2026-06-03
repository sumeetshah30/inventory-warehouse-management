import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
@Component({ selector:'app-suppliers', standalone:true, imports:[CommonModule,FormsModule],
template:`
<div class="page-header d-flex justify-content-between align-items-center">
  <div><h5 class="mb-0 fw-bold">Suppliers</h5><p class="text-muted small mb-0">Manage supplier directory</p></div>
  <button class="btn btn-primary" (click)="showModal=true;editing=null;resetForm()"><i class="bi bi-plus-lg"></i> Add Supplier</button>
</div>
<div class="content-area">
  <div class="row g-3">
    <div class="col-md-4" *ngFor="let s of suppliers">
      <div class="card p-3 h-100">
        <div class="d-flex align-items-center gap-2 mb-3">
          <div class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold" style="width:40px;height:40px;background:#0f766e;flex-shrink:0">{{ s.name[0].toUpperCase() }}</div>
          <div><div class="fw-semibold small">{{ s.name }}</div><div class="text-muted" style="font-size:.72rem">{{ s.email }}</div></div>
        </div>
        <div class="small text-muted mb-1"><i class="bi bi-person me-1"></i>{{ s.contactPerson }}</div>
        <div class="small text-muted mb-1"><i class="bi bi-telephone me-1"></i>{{ s.phone }}</div>
        <div class="small text-muted mb-2"><i class="bi bi-clock me-1"></i>Lead time: {{ s.leadTimeDays }} days</div>
        <div class="row g-2 text-center mt-auto">
          <div class="col-6"><div class="small text-muted">Products</div><div class="fw-bold">{{ s.totalProducts }}</div></div>
          <div class="col-6"><div class="small text-muted">Orders</div><div class="fw-bold">{{ s.totalOrders }}</div></div>
        </div>
        <button class="btn btn-sm btn-outline-primary mt-2" (click)="edit(s)"><i class="bi bi-pencil"></i> Edit</button>
      </div>
    </div>
  </div>
</div>
<div class="modal d-block" *ngIf="showModal" style="background:rgba(0,0,0,0.5)">
  <div class="modal-dialog modal-lg"><div class="modal-content">
    <div class="modal-header"><h5 class="modal-title">{{ editing ? 'Edit' : 'Add' }} Supplier</h5><button class="btn-close" (click)="showModal=false"></button></div>
    <div class="modal-body">
      <div class="row g-3">
        <div class="col-md-6"><label class="form-label small fw-semibold">Company Name *</label><input class="form-control" [(ngModel)]="form.name"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Contact Person</label><input class="form-control" [(ngModel)]="form.contactPerson"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Email</label><input class="form-control" [(ngModel)]="form.email"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Phone</label><input class="form-control" [(ngModel)]="form.phone"/></div>
        <div class="col-md-8"><label class="form-label small fw-semibold">Address</label><input class="form-control" [(ngModel)]="form.address"/></div>
        <div class="col-md-4"><label class="form-label small fw-semibold">Lead Time (days)</label><input type="number" class="form-control" [(ngModel)]="form.leadTimeDays"/></div>
        <div class="col-12"><label class="form-label small fw-semibold">GST Number</label><input class="form-control" [(ngModel)]="form.gstNumber"/></div>
      </div>
    </div>
    <div class="modal-footer"><button class="btn btn-secondary btn-sm" (click)="showModal=false">Cancel</button><button class="btn btn-primary btn-sm" (click)="save()">{{ editing ? 'Update' : 'Create' }}</button></div>
  </div></div>
</div>`})
export class SuppliersComponent implements OnInit {
  suppliers:any[]=[]; showModal=false; editing:any=null; form:any={};
  constructor(private api:ApiService) {}
  ngOnInit() { this.api.getSuppliers().subscribe(s=>this.suppliers=s); }
  resetForm() { this.form={name:'',contactPerson:'',email:'',phone:'',address:'',gstNumber:'',leadTimeDays:7}; }
  edit(s:any) { this.editing=s; this.form={...s}; this.showModal=true; }
  save() { const r=this.editing?this.api.updateSupplier(this.editing.id,this.form):this.api.createSupplier(this.form); r.subscribe(()=>{ this.api.getSuppliers().subscribe(s=>this.suppliers=s); this.showModal=false; }); }
}