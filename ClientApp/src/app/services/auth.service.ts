import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { UserInfo, LoginRequest, RegisterRequest } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user = signal<UserInfo | null>(null);
  readonly user = this._user.asReadonly();

  constructor(private http: HttpClient) {}

  loadUser(): Observable<UserInfo> {
    return this.http.get<UserInfo>('/api/account/info').pipe(
      tap(u => this._user.set(u))
    );
  }

  login(data: LoginRequest): Observable<UserInfo> {
    return this.http.post<UserInfo>('/api/account/login', data).pipe(
      tap(u => this._user.set(u))
    );
  }

  register(data: RegisterRequest): Observable<any> {
    return this.http.post('/api/account/register', data);
  }

  logout(): Observable<any> {
    return this.http.post('/api/account/logout', {}).pipe(
      tap(() => this._user.set(null))
    );
  }

  isAuthenticated(): boolean {
    return this._user()?.isAuthenticated ?? false;
  }

  hasRole(role: string): boolean {
    return this._user()?.roles?.includes(role) ?? false;
  }
}
