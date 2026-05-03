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

// src/app/core/services/product-api.service.ts
var ProductApiService = class _ProductApiService {
  http = inject(HttpClient);
  base = `${environment.apiUrl}/api/products`;
  getAll() {
    return this.http.get(this.base);
  }
  getLowStock(threshold) {
    const params = new HttpParams().set("threshold", String(threshold));
    return this.http.get(`${this.base}/low-stock`, { params });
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
  static \u0275fac = function ProductApiService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductApiService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProductApiService, factory: _ProductApiService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  ProductApiService
};
//# sourceMappingURL=chunk-TYQUFDCY.js.map
