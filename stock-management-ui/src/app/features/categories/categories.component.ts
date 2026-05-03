import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MessageService, PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TableModule } from 'primeng/table';
import { TooltipModule } from 'primeng/tooltip';
import { ToolbarModule } from 'primeng/toolbar';

import { CategoryDto } from '../../core/models/api.models';
import { getHttpErrorDetail } from '../../core/utils/api-error';
import { CategoryApiService } from '../../core/services/category-api.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PrimeTemplate,
    TableModule,
    ButtonModule,
    ToolbarModule,
    DialogModule,
    InputTextModule,
    ProgressSpinnerModule,
    TooltipModule,
  ],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
})
export class CategoriesComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly categoryApi = inject(CategoryApiService);
  private readonly messageService = inject(MessageService);

  categories: CategoryDto[] = [];
  loading = false;
  dialogVisible = false;
  saving = false;
  editingId: number | null = null;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(200)]],
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.categoryApi.getAll().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
      },
      error: (err) => {
        this.showError(err);
        this.loading = false;
      },
    });
  }

  openNew(): void {
    this.editingId = null;
    this.form.reset({ name: '' });
    this.dialogVisible = true;
  }

  openEdit(row: CategoryDto): void {
    this.editingId = row.id;
    this.form.patchValue({ name: row.name });
    this.dialogVisible = true;
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name = this.form.controls.name.value.trim();
    this.saving = true;
    if (this.editingId == null) {
      this.categoryApi.create({ name }).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Kaydedildi',
            detail: 'Kategori eklendi.',
          });
          this.dialogVisible = false;
          this.saving = false;
          this.load();
        },
        error: (err) => {
          this.showError(err);
          this.saving = false;
        },
      });
    } else {
      this.categoryApi.update(this.editingId, { name }).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Kaydedildi',
            detail: 'Kategori güncellendi.',
          });
          this.dialogVisible = false;
          this.saving = false;
          this.load();
        },
        error: (err) => {
          this.showError(err);
          this.saving = false;
        },
      });
    }
  }

  delete(row: CategoryDto): void {
    if (!confirm(`"${row.name}" silinsin mi?`)) return;
    this.categoryApi.delete(row.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Silindi',
          detail: 'Kategori kaldırıldı.',
        });
        this.load();
      },
      error: (err) => this.showError(err),
    });
  }

  private showError(err: unknown): void {
    this.messageService.add({
      severity: 'error',
      summary: 'Hata',
      detail: getHttpErrorDetail(err),
    });
  }
}
