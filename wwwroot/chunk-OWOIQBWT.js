import {
  ReportsArchiveApiService
} from "./chunk-QXKKTPDQ.js";
import {
  Card,
  CardModule
} from "./chunk-HNO2766Z.js";
import {
  RouterLink
} from "./chunk-VVF4WA5F.js";
import {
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
  ButtonModule
} from "./chunk-YRZBESY3.js";
import {
  CommonModule,
  DatePipe,
  HttpClient,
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

// src/app/features/reports/reports.component.ts
var _c0 = () => ({ "min-width": "32rem" });
function ReportsComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-progressSpinner", 2);
  }
}
function ReportsComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 4);
    \u0275\u0275text(1, "Hen\xFCz kay\u0131tl\u0131 rapor yok. Dashboard\u2019da CSV d\u0131\u015Fa aktar\u0131n.");
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "a", 5);
  }
}
function ReportsComponent_Conditional_8_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th");
    \u0275\u0275text(2, "Ba\u015Fl\u0131k");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "th", 8);
    \u0275\u0275text(4, " Sat\u0131r ");
    \u0275\u0275element(5, "p-sortIcon", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 10);
    \u0275\u0275text(7, " Tarih ");
    \u0275\u0275element(8, "p-sortIcon", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 12);
    \u0275\u0275text(10, "\u0130\u015Flem");
    \u0275\u0275elementEnd()();
  }
}
function ReportsComponent_Conditional_8_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td")(9, "button", 13);
    \u0275\u0275listener("click", function ReportsComponent_Conditional_8_ng_template_2_Template_button_click_9_listener() {
      const r_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.download(r_r2));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r2.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r2.rowCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 3, r_r2.createdUtc, "dd.MM.yyyy HH:mm"));
  }
}
function ReportsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 3);
    \u0275\u0275template(1, ReportsComponent_Conditional_8_ng_template_1_Template, 11, 0, "ng-template", 6)(2, ReportsComponent_Conditional_8_ng_template_2_Template, 10, 6, "ng-template", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r2.reports)("tableStyle", \u0275\u0275pureFunction0(2, _c0));
  }
}
var ReportsComponent = class _ReportsComponent {
  reportsApi = inject(ReportsArchiveApiService);
  http = inject(HttpClient);
  messageService = inject(MessageService);
  loading = true;
  reports = [];
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.reportsApi.list().subscribe({
      next: (list) => {
        this.reports = list ?? [];
        this.loading = false;
      },
      error: (err) => {
        this.messageService.add({
          severity: "error",
          summary: "Hata",
          detail: getHttpErrorDetail(err)
        });
        this.reports = [];
        this.loading = false;
      }
    });
  }
  download(r) {
    const url = this.reportsApi.downloadUrl(r.id);
    this.http.get(url, { responseType: "blob", observe: "response" }).subscribe({
      next: (resp) => {
        const blob = resp.body;
        if (!blob) {
          this.messageService.add({
            severity: "error",
            summary: "Hata",
            detail: "Dosya al\u0131namad\u0131."
          });
          return;
        }
        const name = this.filenameFromContentDisposition(resp.headers.get("content-disposition")) ?? `${r.title.replace(/[\\/:*?"<>|]/g, "_")}.csv`;
        const href = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = href;
        a.download = name;
        a.click();
        URL.revokeObjectURL(href);
      },
      error: (err) => this.messageService.add({
        severity: "error",
        summary: "\u0130ndirme hatas\u0131",
        detail: getHttpErrorDetail(err)
      })
    });
  }
  filenameFromContentDisposition(header) {
    if (!header)
      return null;
    const m = /filename\*?=(?:UTF-8'')?["']?([^"';]+)["']?/i.exec(header);
    return m?.[1]?.trim() ? decodeURIComponent(m[1].trim()) : null;
  }
  static \u0275fac = function ReportsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReportsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportsComponent, selectors: [["app-reports"]], decls: 9, vars: 1, consts: [["header", "Raporlar"], [1, "intro"], ["strokeWidth", "4", "styleClass", "reports-spinner"], ["styleClass", "p-datatable-sm", 3, "value", "tableStyle"], [1, "empty"], ["routerLink", "/dashboard", "pButton", "", "label", "Dashboard'a git", "icon", "pi pi-chart-bar"], ["pTemplate", "header"], ["pTemplate", "body"], ["pSortableColumn", "rowCount"], ["field", "rowCount"], ["pSortableColumn", "createdUtc"], ["field", "createdUtc"], [2, "width", "8rem"], ["type", "button", "pButton", "", "icon", "pi pi-download", "pTooltip", "CSV indir", "tooltipPosition", "left", 1, "p-button-text", "p-button-success", 3, "click"]], template: function ReportsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p-card", 0)(1, "p", 1);
      \u0275\u0275text(2, " Dashboard\u2019daki ");
      \u0275\u0275elementStart(3, "strong");
      \u0275\u0275text(4, "\xDCr\xFCn listesi");
      \u0275\u0275elementEnd();
      \u0275\u0275text(5, " kart\u0131ndan indirdi\u011Finiz CSV dosyalar\u0131 burada da saklan\u0131r; a\u015Fa\u011F\u0131dan tekrar indirebilirsiniz. ");
      \u0275\u0275elementEnd();
      \u0275\u0275template(6, ReportsComponent_Conditional_6_Template, 1, 0, "p-progressSpinner", 2)(7, ReportsComponent_Conditional_7_Template, 3, 0)(8, ReportsComponent_Conditional_8_Template, 3, 3, "p-table", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.loading ? 6 : ctx.reports.length === 0 ? 7 : 8);
    }
  }, dependencies: [
    CommonModule,
    DatePipe,
    RouterLink,
    CardModule,
    Card,
    PrimeTemplate,
    ButtonModule,
    ButtonDirective,
    TableModule,
    Table,
    SortableColumn,
    SortIcon,
    ProgressSpinnerModule,
    ProgressSpinner,
    TooltipModule,
    Tooltip
  ], styles: ["\n\n.intro[_ngcontent-%COMP%] {\n  margin: 0 0 1.25rem;\n  line-height: 1.5;\n  color: var(--text-color-secondary);\n}\n.empty[_ngcontent-%COMP%] {\n  margin: 0 0 1rem;\n  color: var(--text-color-secondary);\n}\n[_nghost-%COMP%]     .reports-spinner {\n  display: block;\n  margin: 2rem auto;\n  width: 3rem;\n  height: 3rem;\n}\n/*# sourceMappingURL=reports.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportsComponent, [{
    type: Component,
    args: [{ selector: "app-reports", standalone: true, imports: [
      CommonModule,
      RouterLink,
      CardModule,
      ButtonModule,
      TableModule,
      ProgressSpinnerModule,
      TooltipModule
    ], template: `<p-card header="Raporlar">\r
  <p class="intro">\r
    Dashboard\u2019daki <strong>\xDCr\xFCn listesi</strong> kart\u0131ndan indirdi\u011Finiz CSV dosyalar\u0131 burada da saklan\u0131r; a\u015Fa\u011F\u0131dan tekrar indirebilirsiniz.\r
  </p>\r
\r
  @if (loading) {\r
    <p-progressSpinner strokeWidth="4" styleClass="reports-spinner" />\r
  } @else if (reports.length === 0) {\r
    <p class="empty">Hen\xFCz kay\u0131tl\u0131 rapor yok. Dashboard\u2019da CSV d\u0131\u015Fa aktar\u0131n.</p>\r
    <a routerLink="/dashboard" pButton label="Dashboard'a git" icon="pi pi-chart-bar"></a>\r
  } @else {\r
    <p-table [value]="reports" styleClass="p-datatable-sm" [tableStyle]="{ 'min-width': '32rem' }">\r
      <ng-template pTemplate="header">\r
        <tr>\r
          <th>Ba\u015Fl\u0131k</th>\r
          <th pSortableColumn="rowCount">\r
            Sat\u0131r <p-sortIcon field="rowCount" />\r
          </th>\r
          <th pSortableColumn="createdUtc">\r
            Tarih <p-sortIcon field="createdUtc" />\r
          </th>\r
          <th style="width: 8rem">\u0130\u015Flem</th>\r
        </tr>\r
      </ng-template>\r
      <ng-template pTemplate="body" let-r>\r
        <tr>\r
          <td>{{ r.title }}</td>\r
          <td>{{ r.rowCount }}</td>\r
          <td>{{ r.createdUtc | date : 'dd.MM.yyyy HH:mm' }}</td>\r
          <td>\r
            <button\r
              type="button"\r
              pButton\r
              icon="pi pi-download"\r
              class="p-button-text p-button-success"\r
              pTooltip="CSV indir"\r
              tooltipPosition="left"\r
              (click)="download(r)"\r
            ></button>\r
          </td>\r
        </tr>\r
      </ng-template>\r
    </p-table>\r
  }\r
</p-card>\r
`, styles: ["/* src/app/features/reports/reports.component.scss */\n.intro {\n  margin: 0 0 1.25rem;\n  line-height: 1.5;\n  color: var(--text-color-secondary);\n}\n.empty {\n  margin: 0 0 1rem;\n  color: var(--text-color-secondary);\n}\n:host ::ng-deep .reports-spinner {\n  display: block;\n  margin: 2rem auto;\n  width: 3rem;\n  height: 3rem;\n}\n/*# sourceMappingURL=reports.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportsComponent, { className: "ReportsComponent", filePath: "src/app/features/reports/reports.component.ts", lineNumber: 31 });
})();
export {
  ReportsComponent
};
//# sourceMappingURL=chunk-OWOIQBWT.js.map
