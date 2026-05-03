import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  CategoryProductCountDto,
  DashboardMovementRowDto,
  DashboardSummaryDto,
  WeeklyMovementsChartDto,
  DailyMovementsSeriesDto,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class DashboardApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api/dashboard`;

  getSummary(lowStockThreshold = 10) {
    const params = new HttpParams().set('threshold', String(lowStockThreshold));
    return this.http.get<DashboardSummaryDto>(`${this.base}/summary`, { params });
  }

  getCategoryProductCounts() {
    return this.http.get<CategoryProductCountDto[]>(
      `${this.base}/category-product-counts`,
    );
  }

  getRecentMovements(take = 8) {
    const params = new HttpParams().set('take', String(take));
    return this.http.get<DashboardMovementRowDto[]>(
      `${this.base}/recent-movements`,
      { params },
    );
  }

  getWeeklyMovements() {
    return this.http.get<WeeklyMovementsChartDto>(
      `${this.base}/movements-weekly`,
    );
  }

  getMovementsDaily() {
    return this.http.get<DailyMovementsSeriesDto>(
      `${this.base}/movements-daily`,
    );
  }
}
