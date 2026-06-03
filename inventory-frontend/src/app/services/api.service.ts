import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = 'http://localhost:5000/api';
  constructor(private http: HttpClient) {}
  login(email: string, password: string): Observable<any> { return this.http.post(`${this.base}/auth/login`, { email, password }); }
  getDashboard(): Observable<any> { return this.http.get(`${this.base}/stockmovements/dashboard`); }
  getProducts(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/products`); }
  createProduct(d: any): Observable<any> { return this.http.post(`${this.base}/products`, d); }
  updateProduct(id: number, d: any): Observable<any> { return this.http.put(`${this.base}/products/${id}`, d); }
  getCategories(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/products/categories`); }
  getWarehouses(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/warehouses`); }
  createWarehouse(d: any): Observable<any> { return this.http.post(`${this.base}/warehouses`, d); }
  getStockLevels(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/stockmovements/levels`); }
  getMovements(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/stockmovements`); }
  createMovement(d: any): Observable<any> { return this.http.post(`${this.base}/stockmovements`, d); }
  getSuppliers(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/suppliers`); }
  createSupplier(d: any): Observable<any> { return this.http.post(`${this.base}/suppliers`, d); }
  updateSupplier(id: number, d: any): Observable<any> { return this.http.put(`${this.base}/suppliers/${id}`, d); }
  getPOs(): Observable<any[]> { return this.http.get<any[]>(`${this.base}/purchaseorders`); }
  createPO(d: any): Observable<any> { return this.http.post(`${this.base}/purchaseorders`, d); }
  updatePOStatus(id: number, status: string): Observable<any> { return this.http.patch(`${this.base}/purchaseorders/${id}/status`, JSON.stringify(status), { headers: {'Content-Type':'application/json'} }); }
}