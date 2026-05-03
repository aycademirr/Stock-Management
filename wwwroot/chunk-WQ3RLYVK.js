import {
  CategoryApiService
} from "./chunk-NPP6UUYW.js";
import {
  Dialog,
  DialogModule
} from "./chunk-GBSDBLX4.js";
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
  InputText,
  InputTextModule,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-YRZBESY3.js";
import {
  CommonModule,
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
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleMap,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-BXTKXI6W.js";

// src/app/features/categories/categories.component.ts
var _c0 = () => ({ width: "22rem" });
var _c1 = () => ({ "min-width": "24rem" });
function CategoriesComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 9);
    \u0275\u0275listener("click", function CategoriesComponent_ng_template_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.load());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "button", 10);
    \u0275\u0275listener("click", function CategoriesComponent_ng_template_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNew());
    });
    \u0275\u0275elementEnd();
  }
}
function CategoriesComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275element(1, "p-progressSpinner", 11);
    \u0275\u0275elementEnd();
  }
}
function CategoriesComponent_Conditional_3_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th");
    \u0275\u0275text(2, "Ad");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "th", 15);
    \u0275\u0275text(4, "\u0130\u015Flemler");
    \u0275\u0275elementEnd()();
  }
}
function CategoriesComponent_Conditional_3_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "button", 16);
    \u0275\u0275listener("click", function CategoriesComponent_Conditional_3_ng_template_2_Template_button_click_4_listener() {
      const row_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openEdit(row_r4));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 17);
    \u0275\u0275listener("click", function CategoriesComponent_Conditional_3_ng_template_2_Template_button_click_5_listener() {
      const row_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.delete(row_r4));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r4.name);
  }
}
function CategoriesComponent_Conditional_3_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 18);
    \u0275\u0275text(2, "Kategori yok.");
    \u0275\u0275elementEnd()();
  }
}
function CategoriesComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 2);
    \u0275\u0275template(1, CategoriesComponent_Conditional_3_ng_template_1_Template, 5, 0, "ng-template", 12)(2, CategoriesComponent_Conditional_3_ng_template_2_Template, 6, 1, "ng-template", 13)(3, CategoriesComponent_Conditional_3_ng_template_3_Template, 3, 0, "ng-template", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r1.categories)("tableStyle", \u0275\u0275pureFunction0(2, _c1));
  }
}
function CategoriesComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function CategoriesComponent_ng_template_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.dialogVisible = false);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "button", 20);
    \u0275\u0275listener("click", function CategoriesComponent_ng_template_10_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.save());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("loading", ctx_r1.saving);
  }
}
var CategoriesComponent = class _CategoriesComponent {
  fb = inject(FormBuilder);
  categoryApi = inject(CategoryApiService);
  messageService = inject(MessageService);
  categories = [];
  loading = false;
  dialogVisible = false;
  saving = false;
  editingId = null;
  form = this.fb.nonNullable.group({
    name: ["", [Validators.required, Validators.maxLength(200)]]
  });
  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.categoryApi.getAll().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
      },
      error: (err) => {
        this.showError(err);
        this.loading = false;
      }
    });
  }
  openNew() {
    this.editingId = null;
    this.form.reset({ name: "" });
    this.dialogVisible = true;
  }
  openEdit(row) {
    this.editingId = row.id;
    this.form.patchValue({ name: row.name });
    this.dialogVisible = true;
  }
  save() {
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
            severity: "success",
            summary: "Kaydedildi",
            detail: "Kategori eklendi."
          });
          this.dialogVisible = false;
          this.saving = false;
          this.load();
        },
        error: (err) => {
          this.showError(err);
          this.saving = false;
        }
      });
    } else {
      this.categoryApi.update(this.editingId, { name }).subscribe({
        next: () => {
          this.messageService.add({
            severity: "success",
            summary: "Kaydedildi",
            detail: "Kategori g\xFCncellendi."
          });
          this.dialogVisible = false;
          this.saving = false;
          this.load();
        },
        error: (err) => {
          this.showError(err);
          this.saving = false;
        }
      });
    }
  }
  delete(row) {
    if (!confirm(`"${row.name}" silinsin mi?`))
      return;
    this.categoryApi.delete(row.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: "success",
          summary: "Silindi",
          detail: "Kategori kald\u0131r\u0131ld\u0131."
        });
        this.load();
      },
      error: (err) => this.showError(err)
    });
  }
  showError(err) {
    this.messageService.add({
      severity: "error",
      summary: "Hata",
      detail: getHttpErrorDetail(err)
    });
  }
  static \u0275fac = function CategoriesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CategoriesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CategoriesComponent, selectors: [["app-categories"]], decls: 11, vars: 9, consts: [["pTemplate", "start"], [1, "loading-wrap"], [3, "value", "tableStyle"], [3, "visibleChange", "header", "visible", "modal", "draggable"], [1, "form-grid", 3, "formGroup"], [1, "field"], ["for", "cname"], ["id", "cname", "pInputText", "", "formControlName", "name", 1, "w-full"], ["pTemplate", "footer"], ["pButton", "", "type", "button", "icon", "pi pi-refresh", "pTooltip", "Yenile", 1, "p-button-text", 3, "click"], ["pButton", "", "type", "button", "label", "Yeni kategori", "icon", "pi pi-plus", 3, "click"], ["strokeWidth", "4"], ["pTemplate", "header"], ["pTemplate", "body"], ["pTemplate", "emptymessage"], [2, "width", "8rem"], ["pButton", "", "type", "button", "icon", "pi pi-pencil", 1, "p-button-text", "p-button-sm", 3, "click"], ["pButton", "", "type", "button", "icon", "pi pi-trash", 1, "p-button-text", "p-button-danger", "p-button-sm", 3, "click"], ["colspan", "2"], ["pButton", "", "type", "button", "label", "\u0130ptal", 1, "p-button-text", 3, "click"], ["pButton", "", "type", "button", "label", "Kaydet", "icon", "pi pi-check", 3, "click", "loading"]], template: function CategoriesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p-toolbar");
      \u0275\u0275template(1, CategoriesComponent_ng_template_1_Template, 2, 0, "ng-template", 0);
      \u0275\u0275elementEnd();
      \u0275\u0275template(2, CategoriesComponent_Conditional_2_Template, 2, 0, "div", 1)(3, CategoriesComponent_Conditional_3_Template, 4, 3, "p-table", 2);
      \u0275\u0275elementStart(4, "p-dialog", 3);
      \u0275\u0275twoWayListener("visibleChange", function CategoriesComponent_Template_p_dialog_visibleChange_4_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dialogVisible, $event) || (ctx.dialogVisible = $event);
        return $event;
      });
      \u0275\u0275elementStart(5, "form", 4)(6, "div", 5)(7, "label", 6);
      \u0275\u0275text(8, "Ad");
      \u0275\u0275elementEnd();
      \u0275\u0275element(9, "input", 7);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(10, CategoriesComponent_ng_template_10_Template, 2, 1, "ng-template", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.loading ? 2 : 3);
      \u0275\u0275advance(2);
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(8, _c0));
      \u0275\u0275property("header", ctx.editingId === null ? "Yeni kategori" : "Kategori d\xFCzenle");
      \u0275\u0275twoWayProperty("visible", ctx.dialogVisible);
      \u0275\u0275property("modal", true)("draggable", false);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.form);
    }
  }, dependencies: [
    CommonModule,
    ReactiveFormsModule,
    \u0275NgNoValidate,
    DefaultValueAccessor,
    NgControlStatus,
    NgControlStatusGroup,
    FormGroupDirective,
    FormControlName,
    PrimeTemplate,
    TableModule,
    Table,
    ButtonModule,
    ButtonDirective,
    ToolbarModule,
    Toolbar,
    DialogModule,
    Dialog,
    InputTextModule,
    InputText,
    ProgressSpinnerModule,
    ProgressSpinner,
    TooltipModule,
    Tooltip
  ], styles: ["\n\n.loading-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 3rem;\n}\n.form-grid[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.w-full[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=categories.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoriesComponent, [{
    type: Component,
    args: [{ selector: "app-categories", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      PrimeTemplate,
      TableModule,
      ButtonModule,
      ToolbarModule,
      DialogModule,
      InputTextModule,
      ProgressSpinnerModule,
      TooltipModule
    ], template: `<p-toolbar>\r
  <ng-template pTemplate="start">\r
    <button\r
      pButton\r
      type="button"\r
      icon="pi pi-refresh"\r
      class="p-button-text"\r
      (click)="load()"\r
      pTooltip="Yenile"\r
    ></button>\r
    <button\r
      pButton\r
      type="button"\r
      label="Yeni kategori"\r
      icon="pi pi-plus"\r
      (click)="openNew()"\r
    ></button>\r
  </ng-template>\r
</p-toolbar>\r
\r
@if (loading) {\r
  <div class="loading-wrap">\r
    <p-progressSpinner strokeWidth="4" />\r
  </div>\r
} @else {\r
  <p-table [value]="categories" [tableStyle]="{ 'min-width': '24rem' }">\r
    <ng-template pTemplate="header">\r
      <tr>\r
        <th>Ad</th>\r
        <th style="width: 8rem">\u0130\u015Flemler</th>\r
      </tr>\r
    </ng-template>\r
    <ng-template pTemplate="body" let-row>\r
      <tr>\r
        <td>{{ row.name }}</td>\r
        <td>\r
          <button\r
            pButton\r
            type="button"\r
            icon="pi pi-pencil"\r
            class="p-button-text p-button-sm"\r
            (click)="openEdit(row)"\r
          ></button>\r
          <button\r
            pButton\r
            type="button"\r
            icon="pi pi-trash"\r
            class="p-button-text p-button-danger p-button-sm"\r
            (click)="delete(row)"\r
          ></button>\r
        </td>\r
      </tr>\r
    </ng-template>\r
    <ng-template pTemplate="emptymessage">\r
      <tr>\r
        <td colspan="2">Kategori yok.</td>\r
      </tr>\r
    </ng-template>\r
  </p-table>\r
}\r
\r
<p-dialog\r
  [header]="editingId === null ? 'Yeni kategori' : 'Kategori d\xFCzenle'"\r
  [(visible)]="dialogVisible"\r
  [modal]="true"\r
  [style]="{ width: '22rem' }"\r
  [draggable]="false"\r
>\r
  <form [formGroup]="form" class="form-grid">\r
    <div class="field">\r
      <label for="cname">Ad</label>\r
      <input id="cname" pInputText formControlName="name" class="w-full" />\r
    </div>\r
  </form>\r
  <ng-template pTemplate="footer">\r
    <button\r
      pButton\r
      type="button"\r
      label="\u0130ptal"\r
      class="p-button-text"\r
      (click)="dialogVisible = false"\r
    ></button>\r
    <button\r
      pButton\r
      type="button"\r
      label="Kaydet"\r
      icon="pi pi-check"\r
      [loading]="saving"\r
      (click)="save()"\r
    ></button>\r
  </ng-template>\r
</p-dialog>\r
`, styles: ["/* src/app/features/categories/categories.component.scss */\n.loading-wrap {\n  display: flex;\n  justify-content: center;\n  padding: 3rem;\n}\n.form-grid .field {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.w-full {\n  width: 100%;\n}\n/*# sourceMappingURL=categories.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CategoriesComponent, { className: "CategoriesComponent", filePath: "src/app/features/categories/categories.component.ts", lineNumber: 39 });
})();
export {
  CategoriesComponent
};
//# sourceMappingURL=chunk-WQ3RLYVK.js.map
