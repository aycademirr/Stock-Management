import {
  environment
} from "./chunk-6EJSRA7J.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-EZCLKDRK.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-EPBTHYZ2.js";

// src/app/core/services/stock-movement-api.service.ts
var StockMovementApiService = class _StockMovementApiService {
  http = inject(HttpClient);
  base = `${environment.apiUrl}/api/stockmovements`;
  getByProduct(productId) {
    return this.http.get(`${this.base}/by-product/${productId}`);
  }
  getRecent(take = 80) {
    const params = new HttpParams().set("take", String(take));
    return this.http.get(`${this.base}/recent`, {
      params
    });
  }
  create(dto) {
    return this.http.post(this.base, dto);
  }
  static \u0275fac = function StockMovementApiService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StockMovementApiService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StockMovementApiService, factory: _StockMovementApiService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockMovementApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  StockMovementApiService
};
//# sourceMappingURL=chunk-YPGGAZOX.js.map
