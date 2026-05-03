import {
  Injectable,
  __spreadProps,
  __spreadValues,
  computed,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-EPBTHYZ2.js";

// src/app/core/services/user-profile.service.ts
var STORAGE_KEY = "stockUserProfile";
function readSessionDisplay() {
  try {
    return sessionStorage.getItem("stockAdminDisplayName") ?? localStorage.getItem("stockAdminDisplayName");
  } catch {
    return null;
  }
}
function defaultProfile() {
  return {
    displayName: readSessionDisplay() ?? "Kullan\u0131c\u0131",
    email: "",
    password: "",
    avatarDataUrl: null
  };
}
var UserProfileService = class _UserProfileService {
  profileSignal = signal(this.loadFromStorage());
  profile = this.profileSignal.asReadonly();
  avatarUrl = computed(() => this.profileSignal().avatarDataUrl);
  displayName = computed(() => {
    const n = this.profileSignal().displayName?.trim();
    return n && n.length > 0 ? n : "Kullan\u0131c\u0131";
  });
  /**
   * Giriş sonrası: sunucudan gelen ad/e-posta ile birleştir.
   * Profil resmi ve yerel şifre alanları korunur (spread ile taşınır).
   */
  mergeAfterLogin(displayNameFromServer, emailFromServer) {
    const d = displayNameFromServer.trim() || "Kullan\u0131c\u0131";
    const mail = (emailFromServer ?? "").trim();
    this.profileSignal.update((p) => __spreadProps(__spreadValues({}, p), {
      displayName: d,
      email: mail.length > 0 ? mail : p.email ?? ""
    }));
    this.persist();
  }
  patch(part) {
    this.profileSignal.update((p) => __spreadValues(__spreadValues({}, p), part));
    this.persist();
  }
  saveProfile(next) {
    this.profileSignal.set(__spreadValues({}, next));
    this.persist();
  }
  loadFromStorage() {
    const base = defaultProfile();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return base;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") {
        return base;
      }
      return {
        displayName: typeof parsed.displayName === "string" && parsed.displayName.trim() ? parsed.displayName : base.displayName,
        email: typeof parsed.email === "string" ? parsed.email : "",
        password: typeof parsed.password === "string" ? parsed.password : "",
        avatarDataUrl: typeof parsed.avatarDataUrl === "string" ? parsed.avatarDataUrl : null
      };
    } catch {
      return base;
    }
  }
  persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.profileSignal()));
    } catch {
    }
  }
  static \u0275fac = function UserProfileService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserProfileService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserProfileService, factory: _UserProfileService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserProfileService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  UserProfileService
};
//# sourceMappingURL=chunk-TDNUUCO5.js.map
