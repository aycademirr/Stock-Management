export interface CategoryDto {
  id: number;
  name: string;
}

export interface CreateCategoryDto {
  name: string;
}

export interface UpdateCategoryDto {
  name: string;
}

export interface ProductDto {
  id: number;
  name: string;
  categoryId: number;
  categoryName: string;
  stockQuantity: number;
  price: number;
  createdDate: string;
  /** Harici veya /assets/… adresi; boşsa varsayılan ikon. */
  imageUrl?: string | null;
  barcode?: string | null;
  supplierId?: number | null;
  supplierName?: string | null;
}

export interface CreateProductDto {
  name: string;
  categoryId: number;
  stockQuantity: number;
  price: number;
  imageUrl?: string | null;
  initialWarehouseId: number;
  barcode?: string | null;
  supplierId?: number | null;
}

export interface UpdateProductDto {
  name: string;
  categoryId: number;
  price: number;
  imageUrl?: string | null;
  barcode?: string | null;
  supplierId?: number | null;
}

/** Sunucuda saklanan CSV raporu (liste öğesi). */
export interface StoredReportListItemDto {
  id: number;
  title: string;
  rowCount: number;
  createdUtc: string;
}

export interface SaveStoredReportRequestDto {
  title: string;
  content: string;
  rowCount: number;
}

export interface StockMovementBatchLineDto {
  stockBatchId: number;
  lotCode: string;
  quantity: number;
  expiryDate?: string | null;
}

export interface StockMovementDto {
  id: number;
  productId: number;
  warehouseId: number;
  warehouseName?: string | null;
  supplierId?: number | null;
  supplierName?: string | null;
  quantity: number;
  movementType: string;
  date: string;
  batchLines?: StockMovementBatchLineDto[] | null;
}

export interface CreateStockMovementDto {
  productId: number;
  warehouseId: number;
  quantity: number;
  movementType: string;
  supplierId?: number | null;
  lotCode?: string | null;
  expiryDate?: string | null;
  outboundStrategy?: string | null;
}

export interface ApiErrorBody {
  message?: string;
}

export interface DashboardSummaryDto {
  totalProducts: number;
  criticalStockCount: number;
  todayInboundMovements: number;
  totalCategories: number;
  productsCreatedLast7Days: number;
  stockMovementsLast7Days: number;
  productsCreatedToday: number;
  productsCreatedYesterday: number;
  topMovedProductName: string | null;
  topMovedProductMovementCount: number;
  yesterdayInboundMovements: number;
  productsCreatedThisCalendarMonth: number;
  productsCreatedLastCalendarMonth: number;
  /** API yeni sürüm; dashboard kullanmıyor olabilir */
  totalInventoryValue?: number;
  todayOutboundMovements?: number;
  yesterdayOutboundMovements?: number;
}

export interface WeekMovementBucketDto {
  label: string;
  inQuantity?: number;
  outQuantity?: number;
  /** Eski API */
  inCount?: number;
  outCount?: number;
}

export interface WeeklyMovementsChartDto {
  weeks: WeekMovementBucketDto[];
}

export interface DailyMovementDto {
  label: string;
  inQuantity?: number;
  outQuantity?: number;
  /** Eski API */
  inCount?: number;
  outCount?: number;
}

export interface DailyMovementsSeriesDto {
  days?: DailyMovementDto[];
  /** Bazı sunucular PascalCase döndürebilir */
  Days?: DailyMovementDto[];
}

export interface StockMovementListItemDto {
  id: number;
  productId: number;
  productName: string;
  warehouseId: number;
  warehouseName: string;
  quantity: number;
  movementType: string;
  date: string;
}

export interface WarehouseDto {
  id: number;
  name: string;
  code?: string | null;
}

export interface CreateWarehouseDto {
  name: string;
  code?: string | null;
}

export interface UpdateWarehouseDto {
  name: string;
  code?: string | null;
}

export interface SupplierDto {
  id: number;
  name: string;
  phone?: string | null;
  email?: string | null;
}

export interface CreateSupplierDto {
  name: string;
  phone?: string | null;
  email?: string | null;
}

export interface UpdateSupplierDto {
  name: string;
  phone?: string | null;
  email?: string | null;
}

export interface CategoryProductCountDto {
  categoryId: number;
  categoryName: string;
  productCount: number;
  /** Yeni API; yoksa dilim için productCount kullanılır */
  totalStock?: number;
}

export interface DashboardMovementRowDto {
  id: number;
  productName: string;
  movementType: string;
  quantity: number;
  date: string;
}
