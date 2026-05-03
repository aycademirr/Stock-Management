import {
  Injectable,
  __spreadValues,
  computed,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-BXTKXI6W.js";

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
  avatarUrl = computed(() => {
    const u = this.profileSignal().avatarDataUrl;
    return u && u.trim().length > 0 ? u : null;
  });
  displayName = computed(() => {
    const n = this.profileSignal().displayName?.trim();
    return n && n.length > 0 ? n : "Kullan\u0131c\u0131";
  });
  /** localStorage ile bellek arasında senkron (çıkış sonrası vb.). */
  reloadFromStorage() {
    this.profileSignal.set(this.loadFromStorage());
  }
  /**
   * Giriş / kayıt sonrası: sunucudan gelen ad ve e-postayı uygula.
   * Profil fotoğrafı ve şifre için önce **diskteki** kaydı okur (bellekte sönük kalmış olsa bile).
   */
  mergeAfterLogin(displayNameFromServer, emailFromServer) {
    const d = displayNameFromServer.trim() || "Kullan\u0131c\u0131";
    const mail = (emailFromServer ?? "").trim();
    const disk = this.loadFromStorage();
    const pickAvatar = (a) => a && typeof a === "string" && a.trim().length > 0 ? a.trim() : null;
    this.profileSignal.update((p) => ({
      displayName: d,
      email: mail.length > 0 ? mail : disk.email || p.email || "",
      password: disk.password?.length ? disk.password : p.password ?? "",
      avatarDataUrl: pickAvatar(disk.avatarDataUrl) ?? pickAvatar(p.avatarDataUrl) ?? null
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
        avatarDataUrl: typeof parsed.avatarDataUrl === "string" && parsed.avatarDataUrl.trim().length > 0 ? parsed.avatarDataUrl.trim() : null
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

// src/app/core/utils/stock-session.ts
var SESSION = "stockAdminSession";
var DISPLAY = "stockAdminDisplayName";
var LOGIN_USER = "stockAdminLoginUser";
function hasActiveStockSession() {
  try {
    return sessionStorage.getItem(SESSION) === "1" || localStorage.getItem(SESSION) === "1";
  } catch {
    return false;
  }
}
function readStockLoginUserName() {
  try {
    const v = sessionStorage.getItem(LOGIN_USER) ?? localStorage.getItem(LOGIN_USER);
    return v && v.trim().length > 0 ? v.trim() : null;
  } catch {
    return null;
  }
}
function persistStockSession(displayName, rememberMe, loginUserName) {
  try {
    sessionStorage.setItem(SESSION, "1");
    sessionStorage.setItem(DISPLAY, displayName);
    sessionStorage.setItem(LOGIN_USER, loginUserName.trim());
    if (rememberMe) {
      localStorage.setItem(SESSION, "1");
      localStorage.setItem(DISPLAY, displayName);
      localStorage.setItem(LOGIN_USER, loginUserName.trim());
    } else {
      localStorage.removeItem(SESSION);
      localStorage.removeItem(DISPLAY);
      localStorage.removeItem(LOGIN_USER);
    }
  } catch {
  }
}
function clearStockSession() {
  try {
    sessionStorage.removeItem(SESSION);
    sessionStorage.removeItem(DISPLAY);
    sessionStorage.removeItem(LOGIN_USER);
    localStorage.removeItem(SESSION);
    localStorage.removeItem(DISPLAY);
    localStorage.removeItem(LOGIN_USER);
  } catch {
  }
}

export {
  UserProfileService,
  hasActiveStockSession,
  readStockLoginUserName,
  persistStockSession,
  clearStockSession
};
//# sourceMappingURL=chunk-MQ32AFSL.js.map
