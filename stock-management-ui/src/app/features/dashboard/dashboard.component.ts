import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MessageService, PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TimelineModule } from 'primeng/timeline';
import { ToolbarModule } from 'primeng/toolbar';
import { TooltipModule } from 'primeng/tooltip';
import { forkJoin } from 'rxjs';
import { Chart, registerables } from 'chart.js';

import {
  CategoryDto,
  CategoryProductCountDto,
  DailyMovementDto,
  DailyMovementsSeriesDto,
  DashboardMovementRowDto,
  DashboardSummaryDto,
  ProductDto,
} from '../../core/models/api.models';
import { CategoryApiService } from '../../core/services/category-api.service';
import { DashboardApiService } from '../../core/services/dashboard-api.service';
import { ProductApiService } from '../../core/services/product-api.service';
import { ReportsArchiveApiService } from '../../core/services/reports-archive-api.service';
import { getHttpErrorDetail } from '../../core/utils/api-error';
import { resolveProductImageSrc } from '../../core/utils/asset-image-url';
import { environment } from '../../../environments/environment';

type TimelineEv = {
  status: string;
  date: string;
  icon: string;
  color: string;
  detail: string;
};

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    PrimeTemplate,
    CardModule,
    ChartModule,
    TableModule,
    ButtonModule,
    TagModule,
    ProgressSpinnerModule,
    DropdownModule,
    InputTextModule,
    ToolbarModule,
    TooltipModule,
    TimelineModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private readonly dashboardApi = inject(DashboardApiService);
  private readonly productApi = inject(ProductApiService);
  private readonly categoryApi = inject(CategoryApiService);
  private readonly reportsArchiveApi = inject(ReportsArchiveApiService);
  private readonly messageService = inject(MessageService);

  loading = true;
  summary: DashboardSummaryDto | null = null;
  products: ProductDto[] = [];
  lowStockProducts: ProductDto[] = [];
  recentMovements: DashboardMovementRowDto[] = [];
  movementTimeline: TimelineEv[] = [];
  categories: CategoryDto[] = [];
  selectedCategoryId: number | null = null;
  categoryFilterOptions: { label: string; value: number | null }[] = [];

  /** Ürün listesi şeridi — Türkçe karakter uyumlu filtre (PrimeNG global filtre yerine). */
  stripSearchQuery = '';

  donutData: {
    labels: string[];
    datasets: { data: number[]; backgroundColor: string[] }[];
  } | null = null;

  barData: {
    labels: string[];
    datasets: { label: string; data: number[]; backgroundColor: string }[];
  } | null = null;

  lineData: {
    labels: string[];
    datasets: { label: string; data: number[]; borderColor: string; tension: number; fill: boolean }[];
  } | null = null;

  readonly donutOptions = {
    cutout: '64%',
    plugins: {
      legend: { position: 'bottom' as const },
    },
  };

  readonly barOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' as const },
    },
    scales: {
      x: { stacked: false, ticks: { color: '#94a3b8' } },
      y: { beginAtZero: true, ticks: { precision: 0, color: '#94a3b8' } },
    },
  };

  readonly lineOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { ticks: { color: '#94a3b8' } },
      y: { beginAtZero: true, ticks: { precision: 0, color: '#94a3b8' } },
    },
  };

  readonly lowStockThreshold = 10;

  /** Liste ve tabloda boş / hatalı URL için. */
  readonly productImagePlaceholder = 'assets/product-placeholder.svg';

  /** Kategori dilimlerinin toplamı (mevcut stok birimi). */
  donutTotalStock = 0;

  ngOnInit(): void {
    Chart.register(...registerables);
    this.load();
  }

  load(): void {
    this.loading = true;
    this.donutTotalStock = 0;
    forkJoin({
      summary: this.dashboardApi.getSummary(this.lowStockThreshold),
      counts: this.dashboardApi.getCategoryProductCounts(),
      recent: this.dashboardApi.getRecentMovements(5),
      daily: this.dashboardApi.getMovementsDaily(),
      products: this.productApi.getAll(),
      lowStock: this.productApi.getLowStock(this.lowStockThreshold),
      categories: this.categoryApi.getAll(),
    }).subscribe({
      next: (r) => {
        this.summary = r.summary;
        this.recentMovements = r.recent;
        this.movementTimeline = r.recent.map((m) => ({
          status: m.productName,
          date: m.date,
          icon:
            m.movementType.toUpperCase() === 'IN'
              ? 'pi pi-arrow-down'
              : 'pi pi-arrow-up',
          color:
            m.movementType.toUpperCase() === 'IN' ? '#22c55e' : '#f97316',
          detail: `${this.movementLabel(m.movementType)} · ${m.quantity} adet`,
        }));
        this.products = r.products;
        this.lowStockProducts = r.lowStock;
        this.categories = r.categories;
        this.categoryFilterOptions = [
          { label: 'Tüm Kategoriler', value: null },
          ...r.categories.map((c) => ({ label: c.name, value: c.id })),
        ];
        this.setDonutData(r.counts);
        this.setBarAndLineFromDaily(this.parseDailyDays(r.daily));
        this.loading = false;

        if (r.summary.criticalStockCount > 0) {
          this.messageService.add({
            severity: 'warn',
            summary: 'Kritik stok',
            detail: `${r.summary.criticalStockCount} ürün eşik (${this.lowStockThreshold}) altında.`,
            life: 9000,
          });
        }
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Hata',
          detail: getHttpErrorDetail(err),
        });
        this.loading = false;
      },
    });
  }

  displayedProducts(): ProductDto[] {
    if (this.selectedCategoryId == null) return this.products;
    return this.products.filter((p) => p.categoryId === this.selectedCategoryId);
  }

  filteredDashboardProducts(): ProductDto[] {
    const base = this.displayedProducts();
    const q = this.stripSearchQuery.trim();
    if (!q) return base;
    const qn = q.toLocaleLowerCase('tr-TR');
    return base.filter(
      (p) =>
        p.name.toLocaleLowerCase('tr-TR').includes(qn) ||
        p.categoryName.toLocaleLowerCase('tr-TR').includes(qn) ||
        (p.barcode &&
          p.barcode.toLocaleLowerCase('tr-TR').includes(qn)),
    );
  }

  stockSeverity(
    p: ProductDto,
  ): 'success' | 'warn' | 'danger' | 'secondary' {
    if (p.stockQuantity < this.lowStockThreshold) return 'danger';
    if (p.stockQuantity < this.lowStockThreshold * 2) return 'warn';
    return 'success';
  }

  stockLabel(p: ProductDto): string {
    if (p.stockQuantity < this.lowStockThreshold) return 'Kritik';
    if (p.stockQuantity < this.lowStockThreshold * 2) return 'Düşük stok';
    return 'Yeterli';
  }

  productImageSrc(p: ProductDto): string {
    const u = p.imageUrl?.trim();
    if (!u) return this.productImagePlaceholder;
    return resolveProductImageSrc(u, environment.apiUrl) || this.productImagePlaceholder;
  }

  onProductImageError(ev: Event): void {
    const el = ev.target;
    if (el instanceof HTMLImageElement) {
      el.onerror = null;
      el.src = this.productImagePlaceholder;
    }
  }

  movementSeverity(t: string): 'success' | 'warn' | 'danger' {
    const u = t.toUpperCase();
    if (u === 'IN') return 'success';
    if (u === 'OUT') return 'warn';
    return 'danger';
  }

  movementLabel(t: string): string {
    return t.toUpperCase() === 'IN' ? 'Giriş' : 'Çıkış';
  }

  productMonthTrend(s: DashboardSummaryDto): { text: string; tone: 'up' | 'down' | 'flat' } {
    const cur = s.productsCreatedThisCalendarMonth;
    const prev = s.productsCreatedLastCalendarMonth;
    if (prev === 0) {
      return {
        text: cur > 0 ? `Bu ay +${cur} yeni ürün` : 'Bu ay yeni ürün yok',
        tone: cur > 0 ? 'up' : 'flat',
      };
    }
    const pct = Math.round(((cur - prev) / prev) * 100);
    return {
      text: `Geçen aya göre ${pct >= 0 ? '+' : ''}${pct}%`,
      tone: pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat',
    };
  }

  todayInTrend(s: DashboardSummaryDto): { text: string; tone: 'up' | 'down' | 'flat' } {
    const t = s.todayInboundMovements;
    const y = s.yesterdayInboundMovements;
    if (y === 0) {
      return {
        text: t > 0 ? `Dün 0 · bugün ${t} adet giriş` : 'Dün ve bugün giriş yok',
        tone: t > 0 ? 'up' : 'flat',
      };
    }
    const pct = Math.round(((t - y) / y) * 100);
    return {
      text: `Düne göre ${pct >= 0 ? '+' : ''}${pct}%`,
      tone: pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat',
    };
  }

  criticalSub(s: DashboardSummaryDto): string {
    return s.criticalStockCount > 0 ? 'Aksiyon bekleniyor!' : 'Tüm ürünler eşik üstü';
  }

  exportProductsCsv(): void {
    const rows = this.filteredDashboardProducts();
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const header = ['Ürün', 'Kategori', 'Stok', 'Fiyat', 'Oluşturulma', 'Resim URL'];
    const lines = [
      header.join(';'),
      ...rows.map((p) =>
        [
          esc(p.name),
          esc(p.categoryName),
          p.stockQuantity,
          p.price.toFixed(2).replace('.', ','),
          esc(new Date(p.createdDate).toLocaleString('tr-TR')),
          esc((p.imageUrl ?? '').trim()),
        ].join(';'),
      ),
    ];
    const content = '\ufeff' + lines.join('\n');
    const title = `urunler-${new Date().toISOString().slice(0, 10)}`;
    const fileName = `${title}.csv`;

    this.reportsArchiveApi
      .saveCsv({ title, content, rowCount: rows.length })
      .subscribe({
        next: () => {
          this.triggerClientCsvDownload(content, fileName);
          this.messageService.add({
            severity: 'success',
            summary: 'Dışa aktarma',
            detail: `${rows.length} satır CSV indirildi ve Raporlar sayfasına kaydedildi.`,
          });
        },
        error: (err) => {
          this.triggerClientCsvDownload(content, fileName);
          this.messageService.add({
            severity: 'warn',
            summary: 'Dışa aktarma',
            detail: `CSV indirildi; sunucuya kayıt yapılamadı: ${getHttpErrorDetail(err)}`,
          });
        },
      });
  }

  private triggerClientCsvDownload(csvBody: string, fileName: string): void {
    const blob = new Blob([csvBody], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  }

  confirmDelete(p: ProductDto): void {
    if (!confirm(`"${p.name}" silinsin mi?`)) return;
    this.productApi.delete(p.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Silindi',
          detail: 'Ürün kaldırıldı.',
        });
        this.load();
      },
      error: (err) =>
        this.messageService.add({
          severity: 'error',
          summary: 'Hata',
          detail: getHttpErrorDetail(err),
        }),
    });
  }

  private setDonutData(rows: CategoryProductCountDto[] | null | undefined): void {
    if (!rows?.length) {
      this.donutTotalStock = 0;
      this.donutData = null;
      return;
    }
    this.donutTotalStock = rows.reduce((s, r) => s + this.categorySliceUnits(r), 0);
    const palette = [
      '#3b82f6',
      '#22c55e',
      '#eab308',
      '#ef4444',
      '#a855f7',
      '#ec4899',
      '#06b6d4',
      '#64748b',
    ];
    const withStock = rows.filter((r) => this.categorySliceUnits(r) > 0);
    const labels = withStock.map((r) => r.categoryName);
    const data = withStock.map((r) => this.categorySliceUnits(r));
    const backgroundColor = withStock.map((_, i) => palette[i % palette.length]);
    this.donutData =
      labels.length > 0
        ? { labels, datasets: [{ data, backgroundColor }] }
        : null;
  }

  private setBarAndLineFromDaily(days: DailyMovementDto[]): void {
    if (!days?.length) {
      this.barData = null;
      this.lineData = null;
      return;
    }
    const labels = days.map((d) => d.label);
    this.barData = {
      labels,
      datasets: [
        {
          label: 'Giriş (adet)',
          data: days.map((d) => this.dailyInQty(d)),
          backgroundColor: '#3b82f6',
        },
        {
          label: 'Çıkış (adet)',
          data: days.map((d) => this.dailyOutQty(d)),
          backgroundColor: '#ef4444',
        },
      ],
    };
    this.lineData = {
      labels,
      datasets: [
        {
          label: 'Günlük toplam hareket (adet)',
          data: days.map((d) => this.dailyInQty(d) + this.dailyOutQty(d)),
          borderColor: '#38bdf8',
          tension: 0.35,
          fill: false,
        },
      ],
    };
  }

  /** Eski API: inCount/outCount; yeni: inQuantity/outQuantity */
  private dailyInQty(d: DailyMovementDto): number {
    const v = d.inQuantity ?? d.inCount;
    return typeof v === 'number' && Number.isFinite(v) ? v : 0;
  }

  private dailyOutQty(d: DailyMovementDto): number {
    const v = d.outQuantity ?? d.outCount;
    return typeof v === 'number' && Number.isFinite(v) ? v : 0;
  }

  /** Yeni API: totalStock; yoksa ürün adedi (eski uç) */
  private categorySliceUnits(r: CategoryProductCountDto): number {
    const ts = r.totalStock;
    if (typeof ts === 'number' && Number.isFinite(ts)) return ts;
    const pc = r.productCount;
    return typeof pc === 'number' && Number.isFinite(pc) ? pc : 0;
  }

  private parseDailyDays(raw: DailyMovementsSeriesDto | null | undefined): DailyMovementDto[] {
    if (!raw) return [];
    const arr = raw.days ?? raw.Days;
    return Array.isArray(arr) ? arr : [];
  }
}
