import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  inject,
} from '@angular/core';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MessageService, PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { SliderModule } from 'primeng/slider';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToolbarModule } from 'primeng/toolbar';
import { TooltipModule } from 'primeng/tooltip';

import {
  CategoryDto,
  CreateStockMovementDto,
  ProductDto,
  StockMovementDto,
  SupplierDto,
  WarehouseDto,
} from '../../core/models/api.models';
import { getHttpErrorDetail } from '../../core/utils/api-error';
import { resolveProductImageSrc } from '../../core/utils/asset-image-url';
import {
  canvasToJpegBlob,
  loadImageBitmapFromFile,
  type ProductImageEditorSettings,
  renderProductImageToCanvas,
} from '../../core/utils/product-image-editor';
import { CategoryApiService } from '../../core/services/category-api.service';
import { ProductApiService } from '../../core/services/product-api.service';
import { StockMovementApiService } from '../../core/services/stock-movement-api.service';
import { SupplierApiService } from '../../core/services/supplier-api.service';
import { WarehouseApiService } from '../../core/services/warehouse-api.service';
import { forkJoin, Subscription } from 'rxjs';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    ReactiveFormsModule,
    PrimeTemplate,
    TableModule,
    ButtonModule,
    CheckboxModule,
    ToolbarModule,
    DialogModule,
    DropdownModule,
    InputTextModule,
    InputNumberModule,
    TagModule,
    ProgressSpinnerModule,
    SliderModule,
    TooltipModule,
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit, OnDestroy {
  @ViewChild('imageEditorCanvas') imageEditorCanvas?: ElementRef<HTMLCanvasElement>;

  private readonly fb = inject(FormBuilder);
  private readonly productApi = inject(ProductApiService);
  private readonly categoryApi = inject(CategoryApiService);
  private readonly movementApi = inject(StockMovementApiService);
  private readonly warehouseApi = inject(WarehouseApiService);
  private readonly supplierApi = inject(SupplierApiService);
  private readonly messageService = inject(MessageService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private querySub?: Subscription;

  products: ProductDto[] = [];
  editContext: ProductDto | null = null;
  categories: CategoryDto[] = [];
  categoryOptions: { label: string; value: number }[] = [];
  warehouses: WarehouseDto[] = [];
  warehouseOptions: { label: string; value: number }[] = [];
  suppliers: SupplierDto[] = [];
  supplierOptions: { label: string; value: number }[] = [];
  loading = false;
  lowStockOnly = false;
  lowStockThreshold = 10;

  productDialogVisible = false;
  movementDialogVisible = false;
  historyDialogVisible = false;
  historyProduct: ProductDto | null = null;
  movementHistory: StockMovementDto[] = [];
  historyLoading = false;
  saving = false;
  imageUploading = false;

  /** Dosya seçildikten sonra boyut / filtre düzenleme */
  imageEditorVisible = false;
  imageEditorBitmap: ImageBitmap | null = null;
  imageEditorOriginalFileName = '';
  imageEditorMaxEdge = 1024;
  imageEditorBrightness = 100;
  imageEditorContrast = 100;
  imageEditorSaturation = 100;
  imageEditorGrayscale = false;

  private readonly imageEditorPreviewCapPx = 720;
  private imageEditorPreviewRaf = 0;

  editingProductId: number | null = null;

  /** Tablo metin araması (Türkçe uyumlu); üst çubuk ?search= ile senkron. */
  tableFilterText = '';

  readonly productImagePlaceholder = 'assets/product-placeholder.svg';

  productForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(300)]],
    categoryId: [null as number | null, Validators.required],
    stockQuantity: [0, [Validators.required, Validators.min(0)]],
    price: [0, [Validators.required, Validators.min(0)]],
    imageUrl: ['', [Validators.maxLength(2048)]],
    barcode: ['', [Validators.maxLength(64)]],
    supplierId: [null as number | null],
    initialWarehouseId: [1, Validators.required],
  });

  movementForm = this.fb.nonNullable.group({
    productId: [null as number | null, Validators.required],
    warehouseId: [1, Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    movementType: ['IN' as 'IN' | 'OUT', Validators.required],
    supplierId: [null as number | null],
    lotCode: ['', [Validators.maxLength(80)]],
    expiryDate: [''],
    outboundStrategy: ['FEFO' as 'FEFO' | 'FIFO'],
  });

  movementTypes = [
    { label: 'Giriş (IN)', value: 'IN' as const },
    { label: 'Çıkış (OUT)', value: 'OUT' as const },
  ];

  outboundStrategies = [
    { label: 'FEFO (önce SKT)', value: 'FEFO' as const },
    { label: 'FIFO (önce giren)', value: 'FIFO' as const },
  ];

  ngOnInit(): void {
    this.loadCategories();
    this.loadWarehousesAndSuppliers();
    this.syncSearchFromRoute(this.route.snapshot.queryParamMap);
    this.querySub = this.route.queryParamMap.subscribe((m) =>
      this.syncSearchFromRoute(m),
    );
    this.loadProducts();
  }

  ngOnDestroy(): void {
    this.querySub?.unsubscribe();
    if (this.imageEditorPreviewRaf) {
      cancelAnimationFrame(this.imageEditorPreviewRaf);
      this.imageEditorPreviewRaf = 0;
    }
    this.revokeImageEditorSource();
  }

  loadCategories(): void {
    this.categoryApi.getAll().subscribe({
      next: (data) => {
        this.categories = data;
        this.categoryOptions = data.map((c) => ({
          label: c.name,
          value: c.id,
        }));
      },
      error: (err) => this.showError(err),
    });
  }

  loadWarehousesAndSuppliers(): void {
    forkJoin([this.warehouseApi.getAll(), this.supplierApi.getAll()]).subscribe({
      next: ([w, s]) => {
        this.warehouses = w;
        this.warehouseOptions = w.map((x) => ({ label: x.name, value: x.id }));
        this.suppliers = s;
        this.supplierOptions = s.map((x) => ({ label: x.name, value: x.id }));
      },
      error: (err) => this.showError(err),
    });
  }

  loadProducts(): void {
    this.loading = true;
    const req = this.lowStockOnly
      ? this.productApi.getLowStock(this.lowStockThreshold)
      : this.productApi.getAll();
    req.subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        this.applyDashboardDeepLinks();
      },
      error: (err) => {
        this.showError(err);
        this.loading = false;
      },
    });
  }

  toggleLowStock(): void {
    this.lowStockOnly = !this.lowStockOnly;
    this.loadProducts();
  }

  onThresholdChange(): void {
    if (this.lowStockOnly) {
      this.loadProducts();
    }
  }

  openNewProduct(): void {
    this.loadCategories();
    this.editContext = null;
    this.editingProductId = null;
    this.productForm.reset({
      name: '',
      categoryId: null,
      stockQuantity: 0,
      price: 0,
      imageUrl: '',
      barcode: '',
      supplierId: null,
      initialWarehouseId: this.warehouses[0]?.id ?? 1,
    });
    this.productDialogVisible = true;
  }

  openEdit(product: ProductDto): void {
    this.loadCategories();
    this.editContext = product;
    this.editingProductId = product.id;
    this.productForm.patchValue({
      name: product.name,
      categoryId: product.categoryId,
      stockQuantity: product.stockQuantity,
      price: product.price,
      imageUrl: product.imageUrl ?? '',
      barcode: product.barcode ?? '',
      supplierId: product.supplierId ?? null,
      initialWarehouseId: this.warehouses[0]?.id ?? 1,
    });
    this.productDialogVisible = true;
  }

  saveProduct(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }
    const v = this.productForm.getRawValue();
    this.saving = true;
    if (this.editingProductId == null) {
      this.productApi
        .create({
          name: v.name.trim(),
          categoryId: v.categoryId!,
          stockQuantity: v.stockQuantity,
          price: v.price,
          imageUrl: (v.imageUrl || '').trim() || null,
          initialWarehouseId: v.initialWarehouseId!,
          barcode: (v.barcode || '').trim() || null,
          supplierId: v.supplierId,
        })
        .subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Kaydedildi',
              detail: 'Ürün oluşturuldu.',
            });
            this.productDialogVisible = false;
            this.saving = false;
            this.loadProducts();
          },
          error: (err) => {
            this.showError(err);
            this.saving = false;
          },
        });
    } else {
      this.productApi
        .update(this.editingProductId, {
          name: v.name.trim(),
          categoryId: v.categoryId!,
          price: v.price,
          imageUrl: (v.imageUrl || '').trim() || null,
          barcode: (v.barcode || '').trim() || null,
          supplierId: v.supplierId,
        })
        .subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Kaydedildi',
              detail: 'Ürün güncellendi.',
            });
            this.productDialogVisible = false;
            this.saving = false;
            this.loadProducts();
          },
          error: (err) => {
            this.showError(err);
            this.saving = false;
          },
        });
    }
  }

  deleteProduct(product: ProductDto): void {
    if (!confirm(`"${product.name}" silinsin mi?`)) return;
    this.productApi.delete(product.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Silindi',
          detail: 'Ürün kaldırıldı.',
        });
        this.loadProducts();
      },
      error: (err) => this.showError(err),
    });
  }

  openMovement(product?: ProductDto, preset: 'IN' | 'OUT' = 'IN'): void {
    this.movementForm.reset({
      productId: product?.id ?? null,
      warehouseId: this.warehouses[0]?.id ?? 1,
      quantity: 1,
      movementType: preset,
      supplierId: null,
      lotCode: '',
      expiryDate: '',
      outboundStrategy: 'FEFO',
    });
    this.movementDialogVisible = true;
  }

  openLabelPdf(product: ProductDto): void {
    const url = `${environment.apiUrl}/api/products/${product.id}/label`;
    window.open(url, '_blank', 'noopener');
  }

  saveMovement(): void {
    if (this.movementForm.invalid) {
      this.movementForm.markAllAsTouched();
      return;
    }
    const v = this.movementForm.getRawValue();
    this.saving = true;
    const dto: CreateStockMovementDto = {
      productId: v.productId!,
      warehouseId: v.warehouseId,
      quantity: v.quantity,
      movementType: v.movementType,
    };
    if (v.movementType === 'IN') {
      if (v.supplierId) dto.supplierId = v.supplierId;
      const lot = (v.lotCode || '').trim();
      if (lot) dto.lotCode = lot;
      if (v.expiryDate) dto.expiryDate = `${v.expiryDate}T00:00:00.000Z`;
    } else {
      dto.outboundStrategy = v.outboundStrategy;
    }
    this.movementApi
      .create(dto)
      .subscribe({
        next: () => {
          this.messageService.add({
            severity: 'success',
            summary: 'Kaydedildi',
            detail: 'Stok hareketi işlendi.',
          });
          this.movementDialogVisible = false;
          this.saving = false;
          this.loadProducts();
          if (this.historyDialogVisible && this.historyProduct?.id === v.productId) {
            this.loadMovementHistory(this.historyProduct);
          }
        },
        error: (err) => {
          this.showError(err);
          this.saving = false;
        },
      });
  }

  openMovementHistory(product: ProductDto): void {
    this.historyProduct = product;
    this.historyDialogVisible = true;
    this.loadMovementHistory(product);
  }

  loadMovementHistory(product: ProductDto): void {
    this.historyLoading = true;
    this.movementApi.getByProduct(product.id).subscribe({
      next: (rows) => {
        this.movementHistory = rows;
        this.historyLoading = false;
      },
      error: (err) => {
        this.showError(err);
        this.historyLoading = false;
      },
    });
  }

  isCritical(p: ProductDto): boolean {
    return p.stockQuantity < this.lowStockThreshold;
  }

  productImageSrc(p: ProductDto): string {
    const u = p.imageUrl?.trim();
    if (!u) return this.productImagePlaceholder;
    return resolveProductImageSrc(u, environment.apiUrl) || this.productImagePlaceholder;
  }

  productDialogPreviewSrc(): string {
    const u = this.productForm.controls.imageUrl.value?.trim();
    if (!u) return this.productImagePlaceholder;
    const r = resolveProductImageSrc(u, environment.apiUrl);
    return r || this.productImagePlaceholder;
  }

  onPickProductImageFile(el: HTMLInputElement): void {
    el.click();
  }

  clearProductDialogImage(el: HTMLInputElement | undefined): void {
    this.productForm.patchValue({ imageUrl: '' });
    if (el) el.value = '';
  }

  onProductImageFileSelected(ev: Event, fileInput?: HTMLInputElement): void {
    const input =
      fileInput ??
      (ev.target instanceof HTMLInputElement ? ev.target : null);
    const file = input?.files?.[0];
    if (!input || !file) return;

    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Dosya çok büyük',
        detail: 'En fazla 5 MB seçebilirsiniz.',
      });
      input.value = '';
      return;
    }

    if (!ProductsComponent.isProbablyImageFile(file)) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Geçersiz dosya',
        detail:
          'Desteklenen biçimler: jpg, jpeg, png, gif, webp, jfif, bmp (Windows bazen MIME türünü bildirmez — uzantı yeterli).',
      });
      input.value = '';
      return;
    }

    void this.openProductImageEditor(file, input);
  }

  private async openProductImageEditor(
    file: File,
    fileInput: HTMLInputElement,
  ): Promise<void> {
    try {
      const bitmap = await loadImageBitmapFromFile(file);
      this.revokeImageEditorSource();
      this.imageEditorBitmap = bitmap;
      this.imageEditorOriginalFileName = file.name || 'urun.jpg';
      this.imageEditorMaxEdge = 1024;
      this.imageEditorBrightness = 100;
      this.imageEditorContrast = 100;
      this.imageEditorSaturation = 100;
      this.imageEditorGrayscale = false;
      this.imageEditorVisible = true;
      fileInput.value = '';
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: 'Resim açılamadı',
        detail: 'Dosya bozuk olabilir veya tarayıcı bu biçimi okuyamıyor.',
      });
      fileInput.value = '';
    }
  }

  imageEditorSettings(): ProductImageEditorSettings {
    return {
      maxEdgePx: this.imageEditorMaxEdge,
      brightnessPercent: this.imageEditorBrightness,
      contrastPercent: this.imageEditorContrast,
      saturationPercent: this.imageEditorSaturation,
      grayscale: this.imageEditorGrayscale,
    };
  }

  scheduleImageEditorPreviewRedraw(): void {
    if (this.imageEditorPreviewRaf) {
      cancelAnimationFrame(this.imageEditorPreviewRaf);
    }
    this.imageEditorPreviewRaf = requestAnimationFrame(() => {
      this.imageEditorPreviewRaf = 0;
      this.redrawImageEditorPreview();
    });
  }

  private redrawImageEditorPreview(): void {
    const canvasEl = this.imageEditorCanvas?.nativeElement;
    const bmp = this.imageEditorBitmap;
    if (!canvasEl || !bmp) return;
    try {
      const canvas = renderProductImageToCanvas(bmp, this.imageEditorSettings(), {
        outputEdgeCap: this.imageEditorPreviewCapPx,
      });
      canvasEl.width = canvas.width;
      canvasEl.height = canvas.height;
      const ctx = canvasEl.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(canvas, 0, 0);
    } catch {
      // sessiz — slider aralığında edge durumları
    }
  }

  onImageEditorDialogHide(): void {
    this.revokeImageEditorSource();
  }

  onProductImageEditorVisibleChange(visible: boolean): void {
    if (visible) {
      setTimeout(() => this.scheduleImageEditorPreviewRedraw(), 0);
    }
  }

  closeImageEditor(): void {
    this.imageEditorVisible = false;
  }

  private revokeImageEditorSource(): void {
    if (this.imageEditorBitmap) {
      this.imageEditorBitmap.close();
      this.imageEditorBitmap = null;
    }
  }

  async confirmImageEditorAndUpload(): Promise<void> {
    const bmp = this.imageEditorBitmap;
    if (!bmp) return;

    const maxBytes = 5 * 1024 * 1024;
    this.imageUploading = true;
    try {
      const canvas = renderProductImageToCanvas(bmp, this.imageEditorSettings());
      const blob = await canvasToJpegBlob(canvas, 0.9);
      if (blob.size > maxBytes) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Çıktı çok büyük',
          detail:
            'JPEG hâlâ 5 MB üzerinde. Uzun kenar sınırını düşürün veya filtreyi azaltıp tekrar deneyin.',
        });
        this.imageUploading = false;
        return;
      }
      const base = (this.imageEditorOriginalFileName || 'urun').replace(
        /\.[^/.]+$/,
        '',
      );
      const outFile = new File([blob], `${base || 'urun'}.jpg`, {
        type: 'image/jpeg',
      });

      this.productApi.uploadProductImage(outFile).subscribe({
        next: (r) => {
          const url = r.relativeUrl ?? r.RelativeUrl;
          this.productForm.patchValue({ imageUrl: url ?? '' });
          this.messageService.add({
            severity: 'success',
            summary: 'Yüklendi',
            detail: 'Resim düzenlendi ve sunucuya kaydedildi.',
          });
          if (!url) {
            this.messageService.add({
              severity: 'warn',
              summary: 'Sunucu yanıtı',
              detail:
                'Yükleme yanıtında adres eksik göründü — API’nin güncel sürümde olduğundan emin olun.',
            });
          }
          this.imageEditorVisible = false;
        },
        error: (err) => this.showError(err),
        complete: () => {
          this.imageUploading = false;
        },
      });
    } catch (e) {
      this.imageUploading = false;
      this.messageService.add({
        severity: 'error',
        summary: 'Kaydedilemedi',
        detail: e instanceof Error ? e.message : String(e),
      });
    }
  }

  onProductImageError(ev: Event): void {
    const el = ev.target;
    if (el instanceof HTMLImageElement) {
      el.onerror = null;
      el.src = this.productImagePlaceholder;
    }
  }

  private applyDashboardDeepLinks(): void {
    const q = this.route.snapshot.queryParamMap;
    const editId = q.get('editId');
    const quickMove = q.get('quickMove');
    if (!editId && !quickMove) return;

    if (editId) {
      const id = Number(editId);
      const p = this.products.find((x) => x.id === id);
      if (p) {
        this.openEdit(p);
        void this.router.navigate(['/products'], { replaceUrl: true });
      }
      return;
    }

    const id = Number(quickMove);
    const p = this.products.find((x) => x.id === id);
    if (p) {
      const dir = q.get('dir');
      const preset = dir === 'out' ? 'OUT' : 'IN';
      this.openMovement(p, preset);
      void this.router.navigate(['/products'], { replaceUrl: true });
    }
  }

  private syncSearchFromRoute(m: ParamMap): void {
    this.tableFilterText = m.get('search')?.trim() ?? '';
  }

  /** PrimeNG global filtre yerine; İ/i, I/ı gibi Türkçe eşleşmeleri düzgün yapar. */
  productsForTable(): ProductDto[] {
    const q = this.tableFilterText.trim();
    if (!q) return this.products;
    const qn = q.toLocaleLowerCase('tr-TR');
    return this.products.filter(
      (p) =>
        p.name.toLocaleLowerCase('tr-TR').includes(qn) ||
        p.categoryName.toLocaleLowerCase('tr-TR').includes(qn) ||
        (p.barcode &&
          p.barcode.toLocaleLowerCase('tr-TR').includes(qn)) ||
        (p.imageUrl?.trim() &&
          p.imageUrl.toLocaleLowerCase('tr-TR').includes(qn)),
    );
  }

  /** Windows’ta sık görülür: `File.type` boş kalır veya yanlıştır — önce uzantı, sonra image/* MIME. */
  private static isProbablyImageFile(file: File): boolean {
    if (/\.(jpe?g|png|gif|webp|jfif|bmp)$/i.test(file.name ?? '')) return true;
    return (file.type ?? '').toLowerCase().trim().startsWith('image/');
  }

  private showError(err: unknown): void {
    this.messageService.add({
      severity: 'error',
      summary: 'Hata',
      detail: getHttpErrorDetail(err),
    });
  }
}
