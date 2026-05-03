import {
  SupplierApiService
} from "./chunk-HVYJVU6K.js";
import {
  StockMovementApiService
} from "./chunk-RZYLKOIJ.js";
import {
  resolveProductImageSrc
} from "./chunk-UERD4A2W.js";
import {
  Tag,
  TagModule
} from "./chunk-JZWHTTZS.js";
import {
  Dropdown,
  DropdownModule,
  ProductApiService
} from "./chunk-B3TSSQ7J.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-VVF4WA5F.js";
import {
  CategoryApiService
} from "./chunk-NPP6UUYW.js";
import {
  WarehouseApiService
} from "./chunk-UC2UZGV3.js";
import {
  Dialog,
  DialogModule
} from "./chunk-GBSDBLX4.js";
import {
  Toolbar,
  ToolbarModule
} from "./chunk-CIXAQHVP.js";
import {
  InputNumber,
  InputNumberModule,
  SortIcon,
  SortableColumn,
  Table,
  TableModule
} from "./chunk-CK4ZTFIF.js";
import {
  ProgressSpinner,
  ProgressSpinnerModule
} from "./chunk-IXW6GM6Y.js";
import {
  getHttpErrorDetail
} from "./chunk-OJLGQBNQ.js";
import {
  Tooltip,
  TooltipModule
} from "./chunk-QQJLIWCE.js";
import "./chunk-K7GZKYSU.js";
import {
  ButtonDirective,
  ButtonModule,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  InputText,
  InputTextModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  ReactiveFormsModule,
  Validators,
  environment,
  ɵNgNoValidate
} from "./chunk-YRZBESY3.js";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
  MessageService,
  PrimeTemplate
} from "./chunk-BWLI4TLD.js";
import "./chunk-76NC3G22.js";
import {
  Component,
  forkJoin,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleMap,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-BXTKXI6W.js";

// src/app/features/products/products.component.ts
var _c0 = () => ({ width: "min(100%, 32rem)" });
var _c1 = () => ({ width: "40rem" });
var _c2 = () => [10, 25, 50];
var _c3 = () => ({ "min-width": "52rem" });
var _c4 = () => ({ "min-width": "100%" });
function ProductsComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.loadProducts());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "button", 42);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openNewProduct());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 43);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_1_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toggleLowStock());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 44);
    \u0275\u0275text(4, "E\u015Fik:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p-inputNumber", 45);
    \u0275\u0275twoWayListener("ngModelChange", function ProductsComponent_ng_template_1_Template_p_inputNumber_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.lowStockThreshold, $event) || (ctx_r2.lowStockThreshold = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function ProductsComponent_ng_template_1_Template_p_inputNumber_ngModelChange_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onThresholdChange());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("label", ctx_r2.lowStockOnly ? "T\xFCm \xFCr\xFCnler" : "Kritik stok")("icon", ctx_r2.lowStockOnly ? "pi pi-list" : "pi pi-exclamation-triangle");
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.lowStockThreshold);
    \u0275\u0275property("min", 0)("showButtons", true);
  }
}
function ProductsComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 46);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openMovement());
    });
    \u0275\u0275elementEnd();
  }
}
function ProductsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "p-progressSpinner", 47);
    \u0275\u0275elementEnd();
  }
}
function ProductsComponent_Conditional_4_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 52)(1, "input", 53);
    \u0275\u0275twoWayListener("ngModelChange", function ProductsComponent_Conditional_4_ng_template_1_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.tableFilterText, $event) || (ctx_r2.tableFilterText = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.tableFilterText);
  }
}
function ProductsComponent_Conditional_4_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 54);
    \u0275\u0275text(2, "Resim");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "th", 55);
    \u0275\u0275text(4, " \xDCr\xFCn ");
    \u0275\u0275element(5, "p-sortIcon", 56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 57);
    \u0275\u0275text(7, " Kategori ");
    \u0275\u0275element(8, "p-sortIcon", 58);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Barkod no");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 59);
    \u0275\u0275text(12, " Stok ");
    \u0275\u0275element(13, "p-sortIcon", 60);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 61);
    \u0275\u0275text(15, " Fiyat ");
    \u0275\u0275element(16, "p-sortIcon", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th", 63);
    \u0275\u0275text(18, " Olu\u015Fturulma ");
    \u0275\u0275element(19, "p-sortIcon", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th", 65);
    \u0275\u0275text(21, "\u0130\u015Flemler");
    \u0275\u0275elementEnd()();
  }
}
function ProductsComponent_Conditional_4_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 54)(2, "img", 66);
    \u0275\u0275listener("error", function ProductsComponent_Conditional_4_ng_template_3_Template_img_error_2_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onProductImageError($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275element(10, "p-tag", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td")(18, "button", 68);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_4_ng_template_3_Template_button_click_18_listener() {
      const p_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openLabelPdf(p_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 69);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_4_ng_template_3_Template_button_click_19_listener() {
      const p_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openEdit(p_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 70);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_4_ng_template_3_Template_button_click_20_listener() {
      const p_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openMovementHistory(p_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 71);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_4_ng_template_3_Template_button_click_21_listener() {
      const p_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.openMovement(p_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "button", 72);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_4_ng_template_3_Template_button_click_22_listener() {
      const p_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.deleteProduct(p_r7));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r2.productImageSrc(p_r7), \u0275\u0275sanitizeUrl)("alt", p_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r7.categoryName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r7.barcode || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", p_r7.stockQuantity.toString())("severity", ctx_r2.isCritical(p_r7) ? "danger" : "success");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(13, 9, p_r7.price, "1.2-2"), " \u20BA");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 12, p_r7.createdDate, "short"));
  }
}
function ProductsComponent_Conditional_4_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 73);
    \u0275\u0275text(2, "Kay\u0131t yok veya filtre sonucu bo\u015F.");
    \u0275\u0275elementEnd()();
  }
}
function ProductsComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 4);
    \u0275\u0275template(1, ProductsComponent_Conditional_4_ng_template_1_Template, 2, 1, "ng-template", 48)(2, ProductsComponent_Conditional_4_ng_template_2_Template, 22, 0, "ng-template", 49)(3, ProductsComponent_Conditional_4_ng_template_3_Template, 23, 15, "ng-template", 50)(4, ProductsComponent_Conditional_4_ng_template_4_Template, 3, 0, "ng-template", 51);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r2.productsForTable())("paginator", true)("rows", 10)("rowsPerPageOptions", \u0275\u0275pureFunction0(6, _c2))("tableStyle", \u0275\u0275pureFunction0(7, _c3))("sortMode", "single");
  }
}
function ProductsComponent_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 74);
    \u0275\u0275text(1, " Hen\xFCz kategori yok veya liste y\xFCklenemedi. \xD6nce en az bir kategori olu\u015Fturun. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 75);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_45_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.productDialogVisible = false);
    });
    \u0275\u0275elementEnd();
  }
}
function ProductsComponent_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-dropdown", 25);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("options", ctx_r2.categoryOptions)("filter", false)("showClear", true);
  }
}
function ProductsComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "label", 76);
    \u0275\u0275text(2, "\u0130lk stok deposu");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "p-dropdown", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 7)(5, "label", 78);
    \u0275\u0275text(6, "\u0130lk stok");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "p-inputNumber", 79);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("options", ctx_r2.warehouseOptions);
    \u0275\u0275advance(4);
    \u0275\u0275property("min", 0);
  }
}
function ProductsComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1, " Mevcut stok: ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " \u2014 de\u011Fi\u015Ftirmek i\xE7in stok hareketi kullan\u0131n. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.editContext.stockQuantity);
  }
}
function ProductsComponent_ng_template_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 80);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_53_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.productDialogVisible = false);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "button", 81);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_53_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveProduct());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("loading", ctx_r2.saving)("disabled", ctx_r2.editingProductId === null && ctx_r2.categoryOptions.length === 0 || ctx_r2.imageUploading);
  }
}
function ProductsComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "label", 82);
    \u0275\u0275text(2, "Tedarik\xE7i (giri\u015F)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "p-dropdown", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 7)(5, "label", 84);
    \u0275\u0275text(6, "Parti / lot");
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "input", 85);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 7)(9, "label", 86);
    \u0275\u0275text(10, "SKT (iste\u011Fe ba\u011Fl\u0131)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(11, "input", 87);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("options", ctx_r2.supplierOptions)("showClear", true);
  }
}
function ProductsComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "label", 88);
    \u0275\u0275text(2, "\xC7\u0131k\u0131\u015F stratejisi");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "p-dropdown", 89);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("options", ctx_r2.outboundStrategies);
  }
}
function ProductsComponent_ng_template_74_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 80);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_74_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.movementDialogVisible = false);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "button", 90);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_74_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.saveMovement());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("loading", ctx_r2.saving);
  }
}
function ProductsComponent_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "p-progressSpinner", 47);
    \u0275\u0275elementEnd();
  }
}
function ProductsComponent_Conditional_77_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th");
    \u0275\u0275text(2, "Tarih");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "th");
    \u0275\u0275text(4, "Depo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Y\xF6n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "Miktar");
    \u0275\u0275elementEnd()();
  }
}
function ProductsComponent_Conditional_77_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275element(7, "p-tag", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r12 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(3, 5, m_r12.date, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r12.warehouseName || "\u2014");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", m_r12.movementType === "IN" ? "Giri\u015F" : "\xC7\u0131k\u0131\u015F")("severity", m_r12.movementType === "IN" ? "success" : "warn");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r12.quantity);
  }
}
function ProductsComponent_Conditional_77_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 91);
    \u0275\u0275text(2, "Bu \xFCr\xFCn i\xE7in kay\u0131tl\u0131 hareket yok.");
    \u0275\u0275elementEnd()();
  }
}
function ProductsComponent_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 40);
    \u0275\u0275template(1, ProductsComponent_Conditional_77_ng_template_1_Template, 9, 0, "ng-template", 49)(2, ProductsComponent_Conditional_77_ng_template_2_Template, 10, 8, "ng-template", 50)(3, ProductsComponent_Conditional_77_ng_template_3_Template, 3, 0, "ng-template", 51);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r2.movementHistory)("tableStyle", \u0275\u0275pureFunction0(2, _c4));
  }
}
function ProductsComponent_ng_template_78_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 94);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_78_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.loadMovementHistory(ctx_r2.historyProduct));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r2.historyLoading);
  }
}
function ProductsComponent_ng_template_78_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 92);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_78_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.historyDialogVisible = false);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(1, ProductsComponent_ng_template_78_Conditional_1_Template, 1, 1, "button", 93);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.historyProduct ? 1 : -1);
  }
}
var ProductsComponent = class _ProductsComponent {
  fb = inject(FormBuilder);
  productApi = inject(ProductApiService);
  categoryApi = inject(CategoryApiService);
  movementApi = inject(StockMovementApiService);
  warehouseApi = inject(WarehouseApiService);
  supplierApi = inject(SupplierApiService);
  messageService = inject(MessageService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  querySub;
  products = [];
  editContext = null;
  categories = [];
  categoryOptions = [];
  warehouses = [];
  warehouseOptions = [];
  suppliers = [];
  supplierOptions = [];
  loading = false;
  lowStockOnly = false;
  lowStockThreshold = 10;
  productDialogVisible = false;
  movementDialogVisible = false;
  historyDialogVisible = false;
  historyProduct = null;
  movementHistory = [];
  historyLoading = false;
  saving = false;
  imageUploading = false;
  editingProductId = null;
  /** Tablo metin araması (Türkçe uyumlu); üst çubuk ?search= ile senkron. */
  tableFilterText = "";
  productImagePlaceholder = "assets/product-placeholder.svg";
  productForm = this.fb.nonNullable.group({
    name: ["", [Validators.required, Validators.maxLength(300)]],
    categoryId: [null, Validators.required],
    stockQuantity: [0, [Validators.required, Validators.min(0)]],
    price: [0, [Validators.required, Validators.min(0)]],
    imageUrl: ["", [Validators.maxLength(2048)]],
    barcode: ["", [Validators.maxLength(64)]],
    supplierId: [null],
    initialWarehouseId: [1, Validators.required]
  });
  movementForm = this.fb.nonNullable.group({
    productId: [null, Validators.required],
    warehouseId: [1, Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    movementType: ["IN", Validators.required],
    supplierId: [null],
    lotCode: ["", [Validators.maxLength(80)]],
    expiryDate: [""],
    outboundStrategy: ["FEFO"]
  });
  movementTypes = [
    { label: "Giri\u015F (IN)", value: "IN" },
    { label: "\xC7\u0131k\u0131\u015F (OUT)", value: "OUT" }
  ];
  outboundStrategies = [
    { label: "FEFO (\xF6nce SKT)", value: "FEFO" },
    { label: "FIFO (\xF6nce giren)", value: "FIFO" }
  ];
  ngOnInit() {
    this.loadCategories();
    this.loadWarehousesAndSuppliers();
    this.syncSearchFromRoute(this.route.snapshot.queryParamMap);
    this.querySub = this.route.queryParamMap.subscribe((m) => this.syncSearchFromRoute(m));
    this.loadProducts();
  }
  ngOnDestroy() {
    this.querySub?.unsubscribe();
  }
  loadCategories() {
    this.categoryApi.getAll().subscribe({
      next: (data) => {
        this.categories = data;
        this.categoryOptions = data.map((c) => ({
          label: c.name,
          value: c.id
        }));
      },
      error: (err) => this.showError(err)
    });
  }
  loadWarehousesAndSuppliers() {
    forkJoin([this.warehouseApi.getAll(), this.supplierApi.getAll()]).subscribe({
      next: ([w, s]) => {
        this.warehouses = w;
        this.warehouseOptions = w.map((x) => ({ label: x.name, value: x.id }));
        this.suppliers = s;
        this.supplierOptions = s.map((x) => ({ label: x.name, value: x.id }));
      },
      error: (err) => this.showError(err)
    });
  }
  loadProducts() {
    this.loading = true;
    const req = this.lowStockOnly ? this.productApi.getLowStock(this.lowStockThreshold) : this.productApi.getAll();
    req.subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        this.applyDashboardDeepLinks();
      },
      error: (err) => {
        this.showError(err);
        this.loading = false;
      }
    });
  }
  toggleLowStock() {
    this.lowStockOnly = !this.lowStockOnly;
    this.loadProducts();
  }
  onThresholdChange() {
    if (this.lowStockOnly) {
      this.loadProducts();
    }
  }
  openNewProduct() {
    this.loadCategories();
    this.editContext = null;
    this.editingProductId = null;
    this.productForm.reset({
      name: "",
      categoryId: null,
      stockQuantity: 0,
      price: 0,
      imageUrl: "",
      barcode: "",
      supplierId: null,
      initialWarehouseId: this.warehouses[0]?.id ?? 1
    });
    this.productDialogVisible = true;
  }
  openEdit(product) {
    this.loadCategories();
    this.editContext = product;
    this.editingProductId = product.id;
    this.productForm.patchValue({
      name: product.name,
      categoryId: product.categoryId,
      stockQuantity: product.stockQuantity,
      price: product.price,
      imageUrl: product.imageUrl ?? "",
      barcode: product.barcode ?? "",
      supplierId: product.supplierId ?? null,
      initialWarehouseId: this.warehouses[0]?.id ?? 1
    });
    this.productDialogVisible = true;
  }
  saveProduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }
    const v = this.productForm.getRawValue();
    this.saving = true;
    if (this.editingProductId == null) {
      this.productApi.create({
        name: v.name.trim(),
        categoryId: v.categoryId,
        stockQuantity: v.stockQuantity,
        price: v.price,
        imageUrl: (v.imageUrl || "").trim() || null,
        initialWarehouseId: v.initialWarehouseId,
        barcode: (v.barcode || "").trim() || null,
        supplierId: v.supplierId
      }).subscribe({
        next: () => {
          this.messageService.add({
            severity: "success",
            summary: "Kaydedildi",
            detail: "\xDCr\xFCn olu\u015Fturuldu."
          });
          this.productDialogVisible = false;
          this.saving = false;
          this.loadProducts();
        },
        error: (err) => {
          this.showError(err);
          this.saving = false;
        }
      });
    } else {
      this.productApi.update(this.editingProductId, {
        name: v.name.trim(),
        categoryId: v.categoryId,
        price: v.price,
        imageUrl: (v.imageUrl || "").trim() || null,
        barcode: (v.barcode || "").trim() || null,
        supplierId: v.supplierId
      }).subscribe({
        next: () => {
          this.messageService.add({
            severity: "success",
            summary: "Kaydedildi",
            detail: "\xDCr\xFCn g\xFCncellendi."
          });
          this.productDialogVisible = false;
          this.saving = false;
          this.loadProducts();
        },
        error: (err) => {
          this.showError(err);
          this.saving = false;
        }
      });
    }
  }
  deleteProduct(product) {
    if (!confirm(`"${product.name}" silinsin mi?`))
      return;
    this.productApi.delete(product.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: "success",
          summary: "Silindi",
          detail: "\xDCr\xFCn kald\u0131r\u0131ld\u0131."
        });
        this.loadProducts();
      },
      error: (err) => this.showError(err)
    });
  }
  openMovement(product, preset = "IN") {
    this.movementForm.reset({
      productId: product?.id ?? null,
      warehouseId: this.warehouses[0]?.id ?? 1,
      quantity: 1,
      movementType: preset,
      supplierId: null,
      lotCode: "",
      expiryDate: "",
      outboundStrategy: "FEFO"
    });
    this.movementDialogVisible = true;
  }
  openLabelPdf(product) {
    const url = `${environment.apiUrl}/api/products/${product.id}/label`;
    window.open(url, "_blank", "noopener");
  }
  saveMovement() {
    if (this.movementForm.invalid) {
      this.movementForm.markAllAsTouched();
      return;
    }
    const v = this.movementForm.getRawValue();
    this.saving = true;
    const dto = {
      productId: v.productId,
      warehouseId: v.warehouseId,
      quantity: v.quantity,
      movementType: v.movementType
    };
    if (v.movementType === "IN") {
      if (v.supplierId)
        dto.supplierId = v.supplierId;
      const lot = (v.lotCode || "").trim();
      if (lot)
        dto.lotCode = lot;
      if (v.expiryDate)
        dto.expiryDate = `${v.expiryDate}T00:00:00.000Z`;
    } else {
      dto.outboundStrategy = v.outboundStrategy;
    }
    this.movementApi.create(dto).subscribe({
      next: () => {
        this.messageService.add({
          severity: "success",
          summary: "Kaydedildi",
          detail: "Stok hareketi i\u015Flendi."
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
      }
    });
  }
  openMovementHistory(product) {
    this.historyProduct = product;
    this.historyDialogVisible = true;
    this.loadMovementHistory(product);
  }
  loadMovementHistory(product) {
    this.historyLoading = true;
    this.movementApi.getByProduct(product.id).subscribe({
      next: (rows) => {
        this.movementHistory = rows;
        this.historyLoading = false;
      },
      error: (err) => {
        this.showError(err);
        this.historyLoading = false;
      }
    });
  }
  isCritical(p) {
    return p.stockQuantity < this.lowStockThreshold;
  }
  productImageSrc(p) {
    const u = p.imageUrl?.trim();
    if (!u)
      return this.productImagePlaceholder;
    return resolveProductImageSrc(u, environment.apiUrl) || this.productImagePlaceholder;
  }
  productDialogPreviewSrc() {
    const u = this.productForm.controls.imageUrl.value?.trim();
    if (!u)
      return this.productImagePlaceholder;
    const r = resolveProductImageSrc(u, environment.apiUrl);
    return r || this.productImagePlaceholder;
  }
  onPickProductImageFile(el) {
    el.click();
  }
  clearProductDialogImage(el) {
    this.productForm.patchValue({ imageUrl: "" });
    if (el)
      el.value = "";
  }
  onProductImageFileSelected(ev, fileInput) {
    const input = fileInput ?? (ev.target instanceof HTMLInputElement ? ev.target : null);
    const file = input?.files?.[0];
    if (!input || !file)
      return;
    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      this.messageService.add({
        severity: "warn",
        summary: "Dosya \xE7ok b\xFCy\xFCk",
        detail: "En fazla 5 MB se\xE7ebilirsiniz."
      });
      input.value = "";
      return;
    }
    if (!_ProductsComponent.isProbablyImageFile(file)) {
      this.messageService.add({
        severity: "warn",
        summary: "Ge\xE7ersiz dosya",
        detail: "Desteklenen bi\xE7imler: jpg, jpeg, png, gif, webp, jfif, bmp (Windows bazen MIME t\xFCr\xFCn\xFC bildirmez \u2014 uzant\u0131 yeterli)."
      });
      input.value = "";
      return;
    }
    this.imageUploading = true;
    this.productApi.uploadProductImage(file).subscribe({
      next: (r) => {
        const url = r.relativeUrl ?? r.RelativeUrl;
        this.productForm.patchValue({ imageUrl: url ?? "" });
        this.imageUploading = false;
        this.messageService.add({
          severity: "success",
          summary: "Y\xFCklendi",
          detail: "Resim se\xE7ildi."
        });
        input.value = "";
        if (!url) {
          this.messageService.add({
            severity: "warn",
            summary: "Sunucu yan\u0131t\u0131",
            detail: "Y\xFCkleme yan\u0131t\u0131nda adres eksik g\xF6r\xFCnd\xFC \u2014 API\u2019nin g\xFCncel s\xFCr\xFCmde oldu\u011Fundan emin olun."
          });
        }
      },
      error: (err) => {
        this.showError(err);
        this.imageUploading = false;
        input.value = "";
      }
    });
  }
  onProductImageError(ev) {
    const el = ev.target;
    if (el instanceof HTMLImageElement) {
      el.onerror = null;
      el.src = this.productImagePlaceholder;
    }
  }
  applyDashboardDeepLinks() {
    const q = this.route.snapshot.queryParamMap;
    const editId = q.get("editId");
    const quickMove = q.get("quickMove");
    if (!editId && !quickMove)
      return;
    if (editId) {
      const id2 = Number(editId);
      const p2 = this.products.find((x) => x.id === id2);
      if (p2) {
        this.openEdit(p2);
        void this.router.navigate(["/products"], { replaceUrl: true });
      }
      return;
    }
    const id = Number(quickMove);
    const p = this.products.find((x) => x.id === id);
    if (p) {
      const dir = q.get("dir");
      const preset = dir === "out" ? "OUT" : "IN";
      this.openMovement(p, preset);
      void this.router.navigate(["/products"], { replaceUrl: true });
    }
  }
  syncSearchFromRoute(m) {
    this.tableFilterText = m.get("search")?.trim() ?? "";
  }
  /** PrimeNG global filtre yerine; İ/i, I/ı gibi Türkçe eşleşmeleri düzgün yapar. */
  productsForTable() {
    const q = this.tableFilterText.trim();
    if (!q)
      return this.products;
    const qn = q.toLocaleLowerCase("tr-TR");
    return this.products.filter((p) => p.name.toLocaleLowerCase("tr-TR").includes(qn) || p.categoryName.toLocaleLowerCase("tr-TR").includes(qn) || p.barcode && p.barcode.toLocaleLowerCase("tr-TR").includes(qn) || p.imageUrl?.trim() && p.imageUrl.toLocaleLowerCase("tr-TR").includes(qn));
  }
  /** Windows’ta sık görülür: `File.type` boş kalır veya yanlıştır — önce uzantı, sonra image/* MIME. */
  static isProbablyImageFile(file) {
    if (/\.(jpe?g|png|gif|webp|jfif|bmp)$/i.test(file.name ?? ""))
      return true;
    return (file.type ?? "").toLowerCase().trim().startsWith("image/");
  }
  showError(err) {
    this.messageService.add({
      severity: "error",
      summary: "Hata",
      detail: getHttpErrorDetail(err)
    });
  }
  static \u0275fac = function ProductsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductsComponent, selectors: [["app-products"]], decls: 79, vars: 42, consts: [["productImgFile", ""], ["pTemplate", "start"], ["pTemplate", "end"], [1, "loading-wrap"], ["dataKey", "id", 3, "value", "paginator", "rows", "rowsPerPageOptions", "tableStyle", "sortMode"], [3, "visibleChange", "header", "visible", "modal", "draggable"], [1, "form-grid", 3, "formGroup"], [1, "field"], ["for", "pname"], ["id", "pname", "pInputText", "", "formControlName", "name", 1, "w-full"], ["for", "pbar"], ["id", "pbar", "pInputText", "", "formControlName", "barcode", "autocomplete", "off", "placeholder", "Bo\u015F: sistem 2\u2026 ile 8 hane atar", 1, "w-full"], [1, "field-hint"], ["for", "psup"], ["inputId", "psup", "formControlName", "supplierId", "optionLabel", "label", "optionValue", "value", "placeholder", "Se\xE7in", "styleClass", "w-full", "appendTo", "body", 3, "options", "showClear"], [1, "field", "product-image-field"], ["type", "file", "accept", "image/*", 1, "hidden-file-input", 3, "change"], [1, "product-image-row"], ["alt", "\xDCr\xFCn \xF6nizleme", 1, "product-dialog-thumb", 3, "error", "src"], [1, "product-image-actions"], ["pButton", "", "type", "button", "icon", "pi pi-folder-open", "label", "Bilgisayardan se\xE7", 3, "click", "loading", "disabled"], ["pButton", "", "type", "button", "icon", "pi pi-times", "label", "Temizle", 1, "p-button-text", "p-button-secondary", "p-button-sm", 3, "click", "disabled"], ["for", "pimg-url", 1, "muted-label"], ["id", "pimg-url", "pInputText", "", "formControlName", "imageUrl", "placeholder", "https://\u2026 veya /uploads/product-images/\u2026 veya assets/\u2026", 1, "w-full"], ["for", "pcat"], ["inputId", "pcat", "formControlName", "categoryId", "optionLabel", "label", "optionValue", "value", "placeholder", "Se\xE7in", "styleClass", "w-full", "appendTo", "body", "emptyMessage", "Kategori bulunamad\u0131", 3, "options", "filter", "showClear"], [1, "hint"], ["for", "pprice"], ["inputId", "pprice", "formControlName", "price", "mode", "decimal", "styleClass", "w-full", 3, "minFractionDigits", "maxFractionDigits", "min"], ["pTemplate", "footer"], ["header", "Stok hareketi", 3, "visibleChange", "visible", "modal", "draggable"], ["for", "mprod"], ["inputId", "mprod", "formControlName", "productId", "optionLabel", "name", "optionValue", "id", "placeholder", "Se\xE7in", "filterBy", "name", "styleClass", "w-full", "appendTo", "body", 3, "options", "filter"], ["for", "mwh"], ["inputId", "mwh", "formControlName", "warehouseId", "optionLabel", "label", "optionValue", "value", "styleClass", "w-full", "appendTo", "body", 3, "options"], ["for", "mqty"], ["inputId", "mqty", "formControlName", "quantity", "styleClass", "w-full", 3, "min"], ["for", "mtype"], ["inputId", "mtype", "formControlName", "movementType", "optionLabel", "label", "optionValue", "value", "styleClass", "w-full", "appendTo", "body", 3, "options", "filter"], [3, "visibleChange", "onHide", "header", "visible", "modal", "draggable"], ["dataKey", "id", 3, "value", "tableStyle"], ["pButton", "", "type", "button", "icon", "pi pi-refresh", "pTooltip", "Listeyi yenile", 1, "p-button-text", 3, "click"], ["pButton", "", "type", "button", "label", "Yeni \xFCr\xFCn", "icon", "pi pi-plus", 3, "click"], ["pButton", "", "type", "button", 1, "p-button-secondary", 3, "click", "label", "icon"], [1, "threshold-label"], ["inputId", "threshold", 3, "ngModelChange", "ngModel", "min", "showButtons"], ["pButton", "", "type", "button", "label", "Stok hareketi", "icon", "pi pi-arrows-v", 1, "p-button-outlined", 3, "click"], ["strokeWidth", "4"], ["pTemplate", "caption"], ["pTemplate", "header"], ["pTemplate", "body"], ["pTemplate", "emptymessage"], [1, "table-caption"], ["pInputText", "", "type", "text", "placeholder", "Ad, barkod no, kategori veya resim yolu\u2026", 3, "ngModelChange", "ngModel"], [1, "col-thumb"], ["pSortableColumn", "name"], ["field", "name"], ["pSortableColumn", "categoryName"], ["field", "categoryName"], ["pSortableColumn", "stockQuantity"], ["field", "stockQuantity"], ["pSortableColumn", "price"], ["field", "price"], ["pSortableColumn", "createdDate"], ["field", "createdDate"], [2, "width", "16rem"], [1, "product-thumb", 3, "error", "src", "alt"], [3, "value", "severity"], ["pButton", "", "type", "button", "icon", "pi pi-qrcode", "pTooltip", "PDF etiket", 1, "p-button-text", "p-button-sm", 3, "click"], ["pButton", "", "type", "button", "icon", "pi pi-pencil", "pTooltip", "D\xFCzenle", 1, "p-button-text", "p-button-sm", 3, "click"], ["pButton", "", "type", "button", "icon", "pi pi-history", "pTooltip", "Hareket ge\xE7mi\u015Fi", 1, "p-button-text", "p-button-sm", 3, "click"], ["pButton", "", "type", "button", "icon", "pi pi-arrows-v", "pTooltip", "Hareket", 1, "p-button-text", "p-button-sm", 3, "click"], ["pButton", "", "type", "button", "icon", "pi pi-trash", "pTooltip", "Sil", 1, "p-button-text", "p-button-danger", "p-button-sm", 3, "click"], ["colspan", "8"], [1, "category-empty"], ["routerLink", "/categories", "pButton", "", "type", "button", "label", "Kategorilere git", "icon", "pi pi-tags", 1, "p-button-outlined", "w-full", 3, "click"], ["for", "pwh"], ["inputId", "pwh", "formControlName", "initialWarehouseId", "optionLabel", "label", "optionValue", "value", "placeholder", "Se\xE7in", "styleClass", "w-full", "appendTo", "body", 3, "options"], ["for", "pstock"], ["inputId", "pstock", "formControlName", "stockQuantity", "styleClass", "w-full", 3, "min"], ["pButton", "", "type", "button", "label", "\u0130ptal", 1, "p-button-text", 3, "click"], ["pButton", "", "type", "button", "label", "Kaydet", "icon", "pi pi-check", 3, "click", "loading", "disabled"], ["for", "msup"], ["inputId", "msup", "formControlName", "supplierId", "optionLabel", "label", "optionValue", "value", "placeholder", "\u0130ste\u011Fe ba\u011Fl\u0131", "styleClass", "w-full", "appendTo", "body", 3, "options", "showClear"], ["for", "mlot"], ["id", "mlot", "pInputText", "", "formControlName", "lotCode", "placeholder", "Bo\u015F: GENEL", 1, "w-full"], ["for", "mexp"], ["id", "mexp", "type", "date", "formControlName", "expiryDate", 1, "w-full"], ["for", "mstr"], ["inputId", "mstr", "formControlName", "outboundStrategy", "optionLabel", "label", "optionValue", "value", "styleClass", "w-full", "appendTo", "body", 3, "options"], ["pButton", "", "type", "button", "label", "Kaydet", "icon", "pi pi-check", 3, "click", "loading"], ["colspan", "4"], ["pButton", "", "type", "button", "label", "Kapat", 1, "p-button-text", 3, "click"], ["pButton", "", "type", "button", "label", "Yenile", "icon", "pi pi-refresh", 1, "p-button-outlined", 3, "disabled"], ["pButton", "", "type", "button", "label", "Yenile", "icon", "pi pi-refresh", 1, "p-button-outlined", 3, "click", "disabled"]], template: function ProductsComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "p-toolbar");
      \u0275\u0275template(1, ProductsComponent_ng_template_1_Template, 6, 5, "ng-template", 1)(2, ProductsComponent_ng_template_2_Template, 1, 0, "ng-template", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275template(3, ProductsComponent_Conditional_3_Template, 2, 0, "div", 3)(4, ProductsComponent_Conditional_4_Template, 5, 8, "p-table", 4);
      \u0275\u0275elementStart(5, "p-dialog", 5);
      \u0275\u0275twoWayListener("visibleChange", function ProductsComponent_Template_p_dialog_visibleChange_5_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.productDialogVisible, $event) || (ctx.productDialogVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementStart(6, "form", 6)(7, "div", 7)(8, "label", 8);
      \u0275\u0275text(9, "Ad");
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "input", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 7)(12, "label", 10);
      \u0275\u0275text(13, "Barkod no");
      \u0275\u0275elementEnd();
      \u0275\u0275element(14, "input", 11);
      \u0275\u0275elementStart(15, "small", 12);
      \u0275\u0275text(16, "Barkod okuyucu veya elle giri\u015F. Bo\u015F b\u0131rak\u0131rsan\u0131z \xFCr\xFCne \xF6zel 8 haneli barkod no atan\u0131r.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", 7)(18, "label", 13);
      \u0275\u0275text(19, "Tedarik\xE7i");
      \u0275\u0275elementEnd();
      \u0275\u0275element(20, "p-dropdown", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 15)(22, "label");
      \u0275\u0275text(23, "\xDCr\xFCn g\xF6rseli");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "input", 16, 0);
      \u0275\u0275listener("change", function ProductsComponent_Template_input_change_24_listener($event) {
        \u0275\u0275restoreView(_r1);
        const productImgFile_r8 = \u0275\u0275reference(25);
        return \u0275\u0275resetView(ctx.onProductImageFileSelected($event, productImgFile_r8));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 17)(27, "img", 18);
      \u0275\u0275listener("error", function ProductsComponent_Template_img_error_27_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onProductImageError($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 19)(29, "button", 20);
      \u0275\u0275listener("click", function ProductsComponent_Template_button_click_29_listener() {
        \u0275\u0275restoreView(_r1);
        const productImgFile_r8 = \u0275\u0275reference(25);
        return \u0275\u0275resetView(ctx.onPickProductImageFile(productImgFile_r8));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "button", 21);
      \u0275\u0275listener("click", function ProductsComponent_Template_button_click_30_listener() {
        \u0275\u0275restoreView(_r1);
        const productImgFile_r8 = \u0275\u0275reference(25);
        return \u0275\u0275resetView(ctx.clearProductDialogImage(productImgFile_r8));
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(31, "label", 22);
      \u0275\u0275text(32, "\u0130ste\u011Fe ba\u011Fl\u0131: adres veya y\xFCklemeden sonra gelen yol");
      \u0275\u0275elementEnd();
      \u0275\u0275element(33, "input", 23);
      \u0275\u0275elementStart(34, "small", 12);
      \u0275\u0275text(35, "Bilgisayardan se\xE7ildi\u011Finde resim sunucuya y\xFCklenir. \u0130sterseniz yine de URL veya ");
      \u0275\u0275elementStart(36, "code");
      \u0275\u0275text(37, "public/assets/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(38, " alt\u0131na koyaca\u011F\u0131n\u0131z dosya i\xE7in ");
      \u0275\u0275elementStart(39, "code");
      \u0275\u0275text(40, "assets/dosya.jpg");
      \u0275\u0275elementEnd();
      \u0275\u0275text(41, " yazabilirsiniz.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "div", 7)(43, "label", 24);
      \u0275\u0275text(44, "Kategori");
      \u0275\u0275elementEnd();
      \u0275\u0275template(45, ProductsComponent_Conditional_45_Template, 3, 0)(46, ProductsComponent_Conditional_46_Template, 1, 3, "p-dropdown", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275template(47, ProductsComponent_Conditional_47_Template, 8, 2)(48, ProductsComponent_Conditional_48_Template, 5, 1, "p", 26);
      \u0275\u0275elementStart(49, "div", 7)(50, "label", 27);
      \u0275\u0275text(51, "Fiyat");
      \u0275\u0275elementEnd();
      \u0275\u0275element(52, "p-inputNumber", 28);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(53, ProductsComponent_ng_template_53_Template, 2, 2, "ng-template", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "p-dialog", 30);
      \u0275\u0275twoWayListener("visibleChange", function ProductsComponent_Template_p_dialog_visibleChange_54_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.movementDialogVisible, $event) || (ctx.movementDialogVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementStart(55, "form", 6)(56, "div", 7)(57, "label", 31);
      \u0275\u0275text(58, "\xDCr\xFCn");
      \u0275\u0275elementEnd();
      \u0275\u0275element(59, "p-dropdown", 32);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "div", 7)(61, "label", 33);
      \u0275\u0275text(62, "Depo");
      \u0275\u0275elementEnd();
      \u0275\u0275element(63, "p-dropdown", 34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "div", 7)(65, "label", 35);
      \u0275\u0275text(66, "Miktar");
      \u0275\u0275elementEnd();
      \u0275\u0275element(67, "p-inputNumber", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "div", 7)(69, "label", 37);
      \u0275\u0275text(70, "Y\xF6n");
      \u0275\u0275elementEnd();
      \u0275\u0275element(71, "p-dropdown", 38);
      \u0275\u0275elementEnd();
      \u0275\u0275template(72, ProductsComponent_Conditional_72_Template, 12, 2)(73, ProductsComponent_Conditional_73_Template, 4, 1, "div", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275template(74, ProductsComponent_ng_template_74_Template, 2, 1, "ng-template", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "p-dialog", 39);
      \u0275\u0275twoWayListener("visibleChange", function ProductsComponent_Template_p_dialog_visibleChange_75_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.historyDialogVisible, $event) || (ctx.historyDialogVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("onHide", function ProductsComponent_Template_p_dialog_onHide_75_listener() {
        \u0275\u0275restoreView(_r1);
        ctx.historyProduct = null;
        return \u0275\u0275resetView(ctx.movementHistory = []);
      });
      \u0275\u0275template(76, ProductsComponent_Conditional_76_Template, 2, 0, "div", 3)(77, ProductsComponent_Conditional_77_Template, 4, 3, "p-table", 40)(78, ProductsComponent_ng_template_78_Template, 2, 1, "ng-template", 29);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.loading ? 3 : 4);
      \u0275\u0275advance(2);
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(39, _c0));
      \u0275\u0275property("header", ctx.editingProductId === null ? "Yeni \xFCr\xFCn" : "\xDCr\xFCn d\xFCzenle");
      \u0275\u0275twoWayProperty("visible", ctx.productDialogVisible);
      \u0275\u0275property("modal", true)("draggable", false);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.productForm);
      \u0275\u0275advance(14);
      \u0275\u0275property("options", ctx.supplierOptions)("showClear", true);
      \u0275\u0275advance(7);
      \u0275\u0275property("src", ctx.productDialogPreviewSrc(), \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(2);
      \u0275\u0275property("loading", ctx.imageUploading)("disabled", ctx.imageUploading);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.imageUploading);
      \u0275\u0275advance(15);
      \u0275\u0275conditional(ctx.categoryOptions.length === 0 ? 45 : 46);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.editingProductId === null ? 47 : ctx.editContext ? 48 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("minFractionDigits", 2)("maxFractionDigits", 2)("min", 0);
      \u0275\u0275advance(2);
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(40, _c0));
      \u0275\u0275twoWayProperty("visible", ctx.movementDialogVisible);
      \u0275\u0275property("modal", true)("draggable", false);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.movementForm);
      \u0275\u0275advance(4);
      \u0275\u0275property("options", ctx.products)("filter", true);
      \u0275\u0275advance(4);
      \u0275\u0275property("options", ctx.warehouseOptions);
      \u0275\u0275advance(4);
      \u0275\u0275property("min", 1);
      \u0275\u0275advance(4);
      \u0275\u0275property("options", ctx.movementTypes)("filter", false);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.movementForm.controls.movementType.value === "IN" ? 72 : 73);
      \u0275\u0275advance(3);
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(41, _c1));
      \u0275\u0275property("header", ctx.historyProduct ? "Hareket ge\xE7mi\u015Fi \u2014 " + ctx.historyProduct.name : "Hareket ge\xE7mi\u015Fi");
      \u0275\u0275twoWayProperty("visible", ctx.historyDialogVisible);
      \u0275\u0275property("modal", true)("draggable", false);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.historyLoading ? 76 : 77);
    }
  }, dependencies: [
    CommonModule,
    DecimalPipe,
    DatePipe,
    RouterLink,
    FormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    NgModel,
    ReactiveFormsModule,
    FormGroupDirective,
    FormControlName,
    PrimeTemplate,
    TableModule,
    Table,
    SortableColumn,
    SortIcon,
    ButtonModule,
    ButtonDirective,
    ToolbarModule,
    Toolbar,
    DialogModule,
    Dialog,
    DropdownModule,
    Dropdown,
    InputTextModule,
    InputText,
    InputNumberModule,
    InputNumber,
    TagModule,
    Tag,
    ProgressSpinnerModule,
    ProgressSpinner,
    TooltipModule,
    Tooltip
  ], styles: ["\n\n.loading-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 3rem;\n}\n.table-caption[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n.table-caption[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 20rem;\n}\n.threshold-label[_ngcontent-%COMP%] {\n  align-self: center;\n  margin-left: 0.75rem;\n  margin-right: 0.35rem;\n  font-size: 0.9rem;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 0.9rem;\n}\n.w-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.9rem;\n  color: var(--p-text-muted-color, #64748b);\n}\n.category-empty[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 0.9rem;\n  line-height: 1.45;\n  color: var(--p-orange-500, #f97316);\n}\n.col-thumb[_ngcontent-%COMP%] {\n  width: 3.5rem;\n  vertical-align: middle;\n}\n.product-thumb[_ngcontent-%COMP%] {\n  display: block;\n  width: 2.75rem;\n  height: 2.75rem;\n  border-radius: 8px;\n  object-fit: cover;\n  background: var(--p-content-background);\n  border: 1px solid var(--p-content-border-color);\n}\n.field-hint[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.78rem;\n  line-height: 1.4;\n  color: var(--p-text-muted-color, #64748b);\n}\n.field-hint[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {\n  font-size: 0.85em;\n}\n.hidden-file-input[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n.product-image-field[_ngcontent-%COMP%] {\n  position: relative;\n}\n.product-image-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem 1rem;\n}\n.product-dialog-thumb[_ngcontent-%COMP%] {\n  width: 4.5rem;\n  height: 4.5rem;\n  flex-shrink: 0;\n  border-radius: 8px;\n  object-fit: cover;\n  background: var(--p-content-background);\n  border: 1px solid var(--p-content-border-color);\n}\n.product-image-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.35rem;\n}\n.muted-label[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 0.82rem;\n  margin-top: 0.35rem;\n  color: var(--p-text-muted-color, #64748b);\n}\n/*# sourceMappingURL=products.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductsComponent, [{
    type: Component,
    args: [{ selector: "app-products", standalone: true, imports: [
      CommonModule,
      RouterLink,
      FormsModule,
      ReactiveFormsModule,
      PrimeTemplate,
      TableModule,
      ButtonModule,
      ToolbarModule,
      DialogModule,
      DropdownModule,
      InputTextModule,
      InputNumberModule,
      TagModule,
      ProgressSpinnerModule,
      TooltipModule
    ], template: `<p-toolbar>\r
  <ng-template pTemplate="start">\r
    <button\r
      pButton\r
      type="button"\r
      icon="pi pi-refresh"\r
      class="p-button-text"\r
      (click)="loadProducts()"\r
      pTooltip="Listeyi yenile"\r
    ></button>\r
    <button\r
      pButton\r
      type="button"\r
      label="Yeni \xFCr\xFCn"\r
      icon="pi pi-plus"\r
      (click)="openNewProduct()"\r
    ></button>\r
    <button\r
      pButton\r
      type="button"\r
      [label]="lowStockOnly ? 'T\xFCm \xFCr\xFCnler' : 'Kritik stok'"\r
      [icon]="lowStockOnly ? 'pi pi-list' : 'pi pi-exclamation-triangle'"\r
      class="p-button-secondary"\r
      (click)="toggleLowStock()"\r
    ></button>\r
    <span class="threshold-label">E\u015Fik:</span>\r
    <p-inputNumber\r
      [(ngModel)]="lowStockThreshold"\r
      [min]="0"\r
      [showButtons]="true"\r
      inputId="threshold"\r
      (ngModelChange)="onThresholdChange()"\r
    />\r
  </ng-template>\r
  <ng-template pTemplate="end">\r
    <button\r
      pButton\r
      type="button"\r
      label="Stok hareketi"\r
      icon="pi pi-arrows-v"\r
      class="p-button-outlined"\r
      (click)="openMovement()"\r
    ></button>\r
  </ng-template>\r
</p-toolbar>\r
\r
@if (loading) {\r
  <div class="loading-wrap">\r
    <p-progressSpinner strokeWidth="4" />\r
  </div>\r
} @else {\r
  <p-table\r
    [value]="productsForTable()"\r
    [paginator]="true"\r
    [rows]="10"\r
    [rowsPerPageOptions]="[10, 25, 50]"\r
    [tableStyle]="{ 'min-width': '52rem' }"\r
    dataKey="id"\r
    [sortMode]="'single'"\r
  >\r
    <ng-template pTemplate="caption">\r
      <div class="table-caption">\r
        <input\r
          pInputText\r
          type="text"\r
          placeholder="Ad, barkod no, kategori veya resim yolu\u2026"\r
          [(ngModel)]="tableFilterText"\r
        />\r
      </div>\r
    </ng-template>\r
    <ng-template pTemplate="header">\r
      <tr>\r
        <th class="col-thumb">Resim</th>\r
        <th pSortableColumn="name">\r
          \xDCr\xFCn <p-sortIcon field="name" />\r
        </th>\r
        <th pSortableColumn="categoryName">\r
          Kategori <p-sortIcon field="categoryName" />\r
        </th>\r
        <th>Barkod no</th>\r
        <th pSortableColumn="stockQuantity">\r
          Stok <p-sortIcon field="stockQuantity" />\r
        </th>\r
        <th pSortableColumn="price">\r
          Fiyat <p-sortIcon field="price" />\r
        </th>\r
        <th pSortableColumn="createdDate">\r
          Olu\u015Fturulma <p-sortIcon field="createdDate" />\r
        </th>\r
        <th style="width: 16rem">\u0130\u015Flemler</th>\r
      </tr>\r
    </ng-template>\r
    <ng-template pTemplate="body" let-p>\r
      <tr>\r
        <td class="col-thumb">\r
          <img\r
            class="product-thumb"\r
            [src]="productImageSrc(p)"\r
            [alt]="p.name"\r
            (error)="onProductImageError($event)"\r
          />\r
        </td>\r
        <td>{{ p.name }}</td>\r
        <td>{{ p.categoryName }}</td>\r
        <td>{{ p.barcode || "\u2014" }}</td>\r
        <td>\r
          <p-tag\r
            [value]="p.stockQuantity.toString()"\r
            [severity]="isCritical(p) ? 'danger' : 'success'"\r
          />\r
        </td>\r
        <td>{{ p.price | number: '1.2-2' }} \u20BA</td>\r
        <td>{{ p.createdDate | date: 'short' }}</td>\r
        <td>\r
          <button\r
            pButton\r
            type="button"\r
            icon="pi pi-qrcode"\r
            class="p-button-text p-button-sm"\r
            (click)="openLabelPdf(p)"\r
            pTooltip="PDF etiket"\r
          ></button>\r
          <button\r
            pButton\r
            type="button"\r
            icon="pi pi-pencil"\r
            class="p-button-text p-button-sm"\r
            (click)="openEdit(p)"\r
            pTooltip="D\xFCzenle"\r
          ></button>\r
          <button\r
            pButton\r
            type="button"\r
            icon="pi pi-history"\r
            class="p-button-text p-button-sm"\r
            (click)="openMovementHistory(p)"\r
            pTooltip="Hareket ge\xE7mi\u015Fi"\r
          ></button>\r
          <button\r
            pButton\r
            type="button"\r
            icon="pi pi-arrows-v"\r
            class="p-button-text p-button-sm"\r
            (click)="openMovement(p)"\r
            pTooltip="Hareket"\r
          ></button>\r
          <button\r
            pButton\r
            type="button"\r
            icon="pi pi-trash"\r
            class="p-button-text p-button-danger p-button-sm"\r
            (click)="deleteProduct(p)"\r
            pTooltip="Sil"\r
          ></button>\r
        </td>\r
      </tr>\r
    </ng-template>\r
    <ng-template pTemplate="emptymessage">\r
      <tr>\r
        <td colspan="8">Kay\u0131t yok veya filtre sonucu bo\u015F.</td>\r
      </tr>\r
    </ng-template>\r
  </p-table>\r
}\r
\r
<p-dialog\r
  [header]="editingProductId === null ? 'Yeni \xFCr\xFCn' : '\xDCr\xFCn d\xFCzenle'"\r
  [(visible)]="productDialogVisible"\r
  [modal]="true"\r
  [style]="{ width: 'min(100%, 32rem)' }"\r
  [draggable]="false"\r
>\r
  <form [formGroup]="productForm" class="form-grid">\r
    <div class="field">\r
      <label for="pname">Ad</label>\r
      <input id="pname" pInputText formControlName="name" class="w-full" />\r
    </div>\r
    <div class="field">\r
      <label for="pbar">Barkod no</label>\r
      <input\r
        id="pbar"\r
        pInputText\r
        formControlName="barcode"\r
        class="w-full"\r
        autocomplete="off"\r
        placeholder="Bo\u015F: sistem 2\u2026 ile 8 hane atar"\r
      />\r
      <small class="field-hint"\r
        >Barkod okuyucu veya elle giri\u015F. Bo\u015F b\u0131rak\u0131rsan\u0131z \xFCr\xFCne \xF6zel 8 haneli barkod\r
        no atan\u0131r.</small\r
      >\r
    </div>\r
    <div class="field">\r
      <label for="psup">Tedarik\xE7i</label>\r
      <p-dropdown\r
        inputId="psup"\r
        formControlName="supplierId"\r
        [options]="supplierOptions"\r
        optionLabel="label"\r
        optionValue="value"\r
        placeholder="Se\xE7in"\r
        [showClear]="true"\r
        styleClass="w-full"\r
        appendTo="body"\r
      />\r
    </div>\r
    <div class="field product-image-field">\r
      <label>\xDCr\xFCn g\xF6rseli</label>\r
      <input\r
        #productImgFile\r
        type="file"\r
        accept="image/*"\r
        class="hidden-file-input"\r
        (change)="onProductImageFileSelected($event, productImgFile)"\r
      />\r
      <div class="product-image-row">\r
        <img\r
          class="product-dialog-thumb"\r
          [src]="productDialogPreviewSrc()"\r
          alt="\xDCr\xFCn \xF6nizleme"\r
          (error)="onProductImageError($event)"\r
        />\r
        <div class="product-image-actions">\r
          <button\r
            pButton\r
            type="button"\r
            icon="pi pi-folder-open"\r
            label="Bilgisayardan se\xE7"\r
            [loading]="imageUploading"\r
            [disabled]="imageUploading"\r
            (click)="onPickProductImageFile(productImgFile)"\r
          ></button>\r
          <button\r
            pButton\r
            type="button"\r
            icon="pi pi-times"\r
            label="Temizle"\r
            class="p-button-text p-button-secondary p-button-sm"\r
            [disabled]="imageUploading"\r
            (click)="clearProductDialogImage(productImgFile)"\r
          ></button>\r
        </div>\r
      </div>\r
      <label class="muted-label" for="pimg-url">\u0130ste\u011Fe ba\u011Fl\u0131: adres veya y\xFCklemeden sonra gelen yol</label>\r
      <input\r
        id="pimg-url"\r
        pInputText\r
        formControlName="imageUrl"\r
        class="w-full"\r
        placeholder="https://\u2026 veya /uploads/product-images/\u2026 veya assets/\u2026"\r
      />\r
      <small class="field-hint"\r
        >Bilgisayardan se\xE7ildi\u011Finde resim sunucuya y\xFCklenir. \u0130sterseniz yine de URL veya\r
        <code>public/assets/</code> alt\u0131na koyaca\u011F\u0131n\u0131z dosya i\xE7in\r
        <code>assets/dosya.jpg</code> yazabilirsiniz.</small\r
      >\r
    </div>\r
    <div class="field">\r
      <label for="pcat">Kategori</label>\r
      @if (categoryOptions.length === 0) {\r
        <p class="category-empty">\r
          Hen\xFCz kategori yok veya liste y\xFCklenemedi. \xD6nce en az bir kategori olu\u015Fturun.\r
        </p>\r
        <a\r
          routerLink="/categories"\r
          pButton\r
          type="button"\r
          label="Kategorilere git"\r
          icon="pi pi-tags"\r
          class="p-button-outlined w-full"\r
          (click)="productDialogVisible = false"\r
        ></a>\r
      } @else {\r
        <p-dropdown\r
          inputId="pcat"\r
          formControlName="categoryId"\r
          [options]="categoryOptions"\r
          optionLabel="label"\r
          optionValue="value"\r
          placeholder="Se\xE7in"\r
          styleClass="w-full"\r
          [filter]="false"\r
          appendTo="body"\r
          [showClear]="true"\r
          emptyMessage="Kategori bulunamad\u0131"\r
        />\r
      }\r
    </div>\r
    @if (editingProductId === null) {\r
      <div class="field">\r
        <label for="pwh">\u0130lk stok deposu</label>\r
        <p-dropdown\r
          inputId="pwh"\r
          formControlName="initialWarehouseId"\r
          [options]="warehouseOptions"\r
          optionLabel="label"\r
          optionValue="value"\r
          placeholder="Se\xE7in"\r
          styleClass="w-full"\r
          appendTo="body"\r
        />\r
      </div>\r
      <div class="field">\r
        <label for="pstock">\u0130lk stok</label>\r
        <p-inputNumber\r
          inputId="pstock"\r
          formControlName="stockQuantity"\r
          [min]="0"\r
          styleClass="w-full"\r
        />\r
      </div>\r
    } @else if (editContext) {\r
      <p class="hint">\r
        Mevcut stok: <strong>{{ editContext.stockQuantity }}</strong> \u2014 de\u011Fi\u015Ftirmek\r
        i\xE7in stok hareketi kullan\u0131n.\r
      </p>\r
    }\r
    <div class="field">\r
      <label for="pprice">Fiyat</label>\r
      <p-inputNumber\r
        inputId="pprice"\r
        formControlName="price"\r
        mode="decimal"\r
        [minFractionDigits]="2"\r
        [maxFractionDigits]="2"\r
        [min]="0"\r
        styleClass="w-full"\r
      />\r
    </div>\r
  </form>\r
  <ng-template pTemplate="footer">\r
    <button\r
      pButton\r
      type="button"\r
      label="\u0130ptal"\r
      class="p-button-text"\r
      (click)="productDialogVisible = false"\r
    ></button>\r
    <button\r
      pButton\r
      type="button"\r
      label="Kaydet"\r
      icon="pi pi-check"\r
      [loading]="saving"\r
      [disabled]="\r
        (editingProductId === null && categoryOptions.length === 0) ||\r
        imageUploading\r
      "\r
      (click)="saveProduct()"\r
    ></button>\r
  </ng-template>\r
</p-dialog>\r
\r
<p-dialog\r
  header="Stok hareketi"\r
  [(visible)]="movementDialogVisible"\r
  [modal]="true"\r
  [style]="{ width: 'min(100%, 32rem)' }"\r
  [draggable]="false"\r
>\r
  <form [formGroup]="movementForm" class="form-grid">\r
    <div class="field">\r
      <label for="mprod">\xDCr\xFCn</label>\r
      <p-dropdown\r
        inputId="mprod"\r
        formControlName="productId"\r
        [options]="products"\r
        optionLabel="name"\r
        optionValue="id"\r
        placeholder="Se\xE7in"\r
        [filter]="true"\r
        filterBy="name"\r
        styleClass="w-full"\r
        appendTo="body"\r
      />\r
    </div>\r
    <div class="field">\r
      <label for="mwh">Depo</label>\r
      <p-dropdown\r
        inputId="mwh"\r
        formControlName="warehouseId"\r
        [options]="warehouseOptions"\r
        optionLabel="label"\r
        optionValue="value"\r
        styleClass="w-full"\r
        appendTo="body"\r
      />\r
    </div>\r
    <div class="field">\r
      <label for="mqty">Miktar</label>\r
      <p-inputNumber\r
        inputId="mqty"\r
        formControlName="quantity"\r
        [min]="1"\r
        styleClass="w-full"\r
      />\r
    </div>\r
    <div class="field">\r
      <label for="mtype">Y\xF6n</label>\r
      <p-dropdown\r
        inputId="mtype"\r
        formControlName="movementType"\r
        [options]="movementTypes"\r
        optionLabel="label"\r
        optionValue="value"\r
        styleClass="w-full"\r
        [filter]="false"\r
        appendTo="body"\r
      />\r
    </div>\r
    @if (movementForm.controls.movementType.value === 'IN') {\r
      <div class="field">\r
        <label for="msup">Tedarik\xE7i (giri\u015F)</label>\r
        <p-dropdown\r
          inputId="msup"\r
          formControlName="supplierId"\r
          [options]="supplierOptions"\r
          optionLabel="label"\r
          optionValue="value"\r
          [showClear]="true"\r
          placeholder="\u0130ste\u011Fe ba\u011Fl\u0131"\r
          styleClass="w-full"\r
          appendTo="body"\r
        />\r
      </div>\r
      <div class="field">\r
        <label for="mlot">Parti / lot</label>\r
        <input id="mlot" pInputText formControlName="lotCode" class="w-full" placeholder="Bo\u015F: GENEL" />\r
      </div>\r
      <div class="field">\r
        <label for="mexp">SKT (iste\u011Fe ba\u011Fl\u0131)</label>\r
        <input id="mexp" type="date" class="w-full" formControlName="expiryDate" />\r
      </div>\r
    } @else {\r
      <div class="field">\r
        <label for="mstr">\xC7\u0131k\u0131\u015F stratejisi</label>\r
        <p-dropdown\r
          inputId="mstr"\r
          formControlName="outboundStrategy"\r
          [options]="outboundStrategies"\r
          optionLabel="label"\r
          optionValue="value"\r
          styleClass="w-full"\r
          appendTo="body"\r
        />\r
      </div>\r
    }\r
  </form>\r
  <ng-template pTemplate="footer">\r
    <button\r
      pButton\r
      type="button"\r
      label="\u0130ptal"\r
      class="p-button-text"\r
      (click)="movementDialogVisible = false"\r
    ></button>\r
    <button\r
      pButton\r
      type="button"\r
      label="Kaydet"\r
      icon="pi pi-check"\r
      [loading]="saving"\r
      (click)="saveMovement()"\r
    ></button>\r
  </ng-template>\r
</p-dialog>\r
\r
<p-dialog\r
  [header]="\r
    historyProduct\r
      ? 'Hareket ge\xE7mi\u015Fi \u2014 ' + historyProduct.name\r
      : 'Hareket ge\xE7mi\u015Fi'\r
  "\r
  [(visible)]="historyDialogVisible"\r
  [modal]="true"\r
  [style]="{ width: '40rem' }"\r
  [draggable]="false"\r
  (onHide)="historyProduct = null; movementHistory = []"\r
>\r
  @if (historyLoading) {\r
    <div class="loading-wrap">\r
      <p-progressSpinner strokeWidth="4" />\r
    </div>\r
  } @else {\r
    <p-table\r
      [value]="movementHistory"\r
      [tableStyle]="{ 'min-width': '100%' }"\r
      dataKey="id"\r
    >\r
      <ng-template pTemplate="header">\r
        <tr>\r
          <th>Tarih</th>\r
          <th>Depo</th>\r
          <th>Y\xF6n</th>\r
          <th>Miktar</th>\r
        </tr>\r
      </ng-template>\r
      <ng-template pTemplate="body" let-m>\r
        <tr>\r
          <td>{{ m.date | date: 'short' }}</td>\r
          <td>{{ m.warehouseName || "\u2014" }}</td>\r
          <td>\r
            <p-tag\r
              [value]="m.movementType === 'IN' ? 'Giri\u015F' : '\xC7\u0131k\u0131\u015F'"\r
              [severity]="m.movementType === 'IN' ? 'success' : 'warn'"\r
            />\r
          </td>\r
          <td>{{ m.quantity }}</td>\r
        </tr>\r
      </ng-template>\r
      <ng-template pTemplate="emptymessage">\r
        <tr>\r
          <td colspan="4">Bu \xFCr\xFCn i\xE7in kay\u0131tl\u0131 hareket yok.</td>\r
        </tr>\r
      </ng-template>\r
    </p-table>\r
  }\r
  <ng-template pTemplate="footer">\r
    <button\r
      pButton\r
      type="button"\r
      label="Kapat"\r
      class="p-button-text"\r
      (click)="historyDialogVisible = false"\r
    ></button>\r
    @if (historyProduct) {\r
      <button\r
        pButton\r
        type="button"\r
        label="Yenile"\r
        icon="pi pi-refresh"\r
        class="p-button-outlined"\r
        [disabled]="historyLoading"\r
        (click)="loadMovementHistory(historyProduct)"\r
      ></button>\r
    }\r
  </ng-template>\r
</p-dialog>\r
`, styles: ["/* src/app/features/products/products.component.scss */\n.loading-wrap {\n  display: flex;\n  justify-content: center;\n  padding: 3rem;\n}\n.table-caption {\n  display: flex;\n  justify-content: flex-end;\n}\n.table-caption input {\n  width: 100%;\n  max-width: 20rem;\n}\n.threshold-label {\n  align-self: center;\n  margin-left: 0.75rem;\n  margin-right: 0.35rem;\n  font-size: 0.9rem;\n}\n.form-grid {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.field label {\n  font-weight: 500;\n  font-size: 0.9rem;\n}\n.w-full {\n  width: 100%;\n}\n.hint {\n  margin: 0;\n  font-size: 0.9rem;\n  color: var(--p-text-muted-color, #64748b);\n}\n.category-empty {\n  margin: 0 0 0.5rem;\n  font-size: 0.9rem;\n  line-height: 1.45;\n  color: var(--p-orange-500, #f97316);\n}\n.col-thumb {\n  width: 3.5rem;\n  vertical-align: middle;\n}\n.product-thumb {\n  display: block;\n  width: 2.75rem;\n  height: 2.75rem;\n  border-radius: 8px;\n  object-fit: cover;\n  background: var(--p-content-background);\n  border: 1px solid var(--p-content-border-color);\n}\n.field-hint {\n  display: block;\n  font-size: 0.78rem;\n  line-height: 1.4;\n  color: var(--p-text-muted-color, #64748b);\n}\n.field-hint code {\n  font-size: 0.85em;\n}\n.hidden-file-input {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n.product-image-field {\n  position: relative;\n}\n.product-image-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.75rem 1rem;\n}\n.product-dialog-thumb {\n  width: 4.5rem;\n  height: 4.5rem;\n  flex-shrink: 0;\n  border-radius: 8px;\n  object-fit: cover;\n  background: var(--p-content-background);\n  border: 1px solid var(--p-content-border-color);\n}\n.product-image-actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.35rem;\n}\n.muted-label {\n  font-weight: 500;\n  font-size: 0.82rem;\n  margin-top: 0.35rem;\n  color: var(--p-text-muted-color, #64748b);\n}\n/*# sourceMappingURL=products.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductsComponent, { className: "ProductsComponent", filePath: "src/app/features/products/products.component.ts", lineNumber: 63 });
})();
export {
  ProductsComponent
};
//# sourceMappingURL=chunk-VVRJ5F6U.js.map
