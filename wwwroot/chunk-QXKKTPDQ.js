import {
  environment
} from "./chunk-YRZBESY3.js";
import {
  HttpClient
} from "./chunk-BWLI4TLD.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-BXTKXI6W.js";

// src/app/core/services/reports-archive-api.service.ts
var ReportsArchiveApiService = class _ReportsArchiveApiService {
  http = inject(HttpClient);
  base = `${environment.apiUrl}/api/reports-archive`;
  list() {
    return this.http.get(this.base);
  }
  saveCsv(dto) {
    return this.http.post(`${this.base}/csv`, dto);
  }
  downloadUrl(id) {
    return `${this.base}/${id}/download`;
  }
  static \u0275fac = function ReportsArchiveApiService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReportsArchiveApiService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReportsArchiveApiService, factory: _ReportsArchiveApiService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportsArchiveApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  ReportsArchiveApiService
};
//# sourceMappingURL=chunk-QXKKTPDQ.js.map
