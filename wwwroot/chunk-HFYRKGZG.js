import {
  environment
} from "./chunk-6EJSRA7J.js";
import {
  HttpClient
} from "./chunk-EZCLKDRK.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-EPBTHYZ2.js";

// src/app/core/services/category-api.service.ts
var CategoryApiService = class _CategoryApiService {
  http = inject(HttpClient);
  base = `${environment.apiUrl}/api/categories`;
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
  static \u0275fac = function CategoryApiService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CategoryApiService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CategoryApiService, factory: _CategoryApiService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  CategoryApiService
};
//# sourceMappingURL=chunk-HFYRKGZG.js.map
