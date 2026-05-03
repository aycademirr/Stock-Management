import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  SaveStoredReportRequestDto,
  StoredReportListItemDto,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class ReportsArchiveApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api/reports-archive`;

  list() {
    return this.http.get<StoredReportListItemDto[]>(this.base);
  }

  saveCsv(dto: SaveStoredReportRequestDto) {
    return this.http.post<StoredReportListItemDto>(`${this.base}/csv`, dto);
  }

  downloadUrl(id: number): string {
    return `${this.base}/${id}/download`;
  }
}
