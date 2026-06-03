import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
@Component({ selector:'app-warehouses', standalone:true, imports:[CommonModule,FormsModule],
template:`
<div class="page-header d-flex justify-content-between align-items-center">
  <div><h5 class="mb-0 fw-bold">Warehouses</h5><p class="text-muted small mb-0">Manage warehouse locations</p></div>
  <button class="btn btn-primary" (click)="showModal=true;resetForm()"><i class="bi bi-plus-lg"></i> Add Warehouse</button>
</div>
<div class="content-area">
  <div class="row g-3">
    <div class="col-md-4" *ngFor="let w of warehouses">
      <div class="card p-4 h-100">
        <div class="d-flex align-items-center gap-3 mb-3">
          <div class="rounded-2 d-flex align-items-center justify-content-center" style="width:48px;height:48px;background:linear-gradient(135deg,#0f766e,#0d9488)"><i class="bi bi-building text-white fs-5"></i></div>
          <div><div class="fw-bold">{{ w.name }}</div><div class="text-muted small font-monospace">{{ w.code }}</div></div>
        </div>
        <div class="small text-muted mb-1"><i class="bi bi-geo-alt me-1"></i>{{ w.city }}</div>
        <div class="small text-muted mb-1"><i class="bi bi-person me-1"></i>{{ w.managerName }}</div>
        <div class="small text-muted"><i class="bi bi-house me-1"></i>{{ w.address }}</div>
        <div class="mt-3"><span class="badge" [class.bg-success]="w.isActive" [class.bg-secondary]="!w.isActive">{{ w.isActive ? 'Active' : 'Inactive' }}</span></div>
      </div>
    </div>
  </div>
</div>
<div class="modal d-block" *ngIf="showModal" style="background:rgba(0,0,0,0.5)">
  <div class="modal-dialog"><div class="modal-content">
    <div class="modal-header"><h5 class="modal-title">Add Warehouse</h5><button class="btn-close" (click)="showModal=false"></button></div>
    <div class="modal-body">
      <div class="row g-3">
        <div class="col-md-8"><label class="form-label small fw-semibold">Name *</label><input class="form-control" [(ngModel)]="form.name"/></div>
        <div class="col-md-4"><label class="form-label small fw-semibold">Code *</label><input class="form-control" [(ngModel)]="form.code"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">City</label><input class="form-control" [(ngModel)]="form.city"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Manager</label><input class="form-control" [(ngModel)]="form.managerName"/></div>
        <div class="col-12"><label class="form-label small fw-semibold">Address</label><input class="form-control" [(ngModel)]="form.address"/></div>
      </div>
    </div>
    <div class="modal-footer"><button class="btn btn-secondary btn-sm" (click)="showModal=false">Cancel</button><button class="btn btn-primary btn-sm" (click)="save()">Create</button></div>
  </div></div>
</div>`})
export class WarehousesComponent implements OnInit {
  warehouses:any[]=[]; showModal=false; form:any={};
  constructor(private api:ApiService) {}
  ngOnInit() { this.api.getWarehouses().subscribe(w=>this.warehouses=w); }
  resetForm() { this.form={name:'',code:'',address:'',city:'',managerName:''}; }
  save() { this.api.createWarehouse(this.form).subscribe(()=>{ this.api.getWarehouses().subscribe(w=>this.warehouses=w); this.showModal=false; }); }
}