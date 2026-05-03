import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';

import { AuthApiService } from '../../core/services/auth-api.service';
import { UserProfileService } from '../../core/services/user-profile.service';
import { getHttpErrorDetail } from '../../core/utils/api-error';
import { readStockLoginUserName } from '../../core/utils/stock-session';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    ButtonModule,
    CardModule,
    InputTextModule,
    PasswordModule,
  ],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss',
})
export class ProfilePageComponent implements OnInit {
  private readonly profileSvc = inject(UserProfileService);
  private readonly messages = inject(MessageService);
  private readonly authApi = inject(AuthApiService);

  displayName = '';
  email = '';
  /** Yeni şifre (boş bırakılırsa değişmez). */
  password = '';
  /** Giriş şifresi — yalnızca yeni şifre yazıldığında doğrulama için. */
  currentPassword = '';
  avatarPreview: string | null = null;

  ngOnInit(): void {
    const p = this.profileSvc.profile();
    this.displayName = p.displayName;
    this.email = p.email;
    this.password = '';
    this.currentPassword = '';
    this.avatarPreview = p.avatarDataUrl;
  }

  onAvatarFile(ev: Event): void {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      input.value = '';
      return;
    }
    void this.readResizedDataUrl(file).then((url) => {
      this.avatarPreview = url;
      input.value = '';
    });
  }

  clearAvatar(): void {
    this.avatarPreview = null;
  }

  save(): void {
    const prev = this.profileSvc.profile();
    const newPwd = this.password.trim();
    const loginUser = readStockLoginUserName();

    const persistLocal = (pwdStored: string) => {
      this.profileSvc.saveProfile({
        displayName: this.displayName.trim() || 'Kullanıcı',
        email: this.email.trim(),
        password: pwdStored,
        avatarDataUrl: this.avatarPreview,
      });
    };

    if (newPwd.length > 0) {
      const cur = this.currentPassword.trim();
      if (cur.length === 0) {
        this.messages.add({
          severity: 'warn',
          summary: 'Şifre',
          detail: 'Yeni şifre için mevcut giriş şifrenizi girin.',
        });
        return;
      }
      if (!loginUser) {
        this.messages.add({
          severity: 'error',
          summary: 'Şifre',
          detail: 'Oturum bilgisi eksik. Çıkış yapıp tekrar giriş yapın.',
        });
        return;
      }
      this.authApi
        .changePassword({
          userName: loginUser,
          currentPassword: cur,
          newPassword: newPwd,
        })
        .subscribe({
          next: () => {
            persistLocal(newPwd);
            this.password = '';
            this.currentPassword = '';
            this.messages.add({
              severity: 'success',
              summary: 'Profil',
              detail: 'Giriş şifreniz güncellendi; profil kaydedildi.',
            });
          },
          error: (err) =>
            this.messages.add({
              severity: 'error',
              summary: 'Şifre',
              detail: getHttpErrorDetail(err),
            }),
        });
      return;
    }

    persistLocal(prev.password);
    this.messages.add({
      severity: 'success',
      summary: 'Profil',
      detail: 'Bilgileriniz kaydedildi.',
    });
  }

  private readResizedDataUrl(file: File, maxEdge = 384, quality = 0.85): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        try {
          let { width, height } = img;
          const scale = Math.min(1, maxEdge / Math.max(width, height));
          width = Math.round(width * scale);
          height = Math.round(height * scale);
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            URL.revokeObjectURL(url);
            reject(new Error('canvas'));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          URL.revokeObjectURL(url);
          resolve(dataUrl);
        } catch (e) {
          URL.revokeObjectURL(url);
          reject(e);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('load'));
      };
      img.src = url;
    });
  }
}
