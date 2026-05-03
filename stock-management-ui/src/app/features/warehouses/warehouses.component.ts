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
import { ToolbarModule } from 'primeng/toolbar';
import { TooltipModule } from 'primeng/tooltip';

import { WarehouseDto } from '../../core/models/api.models';
import { getHttpErrorDetail } from '../../core/utils/api-error';
import { WarehouseApiService } from '../../core/services/warehouse-api.service';

@Component({
  selector: 'app-warehouses',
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
  templateUrl: './warehouses.component.html',
  styleUrl: './warehouses.component.scss',
})
export class WarehousesComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(WarehouseApiService);
  private readonly messageService = inject(MessageService);

  rows: WarehouseDto[] = [];
  loading = false;
  dialogVisible = false;
  saving = false;
  editingId: number | null = null;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(200)]],
    code: ['', [Validators.maxLength(50)]],
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.api.getAll().subscribe({
      next: (data) => {
        this.rows = data;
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
    this.form.reset({ name: '', code: '' });
    this.dialogVisible = true;
  }

  openEdit(row: WarehouseDto): void {
    this.editingId = row.id;
    this.form.patchValue({
      name: row.name,
      code: row.code ?? '',
    });
    this.dialogVisible = true;
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.saving = true;
    const name = v.name.trim();
    const code = v.code.trim() || null;
    if (this.editingId == null) {
      this.api.create({ name, code }).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Kaydedildi',
            detail: 'Depo eklendi.',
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
      this.api.update(this.editingId, { name, code }).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Kaydedildi',
            detail: 'Depo güncellendi.',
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

  delete(row: WarehouseDto): void {
    if (!confirm(`"${row.name}" silinsin mi?`)) return;
    this.api.delete(row.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Silindi',
          detail: 'Depo kaldırıldı.',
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
