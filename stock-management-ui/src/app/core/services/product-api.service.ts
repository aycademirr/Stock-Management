import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  CreateProductDto,
  ProductDto,
  UpdateProductDto,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class ProductApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api/products`;

  getAll() {
    return this.http.get<ProductDto[]>(this.base);
  }

  getLowStock(threshold: number) {
    const params = new HttpParams().set('threshold', String(threshold));
    return this.http.get<ProductDto[]>(`${this.base}/low-stock`, { params });
  }

  getByBarcode(code: string) {
    return this.http.get<ProductDto>(
      `${this.base}/by-barcode/${encodeURIComponent(code)}`,
    );
  }

  labelUrl(id: number) {
    return `${this.base}/${id}/label`;
  }

  create(dto: CreateProductDto) {
    return this.http.post<ProductDto>(this.base, dto);
  }

  update(id: number, dto: UpdateProductDto) {
    return this.http.put<void>(`${this.base}/${id}`, dto);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  uploadProductImage(file: File) {
    const fd = new FormData();
    fd.append('file', file, file.name);
    const root = environment.apiUrl.replace(/\/$/, '');
    const url = `${root}/api/product-images/upload`;
    return this.http.post<{ relativeUrl?: string; RelativeUrl?: string }>(
      url,
      fd,
    );
  }
}
