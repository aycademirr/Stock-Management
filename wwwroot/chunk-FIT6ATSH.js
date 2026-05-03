import {
  ProductApiService
} from "./chunk-YU4QK6QV.js";
import {
  Dropdown,
  DropdownModule
} from "./chunk-ZANUTNKM.js";
import {
  ActivatedRoute,
  Router,
  RouterLink
} from "./chunk-YEXW45IW.js";
import {
  Dialog,
  DialogModule
} from "./chunk-HZAR3IG7.js";
import {
  CategoryApiService
} from "./chunk-TYFSJBNN.js";
import {
  StockMovementApiService
} from "./chunk-YIHKJDD7.js";
import {
  Tag,
  TagModule
} from "./chunk-NPDYPGY3.js";
import {
  Toolbar,
  ToolbarModule
} from "./chunk-QRUXZP63.js";
import {
  InputNumber,
  InputNumberModule,
  ProgressSpinner,
  ProgressSpinnerModule,
  SortIcon,
  SortableColumn,
  Table,
  TableModule
} from "./chunk-26XH42WP.js";
import "./chunk-ETNZERZN.js";
import {
  getHttpErrorDetail
} from "./chunk-MIGI6REZ.js";
import {
  Tooltip,
  TooltipModule
} from "./chunk-RMHNRAFH.js";
import "./chunk-LBG3JMLM.js";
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
  ɵNgNoValidate
} from "./chunk-QEUFFVBG.js";
import {
  CommonModule,
  DatePipe,
  DecimalPipe,
  MessageService,
  PrimeTemplate
} from "./chunk-NYKYX5YP.js";
import "./chunk-76NC3G22.js";
import {
  Component,
  ViewChild,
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
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleMap,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-EPBTHYZ2.js";

// src/app/features/products/products.component.ts
var _c0 = ["dt"];
var _c1 = () => ({ width: "28rem" });
var _c2 = () => ({ width: "26rem" });
var _c3 = () => ({ width: "40rem" });
var _c4 = () => [10, 25, 50];
var _c5 = () => ["name", "categoryName"];
var _c6 = () => ({ "min-width": "52rem" });
var _c7 = () => ({ "min-width": "100%" });
function ProductsComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadProducts());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "button", 26);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNewProduct());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 27);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_1_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleLowStock());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 28);
    \u0275\u0275text(4, "E\u015Fik:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p-inputNumber", 29);
    \u0275\u0275twoWayListener("ngModelChange", function ProductsComponent_ng_template_1_Template_p_inputNumber_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.lowStockThreshold, $event) || (ctx_r1.lowStockThreshold = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function ProductsComponent_ng_template_1_Template_p_inputNumber_ngModelChange_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onThresholdChange());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("label", ctx_r1.lowStockOnly ? "T\xFCm \xFCr\xFCnler" : "Kritik stok")("icon", ctx_r1.lowStockOnly ? "pi pi-list" : "pi pi-exclamation-triangle");
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.lowStockThreshold);
    \u0275\u0275property("min", 0)("showButtons", true);
  }
}
function ProductsComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openMovement());
    });
    \u0275\u0275elementEnd();
  }
}
function ProductsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "p-progressSpinner", 31);
    \u0275\u0275elementEnd();
  }
}
function ProductsComponent_Conditional_4_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36)(1, "input", 37);
    \u0275\u0275listener("input", function ProductsComponent_Conditional_4_ng_template_2_Template_input_input_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      \u0275\u0275nextContext();
      const dt_r5 = \u0275\u0275reference(1);
      return \u0275\u0275resetView(dt_r5.filterGlobal(($event.target.value || "").trim(), "contains"));
    });
    \u0275\u0275elementEnd()();
  }
}
function ProductsComponent_Conditional_4_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 38);
    \u0275\u0275text(2, " \xDCr\xFCn ");
    \u0275\u0275element(3, "p-sortIcon", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "th", 40);
    \u0275\u0275text(5, " Kategori ");
    \u0275\u0275element(6, "p-sortIcon", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 42);
    \u0275\u0275text(8, " Stok ");
    \u0275\u0275element(9, "p-sortIcon", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 44);
    \u0275\u0275text(11, " Fiyat ");
    \u0275\u0275element(12, "p-sortIcon", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th", 46);
    \u0275\u0275text(14, " Olu\u015Fturulma ");
    \u0275\u0275element(15, "p-sortIcon", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 48);
    \u0275\u0275text(17, "\u0130\u015Flemler");
    \u0275\u0275elementEnd()();
  }
}
function ProductsComponent_Conditional_4_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275element(6, "p-tag", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "button", 50);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_4_ng_template_4_Template_button_click_14_listener() {
      const p_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEdit(p_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 51);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_4_ng_template_4_Template_button_click_15_listener() {
      const p_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openMovementHistory(p_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 52);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_4_ng_template_4_Template_button_click_16_listener() {
      const p_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openMovement(p_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 53);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_4_ng_template_4_Template_button_click_17_listener() {
      const p_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.deleteProduct(p_r7));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r7.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r7.categoryName);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", p_r7.stockQuantity.toString())("severity", ctx_r1.isCritical(p_r7) ? "danger" : "success");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(9, 6, p_r7.price, "1.2-2"), " \u20BA");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 9, p_r7.createdDate, "short"));
  }
}
function ProductsComponent_Conditional_4_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 54);
    \u0275\u0275text(2, "Kay\u0131t yok veya filtre sonucu bo\u015F.");
    \u0275\u0275elementEnd()();
  }
}
function ProductsComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 4, 0);
    \u0275\u0275template(2, ProductsComponent_Conditional_4_ng_template_2_Template, 2, 0, "ng-template", 32)(3, ProductsComponent_Conditional_4_ng_template_3_Template, 18, 0, "ng-template", 33)(4, ProductsComponent_Conditional_4_ng_template_4_Template, 18, 12, "ng-template", 34)(5, ProductsComponent_Conditional_4_ng_template_5_Template, 3, 0, "ng-template", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r1.products)("paginator", true)("rows", 10)("rowsPerPageOptions", \u0275\u0275pureFunction0(7, _c4))("globalFilterFields", \u0275\u0275pureFunction0(8, _c5))("tableStyle", \u0275\u0275pureFunction0(9, _c6))("sortMode", "single");
  }
}
function ProductsComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 55);
    \u0275\u0275text(1, " Hen\xFCz kategori yok veya liste y\xFCklenemedi. \xD6nce en az bir kategori olu\u015Fturun. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 56);
    \u0275\u0275listener("click", function ProductsComponent_Conditional_14_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.productDialogVisible = false);
    });
    \u0275\u0275elementEnd();
  }
}
function ProductsComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-dropdown", 11);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("options", ctx_r1.categoryOptions)("filter", false)("showClear", true);
  }
}
function ProductsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "label", 57);
    \u0275\u0275text(2, "\u0130lk stok");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "p-inputNumber", 58);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275property("min", 0);
  }
}
function ProductsComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1, " Mevcut stok: ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " \u2014 de\u011Fi\u015Ftirmek i\xE7in stok hareketi kullan\u0131n. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.editContext.stockQuantity);
  }
}
function ProductsComponent_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.productDialogVisible = false);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "button", 60);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_22_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveProduct());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("loading", ctx_r1.saving)("disabled", ctx_r1.editingProductId === null && ctx_r1.categoryOptions.length === 0);
  }
}
function ProductsComponent_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 59);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_37_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.movementDialogVisible = false);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "button", 61);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_37_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveMovement());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("loading", ctx_r1.saving);
  }
}
function ProductsComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3);
    \u0275\u0275element(1, "p-progressSpinner", 31);
    \u0275\u0275elementEnd();
  }
}
function ProductsComponent_Conditional_40_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th");
    \u0275\u0275text(2, "Tarih");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "th");
    \u0275\u0275text(4, "Y\xF6n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Miktar");
    \u0275\u0275elementEnd()();
  }
}
function ProductsComponent_Conditional_40_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275element(5, "p-tag", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(3, 4, m_r11.date, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275property("value", m_r11.movementType === "IN" ? "Giri\u015F" : "\xC7\u0131k\u0131\u015F")("severity", m_r11.movementType === "IN" ? "success" : "warn");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r11.quantity);
  }
}
function ProductsComponent_Conditional_40_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 62);
    \u0275\u0275text(2, "Bu \xFCr\xFCn i\xE7in kay\u0131tl\u0131 hareket yok.");
    \u0275\u0275elementEnd()();
  }
}
function ProductsComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 24);
    \u0275\u0275template(1, ProductsComponent_Conditional_40_ng_template_1_Template, 7, 0, "ng-template", 33)(2, ProductsComponent_Conditional_40_ng_template_2_Template, 8, 7, "ng-template", 34)(3, ProductsComponent_Conditional_40_ng_template_3_Template, 3, 0, "ng-template", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r1.movementHistory)("tableStyle", \u0275\u0275pureFunction0(2, _c7));
  }
}
function ProductsComponent_ng_template_41_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 65);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_41_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.loadMovementHistory(ctx_r1.historyProduct));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.historyLoading);
  }
}
function ProductsComponent_ng_template_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 63);
    \u0275\u0275listener("click", function ProductsComponent_ng_template_41_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.historyDialogVisible = false);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(1, ProductsComponent_ng_template_41_Conditional_1_Template, 1, 1, "button", 64);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.historyProduct ? 1 : -1);
  }
}
var ProductsComponent = class _ProductsComponent {
  dt;
  fb = inject(FormBuilder);
  productApi = inject(ProductApiService);
  categoryApi = inject(CategoryApiService);
  movementApi = inject(StockMovementApiService);
  messageService = inject(MessageService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  products = [];
  editContext = null;
  categories = [];
  categoryOptions = [];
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
  editingProductId = null;
  productForm = this.fb.nonNullable.group({
    name: ["", [Validators.required, Validators.maxLength(300)]],
    categoryId: [null, Validators.required],
    stockQuantity: [0, [Validators.required, Validators.min(0)]],
    price: [0, [Validators.required, Validators.min(0)]]
  });
  movementForm = this.fb.nonNullable.group({
    productId: [null, Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    movementType: ["IN", Validators.required]
  });
  movementTypes = [
    { label: "Giri\u015F (IN)", value: "IN" },
    { label: "\xC7\u0131k\u0131\u015F (OUT)", value: "OUT" }
  ];
  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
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
  loadProducts() {
    this.loading = true;
    const req = this.lowStockOnly ? this.productApi.getLowStock(this.lowStockThreshold) : this.productApi.getAll();
    req.subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
        this.applyDashboardDeepLinks();
        setTimeout(() => this.applySearchQuery(), 0);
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
      price: 0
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
      price: product.price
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
        price: v.price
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
        price: v.price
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
      quantity: 1,
      movementType: preset
    });
    this.movementDialogVisible = true;
  }
  saveMovement() {
    if (this.movementForm.invalid) {
      this.movementForm.markAllAsTouched();
      return;
    }
    const v = this.movementForm.getRawValue();
    this.saving = true;
    this.movementApi.create({
      productId: v.productId,
      quantity: v.quantity,
      movementType: v.movementType
    }).subscribe({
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
  applySearchQuery() {
    const s = this.route.snapshot.queryParamMap.get("search");
    if (!s?.trim() || !this.dt)
      return;
    this.dt.filterGlobal(s.trim(), "contains");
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
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductsComponent, selectors: [["app-products"]], viewQuery: function ProductsComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dt = _t.first);
    }
  }, decls: 42, vars: 34, consts: [["dt", ""], ["pTemplate", "start"], ["pTemplate", "end"], [1, "loading-wrap"], ["dataKey", "id", 3, "value", "paginator", "rows", "rowsPerPageOptions", "globalFilterFields", "tableStyle", "sortMode"], [3, "visibleChange", "header", "visible", "modal", "draggable"], [1, "form-grid", 3, "formGroup"], [1, "field"], ["for", "pname"], ["id", "pname", "pInputText", "", "formControlName", "name", 1, "w-full"], ["for", "pcat"], ["inputId", "pcat", "formControlName", "categoryId", "optionLabel", "label", "optionValue", "value", "placeholder", "Se\xE7in", "styleClass", "w-full", "appendTo", "body", "emptyMessage", "Kategori bulunamad\u0131", 3, "options", "filter", "showClear"], [1, "hint"], ["for", "pprice"], ["inputId", "pprice", "formControlName", "price", "mode", "decimal", "styleClass", "w-full", 3, "minFractionDigits", "maxFractionDigits", "min"], ["pTemplate", "footer"], ["header", "Stok hareketi", 3, "visibleChange", "visible", "modal", "draggable"], ["for", "mprod"], ["inputId", "mprod", "formControlName", "productId", "optionLabel", "name", "optionValue", "id", "placeholder", "Se\xE7in", "filterBy", "name", "styleClass", "w-full", "appendTo", "body", 3, "options", "filter"], ["for", "mqty"], ["inputId", "mqty", "formControlName", "quantity", "styleClass", "w-full", 3, "min"], ["for", "mtype"], ["inputId", "mtype", "formControlName", "movementType", "optionLabel", "label", "optionValue", "value", "styleClass", "w-full", "appendTo", "body", 3, "options", "filter"], [3, "visibleChange", "onHide", "header", "visible", "modal", "draggable"], ["dataKey", "id", 3, "value", "tableStyle"], ["pButton", "", "type", "button", "icon", "pi pi-refresh", "pTooltip", "Listeyi yenile", 1, "p-button-text", 3, "click"], ["pButton", "", "type", "button", "label", "Yeni \xFCr\xFCn", "icon", "pi pi-plus", 3, "click"], ["pButton", "", "type", "button", 1, "p-button-secondary", 3, "click", "label", "icon"], [1, "threshold-label"], ["inputId", "threshold", 3, "ngModelChange", "ngModel", "min", "showButtons"], ["pButton", "", "type", "button", "label", "Stok hareketi", "icon", "pi pi-arrows-v", 1, "p-button-outlined", 3, "click"], ["strokeWidth", "4"], ["pTemplate", "caption"], ["pTemplate", "header"], ["pTemplate", "body"], ["pTemplate", "emptymessage"], [1, "table-caption"], ["pInputText", "", "type", "text", "placeholder", "Genel ara...", 3, "input"], ["pSortableColumn", "name"], ["field", "name"], ["pSortableColumn", "categoryName"], ["field", "categoryName"], ["pSortableColumn", "stockQuantity"], ["field", "stockQuantity"], ["pSortableColumn", "price"], ["field", "price"], ["pSortableColumn", "createdDate"], ["field", "createdDate"], [2, "width", "14rem"], [3, "value", "severity"], ["pButton", "", "type", "button", "icon", "pi pi-pencil", "pTooltip", "D\xFCzenle", 1, "p-button-text", "p-button-sm", 3, "click"], ["pButton", "", "type", "button", "icon", "pi pi-history", "pTooltip", "Hareket ge\xE7mi\u015Fi", 1, "p-button-text", "p-button-sm", 3, "click"], ["pButton", "", "type", "button", "icon", "pi pi-arrows-v", "pTooltip", "Hareket", 1, "p-button-text", "p-button-sm", 3, "click"], ["pButton", "", "type", "button", "icon", "pi pi-trash", "pTooltip", "Sil", 1, "p-button-text", "p-button-danger", "p-button-sm", 3, "click"], ["colspan", "6"], [1, "category-empty"], ["routerLink", "/categories", "pButton", "", "type", "button", "label", "Kategorilere git", "icon", "pi pi-tags", 1, "p-button-outlined", "w-full", 3, "click"], ["for", "pstock"], ["inputId", "pstock", "formControlName", "stockQuantity", "styleClass", "w-full", 3, "min"], ["pButton", "", "type", "button", "label", "\u0130ptal", 1, "p-button-text", 3, "click"], ["pButton", "", "type", "button", "label", "Kaydet", "icon", "pi pi-check", 3, "click", "loading", "disabled"], ["pButton", "", "type", "button", "label", "Kaydet", "icon", "pi pi-check", 3, "click", "loading"], ["colspan", "3"], ["pButton", "", "type", "button", "label", "Kapat", 1, "p-button-text", 3, "click"], ["pButton", "", "type", "button", "label", "Yenile", "icon", "pi pi-refresh", 1, "p-button-outlined", 3, "disabled"], ["pButton", "", "type", "button", "label", "Yenile", "icon", "pi pi-refresh", 1, "p-button-outlined", 3, "click", "disabled"]], template: function ProductsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p-toolbar");
      \u0275\u0275template(1, ProductsComponent_ng_template_1_Template, 6, 5, "ng-template", 1)(2, ProductsComponent_ng_template_2_Template, 1, 0, "ng-template", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275template(3, ProductsComponent_Conditional_3_Template, 2, 0, "div", 3)(4, ProductsComponent_Conditional_4_Template, 6, 10, "p-table", 4);
      \u0275\u0275elementStart(5, "p-dialog", 5);
      \u0275\u0275twoWayListener("visibleChange", function ProductsComponent_Template_p_dialog_visibleChange_5_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.productDialogVisible, $event) || (ctx.productDialogVisible = $event);
        return $event;
      });
      \u0275\u0275elementStart(6, "form", 6)(7, "div", 7)(8, "label", 8);
      \u0275\u0275text(9, "Ad");
      \u0275\u0275elementEnd();
      \u0275\u0275element(10, "input", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 7)(12, "label", 10);
      \u0275\u0275text(13, "Kategori");
      \u0275\u0275elementEnd();
      \u0275\u0275template(14, ProductsComponent_Conditional_14_Template, 3, 0)(15, ProductsComponent_Conditional_15_Template, 1, 3, "p-dropdown", 11);
      \u0275\u0275elementEnd();
      \u0275\u0275template(16, ProductsComponent_Conditional_16_Template, 4, 1, "div", 7)(17, ProductsComponent_Conditional_17_Template, 5, 1, "p", 12);
      \u0275\u0275elementStart(18, "div", 7)(19, "label", 13);
      \u0275\u0275text(20, "Fiyat");
      \u0275\u0275elementEnd();
      \u0275\u0275element(21, "p-inputNumber", 14);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(22, ProductsComponent_ng_template_22_Template, 2, 2, "ng-template", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "p-dialog", 16);
      \u0275\u0275twoWayListener("visibleChange", function ProductsComponent_Template_p_dialog_visibleChange_23_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.movementDialogVisible, $event) || (ctx.movementDialogVisible = $event);
        return $event;
      });
      \u0275\u0275elementStart(24, "form", 6)(25, "div", 7)(26, "label", 17);
      \u0275\u0275text(27, "\xDCr\xFCn");
      \u0275\u0275elementEnd();
      \u0275\u0275element(28, "p-dropdown", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "div", 7)(30, "label", 19);
      \u0275\u0275text(31, "Miktar");
      \u0275\u0275elementEnd();
      \u0275\u0275element(32, "p-inputNumber", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "div", 7)(34, "label", 21);
      \u0275\u0275text(35, "Y\xF6n");
      \u0275\u0275elementEnd();
      \u0275\u0275element(36, "p-dropdown", 22);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(37, ProductsComponent_ng_template_37_Template, 2, 1, "ng-template", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "p-dialog", 23);
      \u0275\u0275twoWayListener("visibleChange", function ProductsComponent_Template_p_dialog_visibleChange_38_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.historyDialogVisible, $event) || (ctx.historyDialogVisible = $event);
        return $event;
      });
      \u0275\u0275listener("onHide", function ProductsComponent_Template_p_dialog_onHide_38_listener() {
        ctx.historyProduct = null;
        return ctx.movementHistory = [];
      });
      \u0275\u0275template(39, ProductsComponent_Conditional_39_Template, 2, 0, "div", 3)(40, ProductsComponent_Conditional_40_Template, 4, 3, "p-table", 24)(41, ProductsComponent_ng_template_41_Template, 2, 1, "ng-template", 15);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.loading ? 3 : 4);
      \u0275\u0275advance(2);
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(31, _c1));
      \u0275\u0275property("header", ctx.editingProductId === null ? "Yeni \xFCr\xFCn" : "\xDCr\xFCn d\xFCzenle");
      \u0275\u0275twoWayProperty("visible", ctx.productDialogVisible);
      \u0275\u0275property("modal", true)("draggable", false);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.productForm);
      \u0275\u0275advance(8);
      \u0275\u0275conditional(ctx.categoryOptions.length === 0 ? 14 : 15);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.editingProductId === null ? 16 : ctx.editContext ? 17 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275property("minFractionDigits", 2)("maxFractionDigits", 2)("min", 0);
      \u0275\u0275advance(2);
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(32, _c2));
      \u0275\u0275twoWayProperty("visible", ctx.movementDialogVisible);
      \u0275\u0275property("modal", true)("draggable", false);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.movementForm);
      \u0275\u0275advance(4);
      \u0275\u0275property("options", ctx.products)("filter", true);
      \u0275\u0275advance(4);
      \u0275\u0275property("min", 1);
      \u0275\u0275advance(4);
      \u0275\u0275property("options", ctx.movementTypes)("filter", false);
      \u0275\u0275advance(2);
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(33, _c3));
      \u0275\u0275property("header", ctx.historyProduct ? "Hareket ge\xE7mi\u015Fi \u2014 " + ctx.historyProduct.name : "Hareket ge\xE7mi\u015Fi");
      \u0275\u0275twoWayProperty("visible", ctx.historyDialogVisible);
      \u0275\u0275property("modal", true)("draggable", false);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.historyLoading ? 39 : 40);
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
  ], styles: ["\n\n.loading-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 3rem;\n}\n.table-caption[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n.table-caption[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 20rem;\n}\n.threshold-label[_ngcontent-%COMP%] {\n  align-self: center;\n  margin-left: 0.75rem;\n  margin-right: 0.35rem;\n  font-size: 0.9rem;\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 0.9rem;\n}\n.w-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.9rem;\n  color: var(--p-text-muted-color, #64748b);\n}\n.category-empty[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 0.9rem;\n  line-height: 1.45;\n  color: var(--p-orange-500, #f97316);\n}\n/*# sourceMappingURL=products.component.css.map */"] });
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
    #dt\r
    [value]="products"\r
    [paginator]="true"\r
    [rows]="10"\r
    [rowsPerPageOptions]="[10, 25, 50]"\r
    [globalFilterFields]="['name', 'categoryName']"\r
    [tableStyle]="{ 'min-width': '52rem' }"\r
    dataKey="id"\r
    [sortMode]="'single'"\r
  >\r
    <ng-template pTemplate="caption">\r
      <div class="table-caption">\r
        <input\r
          pInputText\r
          type="text"\r
          placeholder="Genel ara..."\r
          (input)="\r
            dt.filterGlobal(($any($event.target).value || '').trim(), 'contains')\r
          "\r
        />\r
      </div>\r
    </ng-template>\r
    <ng-template pTemplate="header">\r
      <tr>\r
        <th pSortableColumn="name">\r
          \xDCr\xFCn <p-sortIcon field="name" />\r
        </th>\r
        <th pSortableColumn="categoryName">\r
          Kategori <p-sortIcon field="categoryName" />\r
        </th>\r
        <th pSortableColumn="stockQuantity">\r
          Stok <p-sortIcon field="stockQuantity" />\r
        </th>\r
        <th pSortableColumn="price">\r
          Fiyat <p-sortIcon field="price" />\r
        </th>\r
        <th pSortableColumn="createdDate">\r
          Olu\u015Fturulma <p-sortIcon field="createdDate" />\r
        </th>\r
        <th style="width: 14rem">\u0130\u015Flemler</th>\r
      </tr>\r
    </ng-template>\r
    <ng-template pTemplate="body" let-p>\r
      <tr>\r
        <td>{{ p.name }}</td>\r
        <td>{{ p.categoryName }}</td>\r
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
        <td colspan="6">Kay\u0131t yok veya filtre sonucu bo\u015F.</td>\r
      </tr>\r
    </ng-template>\r
  </p-table>\r
}\r
\r
<p-dialog\r
  [header]="editingProductId === null ? 'Yeni \xFCr\xFCn' : '\xDCr\xFCn d\xFCzenle'"\r
  [(visible)]="productDialogVisible"\r
  [modal]="true"\r
  [style]="{ width: '28rem' }"\r
  [draggable]="false"\r
>\r
  <form [formGroup]="productForm" class="form-grid">\r
    <div class="field">\r
      <label for="pname">Ad</label>\r
      <input id="pname" pInputText formControlName="name" class="w-full" />\r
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
        editingProductId === null && categoryOptions.length === 0\r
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
  [style]="{ width: '26rem' }"\r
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
          <th>Y\xF6n</th>\r
          <th>Miktar</th>\r
        </tr>\r
      </ng-template>\r
      <ng-template pTemplate="body" let-m>\r
        <tr>\r
          <td>{{ m.date | date: 'short' }}</td>\r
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
          <td colspan="3">Bu \xFCr\xFCn i\xE7in kay\u0131tl\u0131 hareket yok.</td>\r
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
`, styles: ["/* src/app/features/products/products.component.scss */\n.loading-wrap {\n  display: flex;\n  justify-content: center;\n  padding: 3rem;\n}\n.table-caption {\n  display: flex;\n  justify-content: flex-end;\n}\n.table-caption input {\n  width: 100%;\n  max-width: 20rem;\n}\n.threshold-label {\n  align-self: center;\n  margin-left: 0.75rem;\n  margin-right: 0.35rem;\n  font-size: 0.9rem;\n}\n.form-grid {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.field label {\n  font-weight: 500;\n  font-size: 0.9rem;\n}\n.w-full {\n  width: 100%;\n}\n.hint {\n  margin: 0;\n  font-size: 0.9rem;\n  color: var(--p-text-muted-color, #64748b);\n}\n.category-empty {\n  margin: 0 0 0.5rem;\n  font-size: 0.9rem;\n  line-height: 1.45;\n  color: var(--p-orange-500, #f97316);\n}\n/*# sourceMappingURL=products.component.css.map */\n"] }]
  }], null, { dt: [{
    type: ViewChild,
    args: ["dt"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductsComponent, { className: "ProductsComponent", filePath: "src/app/features/products/products.component.ts", lineNumber: 55 });
})();
export {
  ProductsComponent
};
//# sourceMappingURL=chunk-FIT6ATSH.js.map
