import { CommonModule } from '@angular/common';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';

import { StoredReportListItemDto } from '../../core/models/api.models';
import { ReportsArchiveApiService } from '../../core/services/reports-archive-api.service';
import { getHttpErrorDetail } from '../../core/utils/api-error';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    CardModule,
    ButtonModule,
    TableModule,
    ProgressSpinnerModule,
    TooltipModule,
  ],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss',
})
export class ReportsComponent implements OnInit {
  private readonly reportsApi = inject(ReportsArchiveApiService);
  private readonly http = inject(HttpClient);
  private readonly messageService = inject(MessageService);

  loading = true;
  reports: StoredReportListItemDto[] = [];

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.reportsApi.list().subscribe({
      next: (list) => {
        this.reports = list ?? [];
        this.loading = false;
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Hata',
          detail: getHttpErrorDetail(err),
        });
        this.reports = [];
        this.loading = false;
      },
    });
  }

  download(r: StoredReportListItemDto): void {
    const url = this.reportsApi.downloadUrl(r.id);
    this.http
      .get(url, { responseType: 'blob', observe: 'response' })
      .subscribe({
        next: (resp: HttpResponse<Blob>) => {
          const blob = resp.body;
          if (!blob) {
            this.messageService.add({
              severity: 'error',
              summary: 'Hata',
              detail: 'Dosya alınamadı.',
            });
            return;
          }
          const name =
            this.filenameFromContentDisposition(resp.headers.get('content-disposition')) ??
            `${r.title.replace(/[\\/:*?"<>|]/g, '_')}.csv`;
          const href = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = href;
          a.download = name;
          a.click();
          URL.revokeObjectURL(href);
        },
        error: (err) =>
          this.messageService.add({
            severity: 'error',
            summary: 'İndirme hatası',
            detail: getHttpErrorDetail(err),
          }),
      });
  }

  private filenameFromContentDisposition(header: string | null): string | null {
    if (!header) return null;
    const m = /filename\*?=(?:UTF-8'')?["']?([^"';]+)["']?/i.exec(header);
    return m?.[1]?.trim() ? decodeURIComponent(m[1].trim()) : null;
  }
}
