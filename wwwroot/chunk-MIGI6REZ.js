import {
  HttpErrorResponse
} from "./chunk-NYKYX5YP.js";

// src/app/core/utils/api-error.ts
function getHttpErrorDetail(err) {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return "Sunucuya ula\u015F\u0131lam\u0131yor (ba\u011Flant\u0131 reddedildi veya a\u011F kesildi). StockManagementAPI projesini \xE7al\u0131\u015Ft\u0131r\u0131n: Visual Studio\u2019da F5 veya klas\xF6rde `dotnet run --launch-profile http` (Kestrel: http://localhost:5080). Ard\u0131ndan Angular\u2019\u0131 `ng serve` ile yeniden ba\u015Flat\u0131n.";
    }
    if (err.status === 502 || err.status === 504) {
      return "API yan\u0131t vermiyor (502/504). Backend\u2019in 5080 portunda ayakta oldu\u011Fundan emin olun; `ng serve` kullan\u0131yorsan\u0131z `proxy.conf.json` i\xE7indeki `target` adresini kontrol edin.";
    }
    const body = err.error;
    if (typeof body === "string" && body.trim().length > 0) {
      if (body.trimStart().startsWith("<")) {
        return `HTTP ${err.status} ${err.statusText || ""}`.trim();
      }
      return body.length > 200 ? `${body.slice(0, 200)}\u2026` : body;
    }
    if (body && typeof body === "object") {
      const o = body;
      if (typeof o["message"] === "string" && o["message"].trim()) {
        return o["message"];
      }
      if (typeof o["detail"] === "string" && o["detail"].trim()) {
        return o["detail"];
      }
      if (typeof o["title"] === "string" && o["title"].trim()) {
        return o["title"];
      }
      if (o["errors"] && typeof o["errors"] === "object") {
        const msgs = Object.values(o["errors"]).flat().filter((x) => typeof x === "string" && x.length > 0);
        if (msgs.length) {
          return msgs.join(" ");
        }
      }
    }
    const fallback = err.message || `HTTP ${err.status}`;
    if (err.status === 500 && (err.url?.includes("/api/") ?? false)) {
      return `${fallback} \u2014 Olas\u0131 neden: \`ng serve\` (Vite) proxy\u2019si ger\xE7ek API\u2019ye ula\u015Fam\u0131yor. Kestrel\u2019i ba\u015Flat\u0131n ve \`http://localhost:5080/swagger\` a\xE7\u0131ld\u0131\u011F\u0131n\u0131 do\u011Frulay\u0131n; API ba\u015Fka adresteyse \`stock-management-ui/proxy.conf.json\` i\xE7indeki \`target\` de\u011Ferini g\xFCncelleyin.`;
    }
    return fallback;
  }
  if (err instanceof Error) {
    return err.message;
  }
  return "Bilinmeyen hata.";
}

// src/environments/environment.ts
var environment = {
  production: false,
  /**
   * Boş: tarayıcı `http://localhost:4200/api/...` çağırır; `ng serve` proxy bunu
   * `http://localhost:5080/api/...` adresine iletir (CORS/port karmaşası azalır).
   * Proxy kullanmadan doğrudan API: `apiUrl: 'http://localhost:5080'`
   */
  apiUrl: "",
  /** Google Cloud Console → OAuth 2.0 Web istemci kimliği (appsettings Auth:GoogleClientId ile aynı olmalı). */
  googleClientId: ""
};

export {
  environment,
  getHttpErrorDetail
};
//# sourceMappingURL=chunk-MIGI6REZ.js.map
