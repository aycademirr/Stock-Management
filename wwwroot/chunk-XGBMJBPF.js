import {
  RouterLink
} from "./chunk-TEIBV4LL.js";
import {
  Card,
  CardModule
} from "./chunk-CY3CZEEH.js";
import {
  ButtonDirective,
  ButtonModule
} from "./chunk-2TBUKIVW.js";
import "./chunk-EZCLKDRK.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-EPBTHYZ2.js";

// src/app/features/reports/reports.component.ts
var ReportsComponent = class _ReportsComponent {
  static \u0275fac = function ReportsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReportsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReportsComponent, selectors: [["app-reports"]], decls: 7, vars: 0, consts: [["header", "Raporlar"], ["routerLink", "/dashboard", "pButton", "", "label", "Dashboard'a git", "icon", "pi pi-chart-bar"]], template: function ReportsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p-card", 0)(1, "p");
      \u0275\u0275text(2, " \xD6zet KPI, grafikler ve son hareketler i\xE7in ");
      \u0275\u0275elementStart(3, "strong");
      \u0275\u0275text(4, "Dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275text(5, " sayfas\u0131n\u0131 kullan\u0131n. \u0130leride PDF/Excel d\u0131\u015Fa aktarma burada toplanacak. ");
      \u0275\u0275elementEnd();
      \u0275\u0275element(6, "a", 1);
      \u0275\u0275elementEnd();
    }
  }, dependencies: [RouterLink, CardModule, Card, ButtonModule, ButtonDirective], styles: ["\n\np[_ngcontent-%COMP%] {\n  margin: 0 0 1rem;\n  line-height: 1.5;\n  color: var(--text-color-secondary);\n}\n/*# sourceMappingURL=reports.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportsComponent, [{
    type: Component,
    args: [{ selector: "app-reports", standalone: true, imports: [RouterLink, CardModule, ButtonModule], template: `
    <p-card header="Raporlar">
      <p>
        \xD6zet KPI, grafikler ve son hareketler i\xE7in
        <strong>Dashboard</strong> sayfas\u0131n\u0131 kullan\u0131n. \u0130leride PDF/Excel d\u0131\u015Fa aktarma
        burada toplanacak.
      </p>
      <a routerLink="/dashboard" pButton label="Dashboard'a git" icon="pi pi-chart-bar"></a>
    </p-card>
  `, styles: ["/* angular:styles/component:scss;635079f987fe061078164215bee88327c382c4bfcc24450e4b82cab39b93fdd7;C:/Users/Microsoft/Desktop/StockManagementAPI/stock-management-ui/src/app/features/reports/reports.component.ts */\np {\n  margin: 0 0 1rem;\n  line-height: 1.5;\n  color: var(--text-color-secondary);\n}\n/*# sourceMappingURL=reports.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReportsComponent, { className: "ReportsComponent", filePath: "src/app/features/reports/reports.component.ts", lineNumber: 30 });
})();
export {
  ReportsComponent
};
//# sourceMappingURL=chunk-XGBMJBPF.js.map
