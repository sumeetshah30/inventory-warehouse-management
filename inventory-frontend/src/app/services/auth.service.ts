import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class AuthService {
  private user = new BehaviorSubject<any>(null);
  currentUser$ = this.user.asObservable();
  constructor(private router: Router) { const s = localStorage.getItem('inv_user'); if (s) this.user.next(JSON.parse(s)); }
  setUser(u: any) { localStorage.setItem('inv_token', u.token); localStorage.setItem('inv_user', JSON.stringify(u)); this.user.next(u); }
  getToken() { return localStorage.getItem('inv_token'); }
  isLoggedIn() { return !!this.getToken(); }
  getUser() { return this.user.value; }
  logout() { localStorage.removeItem('inv_token'); localStorage.removeItem('inv_user'); this.user.next(null); this.router.navigate(['/login']); }
}