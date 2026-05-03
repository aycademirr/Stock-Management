import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  CreateSupplierDto,
  SupplierDto,
  UpdateSupplierDto,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class SupplierApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api/suppliers`;

  getAll() {
    return this.http.get<SupplierDto[]>(this.base);
  }

  create(dto: CreateSupplierDto) {
    return this.http.post<SupplierDto>(this.base, dto);
  }

  update(id: number, dto: UpdateSupplierDto) {
    return this.http.put<void>(`${this.base}/${id}`, dto);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
