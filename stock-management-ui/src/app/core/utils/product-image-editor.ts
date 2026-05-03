/** Ürün görseli — tarayıcıda yeniden boyutlandırma ve filtre (canvas). */

export interface ProductImageEditorSettings {
  /** Uzun kenar üst sınırı (px); en-boy oranı korunur. */
  maxEdgePx: number;
  /** %100 = orijinal parlaklık */
  brightnessPercent: number;
  /** %100 = orijinal kontrast */
  contrastPercent: number;
  /** %100 = tam renk; %0 = gri ton (grayscale kapalıyken uygulanır) */
  saturationPercent: number;
  grayscale: boolean;
}

export function computeOutputSize(
  width: number,
  height: number,
  maxEdgePx: number,
): { w: number; h: number } {
  const maxDim = Math.max(width, height);
  if (maxDim <= 0) return { w: 1, h: 1 };
  if (maxDim <= maxEdgePx) return { w: width, h: height };
  const scale = maxEdgePx / maxDim;
  return {
    w: Math.max(1, Math.round(width * scale)),
    h: Math.max(1, Math.round(height * scale)),
  };
}

/** Canvas CSS filtresi — kaydetmeden önce ve önizlemede aynı mantık. */
export function canvasFilterFromSettings(s: ProductImageEditorSettings): string {
  const b = s.brightnessPercent / 100;
  const c = s.contrastPercent / 100;
  const sat = s.grayscale ? 0 : s.saturationPercent / 100;
  return `brightness(${b}) contrast(${c}) saturate(${sat})`;
}

export function renderProductImageToCanvas(
  source: ImageBitmap | HTMLImageElement,
  settings: ProductImageEditorSettings,
  options?: { outputEdgeCap?: number },
): HTMLCanvasElement {
  const edge =
    options?.outputEdgeCap != null
      ? Math.min(settings.maxEdgePx, options.outputEdgeCap)
      : settings.maxEdgePx;
  const { w, h } = computeOutputSize(source.width, source.height, edge);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D bağlamı alınamadı.');
  ctx.filter = canvasFilterFromSettings(settings);
  ctx.drawImage(source, 0, 0, w, h);
  ctx.filter = 'none';
  return canvas;
}

export function canvasToJpegBlob(
  canvas: HTMLCanvasElement,
  quality = 0.9,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error('JPEG oluşturulamadı.')),
      'image/jpeg',
      quality,
    );
  });
}

export async function loadImageBitmapFromFile(file: File): Promise<ImageBitmap> {
  return createImageBitmap(file);
}
