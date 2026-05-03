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

// src/app/core/services/warehouse-api.service.ts
var WarehouseApiService = class _WarehouseApiService {
  http = inject(HttpClient);
  base = `${environment.apiUrl}/api/warehouses`;
  getAll() {
    return this.http.get(this.base);
  }
  create(dto) {
    return this.http.post(this.base, dto);
  }
  update(id, dto) {
    return this.http.put(`${this.base}/${id}`, dto);
  }
  delete(id) {
    return this.http.delete(`${this.base}/${id}`);
  }
  static \u0275fac = function WarehouseApiService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WarehouseApiService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WarehouseApiService, factory: _WarehouseApiService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WarehouseApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  WarehouseApiService
};
//# sourceMappingURL=chunk-UC2UZGV3.js.map
