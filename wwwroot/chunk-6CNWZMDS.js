import {
  AuthApiService,
  Password,
  PasswordModule
} from "./chunk-Z34G3GTD.js";
import {
  UserProfileService,
  readStockLoginUserName
} from "./chunk-EFG25XKZ.js";
import {
  RouterLink
} from "./chunk-YEXW45IW.js";
import {
  Card,
  CardModule
} from "./chunk-NAFIDUL5.js";
import {
  getHttpErrorDetail
} from "./chunk-MIGI6REZ.js";
import {
  ButtonDirective,
  ButtonModule,
  DefaultValueAccessor,
  FormsModule,
  InputText,
  InputTextModule,
  NgControlStatus,
  NgModel
} from "./chunk-QEUFFVBG.js";
import {
  CommonModule,
  MessageService
} from "./chunk-NYKYX5YP.js";
import "./chunk-76NC3G22.js";
import {
  Component,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EPBTHYZ2.js";

// src/app/features/profile/profile-page.component.ts
function ProfilePageComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 11);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r1.avatarPreview, \u0275\u0275sanitizeUrl);
  }
}
function ProfilePageComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 12);
  }
}
function ProfilePageComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 25);
    \u0275\u0275listener("click", function ProfilePageComponent_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearAvatar());
    });
    \u0275\u0275elementEnd();
  }
}
var ProfilePageComponent = class _ProfilePageComponent {
  profileSvc = inject(UserProfileService);
  messages = inject(MessageService);
  authApi = inject(AuthApiService);
  displayName = "";
  email = "";
  /** Yeni şifre (boş bırakılırsa değişmez). */
  password = "";
  /** Giriş şifresi — yalnızca yeni şifre yazıldığında doğrulama için. */
  currentPassword = "";
  avatarPreview = null;
  ngOnInit() {
    const p = this.profileSvc.profile();
    this.displayName = p.displayName;
    this.email = p.email;
    this.password = "";
    this.currentPassword = "";
    this.avatarPreview = p.avatarDataUrl;
  }
  onAvatarFile(ev) {
    const input = ev.target;
    const file = input.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      input.value = "";
      return;
    }
    void this.readResizedDataUrl(file).then((url) => {
      this.avatarPreview = url;
      input.value = "";
    });
  }
  clearAvatar() {
    this.avatarPreview = null;
  }
  save() {
    const prev = this.profileSvc.profile();
    const newPwd = this.password.trim();
    const loginUser = readStockLoginUserName();
    const persistLocal = (pwdStored) => {
      this.profileSvc.saveProfile({
        displayName: this.displayName.trim() || "Kullan\u0131c\u0131",
        email: this.email.trim(),
        password: pwdStored,
        avatarDataUrl: this.avatarPreview
      });
    };
    if (newPwd.length > 0) {
      const cur = this.currentPassword.trim();
      if (cur.length === 0) {
        this.messages.add({
          severity: "warn",
          summary: "\u015Eifre",
          detail: "Yeni \u015Fifre i\xE7in mevcut giri\u015F \u015Fifrenizi girin."
        });
        return;
      }
      if (!loginUser) {
        this.messages.add({
          severity: "error",
          summary: "\u015Eifre",
          detail: "Oturum bilgisi eksik. \xC7\u0131k\u0131\u015F yap\u0131p tekrar giri\u015F yap\u0131n."
        });
        return;
      }
      this.authApi.changePassword({
        userName: loginUser,
        currentPassword: cur,
        newPassword: newPwd
      }).subscribe({
        next: () => {
          persistLocal(newPwd);
          this.password = "";
          this.currentPassword = "";
          this.messages.add({
            severity: "success",
            summary: "Profil",
            detail: "Giri\u015F \u015Fifreniz g\xFCncellendi; profil kaydedildi."
          });
        },
        error: (err) => this.messages.add({
          severity: "error",
          summary: "\u015Eifre",
          detail: getHttpErrorDetail(err)
        })
      });
      return;
    }
    persistLocal(prev.password);
    this.messages.add({
      severity: "success",
      summary: "Profil",
      detail: "Bilgileriniz kaydedildi."
    });
  }
  readResizedDataUrl(file, maxEdge = 384, quality = 0.85) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        try {
          let { width, height } = img;
          const scale = Math.min(1, maxEdge / Math.max(width, height));
          width = Math.round(width * scale);
          height = Math.round(height * scale);
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            URL.revokeObjectURL(url);
            reject(new Error("canvas"));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/jpeg", quality);
          URL.revokeObjectURL(url);
          resolve(dataUrl);
        } catch (e) {
          URL.revokeObjectURL(url);
          reject(e);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("load"));
      };
      img.src = url;
    });
  }
  static \u0275fac = function ProfilePageComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProfilePageComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfilePageComponent, selectors: [["app-profile-page"]], decls: 38, vars: 12, consts: [["fileInp", ""], [1, "profile-page"], [1, "profile-page__head"], ["routerLink", "/dashboard", 1, "profile-back"], [1, "pi", "pi-arrow-left"], [1, "profile-page__title"], [1, "profile-page__lead"], ["styleClass", "profile-card"], [1, "profile-grid"], [1, "profile-avatar-block"], [1, "profile-avatar"], ["alt", "", 3, "src"], [1, "pi", "pi-user"], ["type", "file", "accept", "image/*", 1, "profile-file", 3, "change"], ["pButton", "", "type", "button", "label", "Resim se\xE7", "icon", "pi pi-image", 1, "p-button-outlined", 3, "click"], ["pButton", "", "type", "button", "label", "Kald\u0131r", "icon", "pi pi-times", "severity", "danger", 1, "p-button-text"], [1, "profile-fields"], [1, "fld"], [1, "fld__label"], ["pInputText", "", "autocomplete", "name", 1, "w-full", 3, "ngModelChange", "ngModel"], ["pInputText", "", "type", "email", "autocomplete", "email", 1, "w-full", 3, "ngModelChange", "ngModel"], ["name", "curPwd", "styleClass", "w-full profile-pwd", "inputStyleClass", "w-full", "autocomplete", "current-password", "placeholder", "Yaln\u0131zca \u015Fifre de\u011Fi\u015Ftirirken", 3, "ngModelChange", "ngModel", "feedback", "toggleMask"], ["name", "newPwd", "styleClass", "w-full profile-pwd", "inputStyleClass", "w-full", "autocomplete", "new-password", "placeholder", "Bo\u015F b\u0131rak\u0131rsan\u0131z \u015Fifre de\u011Fi\u015Fmez", 3, "ngModelChange", "ngModel", "feedback", "toggleMask"], [1, "profile-actions"], ["pButton", "", "type", "button", "label", "Kaydet", "icon", "pi pi-check", 3, "click"], ["pButton", "", "type", "button", "label", "Kald\u0131r", "icon", "pi pi-times", "severity", "danger", 1, "p-button-text", 3, "click"]], template: function ProfilePageComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "a", 3);
      \u0275\u0275element(3, "i", 4);
      \u0275\u0275text(4, " Panele d\xF6n");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 5);
      \u0275\u0275text(6, "Profil ve hesap");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 6);
      \u0275\u0275text(8, " Ad, e-posta ve profil foto\u011Fraf\u0131n\u0131 g\xFCncelleyin. Giri\u015F \u015Fifresini de\u011Fi\u015Ftirmek i\xE7in \xF6nce mevcut \u015Fifrenizi, sonra yeni \u015Fifreyi yaz\u0131n. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "p-card", 7)(10, "div", 8)(11, "div", 9)(12, "div", 10);
      \u0275\u0275template(13, ProfilePageComponent_Conditional_13_Template, 1, 1, "img", 11)(14, ProfilePageComponent_Conditional_14_Template, 1, 0, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "input", 13, 0);
      \u0275\u0275listener("change", function ProfilePageComponent_Template_input_change_15_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onAvatarFile($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "button", 14);
      \u0275\u0275listener("click", function ProfilePageComponent_Template_button_click_17_listener() {
        \u0275\u0275restoreView(_r1);
        const fileInp_r3 = \u0275\u0275reference(16);
        return \u0275\u0275resetView(fileInp_r3.click());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(18, ProfilePageComponent_Conditional_18_Template, 1, 0, "button", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "div", 16)(20, "label", 17)(21, "span", 18);
      \u0275\u0275text(22, "\u0130sim");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "input", 19);
      \u0275\u0275twoWayListener("ngModelChange", function ProfilePageComponent_Template_input_ngModelChange_23_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.displayName, $event) || (ctx.displayName = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "label", 17)(25, "span", 18);
      \u0275\u0275text(26, "E-posta");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "input", 20);
      \u0275\u0275twoWayListener("ngModelChange", function ProfilePageComponent_Template_input_ngModelChange_27_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "label", 17)(29, "span", 18);
      \u0275\u0275text(30, "Mevcut giri\u015F \u015Fifresi");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "p-password", 21);
      \u0275\u0275twoWayListener("ngModelChange", function ProfilePageComponent_Template_p_password_ngModelChange_31_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.currentPassword, $event) || (ctx.currentPassword = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "label", 17)(33, "span", 18);
      \u0275\u0275text(34, "Yeni \u015Fifre");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "p-password", 22);
      \u0275\u0275twoWayListener("ngModelChange", function ProfilePageComponent_Template_p_password_ngModelChange_35_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "div", 23)(37, "button", 24);
      \u0275\u0275listener("click", function ProfilePageComponent_Template_button_click_37_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.save());
      });
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275classProp("profile-avatar--empty", !ctx.avatarPreview);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.avatarPreview ? 13 : 14);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.avatarPreview ? 18 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.displayName);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.email);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.currentPassword);
      \u0275\u0275property("feedback", false)("toggleMask", true);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275property("feedback", false)("toggleMask", true);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    RouterLink,
    ButtonModule,
    ButtonDirective,
    CardModule,
    Card,
    InputTextModule,
    InputText,
    PasswordModule,
    Password
  ], styles: ["\n\n.profile-page[_ngcontent-%COMP%] {\n  max-width: 52rem;\n  margin: 0 auto;\n  padding: 0.25rem 0 2rem;\n}\n.profile-page__head[_ngcontent-%COMP%] {\n  margin-bottom: 1.25rem;\n}\n.profile-back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #64748b;\n  text-decoration: none;\n  margin-bottom: 0.75rem;\n}\n.profile-back[_ngcontent-%COMP%]:hover {\n  color: #0ea5e9;\n}\n.profile-page__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.5rem;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  color: #0f172a;\n}\n.profile-page__lead[_ngcontent-%COMP%] {\n  margin: 0.45rem 0 0;\n  color: #64748b;\n  font-size: 0.92rem;\n  line-height: 1.5;\n}\n[_nghost-%COMP%]     .profile-card .p-card-body {\n  padding: 1.5rem 1.35rem;\n}\n.profile-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 12rem) minmax(0, 1fr);\n  gap: 1.75rem 2rem;\n  align-items: start;\n}\n@media (max-width: 640px) {\n  .profile-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.profile-avatar-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.65rem;\n}\n.profile-avatar[_ngcontent-%COMP%] {\n  width: 7.5rem;\n  height: 7.5rem;\n  border-radius: 50%;\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      #8b5cf6);\n  color: #fff;\n  font-size: 2.25rem;\n  box-shadow: 0 10px 28px rgba(14, 165, 233, 0.35);\n}\n.profile-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.profile-avatar--empty[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  opacity: 0.95;\n}\n.profile-file[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 0;\n  height: 0;\n  opacity: 0;\n  pointer-events: none;\n}\n.profile-fields[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  min-width: 0;\n}\n.fld[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.fld__label[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: #475569;\n}\n[_nghost-%COMP%]     .profile-pwd {\n  width: 100%;\n}\n[_nghost-%COMP%]     .profile-pwd .p-inputtext {\n  width: 100%;\n}\n.profile-actions[_ngcontent-%COMP%] {\n  margin-top: 0.35rem;\n}\n/*# sourceMappingURL=profile-page.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProfilePageComponent, [{
    type: Component,
    args: [{ selector: "app-profile-page", standalone: true, imports: [
      CommonModule,
      FormsModule,
      RouterLink,
      ButtonModule,
      CardModule,
      InputTextModule,
      PasswordModule
    ], template: '<div class="profile-page">\r\n  <div class="profile-page__head">\r\n    <a routerLink="/dashboard" class="profile-back"><i class="pi pi-arrow-left"></i> Panele d\xF6n</a>\r\n    <h1 class="profile-page__title">Profil ve hesap</h1>\r\n    <p class="profile-page__lead">\r\n      Ad, e-posta ve profil foto\u011Fraf\u0131n\u0131 g\xFCncelleyin. Giri\u015F \u015Fifresini de\u011Fi\u015Ftirmek i\xE7in \xF6nce mevcut \u015Fifrenizi, sonra yeni \u015Fifreyi yaz\u0131n.\r\n    </p>\r\n  </div>\r\n\r\n  <p-card styleClass="profile-card">\r\n    <div class="profile-grid">\r\n      <div class="profile-avatar-block">\r\n        <div class="profile-avatar" [class.profile-avatar--empty]="!avatarPreview">\r\n          @if (avatarPreview) {\r\n            <img [src]="avatarPreview" alt="" />\r\n          } @else {\r\n            <i class="pi pi-user"></i>\r\n          }\r\n        </div>\r\n        <input #fileInp type="file" accept="image/*" class="profile-file" (change)="onAvatarFile($event)" />\r\n        <button pButton type="button" label="Resim se\xE7" icon="pi pi-image" class="p-button-outlined" (click)="fileInp.click()"></button>\r\n        @if (avatarPreview) {\r\n          <button pButton type="button" label="Kald\u0131r" icon="pi pi-times" class="p-button-text" severity="danger" (click)="clearAvatar()"></button>\r\n        }\r\n      </div>\r\n\r\n      <div class="profile-fields">\r\n        <label class="fld">\r\n          <span class="fld__label">\u0130sim</span>\r\n          <input pInputText class="w-full" [(ngModel)]="displayName" autocomplete="name" />\r\n        </label>\r\n        <label class="fld">\r\n          <span class="fld__label">E-posta</span>\r\n          <input pInputText type="email" class="w-full" [(ngModel)]="email" autocomplete="email" />\r\n        </label>\r\n        <label class="fld">\r\n          <span class="fld__label">Mevcut giri\u015F \u015Fifresi</span>\r\n          <p-password\r\n            [(ngModel)]="currentPassword"\r\n            name="curPwd"\r\n            [feedback]="false"\r\n            [toggleMask]="true"\r\n            styleClass="w-full profile-pwd"\r\n            inputStyleClass="w-full"\r\n            autocomplete="current-password"\r\n            placeholder="Yaln\u0131zca \u015Fifre de\u011Fi\u015Ftirirken"\r\n          />\r\n        </label>\r\n        <label class="fld">\r\n          <span class="fld__label">Yeni \u015Fifre</span>\r\n          <p-password\r\n            [(ngModel)]="password"\r\n            name="newPwd"\r\n            [feedback]="false"\r\n            [toggleMask]="true"\r\n            styleClass="w-full profile-pwd"\r\n            inputStyleClass="w-full"\r\n            autocomplete="new-password"\r\n            placeholder="Bo\u015F b\u0131rak\u0131rsan\u0131z \u015Fifre de\u011Fi\u015Fmez"\r\n          />\r\n        </label>\r\n        <div class="profile-actions">\r\n          <button pButton type="button" label="Kaydet" icon="pi pi-check" (click)="save()"></button>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </p-card>\r\n</div>\r\n', styles: ["/* src/app/features/profile/profile-page.component.scss */\n.profile-page {\n  max-width: 52rem;\n  margin: 0 auto;\n  padding: 0.25rem 0 2rem;\n}\n.profile-page__head {\n  margin-bottom: 1.25rem;\n}\n.profile-back {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.4rem;\n  font-size: 0.85rem;\n  font-weight: 600;\n  color: #64748b;\n  text-decoration: none;\n  margin-bottom: 0.75rem;\n}\n.profile-back:hover {\n  color: #0ea5e9;\n}\n.profile-page__title {\n  margin: 0;\n  font-size: 1.5rem;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n  color: #0f172a;\n}\n.profile-page__lead {\n  margin: 0.45rem 0 0;\n  color: #64748b;\n  font-size: 0.92rem;\n  line-height: 1.5;\n}\n:host ::ng-deep .profile-card .p-card-body {\n  padding: 1.5rem 1.35rem;\n}\n.profile-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 12rem) minmax(0, 1fr);\n  gap: 1.75rem 2rem;\n  align-items: start;\n}\n@media (max-width: 640px) {\n  .profile-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.profile-avatar-block {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 0.65rem;\n}\n.profile-avatar {\n  width: 7.5rem;\n  height: 7.5rem;\n  border-radius: 50%;\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background:\n    linear-gradient(\n      135deg,\n      #0ea5e9,\n      #8b5cf6);\n  color: #fff;\n  font-size: 2.25rem;\n  box-shadow: 0 10px 28px rgba(14, 165, 233, 0.35);\n}\n.profile-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.profile-avatar--empty i {\n  opacity: 0.95;\n}\n.profile-file {\n  position: absolute;\n  width: 0;\n  height: 0;\n  opacity: 0;\n  pointer-events: none;\n}\n.profile-fields {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  min-width: 0;\n}\n.fld {\n  display: flex;\n  flex-direction: column;\n  gap: 0.35rem;\n}\n.fld__label {\n  font-size: 0.78rem;\n  font-weight: 700;\n  color: #475569;\n}\n:host ::ng-deep .profile-pwd {\n  width: 100%;\n}\n:host ::ng-deep .profile-pwd .p-inputtext {\n  width: 100%;\n}\n.profile-actions {\n  margin-top: 0.35rem;\n}\n/*# sourceMappingURL=profile-page.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfilePageComponent, { className: "ProfilePageComponent", filePath: "src/app/features/profile/profile-page.component.ts", lineNumber: 31 });
})();
export {
  ProfilePageComponent
};
//# sourceMappingURL=chunk-6CNWZMDS.js.map
