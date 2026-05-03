import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  CreateWarehouseDto,
  UpdateWarehouseDto,
  WarehouseDto,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class WarehouseApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api/warehouses`;

  getAll() {
    return this.http.get<WarehouseDto[]>(this.base);
  }

  create(dto: CreateWarehouseDto) {
    return this.http.post<WarehouseDto>(this.base, dto);
  }

  update(id: number, dto: UpdateWarehouseDto) {
    return this.http.put<void>(`${this.base}/${id}`, dto);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
