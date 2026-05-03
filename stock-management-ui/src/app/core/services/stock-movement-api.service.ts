import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  CreateStockMovementDto,
  StockMovementDto,
  StockMovementListItemDto,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class StockMovementApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api/stockmovements`;

  getByProduct(productId: number) {
    return this.http.get<StockMovementDto[]>(
      `${this.base}/by-product/${productId}`,
    );
  }

  getRecent(take = 80) {
    const params = new HttpParams().set('take', String(take));
    return this.http.get<StockMovementListItemDto[]>(`${this.base}/recent`, {
      params,
    });
  }

  create(dto: CreateStockMovementDto) {
    return this.http.post<StockMovementDto>(this.base, dto);
  }
}
