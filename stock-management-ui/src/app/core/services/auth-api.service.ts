import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface LoginResponseDto {
  success: boolean;
  displayName?: string | null;
  email?: string | null;
  message?: string | null;
}

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private readonly http = inject(HttpClient);

  /** Geliştirmede `apiUrl: ''` → `/api/auth` (proxy ile API'ye gider). */
  private readonly root = environment.apiUrl
    ? `${environment.apiUrl.replace(/\/+$/, '')}/api/auth`
    : `/api/auth`;

  login(body: { userName: string; password: string }) {
    return this.http.post<LoginResponseDto>(`${this.root}/login`, body);
  }

  register(body: {
    userName: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) {
    return this.http.post<{ message: string }>(`${this.root}/register`, body);
  }

  changePassword(body: { userName: string; currentPassword: string; newPassword: string }) {
    return this.http.post<{ message: string }>(`${this.root}/changepassword`, body);
  }
}
