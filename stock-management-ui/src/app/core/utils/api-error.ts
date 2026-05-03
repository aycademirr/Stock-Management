import { HttpErrorResponse } from '@angular/common/http';

/**
 * Angular HttpClient hatalarında sunucu gövdesini veya ağ durumunu okunur metne çevirir.
 */
export function getHttpErrorDetail(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return "Sunucuya ulaşılamıyor (bağlantı reddedildi veya ağ kesildi). StockManagementAPI projesini çalıştırın: Visual Studio’da F5 veya klasörde `dotnet run --launch-profile http` (Kestrel: http://localhost:5080). Ardından Angular’ı `ng serve` ile yeniden başlatın.";
    }
    if (err.status === 502 || err.status === 504) {
      return "API yanıt vermiyor (502/504). Backend’in 5080 portunda ayakta olduğundan emin olun; `ng serve` kullanıyorsanız `proxy.conf.json` içindeki `target` adresini kontrol edin.";
    }

    const body = err.error;
    if (typeof body === 'string' && body.trim().length > 0) {
      if (body.trimStart().startsWith('<')) {
        return `HTTP ${err.status} ${err.statusText || ''}`.trim();
      }
      return body.length > 200 ? `${body.slice(0, 200)}…` : body;
    }

    if (body && typeof body === 'object') {
      const o = body as Record<string, unknown>;
      if (typeof o['message'] === 'string' && (o['message'] as string).trim()) {
        return o['message'] as string;
      }
      if (typeof o['detail'] === 'string' && (o['detail'] as string).trim()) {
        return o['detail'] as string;
      }
      if (typeof o['title'] === 'string' && (o['title'] as string).trim()) {
        return o['title'] as string;
      }
      if (o['errors'] && typeof o['errors'] === 'object') {
        const msgs = Object.values(o['errors'] as Record<string, string[]>)
          .flat()
          .filter((x): x is string => typeof x === 'string' && x.length > 0);
        if (msgs.length) {
          return msgs.join(' ');
        }
      }
    }

    const fallback = err.message || `HTTP ${err.status}`;
    if (err.status === 500 && (err.url?.includes('/api/') ?? false)) {
      return `${fallback} — Olası neden: \`ng serve\` (Vite) proxy’si gerçek API’ye ulaşamıyor. Kestrel’i başlatın ve \`http://localhost:5080/swagger\` açıldığını doğrulayın; API başka adresteyse \`stock-management-ui/proxy.conf.json\` içindeki \`target\` değerini güncelleyin.`;
    }
    return fallback;
  }

  if (err instanceof Error) {
    return err.message;
  }

  return 'Bilinmeyen hata.';
}
