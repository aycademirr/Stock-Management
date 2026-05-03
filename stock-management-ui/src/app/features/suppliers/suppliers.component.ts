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

import { SupplierDto } from '../../core/models/api.models';
import { getHttpErrorDetail } from '../../core/utils/api-error';
import { SupplierApiService } from '../../core/services/supplier-api.service';

@Component({
  selector: 'app-suppliers',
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
  templateUrl: './suppliers.component.html',
  styleUrl: './suppliers.component.scss',
})
export class SuppliersComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(SupplierApiService);
  private readonly messageService = inject(MessageService);

  rows: SupplierDto[] = [];
  loading = false;
  dialogVisible = false;
  saving = false;
  editingId: number | null = null;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(200)]],
    phone: ['', [Validators.maxLength(50)]],
    email: ['', [Validators.maxLength(200)]],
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
    this.form.reset({ name: '', phone: '', email: '' });
    this.dialogVisible = true;
  }

  openEdit(row: SupplierDto): void {
    this.editingId = row.id;
    this.form.patchValue({
      name: row.name,
      phone: row.phone ?? '',
      email: row.email ?? '',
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
    const phone = v.phone.trim() || null;
    const email = v.email.trim() || null;
    if (this.editingId == null) {
      this.api.create({ name, phone, email }).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Kaydedildi',
            detail: 'Tedarikçi eklendi.',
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
      this.api.update(this.editingId, { name, phone, email }).subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Kaydedildi',
            detail: 'Tedarikçi güncellendi.',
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

  delete(row: SupplierDto): void {
    if (!confirm(`"${row.name}" silinsin mi?`)) return;
    this.api.delete(row.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Silindi',
          detail: 'Tedarikçi kaldırıldı.',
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
