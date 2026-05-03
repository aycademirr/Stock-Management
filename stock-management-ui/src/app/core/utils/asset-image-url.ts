/**
 * `assets/products/çanta.jfif` gibi yolları tarayıcıda güvenli yüklemek için
 * dosya adını encode eder (Türkçe karakter sorunlarını azaltır).
 */
export function encodeAssetImageSrc(path: string): string {
  const trimmed = path.trim();
  const prefix = 'assets/products/';
  if (!trimmed.startsWith(prefix)) {
    return trimmed;
  }
  const file = trimmed.slice(prefix.length);
  if (!file) return trimmed;
  return prefix + encodeURIComponent(file);
}

/**
 * Veritabanındaki görsel adresini `<img src>` için çözümler.
 * `/uploads/…` yollarına `apiOrigin` eklenir (boş ise göreli yol kalır — proxy ile uyumlu).
 */
export function resolveProductImageSrc(
  storedPath: string,
  apiOrigin: string,
): string {
  const u = storedPath.trim();
  if (!u) return '';

  if (/^https?:\/\//i.test(u)) return u;

  const pathOrAsset = encodeAssetImageSrc(u);
  if (pathOrAsset.startsWith('/uploads/')) {
    const base = apiOrigin.replace(/\/$/, '');
    return base ? `${base}${pathOrAsset}` : pathOrAsset;
  }

  return pathOrAsset;
}
