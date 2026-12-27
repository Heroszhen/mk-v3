import { inject, Service } from '@angular/core';
import { BaseService } from './base.service';
import { firstValueFrom, Observable } from 'rxjs';
import { Login } from '../models/Login';
import { User } from '../models/blog';
import { StoreService } from './store.service';

export interface LoginResponse {
  token: string;
}

@Service()
export class AuthService extends BaseService {
  private readonly storeService = inject(StoreService);

  doLogin(login: Login): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.baseUrl + '/login_check', login);
  }

  async getProfile(): Promise<User | null> {
    try {
      const user = await firstValueFrom(
        this.http.get<User>(this.baseUrl + '/users/profile', this.refreshHttpOptions(true)),
      );
      this.storeService.user$.next([user]);
      return user;
    } catch {
      localStorage.removeItem('token');
      return null;
    }
  }

  doLogout() {
    localStorage.clear();
    this.storeService.user$.next([null]);
    location.reload();
  }

  isConnected(): boolean {
    const token = localStorage.getItem('token');
    return this.storeService.user$.getValue()[0] !== null || (!!token && token.trim() !== '');
  }

  doGoogleLogin(credential: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.baseUrl + '/login/google', {
      credential: credential,
    });
  }
}
