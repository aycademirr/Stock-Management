import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  CategoryDto,
  CreateCategoryDto,
  UpdateCategoryDto,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class CategoryApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/api/categories`;

  getAll() {
    return this.http.get<CategoryDto[]>(this.base);
  }

  create(dto: CreateCategoryDto) {
    return this.http.post<CategoryDto>(this.base, dto);
  }

  update(id: number, dto: UpdateCategoryDto) {
    return this.http.put<void>(`${this.base}/${id}`, dto);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
