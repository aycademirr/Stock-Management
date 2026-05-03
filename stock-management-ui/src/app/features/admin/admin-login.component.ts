import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DialogModule } from 'primeng/dialog';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';

import { StockMovementListItemDto } from '../../core/models/api.models';
import { AuthApiService } from '../../core/services/auth-api.service';
import { StockMovementApiService } from '../../core/services/stock-movement-api.service';
import { UserProfileService } from '../../core/services/user-profile.service';
import { getHttpErrorDetail } from '../../core/utils/api-error';
import {
  hasActiveStockSession,
  persistStockSession,
} from '../../core/utils/stock-session';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    CheckboxModule,
    DialogModule,
    FloatLabelModule,
    InputTextModule,
    PasswordModule,
    ProgressSpinnerModule,
    TagModule,
    ToastModule,
  ],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.scss',
})
export class AdminLoginComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly messages = inject(MessageService);
  private readonly authApi = inject(AuthApiService);
  private readonly stockMovements = inject(StockMovementApiService);
  private readonly userProfile = inject(UserProfileService);

  readonly year = new Date().getFullYear();

  username = '';
  password = '';
  rememberMe = false;

  showRegisterDialog = false;
  regUserName = '';
  regEmail = '';
  regPassword = '';
  regConfirmPassword = '';

  recentRows: StockMovementListItemDto[] = [];
  recentLoading = false;
  recentLoadFailed = false;

  ngOnInit(): void {
    if (hasActiveStockSession()) {
      void this.router.navigateByUrl('/dashboard');
      return;
    }
    this.userProfile.reloadFromStorage();
    try {
      const saved = localStorage.getItem('stockAdminRemember');
      if (saved) {
        this.username = saved;
        this.rememberMe = true;
      }
    } catch {
      /* ignore */
    }
    this.loadRecentMovements();
  }

  private loadRecentMovements(): void {
    this.recentLoading = true;
    this.recentLoadFailed = false;
    this.stockMovements.getRecent(12).subscribe({
      next: (rows) => {
        this.recentRows = rows;
        this.recentLoading = false;
      },
      error: () => {
        this.recentRows = [];
        this.recentLoadFailed = true;
        this.recentLoading = false;
      },
    });
  }

  login(): void {
    const u = this.username.trim();
    const p = this.password.trim();
    if (!u || !p) {
      this.messages.add({
        severity: 'warn',
        summary: 'Eksik bilgi',
        detail: 'Kullanıcı adı ve şifre giriniz.',
      });
      return;
    }

    this.authApi.login({ userName: u, password: p }).subscribe({
      next: (r) => {
        if (!r.success) {
          this.messages.add({
            severity: 'error',
            summary: 'Giriş',
            detail: r.message ?? 'Giriş başarısız.',
          });
          return;
        }
        this.finishLoginSuccess(u, r.displayName ?? u, r.email ?? null);
      },
      error: (err) => {
        this.messages.add({
          severity: 'error',
          summary: 'Giriş',
          detail: getHttpErrorDetail(err),
        });
      },
    });
  }

  openRegister(): void {
    this.regUserName = '';
    this.regEmail = '';
    this.regPassword = '';
    this.regConfirmPassword = '';
    this.showRegisterDialog = true;
  }

  submitRegister(): void {
    const u = this.regUserName.trim();
    const mail = this.regEmail.trim();
    const p1 = this.regPassword;
    const p2 = this.regConfirmPassword;
    if (u.length < 3) {
      this.messages.add({ severity: 'warn', summary: 'Kayıt', detail: 'Kullanıcı adı en az 3 karakter.' });
      return;
    }
    if (!mail.includes('@')) {
      this.messages.add({ severity: 'warn', summary: 'Kayıt', detail: 'Geçerli e-posta giriniz.' });
      return;
    }
    if (p1.length < 6) {
      this.messages.add({ severity: 'warn', summary: 'Kayıt', detail: 'Şifre en az 6 karakter.' });
      return;
    }
    if (p1 !== p2) {
      this.messages.add({ severity: 'warn', summary: 'Kayıt', detail: 'Şifreler eşleşmiyor.' });
      return;
    }

    this.authApi
      .register({
        userName: u,
        email: mail,
        password: p1,
        confirmPassword: p2,
      })
      .subscribe({
        next: (r) => {
          this.showRegisterDialog = false;
          this.username = u;
          this.password = '';
          this.userProfile.mergeAfterLogin(u, mail);
          this.messages.add({
            severity: 'success',
            summary: 'Kayıt tamam',
            detail: r.message,
            life: 7000,
          });
        },
        error: (err) =>
          this.messages.add({
            severity: 'error',
            summary: 'Kayıt',
            detail: getHttpErrorDetail(err),
          }),
      });
  }

  private finishLoginSuccess(userKey: string, display: string, email: string | null): void {
    if (this.rememberMe) {
      try {
        localStorage.setItem('stockAdminRemember', userKey);
      } catch {
        /* ignore */
      }
    } else {
      try {
        localStorage.removeItem('stockAdminRemember');
      } catch {
        /* ignore */
      }
    }
    persistStockSession(display, this.rememberMe, userKey);
    this.userProfile.mergeAfterLogin(display, email);
    void this.router.navigateByUrl('/dashboard');
  }
}
