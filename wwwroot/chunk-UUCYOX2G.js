import {
  AuthApiService,
  Password,
  PasswordModule
} from "./chunk-ILYK55XF.js";
import {
  Toast,
  ToastModule
} from "./chunk-DYUF5FGY.js";
import {
  UserProfileService,
  hasActiveStockSession,
  persistStockSession
} from "./chunk-MQ32AFSL.js";
import {
  StockMovementApiService
} from "./chunk-RZYLKOIJ.js";
import {
  Tag,
  TagModule
} from "./chunk-JZWHTTZS.js";
import {
  Router
} from "./chunk-VVF4WA5F.js";
import {
  Dialog,
  DialogModule
} from "./chunk-GBSDBLX4.js";
import {
  Checkbox,
  CheckboxModule,
  ProgressSpinner,
  ProgressSpinnerModule
} from "./chunk-IXW6GM6Y.js";
import {
  getHttpErrorDetail
} from "./chunk-OJLGQBNQ.js";
import "./chunk-K7GZKYSU.js";
import {
  BaseComponent,
  ButtonDirective,
  ButtonModule,
  DefaultValueAccessor,
  FormsModule,
  InputText,
  InputTextModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-YRZBESY3.js";
import {
  BaseStyle,
  CommonModule,
  DatePipe,
  MessageService,
  PrimeTemplate,
  SharedModule
} from "./chunk-BWLI4TLD.js";
import "./chunk-76NC3G22.js";
import {
  ChangeDetectionStrategy,
  Component,
  Injectable,
  Input,
  NgModule,
  ViewEncapsulation,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleMap,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-BXTKXI6W.js";

// node_modules/primeng/fesm2022/primeng-floatlabel.mjs
var _c0 = ["*"];
var theme = ({
  dt
}) => `
.p-floatlabel {
    display: block;
    position: relative;
}

.p-floatlabel label {
    position: absolute;
    pointer-events: none;
    top: 50%;
    transform: translateY(-50%);
    transition-property: all;
    transition-timing-function: ease;
    line-height: 1;
    font-weight: ${dt("floatlabel.font.weight")};
    inset-inline-start: ${dt("floatlabel.position.x")};
    color: ${dt("floatlabel.color")};
    transition-duration: ${dt("floatlabel.transition.duration")};
}

.p-floatlabel:has(.p-textarea) label {
    top: ${dt("floatlabel.position.y")};
    transform: translateY(0);
}

.p-floatlabel:has(.p-inputicon:first-child) label {
    inset-inline-start: calc((${dt("form.field.padding.x")} * 2) + ${dt("icon.size")});
}

.p-floatlabel:has(.ng-invalid.ng-dirty) label {
    color: ${dt("floatlabel.invalid.color")};
}

.p-floatlabel:has(input:focus) label,
.p-floatlabel:has(input.p-filled) label,
.p-floatlabel:has(input:-webkit-autofill) label,
.p-floatlabel:has(textarea:focus) label,
.p-floatlabel:has(textarea.p-filled) label,
.p-floatlabel:has(.p-inputwrapper-focus) label,
.p-floatlabel:has(.p-inputwrapper-filled) label {
    top: ${dt("floatlabel.over.active.top")};
    transform: translateY(0);
    font-size: ${dt("floatlabel.active.font.size")};
    font-weight: ${dt("floatlabel.label.active.font.weight")};
}

.p-floatlabel:has(input.p-filled) label,
.p-floatlabel:has(textarea.p-filled) label,
.p-floatlabel:has(.p-inputwrapper-filled) label {
    color: ${dt("floatlabel.active.color")};
}

.p-floatlabel:has(input:focus) label,
.p-floatlabel:has(input:-webkit-autofill) label,
.p-floatlabel:has(textarea:focus) label,
.p-floatlabel:has(.p-inputwrapper-focus) label {
    color: ${dt("floatlabel.focus.color")};
}

.p-floatlabel-in .p-inputtext,
.p-floatlabel-in .p-textarea,
.p-floatlabel-in .p-select-label,
.p-floatlabel-in .p-multiselect-label-container,
.p-floatlabel-in .p-autocomplete-input-multiple,
.p-floatlabel-in .p-cascadeselect-label,
.p-floatlabel-in .p-treeselect-label {
    padding-top: ${dt("floatlabel.in.input.padding.top")};
}

.p-floatlabel-in:has(input:focus) label,
.p-floatlabel-in:has(input.p-filled) label,
.p-floatlabel-in:has(input:-webkit-autofill) label,
.p-floatlabel-in:has(textarea:focus) label,
.p-floatlabel-in:has(textarea.p-filled) label,
.p-floatlabel-in:has(.p-inputwrapper-focus) label,
.p-floatlabel-in:has(.p-inputwrapper-filled) label {
    top: ${dt("floatlabel.in.active.top")};
}

.p-floatlabel-on:has(input:focus) label,
.p-floatlabel-on:has(input.p-filled) label,
.p-floatlabel-on:has(input:-webkit-autofill) label,
.p-floatlabel-on:has(textarea:focus) label,
.p-floatlabel-on:has(textarea.p-filled) label,
.p-floatlabel-on:has(.p-inputwrapper-focus) label,
.p-floatlabel-on:has(.p-inputwrapper-filled) label {
    top: 0;
    transform: translateY(-50%);
    border-radius: ${dt("floatlabel.on.border.radius")};
    background: ${dt("floatlabel.on.active.background")};
    padding: ${dt("floatlabel.on.active.padding")};
}
`;
var classes = {
  root: ({
    instance,
    props
  }) => ["p-floatlabel", {
    "p-floatlabel-over": props.variant === "over",
    "p-floatlabel-on": props.variant === "on",
    "p-floatlabel-in": props.variant === "in"
  }]
};
var FloatLabelStyle = class _FloatLabelStyle extends BaseStyle {
  name = "floatlabel";
  theme = theme;
  classes = classes;
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275FloatLabelStyle_BaseFactory;
    return function FloatLabelStyle_Factory(__ngFactoryType__) {
      return (\u0275FloatLabelStyle_BaseFactory || (\u0275FloatLabelStyle_BaseFactory = \u0275\u0275getInheritedFactory(_FloatLabelStyle)))(__ngFactoryType__ || _FloatLabelStyle);
    };
  })();
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _FloatLabelStyle,
    factory: _FloatLabelStyle.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FloatLabelStyle, [{
    type: Injectable
  }], null, null);
})();
var FloatLabelClasses;
(function(FloatLabelClasses2) {
  FloatLabelClasses2["root"] = "p-floatlabel";
})(FloatLabelClasses || (FloatLabelClasses = {}));
var FloatLabel = class _FloatLabel extends BaseComponent {
  _componentStyle = inject(FloatLabelStyle);
  /**
   * Defines the positioning of the label relative to the input.
   * @group Props
   */
  variant = "over";
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275FloatLabel_BaseFactory;
    return function FloatLabel_Factory(__ngFactoryType__) {
      return (\u0275FloatLabel_BaseFactory || (\u0275FloatLabel_BaseFactory = \u0275\u0275getInheritedFactory(_FloatLabel)))(__ngFactoryType__ || _FloatLabel);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _FloatLabel,
    selectors: [["p-floatlabel"], ["p-floatLabel"], ["p-float-label"]],
    hostVars: 8,
    hostBindings: function FloatLabel_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("p-floatlabel", true)("p-floatlabel-over", ctx.variant === "over")("p-floatlabel-on", ctx.variant === "on")("p-floatlabel-in", ctx.variant === "in");
      }
    },
    inputs: {
      variant: "variant"
    },
    features: [\u0275\u0275ProvidersFeature([FloatLabelStyle]), \u0275\u0275InheritDefinitionFeature],
    ngContentSelectors: _c0,
    decls: 1,
    vars: 0,
    template: function FloatLabel_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275projection(0);
      }
    },
    dependencies: [CommonModule, SharedModule],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FloatLabel, [{
    type: Component,
    args: [{
      selector: "p-floatlabel, p-floatLabel, p-float-label",
      standalone: true,
      imports: [CommonModule, SharedModule],
      template: ` <ng-content></ng-content> `,
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      providers: [FloatLabelStyle],
      host: {
        "[class.p-floatlabel]": "true",
        "[class.p-floatlabel-over]": "variant === 'over'",
        "[class.p-floatlabel-on]": "variant === 'on'",
        "[class.p-floatlabel-in]": "variant === 'in'"
      }
    }]
  }], null, {
    variant: [{
      type: Input
    }]
  });
})();
var FloatLabelModule = class _FloatLabelModule {
  static \u0275fac = function FloatLabelModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FloatLabelModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _FloatLabelModule,
    imports: [FloatLabel, SharedModule],
    exports: [FloatLabel, SharedModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [FloatLabel, SharedModule, SharedModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FloatLabelModule, [{
    type: NgModule,
    args: [{
      imports: [FloatLabel, SharedModule],
      exports: [FloatLabel, SharedModule]
    }]
  }], null, null);
})();

// src/app/features/admin/admin-login.component.ts
var _c02 = () => ({ width: "min(100%, 28rem)" });
var _c1 = () => ({ width: "2.25rem", height: "2.25rem" });
var _forTrack0 = ($index, $item) => $item.id;
function AdminLoginComponent_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 67);
    \u0275\u0275listener("click", function AdminLoginComponent_ng_template_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.showRegisterDialog = false);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "button", 68);
    \u0275\u0275listener("click", function AdminLoginComponent_ng_template_23_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitRegister());
    });
    \u0275\u0275elementEnd();
  }
}
function AdminLoginComponent_Conditional_109_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63);
    \u0275\u0275element(1, "p-progressSpinner", 69);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275styleMap(\u0275\u0275pureFunction0(2, _c1));
  }
}
function AdminLoginComponent_Conditional_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 64);
    \u0275\u0275text(1, "Hareket listesi y\xFCklenemedi.");
    \u0275\u0275elementEnd();
  }
}
function AdminLoginComponent_Conditional_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 65);
    \u0275\u0275text(1, "Hen\xFCz kay\u0131tl\u0131 hareket yok.");
    \u0275\u0275elementEnd();
  }
}
function AdminLoginComponent_Conditional_112_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 70)(1, "div", 71)(2, "span", 72);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "p-tag", 73);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 74)(6, "span", 75);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "time", 76);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r3 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r3.productName);
    \u0275\u0275advance();
    \u0275\u0275property("value", r_r3.movementType === "IN" ? "Giri\u015F" : "\xC7\u0131k\u0131\u015F")("severity", r_r3.movementType === "IN" ? "success" : "warn")("rounded", true);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", r_r3.warehouseName, " \xB7 ", r_r3.quantity, " adet");
    \u0275\u0275advance();
    \u0275\u0275attribute("datetime", r_r3.date);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 8, r_r3.date, "short"));
  }
}
function AdminLoginComponent_Conditional_112_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 66);
    \u0275\u0275repeaterCreate(1, AdminLoginComponent_Conditional_112_For_2_Template, 11, 11, "li", 70, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.recentRows);
  }
}
var AdminLoginComponent = class _AdminLoginComponent {
  router = inject(Router);
  messages = inject(MessageService);
  authApi = inject(AuthApiService);
  stockMovements = inject(StockMovementApiService);
  userProfile = inject(UserProfileService);
  year = (/* @__PURE__ */ new Date()).getFullYear();
  username = "";
  password = "";
  rememberMe = false;
  showRegisterDialog = false;
  regUserName = "";
  regEmail = "";
  regPassword = "";
  regConfirmPassword = "";
  recentRows = [];
  recentLoading = false;
  recentLoadFailed = false;
  ngOnInit() {
    if (hasActiveStockSession()) {
      void this.router.navigateByUrl("/dashboard");
      return;
    }
    this.userProfile.reloadFromStorage();
    try {
      const saved = localStorage.getItem("stockAdminRemember");
      if (saved) {
        this.username = saved;
        this.rememberMe = true;
      }
    } catch {
    }
    this.loadRecentMovements();
  }
  loadRecentMovements() {
    this.recentLoading = true;
    this.recentLoadFailed = false;
    this.stockMovements.getRecent(12).subscribe({
      next: (rows) => {
        this.recentRows = rows;
        this.recentLoading = false;
      },
      error: () => {
        this.recentRows = [];
        this.recentLoadFailed = true;
        this.recentLoading = false;
      }
    });
  }
  login() {
    const u = this.username.trim();
    const p = this.password.trim();
    if (!u || !p) {
      this.messages.add({
        severity: "warn",
        summary: "Eksik bilgi",
        detail: "Kullan\u0131c\u0131 ad\u0131 ve \u015Fifre giriniz."
      });
      return;
    }
    this.authApi.login({ userName: u, password: p }).subscribe({
      next: (r) => {
        if (!r.success) {
          this.messages.add({
            severity: "error",
            summary: "Giri\u015F",
            detail: r.message ?? "Giri\u015F ba\u015Far\u0131s\u0131z."
          });
          return;
        }
        this.finishLoginSuccess(u, r.displayName ?? u, r.email ?? null);
      },
      error: (err) => {
        this.messages.add({
          severity: "error",
          summary: "Giri\u015F",
          detail: getHttpErrorDetail(err)
        });
      }
    });
  }
  openRegister() {
    this.regUserName = "";
    this.regEmail = "";
    this.regPassword = "";
    this.regConfirmPassword = "";
    this.showRegisterDialog = true;
  }
  submitRegister() {
    const u = this.regUserName.trim();
    const mail = this.regEmail.trim();
    const p1 = this.regPassword;
    const p2 = this.regConfirmPassword;
    if (u.length < 3) {
      this.messages.add({ severity: "warn", summary: "Kay\u0131t", detail: "Kullan\u0131c\u0131 ad\u0131 en az 3 karakter." });
      return;
    }
    if (!mail.includes("@")) {
      this.messages.add({ severity: "warn", summary: "Kay\u0131t", detail: "Ge\xE7erli e-posta giriniz." });
      return;
    }
    if (p1.length < 6) {
      this.messages.add({ severity: "warn", summary: "Kay\u0131t", detail: "\u015Eifre en az 6 karakter." });
      return;
    }
    if (p1 !== p2) {
      this.messages.add({ severity: "warn", summary: "Kay\u0131t", detail: "\u015Eifreler e\u015Fle\u015Fmiyor." });
      return;
    }
    this.authApi.register({
      userName: u,
      email: mail,
      password: p1,
      confirmPassword: p2
    }).subscribe({
      next: (r) => {
        this.showRegisterDialog = false;
        this.username = u;
        this.password = "";
        this.userProfile.mergeAfterLogin(u, mail);
        this.messages.add({
          severity: "success",
          summary: "Kay\u0131t tamam",
          detail: r.message,
          life: 7e3
        });
      },
      error: (err) => this.messages.add({
        severity: "error",
        summary: "Kay\u0131t",
        detail: getHttpErrorDetail(err)
      })
    });
  }
  finishLoginSuccess(userKey, display, email) {
    if (this.rememberMe) {
      try {
        localStorage.setItem("stockAdminRemember", userKey);
      } catch {
      }
    } else {
      try {
        localStorage.removeItem("stockAdminRemember");
      } catch {
      }
    }
    persistStockSession(display, this.rememberMe, userKey);
    this.userProfile.mergeAfterLogin(display, email);
    void this.router.navigateByUrl("/dashboard");
  }
  static \u0275fac = function AdminLoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminLoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminLoginComponent, selectors: [["app-admin-login"]], decls: 113, vars: 24, consts: [["position", "top-center"], ["header", "Yeni hesap", 3, "visibleChange", "visible", "modal", "draggable", "dismissableMask"], [1, "dlg-stack"], [1, "dlg-field"], ["variant", "on"], ["pInputText", "", "id", "regUser", "name", "regUser", "autocomplete", "username", 1, "w-full", 3, "ngModelChange", "ngModel"], ["for", "regUser"], ["pInputText", "", "id", "regMail", "name", "regMail", "type", "email", "autocomplete", "email", 1, "w-full", 3, "ngModelChange", "ngModel"], ["for", "regMail"], ["inputId", "regPass", "name", "regPass", "styleClass", "w-full pwd-block", "inputStyleClass", "w-full", "autocomplete", "new-password", 3, "ngModelChange", "ngModel", "feedback", "toggleMask"], ["for", "regPass"], ["inputId", "regPass2", "name", "regPass2", "styleClass", "w-full pwd-block", "inputStyleClass", "w-full", "autocomplete", "new-password", 3, "ngModelChange", "ngModel", "feedback", "toggleMask"], ["for", "regPass2"], ["pTemplate", "footer"], [1, "admin-page"], ["aria-label", "Tan\u0131t\u0131m", 1, "admin-left"], ["aria-hidden", "true", 1, "admin-left__bg"], [1, "admin-left__inner"], [1, "brand-block"], [1, "brand-block__logo"], ["aria-hidden", "true", 1, "pi", "pi-box"], [1, "brand-block__title"], [1, "brand-block__lead"], [1, "admin-left__row"], [1, "feature-list"], [1, "feature-list__item"], [1, "feature-list__icon", "feature-list__icon--blue"], [1, "pi", "pi-box"], [1, "feature-list__icon", "feature-list__icon--green"], [1, "pi", "pi-sync"], [1, "feature-list__icon", "feature-list__icon--orange"], [1, "pi", "pi-bell"], [1, "feature-list__icon", "feature-list__icon--violet"], [1, "pi", "pi-chart-bar"], ["aria-hidden", "true", 1, "hero-art"], [1, "hero-art__frame"], ["src", "/admin-hero-warehouse.png", "alt", "", "width", "1024", "height", "640", "decoding", "async", "fetchpriority", "high", 1, "hero-art__img"], [1, "admin-left__copy"], [1, "admin-right"], [1, "login-card"], [1, "login-card__lock"], ["aria-hidden", "true", 1, "pi", "pi-lock"], [1, "login-card__title"], [1, "login-card__sub"], [1, "login-form", 3, "ngSubmit"], [1, "fld-block"], ["for", "adminUser", 1, "fld-label"], ["pInputText", "", "id", "adminUser", "name", "adminUser", "type", "text", "autocomplete", "username", 1, "fld-input", 3, "ngModelChange", "ngModel"], ["for", "adminPass", 1, "fld-label"], ["inputId", "adminPass", "name", "adminPass", "styleClass", "fld-pwd", "inputStyleClass", "fld-input fld-input--pwd", "autocomplete", "current-password", 3, "ngModelChange", "ngModel", "feedback", "toggleMask"], [1, "login-row", "login-row--remember"], [1, "remember"], ["inputId", "remember", "name", "remember", 3, "ngModelChange", "ngModel", "binary"], ["for", "remember"], ["pButton", "", "type", "submit", "icon", "pi pi-arrow-right", "iconPos", "right", "label", "Giri\u015F Yap", 1, "btn-primary"], ["pButton", "", "type", "button", "label", "Kay\u0131t ol", "icon", "pi pi-user-plus", 1, "btn-register", 3, "click", "outlined"], [1, "signup-line"], ["type", "button", 1, "linkish", "linkish--bold", 3, "click"], ["aria-label", "Son stok hareketleri", 1, "recent-ops"], [1, "recent-ops__head"], [1, "recent-ops__title"], ["aria-hidden", "true", 1, "pi", "pi-history"], [1, "recent-ops__hint"], [1, "recent-ops__state"], [1, "recent-ops__empty", "recent-ops__empty--err"], [1, "recent-ops__empty"], [1, "recent-ops__list"], ["pButton", "", "type", "button", "label", "\u0130ptal", 1, "p-button-text", 3, "click"], ["pButton", "", "type", "button", "label", "Kay\u0131t ol", "icon", "pi pi-user-plus", 3, "click"], ["strokeWidth", "3"], [1, "recent-ops__item"], [1, "recent-ops__main"], [1, "recent-ops__name"], [3, "value", "severity", "rounded"], [1, "recent-ops__meta"], [1, "recent-ops__qty"], [1, "recent-ops__date"]], template: function AdminLoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "p-toast", 0);
      \u0275\u0275elementStart(1, "p-dialog", 1);
      \u0275\u0275twoWayListener("visibleChange", function AdminLoginComponent_Template_p_dialog_visibleChange_1_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.showRegisterDialog, $event) || (ctx.showRegisterDialog = $event);
        return $event;
      });
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "p-floatlabel", 4)(5, "input", 5);
      \u0275\u0275twoWayListener("ngModelChange", function AdminLoginComponent_Template_input_ngModelChange_5_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.regUserName, $event) || (ctx.regUserName = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "label", 6);
      \u0275\u0275text(7, "Kullan\u0131c\u0131 ad\u0131");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(8, "div", 3)(9, "p-floatlabel", 4)(10, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function AdminLoginComponent_Template_input_ngModelChange_10_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.regEmail, $event) || (ctx.regEmail = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "label", 8);
      \u0275\u0275text(12, "E-posta");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 3)(14, "p-floatlabel", 4)(15, "p-password", 9);
      \u0275\u0275twoWayListener("ngModelChange", function AdminLoginComponent_Template_p_password_ngModelChange_15_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.regPassword, $event) || (ctx.regPassword = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "label", 10);
      \u0275\u0275text(17, "\u015Eifre");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(18, "div", 3)(19, "p-floatlabel", 4)(20, "p-password", 11);
      \u0275\u0275twoWayListener("ngModelChange", function AdminLoginComponent_Template_p_password_ngModelChange_20_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.regConfirmPassword, $event) || (ctx.regConfirmPassword = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "label", 12);
      \u0275\u0275text(22, "\u015Eifre tekrar");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(23, AdminLoginComponent_ng_template_23_Template, 2, 0, "ng-template", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "div", 14)(25, "section", 15);
      \u0275\u0275element(26, "div", 16);
      \u0275\u0275elementStart(27, "div", 17)(28, "header", 18)(29, "div", 19);
      \u0275\u0275element(30, "i", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "h1", 21);
      \u0275\u0275text(32, "Stok Y\xF6netim Sistemi");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "p", 22);
      \u0275\u0275text(34, "Stoklar\u0131n\u0131z\u0131 kolayca y\xF6netin, kontrol sizde olsun.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "div", 23)(36, "ul", 24)(37, "li", 25)(38, "span", 26);
      \u0275\u0275element(39, "i", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "div")(41, "strong");
      \u0275\u0275text(42, "\xDCr\xFCn Y\xF6netimi");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "p");
      \u0275\u0275text(44, "\xDCr\xFCnlerinizi ekleyin, g\xFCncelleyin ve kategorilere ay\u0131r\u0131n.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(45, "li", 25)(46, "span", 28);
      \u0275\u0275element(47, "i", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "div")(49, "strong");
      \u0275\u0275text(50, "Stok Takibi");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "p");
      \u0275\u0275text(52, "Giri\u015F \u2014 \xE7\u0131k\u0131\u015F hareketleri ile stok durumunu anl\u0131k takip edin.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(53, "li", 25)(54, "span", 30);
      \u0275\u0275element(55, "i", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "div")(57, "strong");
      \u0275\u0275text(58, "Kritik Uyar\u0131lar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "p");
      \u0275\u0275text(60, "Kritik stok seviyelerindeki \xFCr\xFCnler i\xE7in an\u0131nda uyar\u0131 al\u0131n.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(61, "li", 25)(62, "span", 32);
      \u0275\u0275element(63, "i", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "div")(65, "strong");
      \u0275\u0275text(66, "Raporlar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "p");
      \u0275\u0275text(68, "Stok \xF6zetleri ve hareket raporlar\u0131yla veriye dayal\u0131 karar verin.");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(69, "div", 34)(70, "div", 35);
      \u0275\u0275element(71, "img", 36);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(72, "p", 37);
      \u0275\u0275text(73);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(74, "section", 38)(75, "div", 39)(76, "div", 40);
      \u0275\u0275element(77, "i", 41);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(78, "h2", 42);
      \u0275\u0275text(79, "Ho\u015F Geldiniz");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(80, "p", 43);
      \u0275\u0275text(81, "Devam etmek i\xE7in l\xFCtfen giri\u015F yap\u0131n.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "form", 44);
      \u0275\u0275listener("ngSubmit", function AdminLoginComponent_Template_form_ngSubmit_82_listener() {
        return ctx.login();
      });
      \u0275\u0275elementStart(83, "div", 45)(84, "label", 46);
      \u0275\u0275text(85, "Kullan\u0131c\u0131 ad\u0131");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "input", 47);
      \u0275\u0275twoWayListener("ngModelChange", function AdminLoginComponent_Template_input_ngModelChange_86_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.username, $event) || (ctx.username = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(87, "div", 45)(88, "label", 48);
      \u0275\u0275text(89, "\u015Eifre");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "p-password", 49);
      \u0275\u0275twoWayListener("ngModelChange", function AdminLoginComponent_Template_p_password_ngModelChange_90_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(91, "div", 50)(92, "div", 51)(93, "p-checkbox", 52);
      \u0275\u0275twoWayListener("ngModelChange", function AdminLoginComponent_Template_p_checkbox_ngModelChange_93_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.rememberMe, $event) || (ctx.rememberMe = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(94, "label", 53);
      \u0275\u0275text(95, "Beni hat\u0131rla");
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(96, "button", 54);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(97, "button", 55);
      \u0275\u0275listener("click", function AdminLoginComponent_Template_button_click_97_listener() {
        return ctx.openRegister();
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(98, "p", 56);
      \u0275\u0275text(99, " Hesab\u0131n\u0131z yok mu? ");
      \u0275\u0275elementStart(100, "button", 57);
      \u0275\u0275listener("click", function AdminLoginComponent_Template_button_click_100_listener() {
        return ctx.openRegister();
      });
      \u0275\u0275text(101, "Kay\u0131t olun");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(102, "aside", 58)(103, "div", 59)(104, "h3", 60);
      \u0275\u0275element(105, "i", 61);
      \u0275\u0275text(106, " Son yap\u0131lan i\u015Flemler ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(107, "p", 62);
      \u0275\u0275text(108, "Sistemdeki son stok giri\u015F ve \xE7\u0131k\u0131\u015F kay\u0131tlar\u0131");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(109, AdminLoginComponent_Conditional_109_Template, 2, 3, "div", 63)(110, AdminLoginComponent_Conditional_110_Template, 2, 0, "p", 64)(111, AdminLoginComponent_Conditional_111_Template, 2, 0, "p", 65)(112, AdminLoginComponent_Conditional_112_Template, 3, 0, "ul", 66);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275styleMap(\u0275\u0275pureFunction0(23, _c02));
      \u0275\u0275twoWayProperty("visible", ctx.showRegisterDialog);
      \u0275\u0275property("modal", true)("draggable", false)("dismissableMask", true);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.regUserName);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.regEmail);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.regPassword);
      \u0275\u0275property("feedback", true)("toggleMask", true);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.regConfirmPassword);
      \u0275\u0275property("feedback", false)("toggleMask", true);
      \u0275\u0275advance(53);
      \u0275\u0275textInterpolate1("\xA9 ", ctx.year, " Stok Y\xF6netim Sistemi. T\xFCm haklar\u0131 sakl\u0131d\u0131r.");
      \u0275\u0275advance(13);
      \u0275\u0275twoWayProperty("ngModel", ctx.username);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275property("feedback", false)("toggleMask", true);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.rememberMe);
      \u0275\u0275property("binary", true);
      \u0275\u0275advance(4);
      \u0275\u0275property("outlined", true);
      \u0275\u0275advance(12);
      \u0275\u0275conditional(ctx.recentLoading ? 109 : ctx.recentLoadFailed ? 110 : ctx.recentRows.length === 0 ? 111 : 112);
    }
  }, dependencies: [CommonModule, DatePipe, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, ButtonModule, ButtonDirective, PrimeTemplate, CheckboxModule, Checkbox, DialogModule, Dialog, FloatLabelModule, FloatLabel, InputTextModule, InputText, PasswordModule, Password, ProgressSpinnerModule, ProgressSpinner, TagModule, Tag, ToastModule, Toast], styles: [`@charset "UTF-8";



.admin-page[_ngcontent-%COMP%] {
  display: grid;
  min-height: 100vh;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  font-family: var(--p-font-family, system-ui, sans-serif);
}
@media (max-width: 960px) {
  .admin-page[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
  }
  .admin-left[_ngcontent-%COMP%] {
    min-height: auto;
    padding-bottom: 1.5rem;
  }
  .admin-left__row[_ngcontent-%COMP%] {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
  .hero-art[_ngcontent-%COMP%] {
    max-height: none;
  }
  .hero-art__frame[_ngcontent-%COMP%] {
    max-height: 220px;
  }
  .hero-art__img[_ngcontent-%COMP%] {
    max-height: 200px;
    object-fit: contain;
  }
}
.admin-left[_ngcontent-%COMP%] {
  position: relative;
  background:
    linear-gradient(
      165deg,
      #e0f2fe 0%,
      #f0f9ff 45%,
      #f8fafc 100%);
  padding: 2.5rem 2.25rem 2rem;
  overflow: hidden;
}
.admin-left__bg[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse 120% 80% at 50% 100%,
      rgba(56, 189, 248, 0.18),
      transparent 55%);
  pointer-events: none;
}
.admin-left__bg[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  left: -20%;
  right: -20%;
  bottom: -8%;
  height: 42%;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 120'%3E%3Cpath fill='%23bae6fd' fill-opacity='0.35' d='M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z'/%3E%3C/svg%3E") no-repeat bottom center;
  background-size: cover;
  opacity: 0.9;
}
.admin-left__inner[_ngcontent-%COMP%] {
  position: relative;
  z-index: 1;
  max-width: min(42rem, 100%);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 4rem);
}
.admin-left__row[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
  gap: 1rem 1.35rem;
  align-items: start;
  margin-top: 2rem;
  flex: 1;
  min-height: 0;
}
.admin-left__row[_ngcontent-%COMP%]   .feature-list[_ngcontent-%COMP%] {
  margin-top: 0;
}
.brand-block__logo[_ngcontent-%COMP%] {
  width: 3rem;
  height: 3rem;
  border-radius: 12px;
  background:
    linear-gradient(
      135deg,
      #0ea5e9,
      #2563eb);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  margin-bottom: 1rem;
  box-shadow: 0 10px 28px rgba(37, 99, 235, 0.35);
}
.brand-block__title[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #0c4a6e;
}
.brand-block__lead[_ngcontent-%COMP%] {
  margin: 0.5rem 0 0;
  font-size: 0.95rem;
  line-height: 1.55;
  color: #64748b;
}
.feature-list[_ngcontent-%COMP%] {
  list-style: none;
  margin: 2rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.feature-list__item[_ngcontent-%COMP%] {
  display: flex;
  gap: 0.85rem;
  align-items: flex-start;
}
.feature-list__item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {
  display: block;
  font-size: 0.95rem;
  color: #0f172a;
  margin-bottom: 0.2rem;
}
.feature-list__item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.45;
  color: #64748b;
}
.feature-list__icon[_ngcontent-%COMP%] {
  flex-shrink: 0;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  color: #fff;
}
.feature-list__icon--blue[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #38bdf8,
      #2563eb);
}
.feature-list__icon--green[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #4ade80,
      #16a34a);
}
.feature-list__icon--orange[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #fb923c,
      #ea580c);
}
.feature-list__icon--violet[_ngcontent-%COMP%] {
  background:
    linear-gradient(
      135deg,
      #a78bfa,
      #7c3aed);
}
.hero-art[_ngcontent-%COMP%] {
  position: relative;
  width: 100%;
  min-width: 0;
}
.hero-art__frame[_ngcontent-%COMP%] {
  position: relative;
  width: 100%;
  border-radius: 18px;
  overflow: hidden;
  background:
    linear-gradient(
      165deg,
      #e0f2fe 0%,
      #f0f9ff 45%,
      #f8fafc 100%);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.65) inset, 0 16px 40px -12px rgba(15, 23, 42, 0.12);
}
.hero-art__frame[_ngcontent-%COMP%]::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  border-radius: inherit;
  background:
    linear-gradient(
      165deg,
      rgba(224, 242, 254, 0.55) 0%,
      rgba(240, 249, 255, 0.2) 42%,
      rgba(248, 250, 252, 0.45) 100%);
}
.hero-art__img[_ngcontent-%COMP%] {
  position: relative;
  z-index: 0;
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}
.admin-left__copy[_ngcontent-%COMP%] {
  margin: 0;
  margin-top: auto;
  padding-top: 1.25rem;
  font-size: 0.72rem;
  color: #94a3b8;
}
.admin-right[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem 2.5rem;
  background: #fff;
}
.login-card[_ngcontent-%COMP%] {
  width: 100%;
  max-width: 400px;
  padding: 2.25rem 2rem 2rem;
  border-radius: 20px;
  background: #fff;
  box-shadow:
    0 4px 6px -1px rgba(15, 23, 42, 0.06),
    0 24px 48px -12px rgba(15, 23, 42, 0.12),
    0 0 0 1px rgba(226, 232, 240, 0.85);
}
.login-card__lock[_ngcontent-%COMP%] {
  width: 3.25rem;
  height: 3.25rem;
  margin: 0 auto 1.25rem;
  border-radius: 50%;
  background: #e0f2fe;
  color: #0284c7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
}
.login-card__title[_ngcontent-%COMP%] {
  margin: 0;
  text-align: center;
  font-size: 1.45rem;
  font-weight: 800;
  color: #0f172a;
}
.login-card__sub[_ngcontent-%COMP%] {
  margin: 0.45rem 0 1.75rem;
  text-align: center;
  font-size: 0.9rem;
  color: #64748b;
}
.login-form[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0;
}
.fld-block[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1.15rem;
}
.fld-label[_ngcontent-%COMP%] {
  font-size: 0.8rem;
  font-weight: 700;
  color: #475569;
  letter-spacing: 0.02em;
}
.fld-input[_ngcontent-%COMP%] {
  width: 100%;
  box-sizing: border-box;
  border-radius: 12px;
}
[_nghost-%COMP%]     .fld-pwd {
  width: 100%;
}
[_nghost-%COMP%]     .fld-pwd .p-inputtext {
  width: 100%;
  box-sizing: border-box;
  border-radius: 12px;
}
.fld-input--pwd[_ngcontent-%COMP%] {
  padding-right: 2.75rem;
}
.login-row[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin: 0 0 1.25rem;
  flex-wrap: wrap;
}
.login-row--remember[_ngcontent-%COMP%] {
  justify-content: flex-start;
}
.remember[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #475569;
}
.remember[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {
  cursor: pointer;
}
.linkish[_ngcontent-%COMP%] {
  border: none;
  background: none;
  padding: 0;
  font-size: 0.85rem;
  font-weight: 600;
  color: #0284c7;
  cursor: pointer;
  font-family: inherit;
}
.linkish[_ngcontent-%COMP%]:hover {
  text-decoration: underline;
}
.linkish--bold[_ngcontent-%COMP%] {
  font-weight: 700;
}
[_nghost-%COMP%]     .btn-primary {
  width: 100%;
  justify-content: center;
  border-radius: 12px;
  padding-top: 0.85rem;
  padding-bottom: 0.85rem;
  font-weight: 700;
  background:
    linear-gradient(
      135deg,
      #0ea5e9,
      #2563eb);
  border: none;
}
[_nghost-%COMP%]     .btn-primary .p-button-icon {
  font-size: 0.85rem;
}
.signup-line[_ngcontent-%COMP%] {
  margin: 1.75rem 0 0;
  text-align: center;
  font-size: 0.88rem;
  color: #64748b;
}
.recent-ops[_ngcontent-%COMP%] {
  width: 100%;
  max-width: 400px;
  margin-top: 1.5rem;
  padding: 1.15rem 1.1rem 1rem;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.8) inset;
}
.recent-ops__head[_ngcontent-%COMP%] {
  margin-bottom: 0.75rem;
  padding-bottom: 0.65rem;
  border-bottom: 1px solid #e2e8f0;
}
.recent-ops__title[_ngcontent-%COMP%] {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
}
.recent-ops__title[_ngcontent-%COMP%]   .pi[_ngcontent-%COMP%] {
  font-size: 0.9rem;
  color: #0284c7;
}
.recent-ops__hint[_ngcontent-%COMP%] {
  margin: 0.35rem 0 0;
  font-size: 0.72rem;
  line-height: 1.4;
  color: #94a3b8;
}
.recent-ops__state[_ngcontent-%COMP%] {
  display: flex;
  justify-content: center;
  padding: 1.5rem 0 1.25rem;
}
.recent-ops__empty[_ngcontent-%COMP%] {
  margin: 0;
  padding: 0.75rem 0 0.25rem;
  text-align: center;
  font-size: 0.82rem;
  color: #94a3b8;
}
.recent-ops__empty--err[_ngcontent-%COMP%] {
  color: #b45309;
}
.recent-ops__list[_ngcontent-%COMP%] {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: min(16rem, 40vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.recent-ops__item[_ngcontent-%COMP%] {
  padding: 0.5rem 0.35rem 0.55rem 0.25rem;
  border-radius: 10px;
  background: #fff;
  border: 1px solid #f1f5f9;
}
.recent-ops__main[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}
.recent-ops__name[_ngcontent-%COMP%] {
  font-size: 0.8rem;
  font-weight: 700;
  color: #334155;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
[_nghost-%COMP%]     .recent-ops__main .p-tag {
  font-size: 0.65rem;
  font-weight: 700;
  padding: 0.2rem 0.45rem;
}
.recent-ops__meta[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.72rem;
  color: #94a3b8;
}
.recent-ops__qty[_ngcontent-%COMP%] {
  color: #64748b;
  font-weight: 600;
}
.recent-ops__date[_ngcontent-%COMP%] {
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}
.w-full[_ngcontent-%COMP%] {
  width: 100%;
}
[_nghost-%COMP%]     .btn-register {
  width: 100%;
  margin-top: 0.25rem;
  justify-content: center;
  border-radius: 12px;
  font-weight: 700;
  border-color: #bae6fd;
  color: #0369a1;
}
.dlg-stack[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.dlg-field   [_nghost-%COMP%]     .p-floatlabel, 
.dlg-field   [_nghost-%COMP%]     p-floatlabel {
  width: 100%;
}
.dlg-field   [_nghost-%COMP%]     .p-password, 
.dlg-field   [_nghost-%COMP%]     .p-inputtext {
  width: 100%;
}
[_nghost-%COMP%]     .pwd-block {
  width: 100%;
}
/*# sourceMappingURL=admin-login.component.css.map */`] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminLoginComponent, [{
    type: Component,
    args: [{ selector: "app-admin-login", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ButtonModule,
      CheckboxModule,
      DialogModule,
      FloatLabelModule,
      InputTextModule,
      PasswordModule,
      ProgressSpinnerModule,
      TagModule,
      ToastModule
    ], template: `<p-toast position="top-center" />\r
\r
<p-dialog\r
  header="Yeni hesap"\r
  [(visible)]="showRegisterDialog"\r
  [modal]="true"\r
  [style]="{ width: 'min(100%, 28rem)' }"\r
  [draggable]="false"\r
  [dismissableMask]="true"\r
>\r
  <div class="dlg-stack">\r
    <div class="dlg-field">\r
      <p-floatlabel variant="on">\r
        <input pInputText id="regUser" name="regUser" [(ngModel)]="regUserName" class="w-full" autocomplete="username" />\r
        <label for="regUser">Kullan\u0131c\u0131 ad\u0131</label>\r
      </p-floatlabel>\r
    </div>\r
    <div class="dlg-field">\r
      <p-floatlabel variant="on">\r
        <input pInputText id="regMail" name="regMail" type="email" [(ngModel)]="regEmail" class="w-full" autocomplete="email" />\r
        <label for="regMail">E-posta</label>\r
      </p-floatlabel>\r
    </div>\r
    <div class="dlg-field">\r
      <p-floatlabel variant="on">\r
        <p-password\r
          inputId="regPass"\r
          name="regPass"\r
          [(ngModel)]="regPassword"\r
          [feedback]="true"\r
          [toggleMask]="true"\r
          styleClass="w-full pwd-block"\r
          inputStyleClass="w-full"\r
          autocomplete="new-password"\r
        />\r
        <label for="regPass">\u015Eifre</label>\r
      </p-floatlabel>\r
    </div>\r
    <div class="dlg-field">\r
      <p-floatlabel variant="on">\r
        <p-password\r
          inputId="regPass2"\r
          name="regPass2"\r
          [(ngModel)]="regConfirmPassword"\r
          [feedback]="false"\r
          [toggleMask]="true"\r
          styleClass="w-full pwd-block"\r
          inputStyleClass="w-full"\r
          autocomplete="new-password"\r
        />\r
        <label for="regPass2">\u015Eifre tekrar</label>\r
      </p-floatlabel>\r
    </div>\r
  </div>\r
  <ng-template pTemplate="footer">\r
    <button pButton type="button" label="\u0130ptal" class="p-button-text" (click)="showRegisterDialog = false"></button>\r
    <button pButton type="button" label="Kay\u0131t ol" icon="pi pi-user-plus" (click)="submitRegister()"></button>\r
  </ng-template>\r
</p-dialog>\r
\r
<div class="admin-page">\r
  <section class="admin-left" aria-label="Tan\u0131t\u0131m">\r
    <div class="admin-left__bg" aria-hidden="true"></div>\r
    <div class="admin-left__inner">\r
      <header class="brand-block">\r
        <div class="brand-block__logo">\r
          <i class="pi pi-box" aria-hidden="true"></i>\r
        </div>\r
        <h1 class="brand-block__title">Stok Y\xF6netim Sistemi</h1>\r
        <p class="brand-block__lead">Stoklar\u0131n\u0131z\u0131 kolayca y\xF6netin, kontrol sizde olsun.</p>\r
      </header>\r
\r
      <div class="admin-left__row">\r
        <ul class="feature-list">\r
          <li class="feature-list__item">\r
            <span class="feature-list__icon feature-list__icon--blue"><i class="pi pi-box"></i></span>\r
            <div>\r
              <strong>\xDCr\xFCn Y\xF6netimi</strong>\r
              <p>\xDCr\xFCnlerinizi ekleyin, g\xFCncelleyin ve kategorilere ay\u0131r\u0131n.</p>\r
            </div>\r
          </li>\r
          <li class="feature-list__item">\r
            <span class="feature-list__icon feature-list__icon--green"><i class="pi pi-sync"></i></span>\r
            <div>\r
              <strong>Stok Takibi</strong>\r
              <p>Giri\u015F \u2014 \xE7\u0131k\u0131\u015F hareketleri ile stok durumunu anl\u0131k takip edin.</p>\r
            </div>\r
          </li>\r
          <li class="feature-list__item">\r
            <span class="feature-list__icon feature-list__icon--orange"><i class="pi pi-bell"></i></span>\r
            <div>\r
              <strong>Kritik Uyar\u0131lar</strong>\r
              <p>Kritik stok seviyelerindeki \xFCr\xFCnler i\xE7in an\u0131nda uyar\u0131 al\u0131n.</p>\r
            </div>\r
          </li>\r
          <li class="feature-list__item">\r
            <span class="feature-list__icon feature-list__icon--violet"><i class="pi pi-chart-bar"></i></span>\r
            <div>\r
              <strong>Raporlar</strong>\r
              <p>Stok \xF6zetleri ve hareket raporlar\u0131yla veriye dayal\u0131 karar verin.</p>\r
            </div>\r
          </li>\r
        </ul>\r
\r
        <div class="hero-art" aria-hidden="true">\r
          <div class="hero-art__frame">\r
            <img\r
              class="hero-art__img"\r
              src="/admin-hero-warehouse.png"\r
              alt=""\r
              width="1024"\r
              height="640"\r
              decoding="async"\r
              fetchpriority="high"\r
            />\r
          </div>\r
        </div>\r
      </div>\r
\r
      <p class="admin-left__copy">\xA9 {{ year }} Stok Y\xF6netim Sistemi. T\xFCm haklar\u0131 sakl\u0131d\u0131r.</p>\r
    </div>\r
  </section>\r
\r
  <section class="admin-right">\r
    <div class="login-card">\r
      <div class="login-card__lock">\r
        <i class="pi pi-lock" aria-hidden="true"></i>\r
      </div>\r
      <h2 class="login-card__title">Ho\u015F Geldiniz</h2>\r
      <p class="login-card__sub">Devam etmek i\xE7in l\xFCtfen giri\u015F yap\u0131n.</p>\r
\r
      <form class="login-form" (ngSubmit)="login()">\r
        <div class="fld-block">\r
          <label class="fld-label" for="adminUser">Kullan\u0131c\u0131 ad\u0131</label>\r
          <input\r
            pInputText\r
            id="adminUser"\r
            name="adminUser"\r
            type="text"\r
            autocomplete="username"\r
            [(ngModel)]="username"\r
            class="fld-input"\r
          />\r
        </div>\r
\r
        <div class="fld-block">\r
          <label class="fld-label" for="adminPass">\u015Eifre</label>\r
          <p-password\r
            inputId="adminPass"\r
            name="adminPass"\r
            [(ngModel)]="password"\r
            [feedback]="false"\r
            [toggleMask]="true"\r
            styleClass="fld-pwd"\r
            inputStyleClass="fld-input fld-input--pwd"\r
            autocomplete="current-password"\r
          />\r
        </div>\r
\r
        <div class="login-row login-row--remember">\r
          <div class="remember">\r
            <p-checkbox inputId="remember" [(ngModel)]="rememberMe" [binary]="true" name="remember" />\r
            <label for="remember">Beni hat\u0131rla</label>\r
          </div>\r
        </div>\r
\r
        <button pButton type="submit" class="btn-primary" icon="pi pi-arrow-right" iconPos="right" label="Giri\u015F Yap"></button>\r
      </form>\r
\r
      <button\r
        pButton\r
        type="button"\r
        label="Kay\u0131t ol"\r
        icon="pi pi-user-plus"\r
        class="btn-register"\r
        [outlined]="true"\r
        (click)="openRegister()"\r
      ></button>\r
    </div>\r
\r
    <p class="signup-line">\r
      Hesab\u0131n\u0131z yok mu?\r
      <button type="button" class="linkish linkish--bold" (click)="openRegister()">Kay\u0131t olun</button>\r
    </p>\r
\r
    <aside class="recent-ops" aria-label="Son stok hareketleri">\r
      <div class="recent-ops__head">\r
        <h3 class="recent-ops__title">\r
          <i class="pi pi-history" aria-hidden="true"></i>\r
          Son yap\u0131lan i\u015Flemler\r
        </h3>\r
        <p class="recent-ops__hint">Sistemdeki son stok giri\u015F ve \xE7\u0131k\u0131\u015F kay\u0131tlar\u0131</p>\r
      </div>\r
      @if (recentLoading) {\r
        <div class="recent-ops__state">\r
          <p-progressSpinner strokeWidth="3" [style]="{ width: '2.25rem', height: '2.25rem' }" />\r
        </div>\r
      } @else if (recentLoadFailed) {\r
        <p class="recent-ops__empty recent-ops__empty--err">Hareket listesi y\xFCklenemedi.</p>\r
      } @else if (recentRows.length === 0) {\r
        <p class="recent-ops__empty">Hen\xFCz kay\u0131tl\u0131 hareket yok.</p>\r
      } @else {\r
        <ul class="recent-ops__list">\r
          @for (r of recentRows; track r.id) {\r
            <li class="recent-ops__item">\r
              <div class="recent-ops__main">\r
                <span class="recent-ops__name">{{ r.productName }}</span>\r
                <p-tag\r
                  [value]="r.movementType === 'IN' ? 'Giri\u015F' : '\xC7\u0131k\u0131\u015F'"\r
                  [severity]="r.movementType === 'IN' ? 'success' : 'warn'"\r
                  [rounded]="true"\r
                />\r
              </div>\r
              <div class="recent-ops__meta">\r
                <span class="recent-ops__qty"\r
                  >{{ r.warehouseName }} \xB7 {{ r.quantity }} adet</span\r
                >\r
                <time class="recent-ops__date" [attr.datetime]="r.date">{{\r
                  r.date | date: 'short'\r
                }}</time>\r
              </div>\r
            </li>\r
          }\r
        </ul>\r
      }\r
    </aside>\r
  </section>\r
</div>\r
`, styles: [`@charset "UTF-8";

/* src/app/features/admin/admin-login.component.scss */
.admin-page {
  display: grid;
  min-height: 100vh;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  font-family: var(--p-font-family, system-ui, sans-serif);
}
@media (max-width: 960px) {
  .admin-page {
    grid-template-columns: 1fr;
  }
  .admin-left {
    min-height: auto;
    padding-bottom: 1.5rem;
  }
  .admin-left__row {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
  .hero-art {
    max-height: none;
  }
  .hero-art__frame {
    max-height: 220px;
  }
  .hero-art__img {
    max-height: 200px;
    object-fit: contain;
  }
}
.admin-left {
  position: relative;
  background:
    linear-gradient(
      165deg,
      #e0f2fe 0%,
      #f0f9ff 45%,
      #f8fafc 100%);
  padding: 2.5rem 2.25rem 2rem;
  overflow: hidden;
}
.admin-left__bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      ellipse 120% 80% at 50% 100%,
      rgba(56, 189, 248, 0.18),
      transparent 55%);
  pointer-events: none;
}
.admin-left__bg::after {
  content: "";
  position: absolute;
  left: -20%;
  right: -20%;
  bottom: -8%;
  height: 42%;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 120'%3E%3Cpath fill='%23bae6fd' fill-opacity='0.35' d='M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z'/%3E%3C/svg%3E") no-repeat bottom center;
  background-size: cover;
  opacity: 0.9;
}
.admin-left__inner {
  position: relative;
  z-index: 1;
  max-width: min(42rem, 100%);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 4rem);
}
.admin-left__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
  gap: 1rem 1.35rem;
  align-items: start;
  margin-top: 2rem;
  flex: 1;
  min-height: 0;
}
.admin-left__row .feature-list {
  margin-top: 0;
}
.brand-block__logo {
  width: 3rem;
  height: 3rem;
  border-radius: 12px;
  background:
    linear-gradient(
      135deg,
      #0ea5e9,
      #2563eb);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  margin-bottom: 1rem;
  box-shadow: 0 10px 28px rgba(37, 99, 235, 0.35);
}
.brand-block__title {
  margin: 0;
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #0c4a6e;
}
.brand-block__lead {
  margin: 0.5rem 0 0;
  font-size: 0.95rem;
  line-height: 1.55;
  color: #64748b;
}
.feature-list {
  list-style: none;
  margin: 2rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.feature-list__item {
  display: flex;
  gap: 0.85rem;
  align-items: flex-start;
}
.feature-list__item strong {
  display: block;
  font-size: 0.95rem;
  color: #0f172a;
  margin-bottom: 0.2rem;
}
.feature-list__item p {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.45;
  color: #64748b;
}
.feature-list__icon {
  flex-shrink: 0;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  color: #fff;
}
.feature-list__icon--blue {
  background:
    linear-gradient(
      135deg,
      #38bdf8,
      #2563eb);
}
.feature-list__icon--green {
  background:
    linear-gradient(
      135deg,
      #4ade80,
      #16a34a);
}
.feature-list__icon--orange {
  background:
    linear-gradient(
      135deg,
      #fb923c,
      #ea580c);
}
.feature-list__icon--violet {
  background:
    linear-gradient(
      135deg,
      #a78bfa,
      #7c3aed);
}
.hero-art {
  position: relative;
  width: 100%;
  min-width: 0;
}
.hero-art__frame {
  position: relative;
  width: 100%;
  border-radius: 18px;
  overflow: hidden;
  background:
    linear-gradient(
      165deg,
      #e0f2fe 0%,
      #f0f9ff 45%,
      #f8fafc 100%);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.65) inset, 0 16px 40px -12px rgba(15, 23, 42, 0.12);
}
.hero-art__frame::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  border-radius: inherit;
  background:
    linear-gradient(
      165deg,
      rgba(224, 242, 254, 0.55) 0%,
      rgba(240, 249, 255, 0.2) 42%,
      rgba(248, 250, 252, 0.45) 100%);
}
.hero-art__img {
  position: relative;
  z-index: 0;
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}
.admin-left__copy {
  margin: 0;
  margin-top: auto;
  padding-top: 1.25rem;
  font-size: 0.72rem;
  color: #94a3b8;
}
.admin-right {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem 2.5rem;
  background: #fff;
}
.login-card {
  width: 100%;
  max-width: 400px;
  padding: 2.25rem 2rem 2rem;
  border-radius: 20px;
  background: #fff;
  box-shadow:
    0 4px 6px -1px rgba(15, 23, 42, 0.06),
    0 24px 48px -12px rgba(15, 23, 42, 0.12),
    0 0 0 1px rgba(226, 232, 240, 0.85);
}
.login-card__lock {
  width: 3.25rem;
  height: 3.25rem;
  margin: 0 auto 1.25rem;
  border-radius: 50%;
  background: #e0f2fe;
  color: #0284c7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
}
.login-card__title {
  margin: 0;
  text-align: center;
  font-size: 1.45rem;
  font-weight: 800;
  color: #0f172a;
}
.login-card__sub {
  margin: 0.45rem 0 1.75rem;
  text-align: center;
  font-size: 0.9rem;
  color: #64748b;
}
.login-form {
  display: flex;
  flex-direction: column;
  gap: 0;
}
.fld-block {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1.15rem;
}
.fld-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: #475569;
  letter-spacing: 0.02em;
}
.fld-input {
  width: 100%;
  box-sizing: border-box;
  border-radius: 12px;
}
:host ::ng-deep .fld-pwd {
  width: 100%;
}
:host ::ng-deep .fld-pwd .p-inputtext {
  width: 100%;
  box-sizing: border-box;
  border-radius: 12px;
}
.fld-input--pwd {
  padding-right: 2.75rem;
}
.login-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin: 0 0 1.25rem;
  flex-wrap: wrap;
}
.login-row--remember {
  justify-content: flex-start;
}
.remember {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #475569;
}
.remember label {
  cursor: pointer;
}
.linkish {
  border: none;
  background: none;
  padding: 0;
  font-size: 0.85rem;
  font-weight: 600;
  color: #0284c7;
  cursor: pointer;
  font-family: inherit;
}
.linkish:hover {
  text-decoration: underline;
}
.linkish--bold {
  font-weight: 700;
}
:host ::ng-deep .btn-primary {
  width: 100%;
  justify-content: center;
  border-radius: 12px;
  padding-top: 0.85rem;
  padding-bottom: 0.85rem;
  font-weight: 700;
  background:
    linear-gradient(
      135deg,
      #0ea5e9,
      #2563eb);
  border: none;
}
:host ::ng-deep .btn-primary .p-button-icon {
  font-size: 0.85rem;
}
.signup-line {
  margin: 1.75rem 0 0;
  text-align: center;
  font-size: 0.88rem;
  color: #64748b;
}
.recent-ops {
  width: 100%;
  max-width: 400px;
  margin-top: 1.5rem;
  padding: 1.15rem 1.1rem 1rem;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.8) inset;
}
.recent-ops__head {
  margin-bottom: 0.75rem;
  padding-bottom: 0.65rem;
  border-bottom: 1px solid #e2e8f0;
}
.recent-ops__title {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
}
.recent-ops__title .pi {
  font-size: 0.9rem;
  color: #0284c7;
}
.recent-ops__hint {
  margin: 0.35rem 0 0;
  font-size: 0.72rem;
  line-height: 1.4;
  color: #94a3b8;
}
.recent-ops__state {
  display: flex;
  justify-content: center;
  padding: 1.5rem 0 1.25rem;
}
.recent-ops__empty {
  margin: 0;
  padding: 0.75rem 0 0.25rem;
  text-align: center;
  font-size: 0.82rem;
  color: #94a3b8;
}
.recent-ops__empty--err {
  color: #b45309;
}
.recent-ops__list {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: min(16rem, 40vh);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.recent-ops__item {
  padding: 0.5rem 0.35rem 0.55rem 0.25rem;
  border-radius: 10px;
  background: #fff;
  border: 1px solid #f1f5f9;
}
.recent-ops__main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}
.recent-ops__name {
  font-size: 0.8rem;
  font-weight: 700;
  color: #334155;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
:host ::ng-deep .recent-ops__main .p-tag {
  font-size: 0.65rem;
  font-weight: 700;
  padding: 0.2rem 0.45rem;
}
.recent-ops__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.72rem;
  color: #94a3b8;
}
.recent-ops__qty {
  color: #64748b;
  font-weight: 600;
}
.recent-ops__date {
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}
.w-full {
  width: 100%;
}
:host ::ng-deep .btn-register {
  width: 100%;
  margin-top: 0.25rem;
  justify-content: center;
  border-radius: 12px;
  font-weight: 700;
  border-color: #bae6fd;
  color: #0369a1;
}
.dlg-stack {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.dlg-field :host ::ng-deep .p-floatlabel,
.dlg-field :host ::ng-deep p-floatlabel {
  width: 100%;
}
.dlg-field :host ::ng-deep .p-password,
.dlg-field :host ::ng-deep .p-inputtext {
  width: 100%;
}
:host ::ng-deep .pwd-block {
  width: 100%;
}
/*# sourceMappingURL=admin-login.component.css.map */
`] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminLoginComponent, { className: "AdminLoginComponent", filePath: "src/app/features/admin/admin-login.component.ts", lineNumber: 45 });
})();
export {
  AdminLoginComponent
};
//# sourceMappingURL=chunk-UUCYOX2G.js.map
