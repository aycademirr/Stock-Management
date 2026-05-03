import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MessageService, PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToolbarModule } from 'primeng/toolbar';

import { StockMovementListItemDto } from '../../core/models/api.models';
import { StockMovementApiService } from '../../core/services/stock-movement-api.service';
import { getHttpErrorDetail } from '../../core/utils/api-error';

@Component({
  selector: 'app-stock-movements',
  standalone: true,
  imports: [
    CommonModule,
    PrimeTemplate,
    CardModule,
    TableModule,
    ButtonModule,
    TagModule,
    ToolbarModule,
    ProgressSpinnerModule,
  ],
  template: `
    <p-card header="Stok hareketleri">
      <p-toolbar>
        <ng-template pTemplate="start">
          <button
            pButton
            type="button"
            icon="pi pi-refresh"
            class="p-button-text"
            label="Yenile"
            (click)="load()"
            [disabled]="loading"
          ></button>
        </ng-template>
      </p-toolbar>
      @if (loading) {
        <div class="loading-wrap">
          <p-progressSpinner strokeWidth="4" />
        </div>
      } @else {
        <p-table [value]="rows" [paginator]="true" [rows]="15" [tableStyle]="{ 'min-width': '100%' }">
          <ng-template pTemplate="header">
            <tr>
              <th>Tarih</th>
              <th>Ürün</th>
              <th>Depo</th>
              <th>Tür</th>
              <th>Miktar</th>
            </tr>
          </ng-template>
          <ng-template pTemplate="body" let-r>
            <tr>
              <td>{{ r.date | date: 'short' }}</td>
              <td>{{ r.productName }}</td>
              <td>{{ r.warehouseName }}</td>
              <td>
                <p-tag
                  [value]="r.movementType === 'IN' ? 'Giriş' : 'Çıkış'"
                  [severity]="r.movementType === 'IN' ? 'success' : 'warn'"
                />
              </td>
              <td>{{ r.quantity }}</td>
            </tr>
          </ng-template>
          <ng-template pTemplate="emptymessage">
            <tr>
              <td colspan="5">Kayıt yok.</td>
            </tr>
          </ng-template>
        </p-table>
      }
    </p-card>
  `,
  styles: [
    `
      .loading-wrap {
        display: flex;
        justify-content: center;
        padding: 2rem;
      }
    `,
  ],
})
export class StockMovementsComponent implements OnInit {
  private readonly api = inject(StockMovementApiService);
  private readonly messageService = inject(MessageService);

  rows: StockMovementListItemDto[] = [];
  loading = false;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.api.getRecent(80).subscribe({
      next: (data) => {
        this.rows = data;
        this.loading = false;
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
}
