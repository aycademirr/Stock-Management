import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MessageService } from 'primeng/api';
import { catchError, of } from 'rxjs';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { DropdownChangeEvent, DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { Popover } from 'primeng/popover';
import { ToastModule } from 'primeng/toast';

import { DeskItem, PanelDeskService } from '../core/services/panel-desk.service';
import { ProductApiService } from '../core/services/product-api.service';
import { UserProfileService } from '../core/services/user-profile.service';
import { clearStockSession } from '../core/utils/stock-session';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    DatePipe,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ButtonModule,
    FormsModule,
    DropdownModule,
    InputTextModule,
    ToastModule,
    Popover,
    BadgeModule,
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  private readonly router = inject(Router);
  private readonly messages = inject(MessageService);
  private readonly productApi = inject(ProductApiService);
  readonly desk = inject(PanelDeskService);
  readonly userProfile = inject(UserProfileService);

  globalSearch = '';
  jumpSelection: string | null = null;

  readonly moduleShortcuts: { label: string; value: string }[] = [
    { label: 'Dashboard', value: '/dashboard' },
    { label: 'Kategori yönetimi', value: '/categories' },
    { label: 'Depolar', value: '/warehouses' },
    { label: 'Tedarikçiler', value: '/suppliers' },
    { label: 'Ürün yönetimi', value: '/products' },
    { label: 'Stok hareketleri', value: '/stock-movements' },
    { label: 'Raporlar', value: '/reports' },
    { label: 'Profil', value: '/profile' },
    { label: 'Admin giriş', value: '/admin' },
  ];

  readonly links = [
    { path: '/dashboard', label: 'Dashboard', icon: 'pi pi-th-large' },
    { path: '/products', label: 'Ürünler', icon: 'pi pi-box' },
    { path: '/categories', label: 'Kategoriler', icon: 'pi pi-tags' },
    { path: '/warehouses', label: 'Depolar', icon: 'pi pi-building' },
    { path: '/suppliers', label: 'Tedarikçiler', icon: 'pi pi-truck' },
    { path: '/stock-movements', label: 'Hareketler', icon: 'pi pi-arrows-v' },
    { path: '/reports', label: 'Raporlar', icon: 'pi pi-chart-bar' },
    { path: '/profile', label: 'Profil', icon: 'pi pi-user' },
  ] as const;

  onModuleJump(ev: DropdownChangeEvent): void {
    const v = ev?.value;
    if (typeof v === 'string' && v.length > 0) {
      void this.router.navigateByUrl(v);
    }
    setTimeout(() => (this.jumpSelection = null));
  }

  runGlobalSearch(): void {
    const q = this.globalSearch.trim();
    if (!q) {
      void this.router.navigate(['/products'], {});
      return;
    }
    this.productApi
      .getByBarcode(q)
      .pipe(catchError(() => of(null)))
      .subscribe((p) => {
        if (p) {
          void this.router.navigate(['/products'], {
            queryParams: { editId: p.id },
          });
        } else {
          void this.router.navigate(['/products'], {
            queryParams: { search: q },
          });
        }
      });
  }

  markAllMsgs(pop: Popover): void {
    this.desk.markAllMessagesRead();
    pop.hide();
  }

  markAllNotifs(pop: Popover): void {
    this.desk.markAllNotificationsRead();
    pop.hide();
  }

  openDeskItem(item: DeskItem, kind: 'msg' | 'notif', pop: Popover): void {
    if (kind === 'msg') {
      this.desk.markMessageRead(item.id);
    } else {
      this.desk.markNotificationRead(item.id);
    }
    pop.hide();
    this.messages.add({
      severity: 'info',
      summary: item.title,
      detail: item.detail,
    });
  }

  logout(): void {
    clearStockSession();
    this.userProfile.reloadFromStorage();
    void this.router.navigateByUrl('/admin');
  }
}
