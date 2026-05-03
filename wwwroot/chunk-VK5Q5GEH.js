import {
  Card,
  CardModule
} from "./chunk-HNO2766Z.js";
import {
  StockMovementApiService
} from "./chunk-RZYLKOIJ.js";
import {
  Tag,
  TagModule
} from "./chunk-JZWHTTZS.js";
import {
  Toolbar,
  ToolbarModule
} from "./chunk-CIXAQHVP.js";
import {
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
import "./chunk-QQJLIWCE.js";
import "./chunk-K7GZKYSU.js";
import {
  ButtonDirective,
  ButtonModule
} from "./chunk-YRZBESY3.js";
import {
  CommonModule,
  DatePipe,
  MessageService,
  PrimeTemplate
} from "./chunk-BWLI4TLD.js";
import "./chunk-76NC3G22.js";
import {
  Component,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-BXTKXI6W.js";

// src/app/features/stock-movements/stock-movements.component.ts
var _c0 = () => ({ "min-width": "100%" });
function StockMovementsComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 4);
    \u0275\u0275listener("click", function StockMovementsComponent_ng_template_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.load());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.loading);
  }
}
function StockMovementsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275element(1, "p-progressSpinner", 5);
    \u0275\u0275elementEnd();
  }
}
function StockMovementsComponent_Conditional_4_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th");
    \u0275\u0275text(2, "Tarih");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "th");
    \u0275\u0275text(4, "\xDCr\xFCn");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "th");
    \u0275\u0275text(6, "Depo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th");
    \u0275\u0275text(8, "T\xFCr");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th");
    \u0275\u0275text(10, "Miktar");
    \u0275\u0275elementEnd()();
  }
}
function StockMovementsComponent_Conditional_4_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275element(9, "p-tag", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(3, 6, r_r3.date, "short"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r3.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r3.warehouseName);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", r_r3.movementType === "IN" ? "Giri\u015F" : "\xC7\u0131k\u0131\u015F")("severity", r_r3.movementType === "IN" ? "success" : "warn");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r3.quantity);
  }
}
function StockMovementsComponent_Conditional_4_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 10);
    \u0275\u0275text(2, "Kay\u0131t yok.");
    \u0275\u0275elementEnd()();
  }
}
function StockMovementsComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 3);
    \u0275\u0275template(1, StockMovementsComponent_Conditional_4_ng_template_1_Template, 11, 0, "ng-template", 6)(2, StockMovementsComponent_Conditional_4_ng_template_2_Template, 12, 9, "ng-template", 7)(3, StockMovementsComponent_Conditional_4_ng_template_3_Template, 3, 0, "ng-template", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r1.rows)("paginator", true)("rows", 15)("tableStyle", \u0275\u0275pureFunction0(4, _c0));
  }
}
var StockMovementsComponent = class _StockMovementsComponent {
  api = inject(StockMovementApiService);
  messageService = inject(MessageService);
  rows = [];
  loading = false;
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.api.getRecent(80).subscribe({
      next: (data) => {
        this.rows = data;
        this.loading = false;
      },
      error: (err) => {
        this.messageService.add({
          severity: "error",
          summary: "Hata",
          detail: getHttpErrorDetail(err)
        });
        this.loading = false;
      }
    });
  }
  static \u0275fac = function StockMovementsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StockMovementsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StockMovementsComponent, selectors: [["app-stock-movements"]], decls: 5, vars: 1, consts: [["header", "Stok hareketleri"], ["pTemplate", "start"], [1, "loading-wrap"], [3, "value", "paginator", "rows", "tableStyle"], ["pButton", "", "type", "button", "icon", "pi pi-refresh", "label", "Yenile", 1, "p-button-text", 3, "click", "disabled"], ["strokeWidth", "4"], ["pTemplate", "header"], ["pTemplate", "body"], ["pTemplate", "emptymessage"], [3, "value", "severity"], ["colspan", "5"]], template: function StockMovementsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p-card", 0)(1, "p-toolbar");
      \u0275\u0275template(2, StockMovementsComponent_ng_template_2_Template, 1, 1, "ng-template", 1);
      \u0275\u0275elementEnd();
      \u0275\u0275template(3, StockMovementsComponent_Conditional_3_Template, 2, 0, "div", 2)(4, StockMovementsComponent_Conditional_4_Template, 4, 5, "p-table", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.loading ? 3 : 4);
    }
  }, dependencies: [
    CommonModule,
    DatePipe,
    PrimeTemplate,
    CardModule,
    Card,
    TableModule,
    Table,
    ButtonModule,
    ButtonDirective,
    TagModule,
    Tag,
    ToolbarModule,
    Toolbar,
    ProgressSpinnerModule,
    ProgressSpinner
  ], styles: ["\n\n.loading-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 2rem;\n}\n/*# sourceMappingURL=stock-movements.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockMovementsComponent, [{
    type: Component,
    args: [{ selector: "app-stock-movements", standalone: true, imports: [
      CommonModule,
      PrimeTemplate,
      CardModule,
      TableModule,
      ButtonModule,
      TagModule,
      ToolbarModule,
      ProgressSpinnerModule
    ], template: `
    <p-card header="Stok hareketleri">
      <p-toolbar>
        <ng-template pTemplate="start">
          <button
            pButton
            type="button"
            icon="pi pi-refresh"
            class="p-button-text"
            label="Yenile"
            (click)="load()"
            [disabled]="loading"
          ></button>
        </ng-template>
      </p-toolbar>
      @if (loading) {
        <div class="loading-wrap">
          <p-progressSpinner strokeWidth="4" />
        </div>
      } @else {
        <p-table [value]="rows" [paginator]="true" [rows]="15" [tableStyle]="{ 'min-width': '100%' }">
          <ng-template pTemplate="header">
            <tr>
              <th>Tarih</th>
              <th>\xDCr\xFCn</th>
              <th>Depo</th>
              <th>T\xFCr</th>
              <th>Miktar</th>
            </tr>
          </ng-template>
          <ng-template pTemplate="body" let-r>
            <tr>
              <td>{{ r.date | date: 'short' }}</td>
              <td>{{ r.productName }}</td>
              <td>{{ r.warehouseName }}</td>
              <td>
                <p-tag
                  [value]="r.movementType === 'IN' ? 'Giri\u015F' : '\xC7\u0131k\u0131\u015F'"
                  [severity]="r.movementType === 'IN' ? 'success' : 'warn'"
                />
              </td>
              <td>{{ r.quantity }}</td>
            </tr>
          </ng-template>
          <ng-template pTemplate="emptymessage">
            <tr>
              <td colspan="5">Kay\u0131t yok.</td>
            </tr>
          </ng-template>
        </p-table>
      }
    </p-card>
  `, styles: ["/* angular:styles/component:scss;6e68e4d8af60fd6e5f4975f5314bf0c1229a11f083bfc5d8ee9627769c1ef7c9;C:/Users/Microsoft/Desktop/StockManagementAPI/stock-management-ui/src/app/features/stock-movements/stock-movements.component.ts */\n.loading-wrap {\n  display: flex;\n  justify-content: center;\n  padding: 2rem;\n}\n/*# sourceMappingURL=stock-movements.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StockMovementsComponent, { className: "StockMovementsComponent", filePath: "src/app/features/stock-movements/stock-movements.component.ts", lineNumber: 91 });
})();
export {
  StockMovementsComponent
};
//# sourceMappingURL=chunk-VK5Q5GEH.js.map
